export interface Destination {
  id: number;
  country: string;
  place: string;
  image: string;
  rating: number;
  reviews: number;
  price: number;
  category: 'beach' | 'mountain' | 'city' | 'historical';
}
