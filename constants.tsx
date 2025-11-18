import React from 'react';
import type { Student, Course, Staff, Payment } from './types';

export const mockStudents: Student[] = [
  { id: 'S001', name: 'أحمد محمود', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', course: 'تطوير الويب الكامل', enrollmentDate: '2023-09-01', status: 'Active' },
  { id: 'S002', name: 'فاطمة علي', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d', course: 'علوم البيانات', enrollmentDate: '2023-09-05', status: 'Active' },
  { id: 'S003', name: 'خالد سعيد', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d', course: 'التسويق الرقمي', enrollmentDate: '2023-08-20', status: 'Completed' },
  { id: 'S004', name: 'نور حسن', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026707d', course: 'تصميم واجهات المستخدم', enrollmentDate: '2023-09-10', status: 'Active' },
  { id: 'S005', name: 'يوسف إبراهيم', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026708d', course: 'تطوير تطبيقات الجوال', enrollmentDate: '2023-07-15', status: 'Inactive' },
];

export const mockCourses: Course[] = [
  { id: 'C01', name: 'تطوير الويب الكامل', instructor: 'د. ليلى قاسم', schedule: 'أحد, ثلاثاء, خميس 6-8 مساءً', enrolled: 25, capacity: 30, status: 'Ongoing', type: 'Offline', location: 'القاعة 101' },
  { id: 'C02', name: 'علوم البيانات', instructor: 'م. عمر الشريف', schedule: 'اثنين, أربعاء 7-9 مساءً', enrolled: 18, capacity: 25, status: 'Ongoing', type: 'Online', location: 'https://zoom.us/j/123456789' },
  { id: 'C03', name: 'التسويق الرقمي', instructor: 'أ. سارة كامل', schedule: 'سبت, اثنين 5-7 مساءً', enrolled: 30, capacity: 30, status: 'Completed', type: 'Offline', location: 'القاعة 203' },
  { id: 'C04', name: 'تصميم واجهات المستخدم', instructor: 'م. هدى مصطفى', schedule: 'ثلاثاء, خميس 4-6 مساءً', enrolled: 22, capacity: 25, status: 'Upcoming', type: 'Online', location: 'https://meet.google.com/xyz-abc' },
  { id: 'C05', name: 'تطوير تطبيقات الجوال', instructor: 'م. علي رضا', schedule: 'أحد, ثلاثاء 8-10 مساءً', enrolled: 15, capacity: 20, status: 'Completed', type: 'Offline', location: 'معمل الحاسوب B' },
];

export const mockStaff: Staff[] = [
    { id: 'T01', name: 'د. ليلى قاسم', avatar: 'https://i.pravatar.cc/150?u=staff1', role: 'Instructor', email: 'laila.q@class.plus', phone: '555-0101' },
    { id: 'T02', name: 'م. عمر الشريف', avatar: 'https://i.pravatar.cc/150?u=staff2', role: 'Instructor', email: 'omar.s@class.plus', phone: '555-0102' },
    { id: 'A01', name: 'ريم عبد الله', avatar: 'https://i.pravatar.cc/150?u=staff3', role: 'Admin', email: 'reem.a@class.plus', phone: '555-0103' },
    { id: 'S01', name: 'باسم حمدي', avatar: 'https://i.pravatar.cc/150?u=staff4', role: 'Support', email: 'bassem.h@class.plus', phone: '555-0104' },
];

export const mockPayments: Payment[] = [
    { id: 'P001', studentName: 'أحمد محمود', invoiceId: 'INV-123', amount: 500, date: '2023-09-01', status: 'Paid', paymentMethod: 'Credit Card', transactionCode: 'TXN-ABC123XYZ' },
    { id: 'P002', studentName: 'فاطمة علي', invoiceId: 'INV-124', amount: 650, date: '2023-09-05', status: 'Paid', paymentMethod: 'Bank Transfer', transactionCode: 'TXN-DEF456UVW' },
    { id: 'P003', studentName: 'نور حسن', invoiceId: 'INV-125', amount: 400, date: '2023-10-10', status: 'Pending', paymentMethod: 'Cash', transactionCode: '' },
    { id: 'P004', studentName: 'محمد صلاح', invoiceId: 'INV-120', amount: 500, date: '2023-08-15', status: 'Overdue', paymentMethod: 'PayPal', transactionCode: '' },
];

export const ICONS = {
    dashboard: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
    students: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.975 5.975 0 0112 13a5.975 5.975 0 013 1.003m-3-1.003A4.002 4.002 0 0112 4.354M7 16a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
    courses: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 6.348l4.5 2.652-4.5 2.652V6.348zm0 0V3.75m0 2.598l4.5 2.652m-4.5-2.652l-4.5 2.652m4.5-2.652V3.75m0 14.25v-2.598m0 2.598l4.5-2.652m-4.5 2.652l-4.5-2.652m4.5 2.652v2.598M12 6.253l4.5 2.652-4.5 2.652m0 0l4.5 2.652-4.5 2.652" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253V3.75m0 16.5v-2.598" /></svg>,
    staff: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
    billing: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
    search: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
    notification: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
    chevronDown: <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>,
    menu: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>,
    chevronDoubleRight: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="m5.25 4.5 7.5 7.5-7.5 7.5m6-15 7.5 7.5-7.5 7.5" /></svg>,
    chevronDoubleLeft: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L-7.5-7.5 7.5-7.5" /></svg>,
    edit: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>,
    delete: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>,
    upload: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>,
    download: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>,
    close: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>,
    copy: <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>,
};