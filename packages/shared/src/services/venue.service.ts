import { apiClient } from '../api/client';
import { API_ENDPOINTS } from '../api/endpoints';
import type {
  Venue,
  Sport,
  VenueSearchParams,
} from '../types/venue.types';

// TEMPORARY DUMMY DATA
// Replace this section with API calls when backend is ready.

const sports: Sport[] = [
  {
    id: 'sport-football',
    name: 'Football',
    image: 'https://example.com/football.jpg',
  },
  {
    id: 'sport-cricket',
    name: 'Cricket',
    image: 'https://example.com/cricket.jpg',
  },
  {
    id: 'sport-futsal',
    name: 'Futsal',
    image: 'https://example.com/futsal.jpg',
  },
  {
    id: 'sport-badminton',
    name: 'Badminton',
    image: 'https://example.com/badminton.jpg',
  },
];

const venues: Venue[] = [
  {
    id: 'venue-001',
    name: 'Greenfield Sports Arena',
    image: 'https://example.com/greenfield.jpg',
    rating: 4.8,
    reviewCount: 120,
    location: 'Andheri West, Mumbai',
    isActive: true,
    amenities: ['Floodlights', 'Parking', 'Changing Room'],
    sports: [
      {
        sportId: 'sport-football',
        sportName: 'Football',
        resources: [
          {
            id: 'ground-001',
            name: 'Ground 1',
            pricePerHour: 800,
            slotDurationMinutes: 60,
            isActive: true,
          },
        ],
      },
      {
        sportId: 'sport-cricket',
        sportName: 'Cricket',
        resources: [
          {
            id: 'ground-001',
            name: 'Ground 1',
            pricePerHour: 1500,
            slotDurationMinutes: 120,
            isActive: true,
          },
        ],
      },
      {
        sportId: 'sport-futsal',
        sportName: 'Futsal',
        resources: [
          {
            id: 'ground-001',
            name: 'Ground 1',
            pricePerHour: 1000,
            slotDurationMinutes: 60,
            isActive: true,
          },
        ],
      },
    ],
  },
  {
    id: 'venue-002',
    name: 'Champions Sports Complex',
    image: 'https://example.com/champions.jpg',
    rating: 4.6,
    reviewCount: 85,
    location: 'Powai, Mumbai',
    isActive: true,
    amenities: ['Parking', 'Washroom', 'Drinking Water'],
    sports: [
      {
        sportId: 'sport-football',
        sportName: 'Football',
        resources: [
          {
            id: 'football-ground-001',
            name: 'Football Ground',
            pricePerHour: 900,
            slotDurationMinutes: 60,
            isActive: true,
          },
        ],
      },
      {
        sportId: 'sport-cricket',
        sportName: 'Cricket',
        resources: [
          {
            id: 'cricket-ground-001',
            name: 'Cricket Ground',
            pricePerHour: 1200,
            slotDurationMinutes: 120,
            isActive: true,
          },
        ],
      },
    ],
  },
];

export const venueService = {
  getSports: async (): Promise<Sport[]> => {
    return sports;
  },

  getAll: async (params?: VenueSearchParams): Promise<Venue[]> => {
    const activeVenues = venues.filter(venue => venue.isActive);

    if (!params?.sportId) {
      return activeVenues;
    }

    return activeVenues.filter(venue =>
      venue.sports.some(sport =>
        sport.sportId === params.sportId &&
        sport.resources.some(resource => resource.isActive)
      )
    );
  },

  getById: async (id: string): Promise<Venue | null> => {
    return venues.find(
      venue => venue.id === id && venue.isActive
    ) ?? null;
  },
};