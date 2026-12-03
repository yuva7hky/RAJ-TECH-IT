export type GuideCategory =
  | 'Domains & DNS'
  | 'Hosting & Deployment'
  | 'SEO & AdSense'
  | 'Freelancing';

export interface GuideCodeBlock {
  title: string;
  language?: string;
  code: string;
}

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeBlock?: GuideCodeBlock;
  tip?: string;
}

export interface GuideArticle {
  id: string;
  order: number;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: GuideCategory;
  excerpt: string;
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  keyTakeaways: string[];
  sections: GuideSection[];
}
