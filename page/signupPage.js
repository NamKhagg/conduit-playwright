import { BasePage } from './basePage';
import { BASE_URL, ROUTES } from '../constants/endpoints-urls/urls.js';

export class SignupPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameTextbox = page.getByPlaceholder('Username');
    this.emailTextbox = page.getByPlaceholder('Email');
    this.passwordTextbox = page.getByPlaceholder('Password');
    this.signUpButton = page.getByRole('button', { name: 'Sign up' });
  }

  async gotoSignUpPage() {
    await this.goto(`${BASE_URL}${ROUTES.SIGN_UP}`);
  }

  async signUp({ username, email, password }) {
    await this.fill(this.usernameTextbox, username);
    await this.fill(this.emailTextbox, email);
    await this.fill(this.passwordTextbox, password);
    await this.click(this.signUpButton);
  }
}
