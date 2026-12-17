export const API_ENDPOINTS = {
  SEND_PLAYER_OTP: '/api/auth/send-player-otp',
  VERIFY_OTP: '/api/auth/verify-otp',
  GET_COUNTRIES: '/api/auth/countries',
  GET_MY_PROFILE: '/api/players/profile',
  CREATE_PROFILE: '/api/players/user-profile',
  GET_GENDERS: '/api/master/genders',
  GET_VENUES: '/api/venues',
  GET_VENUE: (id: string) => `/api/venues/${encodeURIComponent(id)}`,
  UPLOAD_PROFILE_IMAGE: '/api/media/profile/image',
} as const;