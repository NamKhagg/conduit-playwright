import { test as base, expect } from '@playwright/test';
import { HomePage } from '../page/homePage.js';
import { SigninPage } from '../page/signinPage.js';
import { SignupPage } from '../page/signupPage.js';
import { ArticlePage } from '../page/articlePage.js';
import { USER_ACCOUNT } from '../resources/test-data.js';
import { buildRandomArticle } from '../core/utils/articleFactory.js';
import { buildRandomUser } from '../core/utils/userFactory.js';

export const test = base.extend({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);

    await use(homePage);
  },

  signinPage: async ({ page }, use) => {
    const signinPage = new SigninPage(page);

    await use(signinPage);
  },
  signupPage: async ({ page }, use) => {
    const signupPage = new SignupPage(page);

    await use(signupPage);
  },
  validUser: async ({}, use) => {
    await use(USER_ACCOUNT);
  },
  randomUser: async ({}, use) => {
    const user = buildRandomUser();

    await use(user);
  },
  loggedInPage: async ({ page, signinPage, validUser }, use) => {
    await signinPage.gotoSignInPage();
    await signinPage.signIn(validUser);
    await expect(page.getByRole('link', { name: validUser.username })).toBeVisible();
    await use(page);
  },
  articlePage: async ({ page }, use) => {
    const articlePage = new ArticlePage(page);
    await use(articlePage);
  },
  randomArticle: async ({}, use) => {
    const article = buildRandomArticle();
    await use(article);
  },
});

export { expect } from '@playwright/test';
