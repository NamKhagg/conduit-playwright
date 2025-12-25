import { faker } from '@faker-js/faker';
import { ArticleRequestDTO } from '../../dto/article';

export function buildRandomArticle(overrides = {}) {
  const title = faker.lorem.words({ min: 2, max: 4 });
  const description = faker.lorem.sentence();
  const body = faker.lorem.paragraphs(2);
  const tags = faker.lorem.sentence();

  return new ArticleRequestDTO({
    title,
    description,
    body,
    tags,
    ...overrides,
  });
}
