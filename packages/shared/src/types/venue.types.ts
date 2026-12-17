
export interface Sport {
  id: string;
  name: string;
  image: string;
}

export interface VenueResource {
  id: string;
  name: string;
  pricePerHour: number;
  slotDurationMinutes: number;
  isActive: boolean;
}

export interface VenueSport {
  sportId: string;
  sportName: string;
  resources: VenueResource[];
}

export interface Venue {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  location: string;
  sports: VenueSport[];
  amenities: string[];
  isActive: boolean;
}

export interface VenueSearchParams {
  sportId?: string;
}
