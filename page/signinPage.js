import { BasePage } from './basePage';
import { BASE_URL, ROUTES } from '../constants/endpoints-urls/urls.js';

export class SigninPage extends BasePage {
  constructor(page) {
    super(page);
    this.emailTextbox = page.getByPlaceholder('Email');
    this.passwordTextbox = page.getByPlaceholder('Password');
    this.signInButton = page.getByRole('button', { name: 'Sign in' });
  }
  async gotoSignInPage() {
    await this.goto(`${BASE_URL}${ROUTES.SIGN_IN}`);
  }

  async signIn({ email, password }) {
    await this.fill(this.emailTextbox, email);
    await this.fill(this.passwordTextbox, password);
    await this.click(this.signInButton);
  }
}
