
import type { Venue } from '../types/venue.types';

export function getVenuePriceRange(
  venue: Venue,
  sportId?: string,
) {
  const prices = venue.sports
    .filter(sport => !sportId || sport.sportId === sportId)
    .flatMap(sport =>
      sport.resources
        .filter(resource => resource.isActive)
        .map(resource => resource.pricePerHour)
    );

  if (!prices.length) return null;

  return {
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
  };
}

export function formatVenuePrice(
  minPrice: number,
  maxPrice: number,
) {
  if (minPrice === maxPrice) {
    return `₹${minPrice}/hour`;
  }

  return `₹${minPrice} - ₹${maxPrice}/hour`;
}
