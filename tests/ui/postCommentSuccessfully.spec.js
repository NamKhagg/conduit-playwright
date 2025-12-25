import { test, expect } from '../../fixtures/base-fixture.js';
import { BASE_URL } from '../../constants/endpoints-urls/urls.js';

test.describe('UI - Comment - Post', () => {
  test(
    'Testcase 01 - User can post comment on article',
    { tags: ['@ui', '@comment'] },
    async ({ loggedInPage, homePage, articlePage, randomArticle }) => {
      // ARRANGE
      const page = loggedInPage;
      const articleData = randomArticle;
      const commentText = `Auto comment ${Date.now()}`;

      await homePage.header.clickNewArticleLink();
      await articlePage.createArticle(articleData);

      await page.waitForURL('**/article/*');
      // ACT
      await articlePage.postComment(commentText);

      // ASSERT
      const allComments = articlePage.commentContentList;
      const topComment = allComments.first();
      await expect(topComment).toHaveText(commentText);
    },
  );
});
