import { describe, it, expect } from 'vitest';

import constructorReducer, {
  addIngredient,
  removeIngredient,
  clearConstructor,
  moveIngredient,
} from './constructorSlice';

import type { TConstructorIngredient, TIngredient } from '@utils/types';

const testIngredient: TIngredient = {
  _id: 'test-main-1',
  name: 'Биокотлета из марсианской Магнолии',
  type: 'main',
  proteins: 420,
  fat: 142,
  carbohydrates: 242,
  calories: 4242,
  price: 424,
  image: 'https://code.s3.yandex.net/react/code/meat-01.png',
  image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
  __v: 0,
};

const testBun: TIngredient = {
  _id: 'test-bun-1',
  name: 'Краторная булка N-200i',
  type: 'bun',
  proteins: 80,
  fat: 24,
  carbohydrates: 53,
  calories: 420,
  price: 1255,
  image: 'https://code.s3.yandex.net/react/code/bun-02.png',
  image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
  __v: 0,
};

const filling1: TConstructorIngredient = { ...testIngredient, id: 'filling1' };
const filling2: TConstructorIngredient = { ...testIngredient, id: 'filling2' };
const filling3: TConstructorIngredient = { ...testIngredient, id: 'filling3' };

describe('constructorSlice', () => {
  it('должен возвращать начальное состояние', () => {
    const result = constructorReducer(undefined, { type: '' });
    expect(result).toEqual({
      bun: null,
      fillings: [],
    });
  });

  it('должен добавлять булку', () => {
    const startState = {
      bun: null,
      fillings: [],
    };

    const result = constructorReducer(startState, addIngredient(testBun));
    expect(result.bun?._id).toBe(testBun._id);
    expect(result.fillings).toBe(startState.fillings);
  });

  it('должен добавлять ингредиент', () => {
    const startState = {
      bun: null,
      fillings: [],
    };

    const result = constructorReducer(startState, addIngredient(testIngredient));
    expect(result.bun).toBe(startState.bun);
    expect(result.fillings.length).toBe(startState.fillings.length + 1);
    expect(result.fillings[0]._id).toBe(testIngredient._id);
  });

  it('должен удалять ингредиент', () => {
    const startState = {
      bun: null,
      fillings: [filling1, filling2],
    };

    const result = constructorReducer(startState, removeIngredient(filling1.id));
    expect(result.fillings.length).toBe(startState.fillings.length - 1);
    expect(result.fillings[0]._id).toBe(filling2._id);
  });

  it('должен перемещать ингредиент', () => {
    const startState = {
      bun: testBun,
      fillings: [filling1, filling2, filling3],
    };

    const result = constructorReducer(
      startState,
      moveIngredient({ dragIndex: 0, hoverIndex: 2 })
    );
    expect(result.fillings.length).toBe(startState.fillings.length);
    expect(result.fillings[0].id).toBe(filling2.id);
  });

  it('должен очищать конструктор', () => {
    const startState = {
      bun: testBun,
      fillings: [filling1, filling2],
    };

    const result = constructorReducer(startState, clearConstructor());
    expect(result).toEqual({
      bun: null,
      fillings: [],
    });
  });
});
