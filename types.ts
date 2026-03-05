
export interface ContentItem {
  id: string;
  title: string;
  category: string;
  points: string[];
  iconType: 'health' | 'economy' | 'social' | 'growth' | 'competition' | 'job';
}

export interface AppTheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  text: string;
  background: string;
}

export interface SlideData {
  id: string;
  mainTitle: string;
  subTitle: string;
  sectionTitle: string;
  backgroundImage: string;
  logo?: string;
  theme: AppTheme;
  items: ContentItem[];
}
