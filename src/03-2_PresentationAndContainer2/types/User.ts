export type User = {
  id: number;
  username: string;
  email: string;
  status: 'active' | 'inactive';
  createdAt: string;
};

export type UserStatus = 'all' | 'active' | 'inactive';

export type SortOrder = 'asc' | 'desc';
