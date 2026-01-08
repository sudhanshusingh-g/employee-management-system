export interface Employee{
    id:string;
    fullName:string;
    email:string;
    gender: 'Male' | 'Female' | 'Prefer not to say';
    dob:Date;
    state:string;
    status: 'Active' | 'Inactive';
    profileImage:string;
    createdAt:Date;
    updatedAt:Date;
};

export type SortField='fullName' | 'createdAt' | 'dob' | 'state';
export type SortOrder='asc' | 'desc';

export interface FilterState{
    search:string;
    gender:string;
    status:string;
}

export interface User{
    userName:string;
    token:string;
}

export type ViewState ='LOGIN' | 'DASHBOARD';