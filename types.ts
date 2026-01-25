
export interface Category {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  intro?: string;
  groups?: ProductGroup[];
}

export interface ProductGroup {
  title: string;
  blurb: string;
  image: string;
  cta?: string;
}

export interface SearchResult {
  title: string;
  excerpt: string;
  href: string;
}

export interface SiteInfo {
  phone: string;
  phone2: string;
  address: string;
  openingHours: string;
  openingNote: string;
  paymentNote: string;
  pickupNote: string;
  email: string;
}
