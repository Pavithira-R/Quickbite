import { ScreenName, ScreenParams } from '../types';

// Navigation stack: Splash, Login and Home reset the stack; other screens push onto it
export type ScreenStack = { screen: ScreenName; params?: ScreenParams }[];

export const pushScreen = (
  stack: ScreenStack,
  screen: ScreenName,
  params?: ScreenParams,
): ScreenStack => {
  if (screen === 'Splash' || screen === 'Login' || screen === 'Home') {
    return [{ screen, params }];
  }
  return [...stack, { screen, params }];
};

export const popScreen = (stack: ScreenStack): ScreenStack =>
  stack.length > 1 ? stack.slice(0, -1) : [{ screen: 'Home' }];
