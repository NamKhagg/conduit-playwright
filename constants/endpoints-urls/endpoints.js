export const API_BASE_URL = process.env.API_BASE_URL;

export const API_ENDPOINTS = {
  LOGIN: '/users/login',
  REGISTER: '/users',
  CURRENT_USER: '/user',

  ARTICLES: '/articles',
  ARTICLE_BY_SLUG: slug => `/articles/${slug}`,
  COMMENTS: slug => `/articles/${slug}/comments`,
};
