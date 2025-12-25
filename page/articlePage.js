import { BasePage } from './basePage.js';
import { BASE_URL, ROUTES } from '../constants/endpoints-urls/urls.js';

export class ArticlePage extends BasePage {
  constructor(page) {
    super(page);

    this.articleTitleTextbox = page.getByPlaceholder('Article Title');
    this.articleAboutTextbox = page.getByPlaceholder("What's this article about?");
    this.articleBodyTextbox = page.getByPlaceholder('Write your article (in markdown)');
    this.articleTagsTextbox = page.getByPlaceholder('Enter tags');
    this.publishArticleButton = page.getByRole('button', { name: 'Publish Article' });

    this.commentTextarea = page.getByPlaceholder('Write a comment...');
    this.postCommentButton = page.getByRole('button', { name: 'Post Comment' });
    this.commentContentList = page.locator('.card-block p');

    this.deleteArticleButton = page.getByRole('button', { name: 'Delete Article' });
  }

  async gotoArticlePage() {
    await this.goto(`${BASE_URL}${ROUTES.EDITOR}`);
  }

  async createArticle({ title, description, body, tags }) {
    await this.fill(this.articleTitleTextbox, title);
    await this.fill(this.articleAboutTextbox, description);
    await this.fill(this.articleBodyTextbox, body);
    await this.fill(this.articleTagsTextbox, tags);

    await this.click(this.publishArticleButton);
  }

  async postComment(commentText) {
    await this.fill(this.commentTextarea, commentText);
    await this.click(this.postCommentButton);
  }

  getLatestComment() {
    return this.commentContentList.first();
  }

  getCommentByText(commentText) {
    return this.commentContentList.filter({ hasText: commentText });
  }

  async deleteComment(commentText) {
    const commentCard = this.page.locator('.card').filter({ hasText: commentText }).first();
    await commentCard.locator('.mod-options').click();
  }

  async deleteArticleByUi() {
    await this.click(this.deleteArticleButton);
    await this.page.waitForURL('**/');
  }

  async deleteArticleIfPossible() {
    try {
      if (await this.deleteArticleButton.isVisible()) {
        await this.deleteArticleByUi();
      }
    } catch {}
  }
}
