import dotenv from 'dotenv';
dotenv.config();

export const USER_ACCOUNT = {
  email: process.env.LOGIN_EMAIL,
  password: process.env.LOGIN_PASSWORD,
  username: process.env.LOGIN_USERNAME,
};
