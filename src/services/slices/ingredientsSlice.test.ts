import { describe, it, expect } from 'vitest';

import ingredientsReducer, {
  openOrderModal,
  closeOrderModal,
  setOrderNumber,
} from './ingredientsSlice';

describe('ingredientsSlice', () => {
  it('должен возвращать начальное состояние', () => {
    const result = ingredientsReducer(undefined, { type: '' });
    expect(result).toEqual({
      selectedIngredient: null,
      isOrderModalOpen: false,
      orderNumber: null,
    });
  });

  it('должен открывать модальное окно', () => {
    const startState = {
      selectedIngredient: null,
      isOrderModalOpen: false,
      orderNumber: null,
    };
    const result = ingredientsReducer(startState, openOrderModal());
    expect(result.isOrderModalOpen).toBe(true);
  });

  it('должен закрывать модальное окно', () => {
    const startState = {
      selectedIngredient: null,
      isOrderModalOpen: true,
      orderNumber: null,
    };
    const result = ingredientsReducer(startState, closeOrderModal());
    expect(result.isOrderModalOpen).toBe(false);
  });

  it('должен устанавливать номер заказа', () => {
    const startState = {
      selectedIngredient: null,
      isOrderModalOpen: false,
      orderNumber: null,
    };
    const orderNumber = 105933;

    const result = ingredientsReducer(startState, setOrderNumber(orderNumber));
    expect(result.orderNumber).toBe(orderNumber);
  });
});
