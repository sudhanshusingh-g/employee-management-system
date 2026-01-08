import type { Employee } from '../types';

export const STATES=[
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jammu and Kashmir',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal'
]


// Mock data to initialize the app if localStorage is empty
export const INITIAL_MOCK_DATA: Employee[] = [
  {
    id: 'emp_001',
    fullName: 'Rakesh Roy',
    email: 'rakesh@example.com',
    gender: 'Male',
    dob: new Date('1990-05-15'),
    state: STATES[0],
    status: 'Active',
    profileImage: 'https://picsum.photos/id/70/200/200',
    createdAt: new Date('2024-02-29T18:30:00'),
    updatedAt: new Date('2024-02-29T18:30:00')
  },
  {
    id: 'emp_002',
    fullName: 'Ravi Kumar',
    email: 'ravi@example.com',
    gender: 'Male',
    dob: new Date('1990-05-15'),
    state: STATES[1],
    status: 'Active',
    profileImage: 'https://picsum.photos/id/71/200/200',
        createdAt: new Date('2024-02-29T18:30:00'),
    updatedAt: new Date('2024-02-29T18:30:00')
  },
  {
    id: 'emp_003',
    fullName: 'Rahul',
    email: 'rahul@example.com',
    gender: 'Male',
    dob: new Date('1995-12-01'),
    state: STATES[2],
    status: 'Inactive',
    profileImage: 'https://picsum.photos/id/72/200/200',
    createdAt: new Date('2024-02-29T18:30:00'),
    updatedAt: new Date('2024-02-29T18:30:00')
  }
];
