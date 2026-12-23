import emailLogo from '../assets/email-logo.jpg'
import githubLogo from '../assets/github-logo.jpg'
import linkedinLogo from '../assets/linkedin-logo.jpg'

export default function Header() {
  return (
    <header className="site-header">
      <div className="identity">
        <h1>Alyssa Locke</h1>
        <nav className="social-links" aria-label="Social profiles">
          <a
            href="https://www.linkedin.com/in/alyssa-locke-323838335/"
            aria-label="LinkedIn profile"
          >
            <img src={linkedinLogo} alt="LinkedIn Logo" />
          </a>
          <a href="https://github.com/alyssloc/" aria-label="GitHub profile">
            <img src={githubLogo} alt="Github Logo" />
          </a>
          <a
            className="email-link"
            href="mailto:alyssloc@umich.edu"
            aria-label="Email Alyssa"
          >
            <img src={emailLogo} alt="Mail Icon" />
          </a>
        </nav>
      </div>
      <p className="intro">
        Hi there! I'm a Computer Science student at the University of Michigan 
        interested in computer architecture, computer systems, and security. Outside of class
        I'm an Intro Programming TA, and Managing Online Editor at the Michigan Daily.

      </p>
    </header>
  )
}