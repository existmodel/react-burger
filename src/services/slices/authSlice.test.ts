import { describe, it, expect } from 'vitest';

import authReducer, { setUser, setIsAuthChecked } from './authSlice';

import type { TUser } from '@utils/types';

const testUser: TUser = {
  email: 'look@gmail.com',
  name: 'Alex',
};

describe('authSlice', () => {
  it('должен возвращать начальное состояние', () => {
    const result = authReducer(undefined, { type: '' });
    expect(result).toEqual({
      user: null,
      isAuthChecked: false,
    });
  });

  it('должен записать пользователя', () => {
    const startState = {
      user: null,
      isAuthChecked: false,
    };
    const result = authReducer(startState, setUser(testUser));
    expect(result.user).toEqual(testUser);
  });

  it('должен удалить пользователя', () => {
    const startState = {
      user: testUser,
      isAuthChecked: true,
    };
    const result = authReducer(startState, setUser(null));
    expect(result.user).toBeNull();
  });

  it('должен отмечать, что проверка авторизации завершена', () => {
    const startState = {
      user: null,
      isAuthChecked: false,
    };
    const result = authReducer(startState, setIsAuthChecked(true));
    expect(result.isAuthChecked).toBe(true);
  });

  it('должен войти в профиль', () => {
    const startState = {
      user: null,
      isAuthChecked: false,
    };

    const loginAction = {
      type: 'authApi/executeMutation/fulfilled',
      payload: testUser,

      meta: {
        arg: { endpointName: 'login' },
      },
    };
    const result = authReducer(startState, loginAction);
    expect(result.user).toEqual(testUser);
    expect(result.isAuthChecked).toBe(true);
  });

  it('должен зарегистрировать пользователя', () => {
    const startState = {
      user: null,
      isAuthChecked: false,
    };
    const registerAction = {
      type: 'authApi/executeMutation/fulfilled',
      payload: testUser,
      meta: {
        arg: { endpointName: 'register' },
      },
    };
    const result = authReducer(startState, registerAction);
    expect(result.user).toEqual(testUser);
    expect(result.isAuthChecked).toBe(true);
  });

  it('должен получить пользователя', () => {
    const startState = {
      user: null,
      isAuthChecked: false,
    };
    const getUserAction = {
      type: 'authApi/executeQuery/fulfilled',
      payload: testUser,
      meta: {
        arg: { endpointName: 'getUser' },
      },
    };
    const result = authReducer(startState, getUserAction);
    expect(result.user).toEqual(testUser);
    expect(result.isAuthChecked).toBe(false);
  });

  it('должен выйти из профиля', () => {
    const startState = {
      user: testUser,
      isAuthChecked: true,
    };
    const logoutAction = {
      type: 'authApi/executeMutation/fulfilled',
      meta: {
        arg: { endpointName: 'logout' },
      },
    };
    const result = authReducer(startState, logoutAction);
    expect(result.user).toEqual(null);
    expect(result.isAuthChecked).toBe(true);
  });

  it('должен обновить данные пользователя', () => {
    const newTestUser: TUser = {
      email: 'look@gmail.com',
      name: 'Alex',
    };
    const startState = {
      user: testUser,
      isAuthChecked: true,
    };
    const updateUserAction = {
      type: 'authApi/executeMutation/fulfilled',
      payload: newTestUser,
      meta: {
        arg: { endpointName: 'updateUser' },
      },
    };
    const result = authReducer(startState, updateUserAction);
    expect(result.user).toEqual(newTestUser);
    expect(result.isAuthChecked).toBe(true);
  });
});
