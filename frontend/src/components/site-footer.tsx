import { IconBrandGithub, IconBrandLinkedin } from '@tabler/icons-react';

export default function SiteFooter() {
  return (
    <footer className="viewport-aligned border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-6 py-6 text-sm text-muted-foreground">
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/gabrondev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="transition-colors hover:text-foreground"
          >
            <IconBrandGithub size={22} stroke={1.75} aria-hidden="true" />
          </a>

          <a
            href="https://www.linkedin.com/in/gabrondev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="transition-colors hover:text-foreground"
          >
            <IconBrandLinkedin size={22} stroke={1.75} aria-hidden="true" />
          </a>
        </div>

        <span>© {new Date().getFullYear()} Gabriel Almeida</span>
      </div>
    </footer>
  );
}
