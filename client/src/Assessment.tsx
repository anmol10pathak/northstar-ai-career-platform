
import { useEffect, useState } from "react";
import {
  BookOpen,
  Clock3,
  CheckCircle2,
  XCircle,
  Trophy,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Target,
  Sparkles,
  BrainCircuit,
  GraduationCap,
  CircleHelp,
  ShieldCheck
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

type Subject = {
  skillId: number;
  subject: string;
  totalQuestions: number;
};

type Question = {
  id: number;
  questionText: string;
  options: string[];
  difficulty: string;
};

type AnswerResult = {
  questionId: number;
  questionText: string;
  options: string[];
  selectedOption: number;
  correctOption: number;
  isCorrect: boolean;
  explanation: string;
};

type AssessmentResult = {
  score: number;
  correctAnswers: number;
  incorrectAnswers: number;
  totalQuestions: number;
  answers: AnswerResult[];
};

const difficulties = [
  { name: "Easy", description: "Build your confidence", color: "easy" },
  { name: "Medium", description: "Test your understanding", color: "medium" },
  { name: "Hard", description: "Challenge yourself", color: "hard" }
];

export default function Assessment() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [skillId, setSkillId] = useState<number>(0);
  const [difficulty, setDifficulty] = useState("Easy");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingSubjects, setLoadingSubjects] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("northstar_token");

  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  };

  useEffect(() => {
    const loadSubjects = async () => {
      try {
        setLoadingSubjects(true);
        const response = await fetch(`${API_URL}/api/assessments/subjects`, {
          headers
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load subjects.");
        }

        setSubjects(data.subjects || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load subjects.");
      } finally {
        setLoadingSubjects(false);
      }
    };

    loadSubjects();
  }, []);

  const selectedSubject = subjects.find(
    (subject) => subject.skillId === skillId
  );

  const answeredCount = Object.keys(answers).length;
  const progress = questions.length
    ? (answeredCount / questions.length) * 100
    : 0;

  const startAssessment = async () => {
    if (!skillId) {
      setError("Please select a subject first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        `${API_URL}/api/assessments/questions?skillId=${skillId}&difficulty=${difficulty}&limit=10`,
        { headers }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to start assessment.");
      }

      if (!data.questions?.length) {
        throw new Error(
          "No questions available for this subject and difficulty. Try another difficulty."
        );
      }

      setQuestions(data.questions);
      setAnswers({});
      setCurrentQuestion(0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to start assessment.");
    } finally {
      setLoading(false);
    }
  };

  const submitAssessment = async () => {
    if (answeredCount !== questions.length) {
      setError("Please answer all questions before submitting.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const payload = {
        skillId,
        answers: questions.map((question) => ({
          questionId: question.id,
          selectedOption: answers[question.id] ?? -1
        }))
      };

      const response = await fetch(`${API_URL}/api/assessments/submit`, {
        method: "POST",
        headers,
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Submission failed.");
      }

      setResult(data.result);
      setQuestions([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setLoading(false);
    }
  };

  const resetAssessment = () => {
    setQuestions([]);
    setAnswers({});
    setResult(null);
    setCurrentQuestion(0);
    setError("");
  };

  const getResultMessage = (score: number) => {
    if (score >= 80) return "Outstanding work! You've mastered this topic.";
    if (score >= 60) return "Good progress! Keep practising to improve.";
    if (score >= 40) return "You're getting there. Review your answers and try again.";
    return "Every attempt is progress. Review the explanations and try again.";
  };

  // RESULTS VIEW
  if (result) {
    return (
      <div className="assessment-page">
        <div className="assessment-page-header">
          <div>
            <span className="assessment-eyebrow">
              <Sparkles size={15} /> YOUR LEARNING REPORT
            </span>
            <h1>Assessment Results</h1>
            <p>Here's how you performed in {selectedSubject?.subject || "your assessment"}.</p>
          </div>
          <button className="assessment-outline-button" onClick={resetAssessment}>
            <ArrowLeft size={17} /> Back to assessments
          </button>
        </div>

        <section className="assessment-result-hero">
          <div className="assessment-result-icon">
            <Trophy size={28} />
          </div>
          <span className="assessment-result-label">ASSESSMENT COMPLETED</span>
          <h2>{getResultMessage(result.score)}</h2>
          <div className="assessment-score-ring">
            <div className="assessment-score-inner">
              <strong>{result.score}%</strong>
              <span>YOUR SCORE</span>
            </div>
          </div>
          <p className="assessment-result-subtitle">
            You answered {result.correctAnswers} out of {result.totalQuestions} questions correctly.
          </p>
        </section>

        <div className="assessment-result-stats">
          <div className="assessment-stat-card">
            <div className="assessment-stat-icon success">
              <CheckCircle2 size={21} />
            </div>
            <div>
              <strong>{result.correctAnswers}</strong>
              <span>Correct answers</span>
            </div>
          </div>
          <div className="assessment-stat-card">
            <div className="assessment-stat-icon danger">
              <XCircle size={21} />
            </div>
            <div>
              <strong>{result.incorrectAnswers}</strong>
              <span>Incorrect answers</span>
            </div>
          </div>
          <div className="assessment-stat-card">
            <div className="assessment-stat-icon info">
              <BookOpen size={21} />
            </div>
            <div>
              <strong>{result.totalQuestions}</strong>
              <span>Total questions</span>
            </div>
          </div>
        </div>

        <section className="assessment-review-section">
          <div className="assessment-section-heading">
            <div>
              <span className="assessment-eyebrow">LEARN FROM YOUR ATTEMPT</span>
              <h2>Answer review</h2>
              <p>Review the correct answers and explanations to strengthen your understanding.</p>
            </div>
            <span className="assessment-review-count">
              {result.answers.length} questions
            </span>
          </div>

          <div className="assessment-review-list">
            {result.answers.map((answer, index) => (
              <article
                className={`assessment-review-card ${answer.isCorrect ? "is-correct" : "is-incorrect"}`}
                key={answer.questionId}
              >
                <div className="assessment-review-card-top">
                  <span className="assessment-question-number">
                    QUESTION {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={`assessment-review-status ${answer.isCorrect ? "correct" : "incorrect"}`}>
                    {answer.isCorrect ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                    {answer.isCorrect ? "Correct" : "Incorrect"}
                  </span>
                </div>

                <h3>{answer.questionText}</h3>

                <div className="assessment-review-answers">
                  <div className={answer.isCorrect ? "review-answer correct" : "review-answer incorrect"}>
                    <span>Your answer</span>
                    <strong>
                      {answer.options[answer.selectedOption] ?? "Not answered"}
                    </strong>
                  </div>

                  {!answer.isCorrect && (
                    <div className="review-answer correct">
                      <span>Correct answer</span>
                      <strong>{answer.options[answer.correctOption]}</strong>
                    </div>
                  )}
                </div>

                {answer.explanation && (
                  <div className="assessment-explanation">
                    <ShieldCheck size={17} />
                    <div>
                      <strong>Explanation</strong>
                      <p>{answer.explanation}</p>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <div className="assessment-result-footer">
          <div>
            <h3>Ready to improve your score?</h3>
            <p>Practice again and keep building your skills.</p>
          </div>
          <button className="assessment-primary-button" onClick={resetAssessment}>
            <RotateCcw size={17} /> Try another assessment
          </button>
        </div>
      </div>
    );
  }

  // ACTIVE QUIZ VIEW
  if (questions.length > 0) {
    const question = questions[currentQuestion];

    return (
      <div className="assessment-page">
        <div className="assessment-quiz-header">
          <button className="assessment-back-link" onClick={resetAssessment}>
            <ArrowLeft size={17} /> Exit assessment
          </button>
          <span className="assessment-live-label">
            <span /> ASSESSMENT IN PROGRESS
          </span>
        </div>

        <div className="assessment-quiz-layout">
          <main className="assessment-quiz-main">
            <div className="assessment-quiz-meta">
              <div>
                <span className="assessment-eyebrow">{selectedSubject?.subject || "SKILL ASSESSMENT"}</span>
                <h1>Test your knowledge</h1>
              </div>
              <span className={`assessment-difficulty-badge ${difficulty.toLowerCase()}`}>
                {difficulty}
              </span>
            </div>

            <div className="assessment-progress-card">
              <div className="assessment-progress-top">
                <span>YOUR PROGRESS</span>
                <strong>{answeredCount} of {questions.length} answered</strong>
              </div>
              <div className="assessment-progress-track">
                <div style={{ width: `${progress}%` }} />
              </div>
              <div className="assessment-progress-bottom">
                <span>Question {currentQuestion + 1} of {questions.length}</span>
                <span>{Math.round(progress)}% completed</span>
              </div>
            </div>

            <section className="assessment-question-card">
              <div className="assessment-question-card-top">
                <span className="assessment-question-tag">
                  <CircleHelp size={16} /> QUESTION {String(currentQuestion + 1).padStart(2, "0")}
                </span>
                <span className="assessment-question-time">
                  <Clock3 size={15} /> Self-paced
                </span>
              </div>

              <h2>{question.questionText}</h2>
              <p className="assessment-select-hint">Choose the best answer from the options below.</p>

              <div className="assessment-answer-list">
                {question.options.map((option, index) => {
                  const isSelected = answers[question.id] === index;

                  return (
                    <button
                      type="button"
                      key={index}
                      className={`assessment-answer-option ${isSelected ? "selected" : ""}`}
                      onClick={() =>
                        setAnswers((previous) => ({
                          ...previous,
                          [question.id]: index
                        }))
                      }
                    >
                      <span className="assessment-option-letter">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="assessment-option-text">{option}</span>
                      <span className="assessment-option-check">
                        {isSelected && <CheckCircle2 size={19} />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {error && <div className="assessment-inline-error">{error}</div>}

              <div className="assessment-quiz-navigation">
                <button
                  className="assessment-outline-button"
                  disabled={currentQuestion === 0}
                  onClick={() => {
                    setError("");
                    setCurrentQuestion((previous) => previous - 1);
                  }}
                >
                  <ArrowLeft size={17} /> Previous
                </button>

                {currentQuestion < questions.length - 1 ? (
                  <button
                    className="assessment-primary-button"
                    onClick={() => {
                      setError("");
                      setCurrentQuestion((previous) => previous + 1);
                    }}
                  >
                    Next question <ArrowRight size={17} />
                  </button>
                ) : (
                  <button
                    className="assessment-primary-button"
                    onClick={submitAssessment}
                    disabled={loading || answeredCount !== questions.length}
                  >
                    {loading ? "Submitting..." : "Submit assessment"}
                    <CheckCircle2 size={17} />
                  </button>
                )}
              </div>
            </section>
          </main>

          <aside className="assessment-quiz-sidebar">
            <div className="assessment-sidebar-card">
              <div className="assessment-sidebar-title">
                <Target size={19} />
                <h3>Question navigator</h3>
              </div>
              <p>Jump to any question to review or change your answer.</p>

              <div className="assessment-question-grid">
                {questions.map((item, index) => (
                  <button
                    key={item.id}
                    className={[
                      "assessment-question-jump",
                      currentQuestion === index ? "current" : "",
                      answers[item.id] !== undefined ? "answered" : ""
                    ].join(" ")}
                    onClick={() => {
                      setError("");
                      setCurrentQuestion(index);
                    }}
                    aria-label={`Go to question ${index + 1}`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              <div className="assessment-legend">
                <span><i className="current-dot" /> Current</span>
                <span><i className="answered-dot" /> Answered</span>
                <span><i className="unanswered-dot" /> Unanswered</span>
              </div>

              <div className="assessment-sidebar-divider" />

              <div className="assessment-completion">
                <div className="assessment-completion-icon">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <strong>{answeredCount}/{questions.length} completed</strong>
                  <span>Keep going, you're doing great!</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // ASSESSMENT SETUP VIEW
  return (
    <div className="assessment-page">
      <section className="assessment-welcome">
        <div className="assessment-welcome-content">
          <span className="assessment-eyebrow">
            <Sparkles size={15} /> GROW YOUR KNOWLEDGE
          </span>
          <h1>Skill Assessments</h1>
          <p>
            Discover what you know, identify your knowledge gaps, and track your
            progress with focused skill assessments.
          </p>
          <div className="assessment-welcome-points">
            <span><CheckCircle2 size={16} /> Instant results</span>
            <span><CheckCircle2 size={16} /> Skill progress tracking</span>
            <span><CheckCircle2 size={16} /> Learn at your own pace</span>
          </div>
        </div>
        <div className="assessment-welcome-art">
          <div className="assessment-art-circle">
            <BrainCircuit size={62} />
          </div>
          <div className="assessment-art-card">
            <Target size={17} />
            <span>Build your readiness</span>
          </div>
        </div>
      </section>

      <div className="assessment-setup-grid">
        <main className="assessment-setup-main">
          <div className="assessment-section-heading">
            <div>
              <span className="assessment-eyebrow">STEP 01</span>
              <h2>Choose your subject</h2>
              <p>Select the skill you want to practise today.</p>
            </div>
            <span className="assessment-subject-count">
              {subjects.length} subjects available
            </span>
          </div>

          {loadingSubjects ? (
            <div className="assessment-loading">
              <div className="assessment-spinner" />
              <span>Loading your subjects...</span>
            </div>
          ) : subjects.length === 0 ? (
            <div className="assessment-empty">
              <BookOpen size={28} />
              <h3>No subjects available</h3>
              <p>We couldn't find any assessment subjects. Please refresh and try again.</p>
            </div>
          ) : (
            <div className="assessment-subject-grid">
              {subjects.map((subject) => (
                <button
                  type="button"
                  key={subject.skillId}
                  className={`assessment-subject-card ${skillId === subject.skillId ? "selected" : ""}`}
                  onClick={() => {
                    setSkillId(subject.skillId);
                    setError("");
                  }}
                >
                  <span className="assessment-subject-icon">
                    <BookOpen size={20} />
                  </span>
                  <span className="assessment-subject-name">{subject.subject}</span>
                  <span className="assessment-subject-questions">
                    {subject.totalQuestions} questions
                  </span>
                  <span className="assessment-subject-check">
                    {skillId === subject.skillId && <CheckCircle2 size={19} />}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div className="assessment-section-heading assessment-difficulty-heading">
            <div>
              <span className="assessment-eyebrow">STEP 02</span>
              <h2>Set your challenge</h2>
              <p>Choose a difficulty that matches your confidence.</p>
            </div>
          </div>

          <div className="assessment-difficulty-grid">
            {difficulties.map((item) => (
              <button
                type="button"
                key={item.name}
                className={`assessment-difficulty-card ${item.color} ${difficulty === item.name ? "selected" : ""}`}
                onClick={() => setDifficulty(item.name)}
              >
                <span className="assessment-difficulty-radio">
                  {difficulty === item.name && <span />}
                </span>
                <strong>{item.name}</strong>
                <span>{item.description}</span>
              </button>
            ))}
          </div>

          {error && <div className="assessment-inline-error">{error}</div>}

          <button
            className="assessment-primary-button assessment-start-button"
            onClick={startAssessment}
            disabled={!skillId || loading || loadingSubjects}
          >
            {loading ? "Preparing your assessment..." : "Start assessment"}
            <ArrowRight size={18} />
          </button>
        </main>

        <aside className="assessment-setup-sidebar">
          <div className="assessment-sidebar-card">
            <div className="assessment-sidebar-title">
              <Target size={19} />
              <h3>Assessment overview</h3>
            </div>
            <p>A quick look at what to expect from your session.</p>

            <div className="assessment-overview-item">
              <span className="assessment-overview-icon"><BookOpen size={18} /></span>
              <div>
                <strong>10 questions</strong>
                <span>Focused practice session</span>
              </div>
            </div>

            <div className="assessment-overview-item">
              <span className="assessment-overview-icon"><Clock3 size={18} /></span>
              <div>
                <strong>No time limit</strong>
                <span>Work at your own pace</span>
              </div>
            </div>

            <div className="assessment-overview-item">
              <span className="assessment-overview-icon"><Trophy size={18} /></span>
              <div>
                <strong>Instant results</strong>
                <span>See your score after submission</span>
              </div>
            </div>

            <div className="assessment-overview-item">
              <span className="assessment-overview-icon"><Target size={18} /></span>
              <div>
                <strong>Skill improvement</strong>
                <span>Your proficiency can update after an attempt</span>
              </div>
            </div>

            <div className="assessment-sidebar-divider" />

            <div className="assessment-tip">
              <Sparkles size={18} />
              <div>
                <strong>Learning tip</strong>
                <p>Read each question carefully. Review the explanations after submitting to learn from every attempt.</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
