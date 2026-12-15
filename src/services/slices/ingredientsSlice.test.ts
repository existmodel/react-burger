import { describe, it, expect } from 'vitest';

import ingredientsReducer, {
  initialState,
  openOrderModal,
  closeOrderModal,
  setOrderNumber,
} from './ingredientsSlice';

describe('ingredientsSlice', () => {
  it('должен возвращать начальное состояние', () => {
    const result = ingredientsReducer(undefined, { type: '' });
    expect(result).toEqual(initialState);
  });

  it('должен открывать модальное окно', () => {
    const result = ingredientsReducer(initialState, openOrderModal());
    expect(result.isOrderModalOpen).toBe(true);
  });

  it('должен закрывать модальное окно', () => {
    const startState = { ...initialState, isOrderModalOpen: true };
    const result = ingredientsReducer(startState, closeOrderModal());
    expect(result.isOrderModalOpen).toBe(false);
  });

  it('должен устанавливать номер заказа', () => {
    const orderNumber = 105933;

    const result = ingredientsReducer(initialState, setOrderNumber(orderNumber));
    expect(result.orderNumber).toBe(orderNumber);
  });
});
