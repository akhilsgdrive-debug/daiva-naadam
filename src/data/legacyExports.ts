import { content } from './content';
import type { ContentType } from '../types';

export const sampleContent = content;
export const collectionByType: Record<ContentType, string> = {
  deity: 'deities',
  stotram: 'stotrams',
  mantra: 'mantras',
  song: 'songs',
  temple: 'temples',
  festival: 'festivals',
  article: 'articles',
};
