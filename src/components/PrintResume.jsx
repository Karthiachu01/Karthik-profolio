import { PROFILE } from '../data/portfolioData';

export default function PrintResume() {
  return (
    <div id="resume-doc" aria-hidden="true">
      <div className="r-name">{PROFILE.name}</div>
      <div className="r-role">{PROFILE.resumeRole}</div>
      <div className="r-contact">
        <span>Phone: {PROFILE.phoneDisplay}</span>
        <span>Email: {PROFILE.email}</span>
        <span>Location: {PROFILE.resumeLocation}</span>
        <span>LinkedIn: {PROFILE.linkedinLabel}</span>
      </div>

      <div className="r-section">Career Objective</div>
      <p>
        A driven Computer Science graduate seeking to leverage hands-on expertise in Python Full Stack Development, RPA,
        and cloud technologies within a forward-thinking organization.
      </p>

      <div className="r-section">Skills</div>
      <p>
        Python, JavaScript, PHP, HTML5, CSS3, React.js, Bootstrap, Node.js, REST APIs, MySQL, Firebase, Cloud
        Firestore, NumPy, Pandas, Matplotlib, Seaborn, VS Code, PyCharm, GitHub, hPanel, cPanel, AI Development
        Tools (ChatGPT, Claude AI, Google Gemini, GitHub Copilot)
      </p>

      <div className="r-section">Work Experience</div>
      <div className="r-job-head">
        <span>Software Developer — Techvolt Software Pvt. Ltd.</span>
        <span>Internship</span>
      </div>
      <div className="r-job-sub">Python Full Stack Developer</div>
      <ul>
        <li>Developed and maintained web-based applications using Python as the primary backend language.</li>
        <li>Engineered backend features handling database operations and server-side logic for production-grade systems.</li>
        <li>Collaborated with cross-functional team members to design, build, and ship project features.</li>
        <li>Debugged and optimized code, achieving measurable improvements in application performance.</li>
      </ul>

      <div className="r-section">Projects</div>
      <div className="r-proj-title">Grocery Store Inventory &amp; Employee Tracking System</div>
      <div className="r-proj-stack">Python, HTML, CSS, JavaScript, Bootstrap, MySQL</div>
      <p>
        Offline Grocery Store Management Web Application with modules for Admin, Employee Management, Inventory,
        Billing, and Analytics.
      </p>

      <div className="r-proj-title">EduNexus — Academic Performance &amp; Attendance Management</div>
      <div className="r-proj-stack">HTML5, CSS3, JavaScript, Firebase, Firestore</div>
      <p>Cloud-based Academic Management System with Firebase Authentication and Cloud Firestore.</p>

      <div className="r-proj-title">Responsive Dynamic Frontend Web Application</div>
      <div className="r-proj-stack">HTML, CSS, JavaScript, Bootstrap</div>
      <p>Fully responsive dynamic website built with modern UI/UX principles ensuring cross-device compatibility.</p>

      <div className="r-section">Education</div>
      <div className="r-edu">
        <div className="r-edu-degree">B.E. — Computer Science &amp; Engineering</div>
        <div className="r-edu-school">Arunachala Hitech Engineering College, Marthandam (Anna University, Chennai)</div>
      </div>
      <div className="r-edu">
        <div className="r-edu-degree">Higher Secondary — Computer Science Stream</div>
        <div className="r-edu-school">Government Higher Secondary School, Palukal</div>
      </div>
      <div className="r-edu">
        <div className="r-edu-degree">SSLC</div>
        <div className="r-edu-school">Government Higher Secondary School, Palukal</div>
      </div>

      <div className="r-section">Certifications</div>
      <ul>
        <li>Diploma of Completion — Robotic Process Automation (UiPath / Naan Mudhalvan)</li>
        <li>AWS Solutions Architecture Virtual Experience (Amazon Web Services / Forage)</li>
        <li>TCS Career Edge — Young Professional (TCS)</li>
        <li>GUVI–HCL Workshop on Full Stack Development (GUVI)</li>
        <li>Full Stack Development Course (NoviTech R&amp;D Pvt. Ltd.)</li>
      </ul>

      <div className="r-section">Strengths</div>
      <p>Quick Learner, Adaptable, Problem Solver, Team Player, Communication</p>
    </div>
  );
}
