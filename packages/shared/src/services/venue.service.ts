import { apiClient } from '../api/client';
import { API_ENDPOINTS } from '../api/endpoints';
import type { ApiResponse } from '../types/api.types';
import type { Venue, Sport, VenueSearchParams } from '../types/venue.types';

function unwrap<T>(response: ApiResponse<T> | T): T {
  if (response && typeof response === 'object' && 'data' in response) {
    return (response as ApiResponse<T>).data;
  }
  return response as T;
}

export const venueService = {
  async getAll(params?: VenueSearchParams, signal?: AbortSignal): Promise<Venue[]> {
    const response = await apiClient.get<ApiResponse<Venue[]> | Venue[]>(
      API_ENDPOINTS.GET_VENUES,
      { signal },
    );
    const venues = unwrap(response) ?? [];
    const activeVenues = venues.filter((venue) => venue.isActive);
    if (!params?.sportId) return activeVenues;
    return activeVenues.filter((venue) =>
      venue.sports.some((sport) =>
        sport.sportId === params.sportId &&
        sport.resources.some((resource) => resource.isActive),
      ),
    );
  },

  async getSports(signal?: AbortSignal): Promise<Sport[]> {
    const venues = await this.getAll(undefined, signal);
    const byId = new Map<string, Sport>();
    for (const venue of venues) {
      for (const sport of venue.sports) {
        if (!byId.has(sport.sportId)) {
          byId.set(sport.sportId, {
            id: sport.sportId,
            name: sport.sportName,
            image: venue.image,
          });
        }
      }
    }
    return [...byId.values()];
  },

  async getById(id: string, signal?: AbortSignal): Promise<Venue | null> {
    if (!id.trim()) return null;
    const response = await apiClient.get<ApiResponse<Venue> | Venue>(
      API_ENDPOINTS.GET_VENUE(id),
      { signal },
    );
    const venue = unwrap(response);
    return venue?.isActive ? venue : null;
  },
};
