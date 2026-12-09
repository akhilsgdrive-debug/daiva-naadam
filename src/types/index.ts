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
  tags: string[];
  icon?: string;
  image?: string;
  featured?: boolean;
  audioUrl?: string;
  contentTe?: string;
  contentEn?: string;
  source?: string;
  location?: string;
  officialUrl?: string;
  dateLabel?: string;
  status?: 'sample' | 'verified';
}

export interface AssistantEntry {
  id: string;
  keywords: string[];
  answerTe: string;
  answerEn: string;
  links: { labelTe: string; labelEn: string; to: string }[];
}
