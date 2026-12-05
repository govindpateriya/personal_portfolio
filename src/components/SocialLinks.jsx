import { GithubIcon, LinkedinIcon } from './icons';
import { socials } from '../data/portfolio';
import { iconBtn } from '../lib/styles';

const ICONS = { github: GithubIcon, linkedin: LinkedinIcon };

export const SocialLinks = ({ className = '' }) => (
  <ul className={`flex items-center gap-2 ${className}`}>
    {socials.map((social) => {
      const Icon = ICONS[social.icon];
      return (
        <li key={social.name}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.name} (opens in a new tab)`}
            title={social.name}
            className={iconBtn}
          >
            <Icon className="h-4 w-4" />
          </a>
        </li>
      );
    })}
  </ul>
);
