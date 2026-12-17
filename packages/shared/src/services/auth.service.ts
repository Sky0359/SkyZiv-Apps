import { apiClient } from '../api/client';
import { API_ENDPOINTS } from '../api/endpoints';
import type { ApiResponse } from '../types/api.types';
import type {
  Country,
  SendOtpRequest,
  SendOtpResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
} from '../types/auth.types';

export const authService = {
  sendOtp: (payload: SendOtpRequest, signal?: AbortSignal) =>
    apiClient.post<SendOtpResponse>(
      API_ENDPOINTS.SEND_PLAYER_OTP,
      payload,
      { signal, authenticated: false },
    ),

  verifyOtp: (payload: VerifyOtpRequest, signal?: AbortSignal) =>
    apiClient.post<ApiResponse<VerifyOtpResponse>>(
      API_ENDPOINTS.VERIFY_OTP,
      payload,
      { signal, authenticated: false },
    ),

  getCountries: (signal?: AbortSignal) =>
    apiClient.get<ApiResponse<Country[]>>(
      API_ENDPOINTS.GET_COUNTRIES,
      { signal, authenticated: false },
    ),
};
