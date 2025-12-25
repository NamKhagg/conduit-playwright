import { test, expect } from '../../fixtures/base-fixture.js';
import { BASE_URL, ROUTES } from '../../constants/endpoints-urls/urls.js';

test.describe(
  'UI - Signin',
  {
    tags: ['@ui', '@signin'],
  },
  () => {
    test('Testcase 01 - Signin successfully via Home page', async ({
      homePage,
      signinPage,
      page,
      validUser,
    }) => {
      // ARRANGE
      const user = validUser;

      // ACT
      await homePage.gotoHomePage();
      await homePage.header.clickSignInLink();
      await signinPage.signIn(user);

      // ASSERT
      await expect(page).toHaveURL(`${BASE_URL}${ROUTES.HOME}`);
      await expect(homePage.header.getProfileLink(validUser.username)).toBeVisible();
    });

    test('Testcase 02 - Signin successfully via Signin page directly', async ({
      homePage,
      signinPage,
      validUser,
      page,
    }) => {
      // ARRANGE
      const user = validUser;

      // ACT
      await signinPage.gotoSignInPage();
      await signinPage.signIn(user);

      // ASSERT
      await expect(page).toHaveURL(`${BASE_URL}${ROUTES.HOME}`);
      await expect(homePage.header.getProfileLink(user.username)).toBeVisible();
    });
  },
);
