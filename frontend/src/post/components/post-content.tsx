import 'server-only';

import { MarkdownAsync } from 'react-markdown';
import rehypeShiki, { type RehypeShikiOptions } from '@shikijs/rehype';
import remarkGfm from 'remark-gfm';
import { useTranslations } from 'next-intl';

import PostLink from './post-link';

import './post-content.css';
import PostCodeBlock from './post-code-block';

interface PostContentProps {
  content: string;
}

const shikiOptions: RehypeShikiOptions = {
  themes: {
    light: 'github-light',
    dark: 'github-dark',
  },
  defaultColor: false,
  defaultLanguage: 'text',
  fallbackLanguage: 'text',
  transformers: [
    {
      name: 'code-language',
      pre(node) {
        node.properties.dataLanguage = this.options.lang;
      },
    },
  ],
};

export default function PostContent({ content }: PostContentProps) {
  const t = useTranslations('Post');

  return (
    <div className="post-content">
      <MarkdownAsync
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypeShiki, shikiOptions]]}
        components={{
          a: PostLink,
          pre: ({ node, ...props }) => {
            const language = node?.properties.dataLanguage;

            return (
              <PostCodeBlock language={typeof language === 'string' ? language : 'text'}>
                <pre {...props} tabIndex={0} />
              </PostCodeBlock>
            );
          },
          table: ({ children }) => (
            <div
              className="table-scroll"
              role="region"
              aria-label={t('scrollableTable')}
              tabIndex={0}
            >
              <table>{children}</table>
            </div>
          ),
        }}
        skipHtml
        disallowedElements={['img']}
      >
        {content}
      </MarkdownAsync>
    </div>
  );
}
