import type { Root } from 'mdast';
import { SKIP, visit } from 'unist-util-visit';

import type { PostHeadingResponse } from '../model/post-response';

export default function remarkPostHeadingIds(headings: readonly PostHeadingResponse[]) {
  return (tree: Root) => {
    let index = 0;

    visit(tree, (node) => {
      if (node.type === 'footnoteDefinition') {
        return SKIP;
      }

      if (node.type !== 'heading') {
        return;
      }

      const heading = headings[index++];

      if (!heading) {
        return;
      }

      node.data ??= {};
      node.data.hProperties = {
        ...node.data.hProperties,
        id: heading.id,
      };
    });
  };
}
