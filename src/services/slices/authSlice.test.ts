import { describe, it, expect } from 'vitest';

import authReducer, { initialState, setUser, setIsAuthChecked } from './authSlice';

import type { TUser } from '@utils/types';

const testUser: TUser = {
  email: 'look@gmail.com',
  name: 'Alex',
};

const MUTATION_FULFILLED = 'authApi/executeMutation/fulfilled';

const newTestUser: TUser = { ...testUser, name: 'Bob' };

const loggedInState = { user: testUser, isAuthChecked: true };

describe('authSlice', () => {
  it('должен возвращать начальное состояние', () => {
    const result = authReducer(undefined, { type: '' });
    expect(result).toEqual(initialState);
  });

  it('должен записать пользователя', () => {
    const result = authReducer(initialState, setUser(testUser));
    expect(result.user).toEqual(testUser);
  });

  it('должен удалить пользователя', () => {
    const result = authReducer(loggedInState, setUser(null));
    expect(result.user).toBeNull();
  });

  it('должен отмечать, что проверка авторизации завершена', () => {
    const result = authReducer(initialState, setIsAuthChecked(true));
    expect(result.isAuthChecked).toBe(true);
  });

  it('должен войти в профиль', () => {
    const loginAction = {
      type: MUTATION_FULFILLED,
      payload: testUser,

      meta: {
        arg: { endpointName: 'login' },
      },
    };
    const result = authReducer(initialState, loginAction);
    expect(result.user).toEqual(testUser);
    expect(result.isAuthChecked).toBe(true);
  });

  it('должен зарегистрировать пользователя', () => {
    const registerAction = {
      type: MUTATION_FULFILLED,
      payload: testUser,
      meta: {
        arg: { endpointName: 'register' },
      },
    };
    const result = authReducer(initialState, registerAction);
    expect(result.user).toEqual(testUser);
    expect(result.isAuthChecked).toBe(true);
  });

  it('должен получить пользователя', () => {
    const getUserAction = {
      type: 'authApi/executeQuery/fulfilled',
      payload: testUser,
      meta: {
        arg: { endpointName: 'getUser' },
      },
    };
    const result = authReducer(initialState, getUserAction);
    expect(result.user).toEqual(testUser);
    expect(result.isAuthChecked).toBe(false);
  });

  it('должен выйти из профиля', () => {
    const logoutAction = {
      type: MUTATION_FULFILLED,
      meta: {
        arg: { endpointName: 'logout' },
      },
    };
    const result = authReducer(loggedInState, logoutAction);
    expect(result.user).toBeNull();
    expect(result.isAuthChecked).toBe(true);
  });

  it('должен обновить данные пользователя', () => {
    const updateUserAction = {
      type: MUTATION_FULFILLED,
      payload: newTestUser,
      meta: {
        arg: { endpointName: 'updateUser' },
      },
    };
    const result = authReducer(loggedInState, updateUserAction);
    expect(result.user).toEqual(newTestUser);
    expect(result.isAuthChecked).toBe(true);
  });
});
