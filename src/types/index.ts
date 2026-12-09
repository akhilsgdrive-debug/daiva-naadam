export type Language = 'te' | 'en';
export type ContentType = 'deity' | 'stotram' | 'mantra' | 'song' | 'temple' | 'festival' | 'article';

export interface ContentItem {
  id: string;
  slug: string;
  type: ContentType;
  titleTe: string;
  titleEn: string;
  descriptionTe: string;
  descriptionEn: string;
  category: string;
  icon?: string;
  image?: string;
  tags: string[];
  featured?: boolean;
  audioUrl?: string;
  contentTe?: string;
  contentEn?: string;
  source?: string;
  location?: string;
  officialUrl?: string;
  dateLabel?: string;
  status?: 'draft' | 'published';
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  language: Language;
  createdAt?: unknown;
  updatedAt?: unknown;
}
