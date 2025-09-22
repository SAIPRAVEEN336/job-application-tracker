
import { User } from '../types';

// Mock database of users
const users: User[] = [];

const FAKE_DELAY = 500;

export const signup = async (fullName: string, email: string, password: string): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const existingUser = users.find(u => u.email === email);
      if (existingUser) {
        reject(new Error('User with this email already exists.'));
        return;
      }
      
      const newUser: User = {
        id: Date.now().toString(),
        fullName,
        email,
      };
      
      users.push(newUser);
      // In a real app, you would never store a password like this. This is for mock purposes only.
      localStorage.setItem(`user_password_${email}`, password);
      
      resolve(newUser);
    }, FAKE_DELAY);
  });
};

export const login = async (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const user = users.find(u => u.email === email);
            const storedPassword = localStorage.getItem(`user_password_${email}`);

            if (user && storedPassword === password) {
                resolve(user);
            } else {
                reject(new Error('Invalid email or password.'));
            }
        }, FAKE_DELAY);
    });
};