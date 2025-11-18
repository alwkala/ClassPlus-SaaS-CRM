
import React, { useState, useMemo, useRef, useEffect } from 'react';
import Table from './Table';
import { mockStudents, mockCourses, ICONS } from '../constants';
import type { Student } from '../types';

const StatusBadge: React.FC<{ status: Student['status'] }> = ({ status }) => {
  const baseClasses = 'px-3 py-1 text-xs font-medium rounded-full inline-block';
  switch (status) {
    case 'Active':
      return <span className={`${baseClasses} bg-green-100 text-green-800`}>نشط</span>;
    case 'Inactive':
      return <span className={`${baseClasses} bg-slate-100 text-slate-800`}>غير نشط</span>;
    case 'Completed':
      return <span className={`${baseClasses} bg-blue-100 text-blue-800`}>مكتمل</span>;
    default:
      return null;
  }
};

const StudentFormModal: React.FC<{
    student: Partial<Student> | null;
    onClose: () => void;
    onSubmit: (student: Student) => void;
}> = ({ student, onClose, onSubmit }) => {
    const [formData, setFormData] = useState<Partial<Student>>({});

    useEffect(() => {
        setFormData(student ? { ...student } : { status: 'Active', enrollmentDate: new Date().toISOString().split('T')[0] });
    }, [student]);

    if (!student) return null;

    const isEditMode = !!formData.id;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalStudentData: Student = {
            id: isEditMode ? formData.id! : `S${Math.floor(Math.random() * 1000)}`,
            name: formData.name || '',
            avatar: formData.avatar || `https://i.pravatar.cc/150?u=${Math.random()}`,
            course: formData.course || '',
            enrollmentDate: formData.enrollmentDate || '',
            status: formData.status || 'Inactive',
        };
        onSubmit(finalStudentData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">{isEditMode ? 'تعديل بيانات الطالب' : 'إضافة طالب جديد'}</h3>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800">{ICONS.close}</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">الاسم الكامل</label>
                        <input type="text" name="name" id="name" value={formData.name || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="course" className="block text-sm font-medium text-slate-700 mb-1">الدورة</label>
                        <select name="course" id="course" value={formData.course || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm">
                            <option value="" disabled>اختر دورة...</option>
                            {mockCourses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                        </select>
                    </div>
                     <div>
                        <label htmlFor="status" className="block text-sm font-medium text-slate-700 mb-1">الحالة</label>
                        <select name="status" id="status" value={formData.status || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm">
                            <option value="Active">نشط</option>
                            <option value="Inactive">غير نشط</option>
                            <option value="Completed">مكتمل</option>
                        </select>
                    </div>
                    <div className="flex justify-end space-s-3 pt-4">
                        <button type="button" onClick={onClose} className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-semibold hover:bg-slate-200">إلغاء</button>
                        <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700">حفظ</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const Students: React.FC = () => {
    const [students, setStudents] = useState<Student[]>(mockStudents);
    const [statusFilter, setStatusFilter] = useState('all');
    const [courseFilter, setCourseFilter] = useState('all');
    const [editingStudent, setEditingStudent] = useState<Partial<Student> | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const filteredStudents = useMemo(() => {
        return students.filter(student => {
            const statusMatch = statusFilter === 'all' || student.status === statusFilter;
            const courseMatch = courseFilter === 'all' || student.course === courseFilter;
            return statusMatch && courseMatch;
        });
    }, [students, statusFilter, courseFilter]);

    const handleEdit = (student: Student) => {
        setEditingStudent(student);
    };
    
    const handleDelete = (studentId: string) => {
        if (window.confirm('هل أنت متأكد من رغبتك في حذف هذا الطالب؟')) {
            setStudents(prev => prev.filter(s => s.id !== studentId));
        }
    };

    const handleFormSubmit = (studentData: Student) => {
        if (editingStudent && editingStudent.id) { // Update
            setStudents(prev => prev.map(s => s.id === studentData.id ? studentData : s));
        } else { // Create
            setStudents(prev => [studentData, ...prev]);
        }
        setEditingStudent(null);
    };

    const handleExport = () => {
        const headers = ['id', 'name', 'avatar', 'course', 'enrollmentDate', 'status'];
        const csvContent = [
            headers.join(','),
            ...filteredStudents.map(s => headers.map(header => `"${s[header as keyof Student]}"`).join(','))
        ].join('\n');
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'students.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target?.result as string;
            const lines = text.split('\n').filter(line => line.trim() !== '');
            const headers = lines.shift()?.trim().split(',') as (keyof Student)[];
            if (!headers || headers.length < 5) {
                alert('ملف CSV غير صالح.');
                return;
            }

            const newStudents: Student[] = lines.map(line => {
                const values = line.trim().split(',');
                return headers.reduce((obj, header, index) => {
                    obj[header] = values[index].replace(/"/g, '');
                    return obj;
                }, {} as any);
            });
            
            setStudents(prev => [...prev, ...newStudents]);
            alert(`${newStudents.length} طالب تم استيرادهم بنجاح.`);
        };
        reader.readAsText(file);
        event.target.value = ''; // Reset file input
    };

    const columns = [
        {
            header: 'الطالب',
            accessor: (student: Student) => (
                <div className="flex items-center">
                <img className="w-10 h-10 rounded-full" src={student.avatar} alt={student.name} />
                <div className="ps-3">
                    <div className="text-base font-semibold">{student.name}</div>
                    <div className="font-normal text-slate-500">{student.id}</div>
                </div>
                </div>
            )
        },
        { header: 'الدورة', accessor: (student: Student) => student.course },
        { header: 'تاريخ التسجيل', accessor: (student: Student) => student.enrollmentDate },
        { header: 'الحالة', accessor: (student: Student) => <StatusBadge status={student.status} /> },
        {
            header: 'إجراء',
            accessor: (student: Student) => (
                <div className="flex space-s-4">
                    <button onClick={() => handleEdit(student)} className="text-primary-600 hover:text-primary-800" title="تعديل">{ICONS.edit}</button>
                    <button onClick={() => handleDelete(student.id)} className="text-red-600 hover:text-red-800" title="حذف">{ICONS.delete}</button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6">
            <StudentFormModal student={editingStudent} onClose={() => setEditingStudent(null)} onSubmit={handleFormSubmit} />
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-slate-800">إدارة الطلاب</h2>
                <div className="flex items-center gap-2 flex-wrap">
                    <button onClick={handleImportClick} className="bg-white border border-slate-300 text-slate-700 px-3 py-2 rounded-lg font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2">
                        {ICONS.upload} استيراد
                    </button>
                    <input type="file" ref={fileInputRef} onChange={handleFileImport} accept=".csv" className="hidden" />

                    <button onClick={handleExport} className="bg-white border border-slate-300 text-slate-700 px-3 py-2 rounded-lg font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2">
                        {ICONS.download} تصدير
                    </button>

                    <button onClick={() => setEditingStudent({})} className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                        إضافة طالب جديد
                    </button>
                </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-slate-200 flex flex-wrap items-center gap-4">
                <div className="flex-1 min-w-[150px]">
                    <label htmlFor="status-filter" className="text-sm font-medium text-slate-600">تصفية حسب الحالة</label>
                    <select id="status-filter" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
                        <option value="all">الكل</option>
                        <option value="Active">نشط</option>
                        <option value="Inactive">غير نشط</option>
                        <option value="Completed">مكتمل</option>
                    </select>
                </div>
                <div className="flex-1 min-w-[150px]">
                    <label htmlFor="course-filter" className="text-sm font-medium text-slate-600">تصفية حسب الدورة</label>
                    <select id="course-filter" value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
                        <option value="all">الكل</option>
                        {mockCourses.map(course => (
                            <option key={course.id} value={course.name}>{course.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <Table columns={columns} data={filteredStudents} />
        </div>
    );
};

export default Students;
