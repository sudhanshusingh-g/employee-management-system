import type { Employee, User } from '../types';
import { INITIAL_MOCK_DATA } from '../constants/mockData';

const EMPLOYEES_KEY = 'ems_employees';
const USER_KEY = 'ems_user';

export const storageService = {
  getEmployees: (): Employee[] => {
    try {
      const data = localStorage.getItem(EMPLOYEES_KEY);
      if (data) {
        const parsedData = JSON.parse(data);
        if (parsedData.length > 0) {
          return parsedData.map((emp: any) => ({
            ...emp,
            dob: new Date(emp.dob),
            createdAt: new Date(emp.createdAt),
            updatedAt: emp.updatedAt ? new Date(emp.updatedAt) : new Date(emp.createdAt)
          }));
        }
      }
      // Initialize with mock data if empty
      localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(INITIAL_MOCK_DATA));
      return INITIAL_MOCK_DATA;
    } catch (error) {
      console.error('Error reading employees from storage', error);
      return [];
    }
  },

  saveEmployees: (employees: Employee[]) => {
    try {
      localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
    } catch (error) {
      console.error('Error saving employees to storage', error);
      alert('Failed to save data. LocalStorage might be full.');
    }
  },

  getUser: (): User | null => {
    try {
      const data = localStorage.getItem(USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  saveUser: (user: User) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  removeUser: () => {
    localStorage.removeItem(USER_KEY);
  }
};
