import type { User } from '@/types/user';

const ALL_USERS_KEY = "all_users_list"; // 全てのユーザープロフィール情報

export const saveUser = (value: User[]): void => {
  localStorage.setItem(ALL_USERS_KEY, JSON.stringify(value));
};

export const getUser = (): User[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  const savedUsers = localStorage.getItem(ALL_USERS_KEY);

  if (!savedUsers) return [];

  try {
    const parsed = JSON.parse(savedUsers);
    return Array.isArray(parsed) ? (parsed as User[]) : [];
  } catch (error) {
    return [];
  }
};

export const removeUser = (): void => {
  localStorage.removeItem(ALL_USERS_KEY);
};
