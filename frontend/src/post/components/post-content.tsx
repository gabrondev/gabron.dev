import 'server-only';

import { MarkdownAsync } from 'react-markdown';
import rehypeShiki, { type RehypeShikiOptions } from '@shikijs/rehype';
import remarkGfm from 'remark-gfm';
import { useTranslations } from 'next-intl';
import PostLink from './post-link';
import './post-content.css';
import PostCodeBlock from './post-code-block';
import type { PostHeadingResponse } from '../model/post-response';
import remarkPostHeadingIds from '../markdown/remark-post-heading-ids';
import { PostImageSource } from '../model/post-image';
import PostImage from './post-image';

interface PostContentProps {
  content: string;
  headings: readonly PostHeadingResponse[];
  images: readonly PostImageSource[];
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

export default function PostContent({ content, headings, images }: PostContentProps) {
  const t = useTranslations('Post');

  return (
    <div className="post-content">
      <MarkdownAsync
        remarkPlugins={[remarkGfm, [remarkPostHeadingIds, headings]]}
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
          img: ({ src, alt, title }) => {
            const image = images.find((image) => image.src === src);

            if (!image) {
              throw new Error('Missing post image metadata.');
            }

            return <PostImage image={image} alt={alt ?? ''} title={title} />;
          },
        }}
        skipHtml
      >
        {content}
      </MarkdownAsync>
    </div>
  );
}
