import type { ComponentPropsWithoutRef } from 'react';
import type { ExtraProps } from 'react-markdown';
import { useTranslations } from 'next-intl';

import {
  IconExternalLinkFilled,
  IconBrandGithubFilled,
  IconBrandLinkedinFilled,
  IconBrandYoutubeFilled,
  IconBrandInstagramFilled,
  IconBrandXFilled,
  IconBrandFacebookFilled,
  IconBrandDiscordFilled,
} from '@tabler/icons-react';

type PostLinkProps = ComponentPropsWithoutRef<'a'> & ExtraProps;

const iconProps = {
  stroke: 2,
  className: 'ml-1 inline-block size-[1em] align-[-0.12em]',
  'aria-hidden': true,
} as const;

const linkIcons = {
  'github.com': <IconBrandGithubFilled {...iconProps} />,
  'linkedin.com': <IconBrandLinkedinFilled {...iconProps} />,
  'youtube.com': <IconBrandYoutubeFilled {...iconProps} />,
  'youtu.be': <IconBrandYoutubeFilled {...iconProps} />,
  'instagram.com': <IconBrandInstagramFilled {...iconProps} />,
  'x.com': <IconBrandXFilled {...iconProps} />,
  'twitter.com': <IconBrandXFilled {...iconProps} />,
  'facebook.com': <IconBrandFacebookFilled {...iconProps} />,
  'discord.com': <IconBrandDiscordFilled {...iconProps} />,
  'discord.gg': <IconBrandDiscordFilled {...iconProps} />,
};

function getLinkIcon(hostname: string) {
  const match = Object.entries(linkIcons).find(
    ([domain]) => hostname === domain || hostname.endsWith(`.${domain}`),
  );

  return match?.[1] ?? <IconExternalLinkFilled {...iconProps} />;
}

function getWebUrl(href: string) {
  try {
    const url = new URL(href, 'https://gabron.dev');

    return url.protocol === 'https:' || url.protocol === 'http:' ? url : null;
  } catch {
    return null;
  }
}

export default function PostLink({ href, children, node, ...props }: PostLinkProps) {
  const t = useTranslations('Post');

  if (!href) {
    return <span>{children}</span>;
  }

  const isFootnote =
    node?.properties.dataFootnoteRef !== undefined ||
    node?.properties.dataFootnoteBackref !== undefined;

  const url = getWebUrl(href);

  if (href.startsWith('#') || isFootnote || !url) {
    return (
      <a {...props} href={href}>
        {children}
      </a>
    );
  }

  return (
    <a {...props} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      {getLinkIcon(url.hostname)}
      <span className="sr-only"> ({t('opensInNewTab')})</span>
    </a>
  );
}
