import { test, expect } from '@playwright/test';

test('пользователь собирает бургер и оформляет заказ', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('accessToken', 'Bearer test-access-token');
    localStorage.setItem('refreshToken', 'test-refresh-token');
  });

  await page.routeFromHAR('./e2e/hars/constructor.har', {
    url: 'https://norma.education-services.ru/api/**',
    update: false,
  });

  await page.goto('http://localhost:5173');

  await expect(page.getByText('Соберите бургер')).toBeVisible();

  await expect(page.getByText('Краторная булка N-200i')).toBeVisible();

  await page.getByTestId('card-643d69a5c3f7b9001cfa093c').click();
  await expect(page.getByText('Детали ингредиента')).toBeVisible();
  await expect(
    page.getByTestId('modal').getByText('Краторная булка N-200i')
  ).toBeVisible();

  await page.getByTestId('closeButton').click();
  await expect(page.getByText('Детали ингредиента')).toBeHidden();

  await page
    .getByTestId('card-643d69a5c3f7b9001cfa093c')
    .dragTo(page.getByTestId('dropTarget'));

  await expect(
    page.getByTestId('dropTarget').getByText('Краторная булка N-200i')
  ).toHaveCount(2);

  const fillingCard = page.getByTestId('card-643d69a5c3f7b9001cfa093e');
  const dropTarget = page.getByTestId('dropTarget');

  await fillingCard.scrollIntoViewIfNeeded();

  await fillingCard.hover();
  await page.mouse.down();
  await dropTarget.hover();
  await dropTarget.hover();
  await page.mouse.up();

  await expect(
    page.getByTestId('dropTarget').getByText('Филе Люминесцентного тетраодонтимформа')
  ).toBeVisible();

  await page.getByTestId('orderButton').click();
  await expect(page.getByTestId('orderId')).toHaveText('105944');
});
