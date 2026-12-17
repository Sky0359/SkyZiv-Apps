import { apiClient } from '../api/client';
import { API_ENDPOINTS } from '../api/endpoints';
import type { ApiResponse } from '../types/api.types';
import type {
  CreatePlayerProfileRequest,
  CreatePlayerProfileResponse,
  Gender,
  PlayerProfile,
} from '../types/profile.types';

export const profileService = {
  getMyProfile: (signal?: AbortSignal) =>
    apiClient.get<ApiResponse<PlayerProfile>>(
      API_ENDPOINTS.GET_MY_PROFILE,
      { signal },
    ),

  createProfile: (payload: CreatePlayerProfileRequest, signal?: AbortSignal) =>
    apiClient.post<ApiResponse<CreatePlayerProfileResponse>>(
      API_ENDPOINTS.CREATE_PROFILE,
      payload,
      { signal },
    ),

  getGenders: (signal?: AbortSignal) =>
    apiClient.get<ApiResponse<Gender[]>>(
      API_ENDPOINTS.GET_GENDERS,
      { signal },
    ),
};
