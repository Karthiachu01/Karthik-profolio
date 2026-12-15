import { PROFILE } from '../data/portfolioData';
import { WhatsAppIcon, LinkedInIcon, GitHubIcon, GmailIcon } from './Icons';

export default function SocialRail() {
  return (
    <aside className="social-rail" aria-label="Social links">
      <a
        href={PROFILE.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="rail-btn whatsapp"
        aria-label="WhatsApp"
      >
        <WhatsAppIcon />
        <span className="rail-tip">WhatsApp</span>
      </a>

      <a
        href={PROFILE.linkedinHref}
        target="_blank"
        rel="noopener noreferrer"
        className="rail-btn linkedin"
        aria-label="LinkedIn"
      >
        <LinkedInIcon variant="square" />
        <span className="rail-tip">LinkedIn</span>
      </a>

      <a
        href={PROFILE.githubHref}
        target="_blank"
        rel="noopener noreferrer"
        className="rail-btn github"
        aria-label="GitHub"
      >
        <GitHubIcon />
        <span className="rail-tip">GitHub</span>
      </a>

      <a
        href={PROFILE.gmailComposeHref}
        target="_blank"
        rel="noopener noreferrer"
        className="rail-btn gmail"
        aria-label="Gmail"
      >
        <GmailIcon />
        <span className="rail-tip">Gmail</span>
      </a>
    </aside>
  );
}
