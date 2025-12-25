import { API_BASE_URL, API_ENDPOINTS } from '../constants/endpoints-urls/endpoints.js';

export class ArticleService {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  async createArticle(articlePayload) {
    const url = `${API_BASE_URL}${API_ENDPOINTS.ARTICLES}`;

    const response = await this.apiClient.post(url, {
      article: articlePayload,
    });

    const responseBody = await response.json();

    return { response, body: responseBody };
  }

  async getArticleBySlug(articleSlug) {
    const url = `${API_BASE_URL}${API_ENDPOINTS.ARTICLE_BY_SLUG(articleSlug)}`;

    const response = await this.apiClient.get(url);
    const responseBody = await response.json();

    return { response, body: responseBody };
  }

  async updateArticle(articleSlug, updatedFields) {
    const url = `${API_BASE_URL}${API_ENDPOINTS.ARTICLE_BY_SLUG(articleSlug)}`;

    const response = await this.apiClient.put(url, {
      article: updatedFields,
    });

    const responseBody = await response.json();

    return { response, body: responseBody };
  }

  async deleteArticle(articleSlug) {
    const url = `${API_BASE_URL}${API_ENDPOINTS.ARTICLE_BY_SLUG(articleSlug)}`;

    const response = await this.apiClient.delete(url);

    return { response };
  }
}
