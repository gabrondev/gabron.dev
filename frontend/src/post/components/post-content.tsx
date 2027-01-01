import 'server-only';

import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import PostLink from './post-link';

interface PostContentProps {
  content: string;
}

export default function PostContent({ content }: PostContentProps) {
  return (
    <div className="post-content">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: PostLink,
        }}
        skipHtml
        disallowedElements={['img']}
      >
        {content}
      </Markdown>
    </div>
  );
}
