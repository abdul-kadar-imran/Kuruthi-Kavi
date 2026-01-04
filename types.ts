
export interface Poem {
  id: string;
  title: string;
  content: string;
  language: 'tamil' | 'english';
}

export interface Book {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  description: string;
  poems: Poem[];
}

export type Theme = 'light' | 'dark';

export interface NavItem {
  label: string;
  path: string;
}
