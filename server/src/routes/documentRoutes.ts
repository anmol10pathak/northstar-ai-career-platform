
import { Router, Request, Response, NextFunction } from "express";
import multer from "multer";
import path from "node:path";
import fs from "node:fs";
import { randomUUID } from "node:crypto";
import { unlink, readFile } from "node:fs/promises";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

import db from "../config/database.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

// ==========================================
// UPLOAD CONFIGURATION
// ==========================================

const uploadDirectory = path.resolve(
  "uploads",
  "study-materials"
);

fs.mkdirSync(uploadDirectory, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => {
    callback(null, uploadDirectory);
  },

  filename: (_req, _file, callback) => {
    callback(null, `${randomUUID()}.pdf`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 1
  },

  fileFilter: (_req, file, callback) => {
    const isPdf =
      file.mimetype === "application/pdf" &&
      path.extname(file.originalname).toLowerCase() === ".pdf";

    if (!isPdf) {
      return callback(new Error("Only PDF files are allowed."));
    }

    callback(null, true);
  }
});

// ==========================================
// UPLOAD ERROR HANDLER
// ==========================================

function handleUpload(
  req: Request,
  res: Response,
  next: NextFunction
) {
  upload.single("document")(req, res, (error: unknown) => {
    if (error) {
      const message =
        error instanceof Error
          ? error.message
          : "File upload failed.";

      return res.status(400).json({
        success: false,
        message
      });
    }

    next();
  });
}

// ==========================================
// TEXT CHUNKING
// ==========================================

function createTextChunks(
  text: string,
  chunkSize = 400,
  overlap = 80
): string[] {
  const words = text
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);

  if (words.length === 0) {
    return [];
  }

  const chunks: string[] = [];
  const step = chunkSize - overlap;

  for (let start = 0; start < words.length; start += step) {
    const chunk = words
      .slice(start, start + chunkSize)
      .join(" ")
      .trim();

    if (chunk) {
      chunks.push(chunk);
    }
  }

  return chunks;
}

// ==========================================
// UPLOAD STUDY DOCUMENT
// ==========================================

router.post(
  "/upload",
  authMiddleware,
  handleUpload,
  async (req: Request, res: Response) => {
    const uploadedFilePath = req.file?.path ?? null;
    let savedSuccessfully = false;

    try {
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({
          success: false,
          message: "Authentication required."
        });
      }

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please select a PDF file."
        });
      }

      // Extract PDF text
 const fileBuffer = await readFile(req.file.path);

const pdfData = await pdfjsLib.getDocument({
  data: new Uint8Array(fileBuffer)
}).promise;

const extractedPages: string[] = [];

for (let pageNumber = 1; pageNumber <= pdfData.numPages; pageNumber++) {
  const page = await pdfData.getPage(pageNumber);
  const content = await page.getTextContent();

  const pageText = content.items
    .map((item) => {
      if ("str" in item) {
        return item.str;
      }
      return "";
    })
    .join(" ");

  extractedPages.push(pageText);
}

const extractedText = extractedPages
  .join(" ")
  .replace(/\s+/g, " ")
  .trim();

      if (!extractedText) {
        return res.status(400).json({
          success: false,
          message: "This PDF contains no extractable text. Scanned PDFs require OCR."
        });
      }

      // Generate text chunks
      const chunks = createTextChunks(extractedText);

      if (chunks.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Could not create text chunks."
        });
      }

      // Save document and chunks atomically
      const saveDocument = db.transaction(() => {
        const documentResult = db.prepare(`
          INSERT INTO study_documents (
            user_id,
            file_name,
            file_path,
            file_type,
            file_size,
            extracted_text,
            status
          )
          VALUES (?, ?, ?, 'pdf', ?, ?, 'processed')
        `).run(
          userId,
          req.file!.originalname,
          path.relative(process.cwd(), req.file!.path),
          req.file!.size,
          extractedText
        );

        const documentId = Number(
          documentResult.lastInsertRowid
        );

        const insertChunk = db.prepare(`
          INSERT INTO document_chunks (
            document_id,
            chunk_index,
            chunk_text,
            page_number
          )
          VALUES (?, ?, ?, NULL)
        `);

        chunks.forEach((chunk, index) => {
          insertChunk.run(documentId, index, chunk);
        });

        return documentId;
      });

      // Call transaction only after it has been declared
      const documentId = saveDocument();

      savedSuccessfully = true;

      return res.status(201).json({
        success: true,
        message: "PDF uploaded and processed successfully.",
        document: {
          id: documentId,
          fileName: req.file.originalname,
          fileSize: req.file.size,
          totalChunks: chunks.length,
          totalPages: pdfData.numPages,
          status: "processed"
        }
      });

    } catch (error) {
      console.error("Document upload error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to process the PDF. Please try another file."
      });

    } finally {
      if (uploadedFilePath && !savedSuccessfully) {
        await unlink(uploadedFilePath).catch(() => undefined);
      }
    }
  }
);

interface RetrievedChunk {
  document_id: number;
  file_name: string;
  chunk_index: number;
  chunk_text: string;
  page_number: number | null;
}

function retrieveRelevantChunks(
  question: string,
  userId: number,
  limit = 5
) {
  const stopWords = new Set([
    "what", "why", "when", "where", "which",
    "who", "how", "the", "is", "are", "was",
    "were", "a", "an", "and", "or", "to",
    "of", "in", "on", "for", "with", "explain",
    "describe", "tell", "me", "about"
  ]);

  const keywords = [
    ...new Set(
      question
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter(word => word.length > 2 && !stopWords.has(word))
    )
  ];

  if (keywords.length === 0) {
    return [];
  }

  const chunks = db.prepare(`
    SELECT
      dc.document_id,
      sd.file_name,
      dc.chunk_index,
      dc.chunk_text,
      dc.page_number
    FROM document_chunks dc
    INNER JOIN study_documents sd
      ON sd.id = dc.document_id
    WHERE sd.user_id = ?
      AND sd.status = 'processed'
  `).all(userId) as RetrievedChunk[];

  const rankedChunks = chunks
    .map(chunk => {
      const content = chunk.chunk_text.toLowerCase();

      const matchedKeywords = keywords.filter(keyword =>
        content.includes(keyword)
      );

      return {
        ...chunk,
        relevanceScore:
          matchedKeywords.length / keywords.length,
        matchedKeywords
      };
    })
    .filter(chunk => chunk.relevanceScore > 0)
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, limit);

  return rankedChunks;
}


// POST: Search uploaded study materials
router.post("/search", authMiddleware, (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const question = req.body?.question;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }

    if (
      typeof question !== "string" ||
      question.trim().length < 3
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a question with at least 3 characters."
      });
    }

    const results = retrieveRelevantChunks(
      question.trim(),
      userId
    );

    return res.status(200).json({
      success: true,
      question: question.trim(),
      totalResults: results.length,
      results: results.map(result => ({
        documentId: result.document_id,
        documentName: result.file_name,
        chunkIndex: result.chunk_index,
        pageNumber: result.page_number,
        relevanceScore: Number(
          result.relevanceScore.toFixed(2)
        ),
        matchedKeywords: result.matchedKeywords,
        excerpt: result.chunk_text
      }))
    });

  } catch (error) {
    console.error("Document retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to search study materials."
    });
  }
});

// ==========================================
// GET ALL DOCUMENTS FOR LOGGED-IN USER
// ==========================================

router.get("/", authMiddleware, (req: Request, res: Response) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }

    const documents = db.prepare(`
      SELECT
        id,
        file_name,
        file_type,
        file_size,
        status
      FROM study_documents
      WHERE user_id = ?
      ORDER BY id DESC
    `).all(userId);

    return res.status(200).json({
      success: true,
      totalDocuments: documents.length,
      documents
    });

  } catch (error) {
    console.error("Document listing error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load your documents."
    });
  }
});

// ==========================================
// DELETE A DOCUMENT
// ==========================================

router.delete("/:id", authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const documentId = Number(req.params.id);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }

    if (!Number.isInteger(documentId) || documentId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid document ID."
      });
    }

    const document = db.prepare(`
      SELECT id, file_path
      FROM study_documents
      WHERE id = ? AND user_id = ?
    `).get(documentId, userId) as
      | { id: number; file_path: string }
      | undefined;

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found."
      });
    }

    const deleteDocument = db.transaction(() => {
      db.prepare(`
        DELETE FROM document_chunks
        WHERE document_id = ?
      `).run(documentId);

      db.prepare(`
        DELETE FROM study_documents
        WHERE id = ? AND user_id = ?
      `).run(documentId, userId);
    });

    deleteDocument();

    const absolutePath = path.resolve(process.cwd(), document.file_path);

    await unlink(absolutePath).catch((error: NodeJS.ErrnoException) => {
      if (error.code !== "ENOENT") {
        console.error("Uploaded PDF cleanup error:", error);
      }
    });

    return res.status(200).json({
      success: true,
      message: "Document deleted successfully."
    });

  } catch (error) {
    console.error("Document deletion error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete the document."
    });
  }
});

export default router;
