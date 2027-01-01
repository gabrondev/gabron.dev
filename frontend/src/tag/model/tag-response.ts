import { Locale } from '@/i18n/locale';
import { PostListItemResponse } from '@/post/model/post-response';

export interface TagReferenceResponse {
  id: string;
  name: string;
  slug: string;
  alternates: Record<Locale, string>;
}

export interface PublicTagListItemResponse extends TagReferenceResponse {
  publishedPostCount: number;
}

export interface PublicTagDetailsResponse extends TagReferenceResponse {
  posts: PostListItemResponse[];
}
