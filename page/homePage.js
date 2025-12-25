import { BasePage } from "./basePage.js";
import { BASE_URL,ROUTES } from "../constants/endpoints-urls/urls.js";

export class HomePage extends BasePage {
    constructor(page) {
        super(page);

        this.yourFeedTab = page.getByRole("link", { name: "Your Feed" });
        this.globalFeedTab = page.getByRole("link", { name: "Global Feed" });
  }

  async gotoHomePage() {
    await this.goto(`${BASE_URL}${ROUTES.HOME}`);
  }

  async clickGlobalFeed() {
    await this.globalFeedTab.click();
  }

  async clickYourFeed() {
    await this.yourFeedTab.click();
}
}
