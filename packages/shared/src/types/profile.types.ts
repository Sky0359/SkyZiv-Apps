export interface PlayerProfile {
  id: string;
  firstName: string;
  lastName: string;
  nickName?: string | null;
  phoneNumber: string;
  dateOfBirth?: string;
  age?: number;
  gender?: string;
  email?: string;
  city?: string;
  profileImage?: string;
  isProfileComplete: boolean;
}

export interface CreatePlayerProfileRequest {
  firstName: string;
  lastName: string;
  nickName?: string | null;
  dateOfBirth?: string | null;
  genderId: string;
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

export interface CreatePlayerProfileRequest {
  firstName: string;
  lastName: string;
  nickName?: string | null;
  dateOfBirth?: string | null;
  genderId: string;
  profileImageGuidId?: string | null;
}
