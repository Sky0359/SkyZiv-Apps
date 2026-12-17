export interface PlayerProfile {
  id: string;
  firstName: string;
  lastName: string;
  nickName?: string | null;
  phoneNumber: string;
  dateOfBirth?: string | null;
  age?: number;
  gender?: string;
  email?: string | null;
  city?: string | null;
  profileImage?: string | null;
  isProfileComplete: boolean;
}

export interface CreatePlayerProfileRequest {
  firstName: string;
  lastName: string;
  nickName?: string | null;
  /** ISO date: YYYY-MM-DD. */
  dateOfBirth?: string | null;
  genderId: string;
  email: string;
  profileImageGuidId?: string | null;
}

export interface CreatePlayerProfileResponse {
  success: boolean;
  message?: string;
  playerProfileId: string;
}

export interface Gender {
  id: string;
  name: string;
}
