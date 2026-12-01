
import { useEffect, useState, type ChangeEvent } from "react";
import {
  Upload,
  FileText,
  Trash2,
  Search,
  RefreshCw,
  BookOpen,
  X,
  Sparkles
} from "lucide-react";

import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

type DocumentItem = {
  id: number;
  file_name: string;
  file_type: string;
  file_size: number;
  status: string;
};

type SearchResult = {
  documentId: number;
  documentName: string;
  chunkIndex: number;
  pageNumber: number | null;
  relevanceScore: number;
  matchedKeywords: string[];
  excerpt: string;
};

type DocumentsResponse = {
  success: boolean;
  totalDocuments: number;
  documents: DocumentItem[];
  message?: string;
};

type SearchResponse = {
  success: boolean;
  totalResults: number;
  results: SearchResult[];
  message?: string;
};

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function DocumentLibrary() {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [question, setQuestion] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const token = () => localStorage.getItem("northstar_token");

  async function loadDocuments() {
    const authToken = token();

    if (!authToken) {
      setError("Your session has expired. Please log in again.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/documents`, {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });

      const data = (await response.json()) as DocumentsResponse;

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load documents.");
      }

      setDocuments(data.documents || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load documents."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadDocuments();
  }, []);

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".pdf") ||
        file.type !== "application/pdf") {
      setError("Please select a valid PDF file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("The PDF must be smaller than 10 MB.");
      return;
    }

    const authToken = token();

    if (!authToken) {
      setError("Please log in again.");
      return;
    }

    setUploading(true);
    setError("");
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("document", file);

      const response = await fetch(`${API_URL}/api/documents/upload`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${authToken}`
        },
        body: formData
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "PDF upload failed.");
      }

      setMessage(
        `${file.name} uploaded and processed successfully.`
      );

      await loadDocuments();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to upload PDF."
      );
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(documentId: number) {
    if (!window.confirm("Are you sure you want to delete this document?")) {
      return;
    }

    const authToken = token();
    if (!authToken) return;

    setDeletingId(documentId);
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/api/documents/${documentId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete document.");
      }

      setDocuments((previous) =>
        previous.filter((document) => document.id !== documentId)
      );

      setMessage("Document deleted successfully.");
      setSearchResults([]);
      setHasSearched(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to delete document."
      );
    } finally {
      setDeletingId(null);
    }
  }

  async function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (question.trim().length < 3) {
      setError("Enter at least 3 characters to search.");
      return;
    }

    const authToken = token();
    if (!authToken) return;

    setSearching(true);
    setError("");
    setMessage("");
    setHasSearched(false);

    try {
      const response = await fetch(`${API_URL}/api/documents/search`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`
        },
        body: JSON.stringify({
          question: question.trim()
        })
      });

      const data = (await response.json()) as SearchResponse;

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Document search failed.");
      }

      setSearchResults(data.results || []);
      setHasSearched(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to search documents."
      );
    } finally {
      setSearching(false);
    }
  }

  return (
    <section className="document-library">
      <div className="dashboard-heading">
        <div>
          <div className="dashboard-eyebrow">
            <Sparkles size={14} /> YOUR PERSONAL KNOWLEDGE SPACE
          </div>
          <h1>Document Library</h1>
          <p>
            Upload your study materials and search their contents.
          </p>
        </div>

        <button
          className="refresh-button"
          onClick={() => void loadDocuments()}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="document-message document-error">
          {error}
          <button onClick={() => setError("")} aria-label="Dismiss error">
            <X size={16} />
          </button>
        </div>
      )}

      {message && (
        <div className="document-message document-success">
          {message}
          <button onClick={() => setMessage("")} aria-label="Dismiss message">
            <X size={16} />
          </button>
        </div>
      )}

      <section className="document-upload-panel">
        <div className="document-upload-icon">
          <Upload size={28} />
        </div>

        <h2>Upload Study Material</h2>
        <p>
          Add your lecture notes, textbooks, and study PDFs to Northstar.
        </p>

        <label className={`document-upload-button ${uploading ? "disabled" : ""}`}>
          <Upload size={17} />
          {uploading ? "Processing PDF..." : "Choose PDF File"}
          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleUpload}
            disabled={uploading}
            hidden
          />
        </label>

        <span className="document-upload-hint">
          PDF format only · Maximum file size 10 MB
        </span>
      </section>

      <section className="document-search-panel">
        <div className="panel-heading">
          <div>
            <h2>Search Your Materials</h2>
            <p>Find relevant information inside your uploaded PDFs.</p>
          </div>
          <Search size={21} />
        </div>

        <form className="document-search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Example: Explain Python functions..."
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            minLength={3}
          />

          <button type="submit" disabled={searching}>
            <Search size={17} />
            {searching ? "Searching..." : "Search"}
          </button>
        </form>

        {hasSearched && (
          <div className="document-results">
            <h3>
              {searchResults.length} matching section
              {searchResults.length === 1 ? "" : "s"} found
            </h3>

            {searchResults.length === 0 ? (
              <div className="empty-state">
                <Search size={25} />
                <p>No matching content found. Try different keywords.</p>
              </div>
            ) : (
              searchResults.map((result, index) => (
                <article
                  className="document-result-card"
                  key={`${result.documentId}-${result.chunkIndex}-${index}`}
                >
                  <div className="document-result-top">
                    <strong>{result.documentName}</strong>
                    <span>
                      {Math.round(result.relevanceScore * 100)}% match
                    </span>
                  </div>

                  <p>{result.excerpt}</p>

                  <div className="document-result-meta">
                    <span>Section {result.chunkIndex + 1}</span>
                    <span>
                      {result.pageNumber
                        ? `Page ${result.pageNumber}`
                        : "Page not indexed"}
                    </span>
                  </div>

                  {result.matchedKeywords.length > 0 && (
                    <div className="document-keywords">
                      {result.matchedKeywords.map((keyword) => (
                        <span key={keyword}>{keyword}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))
            )}
          </div>
        )}
      </section>

      <section className="panel document-list-panel">
        <div className="panel-heading">
          <div>
            <h2>My Documents</h2>
            <p>Your uploaded study materials</p>
          </div>
          <span className="skill-count-badge">
            {documents.length} documents
          </span>
        </div>

        {loading ? (
          <div className="empty-state">
            <RefreshCw size={23} className="spin-icon" />
            <p>Loading your documents...</p>
          </div>
        ) : documents.length === 0 ? (
          <div className="empty-state">
            <BookOpen size={30} />
            <h3>Your library is empty</h3>
            <p>Upload your first PDF to get started.</p>
          </div>
        ) : (
          <div className="document-list">
            {documents.map((document) => (
              <article className="document-item" key={document.id}>
                <div className="document-file-icon">
                  <FileText size={23} />
                </div>

                <div className="document-file-info">
                  <strong>{document.file_name}</strong>
                  <span>
                    {document.file_type.toUpperCase()} ·{" "}
                    {formatFileSize(document.file_size)}
                  </span>
                  <small className="document-status">
                    {document.status}
                  </small>
                </div>

                <button
                  className="document-delete-button"
                  onClick={() => void handleDelete(document.id)}
                  disabled={deletingId === document.id}
                  aria-label={`Delete ${document.file_name}`}
                  title="Delete document"
                >
                  {deletingId === document.id ? (
                    <RefreshCw size={17} className="spin-icon" />
                  ) : (
                    <Trash2 size={18} />
                  )}
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
