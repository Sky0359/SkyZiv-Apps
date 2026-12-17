import { createElement } from 'react';
import { Stack } from 'expo-router';

export default function AuthLayout() {
  return createElement(
    Stack,
    { screenOptions: { headerShown: false } },
    createElement(Stack.Screen, { name: 'login' }),
    createElement(Stack.Screen, { name: 'otp' }),
    createElement(Stack.Screen, { name: 'profile' }),
  );
}