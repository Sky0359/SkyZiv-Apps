import { apiClient } from '../api/client';
import type { ApiResponse } from '../types/api.types';
import type {
  SendOtpRequest,
  SendOtpResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
  Country
} from '../types/auth.types';
import { API_ENDPOINTS } from '../api/endpoints';

export const authService = {
  sendOtp: (payload: SendOtpRequest) =>
    apiClient.post<SendOtpResponse>(
      API_ENDPOINTS.SEND_PLAYER_OTP,
      payload,
    ),

verifyOtp: (payload: VerifyOtpRequest) =>
  apiClient.post<ApiResponse<VerifyOtpResponse>>(
    API_ENDPOINTS.VERIFY_OTP,
    payload
  ),
  
  getCountries: () =>
    apiClient.get<ApiResponse<Country[]>>(
      API_ENDPOINTS.GET_COUNTRIES,
    ),
};