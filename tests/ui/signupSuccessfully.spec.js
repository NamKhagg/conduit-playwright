import { test, expect } from '../../fixtures/base-fixture.js';
import { BASE_URL, ROUTES } from '../../constants/endpoints-urls/urls.js';

test.describe('UI - Signup', () => {
  test(
    'Signup successfully via Signup page',
    { tags: ['@ui', '@signup'] },
    async ({ homePage, signupPage, randomUser, page }) => {
      // ARRANGE
      const user = randomUser;

      // ACT
      await signupPage.gotoSignUpPage();
      await signupPage.signUp(user);

      // ASSERT
      await expect(page).toHaveURL(`${BASE_URL}${ROUTES.HOME}`);
      await expect(homePage.header.getProfileLink(user.username)).toBeVisible();
    },
  );
});
