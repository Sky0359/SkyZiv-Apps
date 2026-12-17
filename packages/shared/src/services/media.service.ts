import { apiClient } from '../api/client';
import { API_ENDPOINTS } from '../api/endpoints';

import type { ApiResponse } from '../types/api.types';
import type { UploadProfileImageResponse } from '../types/media.types';

export const mediaService = {
  uploadProfileImage: (formData: FormData, signal?: AbortSignal) =>
    apiClient.post<ApiResponse<UploadProfileImageResponse>>(
      API_ENDPOINTS.UPLOAD_PROFILE_IMAGE,
      formData,
      { signal },
    ),
};
