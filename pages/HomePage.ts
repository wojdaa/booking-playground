import { Page, Locator } from "@playwright/test";
import { bookingData, contactData } from "../data/test.data";

export class HomePage {
  readonly page: Page;

  readonly bookingForm: Locator;
  readonly contactForm: Locator;

    constructor(page: Page) {
        this.page = page;
        this.bookingForm = page.locator("#booking-form");
        this.contactForm = page.locator("#contact-form");
    }
}

