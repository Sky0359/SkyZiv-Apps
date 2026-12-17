import { apiClient } from '../api/client';

import type {
  PlayerProfile,
  CreatePlayerProfileRequest,
  CreatePlayerProfileResponse,
  Gender,
} from '../types/profile.types';

import type { ApiResponse } from '../types/api.types';
import { API_ENDPOINTS } from '../api/endpoints'; 
export const profileService = {
  getMyProfile: async () => {
    const response = await apiClient.get<ApiResponse<PlayerProfile>>(
      API_ENDPOINTS.GET_MY_PROFILE,
    );

    return response;
  },

  createProfile: async (payload: CreatePlayerProfileRequest) => {
    const response = await apiClient.post<ApiResponse<CreatePlayerProfileResponse>>(
      API_ENDPOINTS.CREATE_PROFILE,
      payload,
    );

    return response;
  },

  getGenders: async () => {
    const response = await apiClient.get<ApiResponse<Gender[]>>(
      API_ENDPOINTS.GET_GENDERS,
    );

    return response;
  },
};