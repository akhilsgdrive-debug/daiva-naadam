export type Language = 'te' | 'en';
export type ContentType = 'deity' | 'stotram' | 'mantra' | 'song' | 'temple' | 'festival' | 'article';
export type PublicationStatus = 'draft' | 'published';

export interface ContentItem {
  id: string;
  slug: string;
  type: ContentType;
  titleTe: string;
  titleEn: string;
  descriptionTe: string;
  descriptionEn: string;
  category: string;
  tags: string[];
  featured?: boolean;
  image?: string;
  audioUrl?: string;
  artist?: string;
  contentTe?: string;
  contentEn?: string;
  transliteration?: string;
  source?: string;
  location?: string;
  officialUrl?: string;
  dateBasis?: string;
  publicationStatus?: PublicationStatus;
  author?: string;
  seoTitle?: string;
  seoDescription?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  language: Language;
  createdAt?: unknown;
  updatedAt?: unknown;
}
