import { faker } from '@faker-js/faker';
import { UserRequestDTO } from '../../dto/user';

export function buildRandomUser(overrides = {}) {
  const name = faker.person.firstName().toLowerCase();
  const random = faker.number.int({ min: 100, max: 999 });
  const username = `auto${name}${random}`;

  const email = faker.internet.email(username);
  const password = faker.internet.password({ length: 10 });

  return new UserRequestDTO({
    username,
    email,
    password,
    ...overrides,
  });
}
