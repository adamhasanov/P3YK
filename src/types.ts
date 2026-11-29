export interface NewsItem {
  id: string;
  category: 'Environment' | 'Tech' | 'Market' | 'Health';
  headline: string;
  source: string;
  time: string;
  image: string;
  body: string[];
}

export interface Animal {
  id: string;
  name: string;
  tag: string;
  species: 'Cattle' | 'Sheep' | 'Goat' | 'Poultry';
  breed: string;
  age: string;
  status: 'Healthy' | 'Monitoring' | 'Attention';
  history: string[];
}

export interface Vet {
  id: string;
  name: string;
  specialty: string;
  distance: string;
  rating: number;
  available: boolean;
  phone: string;
}

export interface MarketListing {
  id: string;
  title: string;
  category: string;
  price: string;
  location: string;
  image: string;
}

export interface OutbreakAlert {
  id: string;
  region: string;
  disease: string;
  severity: 'Low' | 'Medium' | 'High';
  affected: number;
  reportedAt: string;
}

export interface AudioBulletin {
  id: string;
  title: string;
  source: string;
  duration: string;
}
