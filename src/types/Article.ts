export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  author: string;
  category: string;
  publishedAt: string;
  status: 'draft' | 'published';
  tags: string[];
}

export interface ArticleFormData {
  title: string;
  summary: string;
  content: string;
  image: string;
  author: string;
  category: string;
  tags: string[];
  status: 'draft' | 'published';
}