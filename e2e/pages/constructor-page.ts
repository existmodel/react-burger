import { expect, type Locator, type Page } from '@playwright/test';

import { BUN_ID, FILLING_ID, FILLING_NAME } from '../constants';

export class ConstructorPage {
  readonly page: Page;
  readonly bunCard: Locator;
  readonly dropTarget: Locator;
  readonly modal: Locator;
  readonly closeButton: Locator;
  readonly orderNumber: Locator;
  readonly fillingCard: Locator;
  readonly fillingInConstructor: Locator;
  readonly orderButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.bunCard = page.getByTestId(`card-${BUN_ID}`);
    this.dropTarget = page.getByTestId('dropTarget');
    this.modal = page.getByTestId('modal');
    this.closeButton = page.getByTestId('closeButton');
    this.orderNumber = page.getByTestId('orderId');
    this.fillingCard = page.getByTestId(`card-${FILLING_ID}`);
    this.fillingInConstructor = this.dropTarget.getByText(FILLING_NAME);
    this.orderButton = page.getByTestId('orderButton');
  }

  async prepare(): Promise<void> {
    await this.page.addInitScript(() => {
      localStorage.setItem('accessToken', 'Bearer test-access-token');
      localStorage.setItem('refreshToken', 'test-refresh-token');
    });
    await this.page.routeFromHAR('./e2e/hars/constructor.har', {
      url: 'https://norma.education-services.ru/api/**',
      update: false,
    });
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async openBunDetails(): Promise<void> {
    await this.bunCard.click();
  }

  async closeModal(): Promise<void> {
    await this.closeButton.click();
  }

  async addBun(): Promise<void> {
    await this.bunCard.dragTo(this.dropTarget);
  }

  async addFilling(): Promise<void> {
    await expect(async () => {
      if ((await this.fillingInConstructor.count()) === 0) {
        await this.fillingCard.dragTo(this.dropTarget);
      }
      await expect(this.fillingInConstructor).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 10000 });
  }

  async makeOrder(): Promise<void> {
    await this.orderButton.click();
  }
}
