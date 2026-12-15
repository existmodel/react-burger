import { test, expect } from '@playwright/test';

import { BUN_NAME, ORDER_NUMBER } from './constants';
import { ConstructorPage } from './pages/constructor-page';
test('пользователь собирает бургер и оформляет заказ', async ({ page }) => {
  const constructorPage = new ConstructorPage(page);

  await constructorPage.prepare();

  await constructorPage.open();

  await expect(constructorPage.bunCard).toBeVisible();

  await constructorPage.openBunDetails();
  await expect(constructorPage.modal).toBeVisible();
  await expect(constructorPage.modal.getByText(BUN_NAME)).toBeVisible();

  await constructorPage.closeModal();
  await expect(constructorPage.modal).toBeHidden();

  await constructorPage.addBun();

  await expect(constructorPage.dropTarget.getByText(BUN_NAME)).toHaveCount(2);
  await constructorPage.addFilling();
  await expect(constructorPage.fillingInConstructor).toBeVisible();

  await constructorPage.makeOrder();
  await expect(constructorPage.orderNumber).toHaveText(ORDER_NUMBER);
  await constructorPage.closeModal();
  await expect(constructorPage.orderNumber).toBeHidden();
});
