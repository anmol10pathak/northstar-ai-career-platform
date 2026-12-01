
import { useEffect, useState, type FormEvent } from "react";
import DocumentLibrary from "./DocumentLibrary";
import Assessment from "./Assessment";
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Target,
  TrendingUp,
  BookOpen,
  Sparkles,
  LockKeyhole,
  Mail,
  User,
  Eye,
  EyeOff,
  LogOut,
  LayoutDashboard,
  GraduationCap,
  BriefcaseBusiness,
  ClipboardCheck,
  Bot,
  Menu,
  X,
  RefreshCw,
  Plus,
  Clock3,
  Activity,
  ChevronRight
} from "lucide-react";
import "./App.css";

type HealthResponse = {
  success: boolean;
  message: string;
  database: string;
  sqliteVersion: string;
};

type Section =
  | "Overview"
  | "My Skills"
  | "Document Library"
  | "Assessments"
  | "Career Paths"
  | "Learning Plan"
  | "AI Tutor";

type UserData = {
  id: number;
  fullName: string;
  email: string;
};

type AuthResponse = {
  success: boolean;
  message: string;
  token?: string;
  user?: UserData;
};

type Skill = {
  userSkillId: number;
  skillId: number;
  skillName: string;
  category: string;
  proficiency: number;
};

type SkillsResponse = {
  success: boolean;
  skills: Skill[];
  message?: string;
};

type Page = "home" | "register" | "login" | "dashboard";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const navigation: {
  name: Section;
  icon: typeof LayoutDashboard;
}[] = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "My Skills", icon: TrendingUp },
  { name: "Document Library", icon: BookOpen },
  { name: "Assessments", icon: ClipboardCheck },
  { name: "Career Paths", icon: BriefcaseBusiness },
  { name: "Learning Plan", icon: GraduationCap },
  { name: "AI Tutor", icon: Bot }
];

function App() {
  const [apiStatus, setApiStatus] = useState("Checking...");
  const [page, setPage] = useState<Page>("home");
  const [activeSection, setActiveSection] =
    useState<Section>("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [currentUser, setCurrentUser] = useState<UserData | null>(() => {
    try {
      const savedUser = localStorage.getItem("northstar_user");
      return savedUser ? (JSON.parse(savedUser) as UserData) : null;
    } catch {
      return null;
    }
  });

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [skills, setSkills] = useState<Skill[]>([]);
  const [skillsLoading, setSkillsLoading] = useState(false);
  const [skillsError, setSkillsError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((response) => {
        if (!response.ok) throw new Error("API error");
        return response.json() as Promise<HealthResponse>;
      })
      .then((data) => {
        setApiStatus(
          data.database === "Connected" ? "Connected" : "Error"
        );
      })
      .catch(() => setApiStatus("Offline"));
  }, []);

  useEffect(() => {
    if (currentUser) {
      setPage("dashboard");
    }
  }, [currentUser]);

  async function loadSkills() {
    const token = localStorage.getItem("northstar_token");

    if (!token) {
      setSkillsError("Please log in again to view your skills.");
      return;
    }

    setSkillsLoading(true);
    setSkillsError("");

    try {
      const response = await fetch(`${API_URL}/api/skills`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = (await response.json()) as SkillsResponse;

      if (response.status === 401) {
        throw new Error(
          "Your session has expired. Please log in again."
        );
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load your skills.");
      }

      setSkills(data.skills || []);
    } catch (err) {
      setSkillsError(
        err instanceof Error ? err.message : "Unable to load skills."
      );
    } finally {
      setSkillsLoading(false);
    }
  }

  useEffect(() => {
    if (page === "dashboard" && currentUser) {
      void loadSkills();
    }
  }, [page, currentUser]);

  function openPage(nextPage: Page) {
    setError("");
    setSuccessMessage("");
    setPassword("");
    setPage(nextPage);
  }

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    const isRegister = page === "register";

    try {
      const response = await fetch(
        `${API_URL}/api/auth/${isRegister ? "register" : "login"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            isRegister
              ? { fullName, email, password }
              : { email, password }
          )
        }
      );

      const data = (await response.json()) as AuthResponse;

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Authentication failed.");
      }

      if (!data.token || !data.user) {
        throw new Error(
          "The server did not return a valid login session."
        );
      }

      localStorage.setItem("northstar_token", data.token);
      localStorage.setItem("northstar_user", JSON.stringify(data.user));

      setCurrentUser(data.user);
      setSuccessMessage(data.message);
      setPassword("");
      setActiveSection("Overview");
      setPage("dashboard");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("northstar_token");
    localStorage.removeItem("northstar_user");
    setCurrentUser(null);
    setSkills([]);
    setFullName("");
    setEmail("");
    setPassword("");
    setError("");
    setSuccessMessage("");
    setActiveSection("Overview");
    setPage("home");
  }

  function selectSection(section: Section) {
    setActiveSection(section);
    setSidebarOpen(false);
  }

  const averageProficiency =
    skills.length > 0
      ? Math.round(
          skills.reduce(
            (total, skill) => total + skill.proficiency,
            0
          ) / skills.length
        )
      : 0;

  const firstName = currentUser?.fullName.split(" ")[0] || "Student";

  if (page === "register" || page === "login") {
    const isRegister = page === "register";

    return (
      <div className="app">
        <nav className="navbar">
          <button
            className="brand brand-button"
            onClick={() => openPage("home")}
          >
            <span className="brand-icon">
              <BrainCircuit size={25} />
            </span>
            <span>NORTHSTAR</span>
          </button>

          <div className="nav-status">
            <span
              className={`status-dot ${
                apiStatus === "Connected" ? "online" : ""
              }`}
            />
            API: {apiStatus}
          </div>
        </nav>

        <main className="auth-container">
          <section className="auth-card">
            <div className="auth-icon">
              <BrainCircuit size={34} />
            </div>

            <div className="eyebrow auth-eyebrow">
              <Sparkles size={14} /> AI-POWERED CAREER DEVELOPMENT
            </div>

            <h2>
              {isRegister ? "Create Your Account" : "Welcome Back"}
            </h2>

            <p className="auth-subtitle">
              {isRegister
                ? "Start building your skills and discover your career potential."
                : "Sign in to continue your learning journey with Northstar."}
            </p>

            {error && (
              <div className="form-message error-message">{error}</div>
            )}

            {successMessage && (
              <div className="form-message success-message">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleAuth}>
              {isRegister && (
                <label className="form-field">
                  <span>Full Name</span>
                  <div className="input-wrapper">
                    <User size={18} />
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      minLength={2}
                      maxLength={100}
                      required
                    />
                  </div>
                </label>
              )}

              <label className="form-field">
                <span>Email Address</span>
                <div className="input-wrapper">
                  <Mail size={18} />
                  <input
                    type="email"
                    placeholder="student@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    maxLength={254}
                    required
                  />
                </div>
              </label>

              <label className="form-field">
                <span>Password</span>
                <div className="input-wrapper">
                  <LockKeyhole size={18} />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    maxLength={72}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </label>

              <button
                className="primary-button auth-submit"
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isRegister
                    ? "Create Account"
                    : "Login to Northstar"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="auth-switch">
              {isRegister
                ? "Already have an account?"
                : "Don't have an account?"}
              <button
                onClick={() =>
                  openPage(isRegister ? "login" : "register")
                }
              >
                {isRegister ? "Login" : "Sign Up"}
              </button>
            </div>

            <button className="back-home" onClick={() => openPage("home")}>
              Back to Home
            </button>
          </section>
        </main>

        <footer>NORTHSTAR © 2026 | YOUR CAREER, YOUR JOURNEY</footer>
      </div>
    );
  }

  if (page === "dashboard" && currentUser) {
    return (
      <div className="dashboard-shell">
        {sidebarOpen && (
          <button
            className="sidebar-backdrop"
            aria-label="Close navigation"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside
          className={`dashboard-sidebar ${
            sidebarOpen ? "sidebar-open" : ""
          }`}
        >
          <div className="sidebar-brand">
            <span className="brand-icon">
              <BrainCircuit size={25} />
            </span>
            <span>NORTHSTAR</span>
            <button
              className="sidebar-close"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <div className="sidebar-label">LEARNING SPACE</div>

          <nav className="sidebar-nav">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`sidebar-link ${
                    activeSection === item.name ? "active" : ""
                  }`}
                  onClick={() => selectSection(item.name)}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                  {activeSection === item.name && (
                    <ChevronRight
                      className="sidebar-chevron"
                      size={16}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="sidebar-bottom">
            <div className="sidebar-help">
              <Sparkles size={19} />
              <strong>Keep growing!</strong>
              <p>
                Small steps today lead to big achievements tomorrow.
              </p>
            </div>

            <button className="sidebar-logout" onClick={logout}>
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        <main className="dashboard-main">
          <header className="dashboard-topbar">
            <button
              className="mobile-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>

            <div className="topbar-breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={15} />
              <strong>{activeSection}</strong>
            </div>

            <div className="topbar-user">
              <div className="topbar-api">
                <span
                  className={`status-dot ${
                    apiStatus === "Connected" ? "online" : ""
                  }`}
                />
                {apiStatus}
              </div>
              <div className="user-avatar">
                {firstName.charAt(0).toUpperCase()}
              </div>
              <div className="topbar-user-info">
                <strong>{currentUser.fullName}</strong>
                <span>Student</span>
              </div>
            </div>
          </header>

          <div className="dashboard-page-content">
            {activeSection === "Overview" && (
              <>
                <section className="dashboard-heading">
                  <div>
                    <div className="dashboard-eyebrow">
                      <Sparkles size={14} /> YOUR PERSONAL LEARNING SPACE
                    </div>
                    <h1>Welcome back, {firstName}!</h1>
                    <p>
                      Track your progress, strengthen your skills, and move
                      closer to your career goals.
                    </p>
                  </div>

                  <button
                    className="refresh-button"
                    onClick={() => void loadSkills()}
                    disabled={skillsLoading}
                  >
                    <RefreshCw
                      size={16}
                      className={skillsLoading ? "spin-icon" : ""}
                    />
                    Refresh
                  </button>
                </section>

                <section className="dashboard-banner">
                  <div className="banner-content">
                    <span className="banner-tag">
                      <Sparkles size={13} /> YOUR JOURNEY STARTS HERE
                    </span>
                    <h2>Build skills. Unlock opportunities.</h2>
                    <p>
                      Your career journey is unique. Northstar helps you
                      understand your strengths and plan your next step.
                    </p>
                    <button
                      className="banner-button"
                      onClick={() => selectSection("My Skills")}
                    >
                      Explore My Skills <ArrowRight size={17} />
                    </button>
                  </div>
                  <div className="banner-art">
                    <BrainCircuit size={100} strokeWidth={1.2} />
                    <div className="banner-orbit orbit-a" />
                    <div className="banner-orbit orbit-b" />
                  </div>
                </section>

                <section className="stats-grid">
                  <article className="stat-card">
                    <div className="stat-icon blue">
                      <TrendingUp size={21} />
                    </div>
                    <span className="stat-label">Skills Tracked</span>
                    <strong>{skillsLoading ? "..." : skills.length}</strong>
                    <small>Your saved skills</small>
                  </article>

                  <article className="stat-card">
                    <div className="stat-icon purple">
                      <Activity size={21} />
                    </div>
                    <span className="stat-label">
                      Average Proficiency
                    </span>
                    <strong>
                      {skillsLoading ? "..." : `${averageProficiency}%`}
                    </strong>
                    <small>Across your saved skills</small>
                  </article>

                  <article className="stat-card">
                    <div className="stat-icon green">
                      <ClipboardCheck size={21} />
                    </div>
                    <span className="stat-label">Assessments</span>
                    <strong>Available</strong>
                    <small>Test your knowledge</small>
                  </article>

                  <article className="stat-card">
                    <div className="stat-icon orange">
                      <Target size={21} />
                    </div>
                    <span className="stat-label">Career Readiness</span>
                    <strong>In Progress</strong>
                    <small>Build your skills and take assessments</small>
                  </article>
                </section>

                <section className="dashboard-lower-grid">
                  <div className="panel skills-panel">
                    <div className="panel-heading">
                      <div>
                        <h2>My Skills</h2>
                        <p>Your current skill proficiency</p>
                      </div>
                      <button
                        className="text-link"
                        onClick={() => selectSection("My Skills")}
                      >
                        View all <ArrowRight size={15} />
                      </button>
                    </div>

                    {skillsLoading ? (
                      <div className="empty-state">
                        <RefreshCw size={22} className="spin-icon" />
                        <p>Loading your skills...</p>
                      </div>
                    ) : skillsError ? (
                      <div className="inline-error">
                        {skillsError}
                        <button onClick={() => void loadSkills()}>
                          Try again
                        </button>
                      </div>
                    ) : skills.length === 0 ? (
                      <div className="empty-state">
                        <TrendingUp size={27} />
                        <h3>No skills added yet</h3>
                        <p>
                          Add your first skill to start tracking progress.
                        </p>
                        <button
                          className="small-primary-button"
                          onClick={() => selectSection("My Skills")}
                        >
                          Add a Skill <Plus size={15} />
                        </button>
                      </div>
                    ) : (
                      <div className="skill-list">
                        {skills.slice(0, 5).map((skill) => (
                          <div
                            className="skill-row"
                            key={skill.userSkillId}
                          >
                            <div className="skill-row-top">
                              <div>
                                <strong>{skill.skillName}</strong>
                                <span>{skill.category || "General"}</span>
                              </div>
                              <b>{skill.proficiency}%</b>
                            </div>
                            <div className="progress-track">
                              <div
                                className="progress-fill"
                                style={{
                                  width: `${skill.proficiency}%`
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="panel activity-panel">
                    <div className="panel-heading">
                      <div>
                        <h2>Learning Activity</h2>
                        <p>Your Northstar workspace</p>
                      </div>
                      <Clock3 size={19} />
                    </div>

                    <div className="activity-item">
                      <span className="activity-icon">
                        <User size={17} />
                      </span>
                      <div>
                        <strong>Profile created</strong>
                        <p>Your student account is active.</p>
                      </div>
                    </div>

                    <div className="activity-item">
                      <span className="activity-icon">
                        <TrendingUp size={17} />
                      </span>
                      <div>
                        <strong>Skills connected</strong>
                        <p>
                          {skills.length} skill
                          {skills.length === 1 ? "" : "s"} in your profile.
                        </p>
                      </div>
                    </div>

                    <div className="activity-note">
                      <Sparkles size={17} />
                      More learning activity will appear as you use
                      assessments and learning plans.
                    </div>
                  </div>
                </section>
              </>
            )}

            {activeSection === "My Skills" && (
              <>
                <section className="dashboard-heading">
                  <div>
                    <div className="dashboard-eyebrow">
                      <TrendingUp size={14} /> SKILL DEVELOPMENT
                    </div>
                    <h1>My Skills</h1>
                    <p>
                      Review the skills saved in your student profile and
                      monitor your proficiency.
                    </p>
                  </div>
                  <button
                    className="refresh-button"
                    onClick={() => void loadSkills()}
                    disabled={skillsLoading}
                  >
                    <RefreshCw
                      size={16}
                      className={skillsLoading ? "spin-icon" : ""}
                    />
                    Refresh
                  </button>
                </section>

                <section className="stats-grid skills-stats">
                  <article className="stat-card">
                    <div className="stat-icon blue">
                      <TrendingUp size={21} />
                    </div>
                    <span className="stat-label">Total Skills</span>
                    <strong>{skills.length}</strong>
                    <small>Skills in your profile</small>
                  </article>
                  <article className="stat-card">
                    <div className="stat-icon purple">
                      <Activity size={21} />
                    </div>
                    <span className="stat-label">
                      Average Proficiency
                    </span>
                    <strong>{averageProficiency}%</strong>
                    <small>Current average</small>
                  </article>
                </section>

                <section className="panel all-skills-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Skill Portfolio</h2>
                      <p>Data retrieved from your Northstar profile</p>
                    </div>
                    <span className="skill-count-badge">
                      {skills.length} skills
                    </span>
                  </div>

                  {skillsLoading ? (
                    <div className="empty-state">
                      <RefreshCw size={22} className="spin-icon" />
                      <p>Loading your skills...</p>
                    </div>
                  ) : skillsError ? (
                    <div className="inline-error">
                      {skillsError}
                      <button onClick={() => void loadSkills()}>
                        Try again
                      </button>
                    </div>
                  ) : skills.length === 0 ? (
                    <div className="empty-state">
                      <BookOpen size={28} />
                      <h3>Your skill portfolio is empty</h3>
                      <p>
                        Skills you add to your profile will appear here.
                      </p>
                    </div>
                  ) : (
                    <div className="all-skills-list">
                      {skills.map((skill) => (
                        <article
                          className="all-skill-item"
                          key={skill.userSkillId}
                        >
                          <div className="all-skill-icon">
                            <Code2 size={20} />
                          </div>
                          <div className="all-skill-info">
                            <div className="skill-row-top">
                              <div>
                                <strong>{skill.skillName}</strong>
                                <span>{skill.category || "General"}</span>
                              </div>
                              <b>{skill.proficiency}%</b>
                            </div>
                            <div className="progress-track">
                              <div
                                className="progress-fill"
                                style={{
                                  width: `${skill.proficiency}%`
                                }}
                              />
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              </>
            )}

            {/* Document Library integration */}
            {activeSection === "Document Library" && (
              <DocumentLibrary />
            )}

            {/* Assessment integration */}
            {activeSection === "Assessments" && <Assessment />}

            {/* Upcoming modules */}
            {activeSection !== "Overview" &&
              activeSection !== "My Skills" &&
              activeSection !== "Document Library" &&
              activeSection !== "Assessments" && (
                <section className="coming-module">
                  <div className="coming-module-icon">
                    {activeSection === "Career Paths" && (
                      <BriefcaseBusiness size={34} />
                    )}
                    {activeSection === "Learning Plan" && (
                      <GraduationCap size={34} />
                    )}
                    {activeSection === "AI Tutor" && <Bot size={34} />}
                  </div>

                  <div className="dashboard-eyebrow">
                    <Sparkles size={14} /> NORTHSTAR DEVELOPMENT
                  </div>

                  <h1>{activeSection}</h1>

                  <p>
                    This module is planned for an upcoming development
                    phase. Your account and skill profile are ready for it.
                  </p>

                  <span className="coming-module-badge">
                    <Clock3 size={14} /> Coming in a future phase
                  </span>

                  <button
                    className="small-primary-button"
                    onClick={() => selectSection("Overview")}
                  >
                    Back to Overview <ArrowRight size={16} />
                  </button>
                </section>
              )}
          </div>

          <footer className="dashboard-footer">
            NORTHSTAR © 2026 | YOUR CAREER, YOUR JOURNEY
          </footer>
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <a className="brand" href="/" aria-label="Northstar home">
          <span className="brand-icon">
            <BrainCircuit size={25} />
          </span>
          <span>NORTHSTAR</span>
        </a>

        <div className="nav-right">
          <div className="nav-status">
            <span
              className={`status-dot ${
                apiStatus === "Connected" ? "online" : ""
              }`}
            />
            API: {apiStatus}
          </div>
          <button
            className="nav-login"
            onClick={() => openPage("login")}
          >
            Login
          </button>
        </div>
      </nav>

      <main className="hero">
        <section className="hero-content">
          <div className="eyebrow">
            <Sparkles size={15} /> AI-POWERED CAREER DEVELOPMENT
          </div>

          <h1>
            Discover Your Potential.
            <br />
            <span>Build Your Future.</span>
          </h1>

          <p className="hero-description">
            Your personal AI career companion. Discover your skills,
            measure your readiness, and follow a learning roadmap designed
            around your dream career.
          </p>

          <div className="hero-actions">
            <button
              className="primary-button"
              onClick={() => openPage("register")}
            >
              Get Started <ArrowRight size={18} />
            </button>

            <button
              className="secondary-button"
              onClick={() =>
                document
                  .getElementById("features")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Platform
            </button>
          </div>

          <div className="feature-grid" id="features">
            <article className="feature-card">
              <Target />
              <h3>Career Guidance</h3>
              <p>Discover your ideal career path.</p>
            </article>

            <article className="feature-card">
              <TrendingUp />
              <h3>Skill Analytics</h3>
              <p>Track your learning progress.</p>
            </article>

            <article className="feature-card">
              <BookOpen />
              <h3>Smart Learning</h3>
              <p>Get personalized study plans.</p>
            </article>

            <article className="feature-card">
              <Code2 />
              <h3>AI Practice</h3>
              <p>Improve through adaptive practice.</p>
            </article>
          </div>
        </section>

        <section
          className="hero-visual"
          aria-label="Northstar AI illustration"
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="center-circle">
            <BrainCircuit size={75} />
            <span>YOUR FUTURE</span>
          </div>

          <div className="floating-card card-top">
            <Sparkles size={19} />
            <div>
              <strong>AI Career Mentor</strong>
              <small>Ready to guide you</small>
            </div>
          </div>

          <div className="floating-card card-bottom">
            <TrendingUp size={20} />
            <div>
              <strong>Grow Every Day</strong>
              <small>Your journey starts here</small>
            </div>
          </div>
        </section>
      </main>

      <footer>
        NORTHSTAR © 2026 | AI CAREER LEARNING PLATFORM
      </footer>
    </div>
  );
}

export default App;
