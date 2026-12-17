import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Keyboard,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';

import { DatePicker,  profileService, CreatePlayerProfileRequest, mediaService, colors } from '@skyziv/shared';


interface Gender {
  id: string;
  name: string;
}

const COLORS = {
  primary: colors.primary,
  primaryDark: colors.primaryDark,
  background: colors.background,
  surface: colors.surface,
  mint: colors.surfaceMint,
  text: colors.text,
  secondary: colors.textSecondary,
  border: colors.border,
  error: colors.error,
};

type FormErrors = Partial<
  Record<'firstName' | 'lastName' | 'email' | 'gender' | 'dateOfBirth' | 'general', string>
>;

export default function ProfileScreen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [nickName, setNickName] = useState('');
  const [email, setEmail] = useState('');
  // Shared DatePicker stores the date as YYYY-MM-DD.
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [genders, setGenders] = useState<Gender[]>([]);
  const [selectedGenderId, setSelectedGenderId] = useState('');
  const [genderLoading, setGenderLoading] = useState(true);
  const [genderError, setGenderError] = useState('');
  const [image, setImage] = useState<ImagePicker.ImagePickerAsset | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);
  const [uploadedMediaGuidId, setUploadedMediaGuidId] =  useState<string | null>(null);
  const loadGenders = useCallback(async () => {
    try {
      setGenderLoading(true);
      setGenderError('');

      const response = await profileService.getGenders();

      // apiClient returns the API envelope: { data: [...], success, ... }.
      setGenders(response.data ?? []);
    } catch (error) {
      console.error('Failed to load genders:', error);
      setGenderError('Unable to load gender options. Please try again.');
      setGenders([]);
    } finally {
      setGenderLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadGenders();
  }, [loadGenders]);

  const selectProfileImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission required',
          'Please allow photo library access to select a profile image.',
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        setImage(result.assets[0]);
        setUploadedMediaGuidId(null);
      }
    } catch (error) {
      console.error('Unable to select profile image:', error);
      Alert.alert('Error', 'Unable to select image.');
    }
  };

  const updateField = (
    field: keyof FormErrors,
    value: string,
    setter: (value: string) => void,
  ) => {
    setter(value);
    setErrors((previous) => ({ ...previous, [field]: undefined, general: undefined }));
  };

  const validateForm = () => {
    const nextErrors: FormErrors = {};

    if (!firstName.trim()) {
      nextErrors.firstName = 'Please enter your first name.';
    } else if (firstName.trim().length < 2) {
      nextErrors.firstName = 'First name must contain at least 2 characters.';
    }

    if (!lastName.trim()) {
      nextErrors.lastName = 'Please enter your last name.';
    } else if (lastName.trim().length < 2) {
      nextErrors.lastName = 'Last name must contain at least 2 characters.';
    }

    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!selectedGenderId) {
      nextErrors.gender = 'Please select your gender.';
    }

 if (dateOfBirth) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateOfBirth);

  if (!match) {
    nextErrors.dateOfBirth = 'Please select a valid date of birth.';
  } else {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    const selectedDate = new Date(year, month - 1, day);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const isValid =
      selectedDate.getFullYear() === year &&
      selectedDate.getMonth() === month - 1 &&
      selectedDate.getDate() === day;

    if (!isValid || selectedDate > today) {
      nextErrors.dateOfBirth = 'Please select a valid date of birth.';
    }
  }
}
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  
const handleSaveProfile = async () => {
  Keyboard.dismiss();

  if (!validateForm()) return;

  try {
    setSaving(true);
    setErrors({});

    let profileImageGuidId = uploadedMediaGuidId;

    // Step 1: Upload profile image if selected.
    // Avoid uploading again if it was already uploaded successfully.
    if (image && !profileImageGuidId) {
      profileImageGuidId = await uploadProfileImage(image);

      setUploadedMediaGuidId(profileImageGuidId);
    }

    // Step 2: Prepare profile request.
    const payload: CreatePlayerProfileRequest = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      nickName: nickName.trim() || null,
      dateOfBirth: dateOfBirth || null,
      genderId: selectedGenderId,
      email: email.trim(),
      profileImageGuidId: profileImageGuidId || null,
    };

    // Step 3: Save profile details.
    const response = await profileService.createProfile(payload);

    if (response.success === false) {
      throw new Error(
        response.message || 'Profile could not be saved.',
      );
    }

    // Step 4: Navigate after successful profile creation.
    Alert.alert(
      'Success',
      'Your profile has been saved successfully.',
    );

    router.replace('/(main)');
  } catch (error) {
    console.error('Failed to save player profile:', error);

    const message =
      error instanceof Error
        ? error.message
        : 'Unable to save your profile. Please try again.';

    setErrors((previous) => ({
      ...previous,
      general: message,
    }));

    Alert.alert('Unable to save profile', message);
  } finally {
    setSaving(false);
  }
};


  const handleSkip = () => {
    router.replace('/(main)');
  };

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(auth)/login');
    }
  };

  const uploadProfileImage = async (
  selectedImage: ImagePicker.ImagePickerAsset,
): Promise<string> => {
  const formData = new FormData();

  if (Platform.OS === 'web' && selectedImage.file) {
    formData.append('File', selectedImage.file);
  } else {
    formData.append(
      'File',
      {
        uri: selectedImage.uri,
        name: selectedImage.fileName || 'profile-image.jpg',
        type: selectedImage.mimeType || 'image/jpeg',
      } as any,
    );
  }

  formData.append('Folder', 'profile');

  const response = await mediaService.uploadProfileImage(formData);
  // Update this according to your actual API response.
  const mediaGuidId = response.data;

  if (!mediaGuidId) {
    throw new Error('Media GUID was not returned by the server.');
  }

  setUploadedMediaGuidId(mediaGuidId);

  return mediaGuidId;
};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.topBar}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              style={styles.backButton}
              onPress={handleBack}
            >
              <Text style={styles.backArrow}>‹</Text>
            </Pressable>
            <Text style={styles.topBarTitle}>PLAYER PROFILE</Text>
            <View style={styles.topBarSpacer} />
          </View>

          <View style={styles.imageSection}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Select profile photo"
              style={styles.avatarContainer}
              onPress={selectProfileImage}
              disabled={saving}
            >
              {image ? (
                <Image source={{ uri: image.uri }} style={styles.avatar} />
              ) : (
                <View style={styles.defaultAvatar}>
                  <Text style={styles.avatarInitial}>
                    {(firstName.trim()[0] || 'S').toUpperCase()}
                  </Text>
                </View>
              )}
              <View style={styles.cameraButton}>
                <Text style={styles.cameraIcon}>+</Text>
              </View>
            </Pressable>

            <Pressable onPress={selectProfileImage} disabled={saving}>
              <Text style={styles.addPhotoText}>
                {image ? 'Change profile photo' : 'Add profile photo'}
              </Text>
            </Pressable>
            <Text style={styles.photoHint}>Optional · JPG or PNG</Text>
          </View>

          <View style={styles.headingSection}>
            <Text style={styles.title}>Complete your profile</Text>
            <Text style={styles.subtitle}>
              Add your details to get started with SkyZiv.
            </Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.sectionTitle}>Personal information</Text>

            <View style={styles.field}>
              <Text style={styles.label}>First name *</Text>
              <TextInput
                style={[styles.input, errors.firstName && styles.inputError]}
                placeholder="Enter your first name"
                placeholderTextColor={colors.textMuted}
                value={firstName}
                onChangeText={(value) =>
                  updateField('firstName', value, setFirstName)
                }
                autoCapitalize="words"
                editable={!saving}
                returnKeyType="next"
              />
              {!!errors.firstName && (
                <Text style={styles.errorText}>{errors.firstName}</Text>
              )}
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Last name *</Text>
              <TextInput
                style={[styles.input, errors.lastName && styles.inputError]}
                placeholder="Enter your last name"
                placeholderTextColor={colors.textMuted}
                value={lastName}
                onChangeText={(value) =>
                  updateField('lastName', value, setLastName)
                }
                autoCapitalize="words"
                editable={!saving}
                returnKeyType="next"
              />
              {!!errors.lastName && (
                <Text style={styles.errorText}>{errors.lastName}</Text>
              )}
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Nick name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your nick name (optional)"
                placeholderTextColor={colors.textMuted}
                value={nickName}
                onChangeText={setNickName}
                autoCapitalize="words"
                editable={!saving}
                returnKeyType="next"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Email address *</Text>
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                placeholder="Enter your email address"
                placeholderTextColor={colors.textMuted}
                value={email}
                onChangeText={(value) => updateField('email', value, setEmail)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!saving}
                returnKeyType="next"
              />
              {!!errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}
            </View>

            <View style={styles.field}>
              <DatePicker
                label="Date of birth"
                value={dateOfBirth}
                onChange={(value) =>
                  updateField('dateOfBirth', value, setDateOfBirth)
                }
                placeholder="DD/MM/YYYY"
                maximumDate={new Date()}
                disabled={saving}
              />
              {!!errors.dateOfBirth && (
                <Text style={styles.errorText}>{errors.dateOfBirth}</Text>
              )}
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Gender *</Text>

              {genderLoading ? (
                <View style={styles.genderLoading}>
                  <ActivityIndicator color={COLORS.primary} />
                  <Text style={styles.helperText}>Loading gender options...</Text>
                </View>
              ) : genderError ? (
                <View style={styles.genderErrorContainer}>
                  <Text style={styles.errorText}>{genderError}</Text>
                  <Pressable onPress={loadGenders} disabled={saving}>
                    <Text style={styles.retryText}>Retry</Text>
                  </Pressable>
                </View>
              ) : (
                <View style={styles.genderContainer}>
                  {genders.map((gender) => {
                    const selected = selectedGenderId === gender.id;

                    return (
                      <Pressable
                        key={gender.id}
                        accessibilityRole="radio"
                        accessibilityState={{ selected }}
                        disabled={saving}
                        style={[
                          styles.genderButton,
                          selected && styles.genderSelected,
                        ]}
                        onPress={() => {
                          setSelectedGenderId(gender.id);
                          setErrors((previous) => ({
                            ...previous,
                            gender: undefined,
                            general: undefined,
                          }));
                        }}
                      >
                        <Text
                          style={[
                            styles.genderText,
                            selected && styles.genderSelectedText,
                          ]}
                        >
                          {gender.name}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}

              {!!errors.gender && (
                <Text style={styles.errorText}>{errors.gender}</Text>
              )}
              {!genderLoading && !genderError && genders.length === 0 && (
                <Text style={styles.errorText}>
                  No gender options were returned by the server.
                </Text>
              )}
            </View>
          </View>

          {!!errors.general && (
            <Text style={styles.generalError}>{errors.general}</Text>
          )}

          <Pressable
            style={[
              styles.saveButton,
              (saving || genderLoading || genders.length === 0) &&
                styles.disabledButton,
            ]}
            onPress={handleSaveProfile}
            disabled={saving || genderLoading || genders.length === 0}
          >
            {saving ? (
              <ActivityIndicator color={colors.background} />
            ) : (
              <Text style={styles.saveButtonText}>Save & Continue</Text>
            )}
          </Pressable>

          <Pressable
            style={styles.skipButton}
            onPress={handleSkip}
            disabled={saving}
          >
            <Text style={styles.skipText}>Skip for now</Text>
          </Pressable>

          <Text style={styles.footerText}>Your game starts here.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 16,
  },
  content: {
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  backButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 32,
    color: COLORS.text,
  },
  topBarTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: COLORS.secondary,
  },
  topBarSpacer: {
    width: 36,
  },
  imageSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    width: 104,
    height: 104,
    marginBottom: 12,
  },
  avatar: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: COLORS.surface,
  },
  defaultAvatar: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: COLORS.mint,
    borderWidth: 1,
    borderColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    fontSize: 42,
    fontWeight: '800',
    color: COLORS.primary,
  },
  cameraButton: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    borderWidth: 3,
    borderColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraIcon: {
    fontSize: 20,
    color: colors.background,
    fontWeight: '700',
  },
  addPhotoText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  photoHint: {
    marginTop: 5,
    fontSize: 11,
    color: COLORS.secondary,
  },
  headingSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.secondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  form: {
    gap: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: -4,
  },
  field: {
    gap: 9,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
    color: COLORS.text,
    backgroundColor: COLORS.background,
    ...(Platform.OS === 'web' ? { outlineStyle: 'none' } : {}),
  } as any,
  inputError: {
    borderColor: COLORS.error,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
  },
  genderContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  genderButton: {
    flexGrow: 1,
    minWidth: '28%',
    minHeight: 46,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  genderSelected: {
    backgroundColor: COLORS.mint,
    borderColor: COLORS.primary,
  },
  genderText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  genderSelectedText: {
    color: COLORS.primary,
  },
  genderLoading: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  helperText: {
    color: COLORS.secondary,
    fontSize: 12,
  },
  genderErrorContainer: {
    gap: 8,
  },
  retryText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  generalError: {
    marginTop: 14,
    color: COLORS.error,
    fontSize: 12,
  },
  saveButton: {
    height: 54,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  disabledButton: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: colors.background,
    fontSize: 15,
    fontWeight: '700',
  },
  skipButton: {
    padding: 16,
    alignItems: 'center',
  },
  skipText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 10,
    marginBottom: 16,
  },
});
