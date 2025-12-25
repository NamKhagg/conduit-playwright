export class HeaderComponent {
  constructor(page) {
    this.page = page;

    this.logoLink = page.getByRole('link', { name: 'conduit' });
    this.homeLink = page.getByRole('link', { name: 'Home' });

    // -------- BEFORE LOGIN --------
    this.signInLink = page.getByRole('link', { name: 'Sign in' });
    this.signUpLink = page.getByRole('link', { name: 'Sign up' });

    // -------- AFTER LOGIN --------
    this.newArticleLink = page.getByRole('link', { name: 'New Article' });
    this.settingsLink = page.getByRole('link', { name: 'Settings' });
  }

  getProfileLink(username) {
    return this.page.getByRole('link', { name: username });
  }

  async clickLogoLink() {
    await this.logoLink.click();
  }

  async clickHomeLink() {
    await this.homeLink.click();
  }
  async clickSignUpLink() {
    await this.signUpLink.click();
  }

  async clickSignInLink() {
    await this.signInLink.click();
  }

  async clickNewArticleLink() {
    await this.newArticleLink.click();
  }

  async clickSettingsLink() {
    await this.settingsLink.click();
  }

  async clickProfileLink(username) {
    await this.getProfileLink(username).click();
  }
}
