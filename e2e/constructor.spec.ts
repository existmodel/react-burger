import { test, expect } from '@playwright/test';

const BUN_ID = '643d69a5c3f7b9001cfa093c';
const FILLING_ID = '643d69a5c3f7b9001cfa093e';
const BUN_NAME = 'Краторная булка N-200i';
const FILLING_NAME = 'Филе Люминесцентного тетраодонтимформа';

test('пользователь собирает бургер и оформляет заказ', async ({ page }) => {
  const dropTarget = page.getByTestId('dropTarget');
  const modal = page.getByTestId('modal');
  const closeButton = page.getByTestId('closeButton');
  const orderNumber = page.getByTestId('orderId');
  const bunCard = page.getByTestId(`card-${BUN_ID}`);
  const fillingCard = page.getByTestId(`card-${FILLING_ID}`);
  const fillingInConstructor = dropTarget.getByText(FILLING_NAME);

  await page.addInitScript(() => {
    localStorage.setItem('accessToken', 'Bearer test-access-token');
    localStorage.setItem('refreshToken', 'test-refresh-token');
  });

  await page.routeFromHAR('./e2e/hars/constructor.har', {
    url: 'https://norma.education-services.ru/api/**',
    update: false,
  });

  await page.goto('/');

  await expect(page.getByText('Соберите бургер')).toBeVisible();

  await expect(page.getByText(BUN_NAME)).toBeVisible();

  await bunCard.click();
  await expect(modal).toBeVisible();
  await expect(modal.getByText(BUN_NAME)).toBeVisible();

  await closeButton.click();
  await expect(modal).toBeHidden();

  await bunCard.dragTo(dropTarget);

  await expect(dropTarget.getByText(BUN_NAME)).toHaveCount(2);

  await fillingCard.scrollIntoViewIfNeeded();

  //   await fillingCard.hover();
  //   await page.mouse.down();
  //   await dropTarget.hover();
  //   await dropTarget.hover();
  //   await page.mouse.up();

  //   await expect(fillingInConstructor).toBeVisible();
  // тесты падали примерно 3 раза из 10: днд не засчитывал перетаскивание, поэтому добавила повтор через toPass
  await expect(async () => {
    if ((await fillingInConstructor.count()) === 0) {
      await fillingCard.dragTo(dropTarget);
    }
    await expect(fillingInConstructor).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 10000 });

  await page.getByTestId('orderButton').click();
  await expect(orderNumber).toHaveText('105944');
  await closeButton.click();
  await expect(orderNumber).toBeHidden();
});
