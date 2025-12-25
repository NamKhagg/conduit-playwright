import { test as base, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { ApiClient } from '../core/apiClient.js';
import { AuthService } from '../api-service/auth.service.js';
import { ArticleService } from '../api-service/article.service.js';

dotenv.config();

const validUser = {
  email: process.env.LOGIN_EMAIL,
  password: process.env.LOGIN_PASSWORD,
};

export const test = base.extend({
  apiClient: async ({ request }, use) => {
    const client = new ApiClient(request);

    if (process.env.API_ACCESS_TOKEN) {
      client.setToken(process.env.API_ACCESS_TOKEN);
    }

    await use(client);
  },

  authService: async ({ apiClient }, use) => {
    const service = new AuthService(apiClient);
    await use(service);
  },

  articleService: async ({ apiClient }, use) => {
    const service = new ArticleService(apiClient);
    await use(service);
  },

  validUser: async ({}, use) => {
    await use(validUser);
  },
});

export { expect };
