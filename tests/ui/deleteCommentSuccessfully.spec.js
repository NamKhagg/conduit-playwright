import { test, expect } from '../../fixtures/base-fixture.js';

test.describe('UI - Comment - Delete', () => {
  test(
    'Testcase 01 - User can delete comment on article',
    { tags: ['@ui', '@comment'] },
    async ({ loggedInPage, homePage, articlePage, randomArticle }) => {
      // ARRANGE
      const page = loggedInPage;
      const articleData = randomArticle;
      const commentText = `Auto comment to delete ${Date.now()}`;

      await homePage.header.clickNewArticleLink();
      await articlePage.createArticle(articleData);
      await page.waitForURL('**/article/*');

      await articlePage.postComment(commentText);

      // ACT
      await articlePage.deleteComment(commentText);

      // ASSERT
      await expect(articlePage.getCommentByText(commentText)).toHaveCount(0);
    },
  );
});
