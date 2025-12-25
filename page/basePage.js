import { HeaderComponent } from "../core/component/headerComponent.js";

export class BasePage {
  constructor(page) {
    this.page = page;

    this.header = new HeaderComponent(page);
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async click(locator) {
    await locator.click();
  }

  async fill(locator, value) {
    await locator.fill(value);
  }

  async hover(locator) {
    await locator.hover();
  }
}
