import React from 'react';

export interface Student {
  id: string;
  name: string;
  avatar: string;
  course: string;
  enrollmentDate: string;
  status: 'Active' | 'Inactive' | 'Completed';
}

export interface Course {
  id: string;
  name: string;
  instructor: string;
  schedule: string;
  enrolled: number;
  capacity: number;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  type: 'Online' | 'Offline';
  location: string; // Will hold classroom for Offline, link for Online
}

export interface Staff {
  id: string;
  name: string;
  avatar: string;
  role: 'Instructor' | 'Admin' | 'Support';
  email: string;
  phone: string;
}

export interface Payment {
  id: string;
  studentName: string;
  invoiceId: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  paymentMethod: 'Credit Card' | 'Bank Transfer' | 'Cash' | 'PayPal';
  transactionCode: string;
}