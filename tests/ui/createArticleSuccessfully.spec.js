import { test, expect } from '../../fixtures/base-fixture.js';
import { BASE_URL, ROUTES } from '../../constants/endpoints-urls/urls.js';
import { dataStorage } from '../../data-storage/data-storage.js';

test.describe('UI - Article', () => {
  test.afterEach(async ({ articlePage }) => {
    await articlePage.deleteArticleIfPossible();
  });
  test(
    'Testcase 01 - User can create article via UI',
    { tags: ['@ui', '@article'] },
    async ({ loggedInPage, homePage, randomArticle, articlePage }) => {
      // ARRANGE
      const page = loggedInPage;
      const articleData = randomArticle;

      // ACT
      await homePage.header.clickNewArticleLink();
      await articlePage.createArticle(articleData);

      const slug = page.url().split('/article/')[1];
      dataStorage.set('createdArticleSlug', slug);
      console.log('Created article slug:', slug);

      // ASSERT
      await expect(page).toHaveURL(`${BASE_URL}${ROUTES.EDITOR}`);
      const articleTitleHeading = page.getByRole('heading', { name: articleData.title });
      await expect(articleTitleHeading).toBeVisible();
      await expect(page.locator('p')).toContainText(articleData.body);
      await expect(page.locator('.tag-list')).toContainText(articleData.tags);
    },
  );
});
