import dotenv from 'dotenv';
dotenv.config();

export const BASE_URL = process.env.BASE_URL;

export const ROUTES = {
  HOME: '/',
  SIGN_UP: '/register',
  SIGN_IN: '/login',
  EDITOR: '/editor',
  SETTINGS: '/settings',
  PROFILE: '/profile',
};
