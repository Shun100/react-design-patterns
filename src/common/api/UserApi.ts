import type { User } from "../types/User";

const users: User[] = [
  { id: 'U001', username: 'Alice', email: 'alice@example.com' },
  { id: 'U002', username: 'Bob', email: 'bob@example.com' },
  { id: 'U003', username: 'Charley', email:'charley@example.com' },
  { id: 'U004', username: 'David', email: 'david@example.com' }
];

type Response<T> = {
  ok: boolean;
  status: number;
  json: () => Promise<T>;
}

export function getAll(): Promise<Response<User[]>> {
  return Promise.resolve({
    ok: true,
    status: 200,
    json: () => Promise.resolve(users)
  });
}

export function getById(id: string): Promise<Response<User | undefined>> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve(users.find(user => user.id === id))
      })
    }, 5000);
  });
}
