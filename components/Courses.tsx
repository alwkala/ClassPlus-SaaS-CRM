
import React, { useState, useMemo, useRef } from 'react';
import Table from './Table';
import { mockCourses, mockStaff, ICONS } from '../constants';
import type { Course } from '../types';

const CourseProgress: React.FC<{ enrolled: number, capacity: number }> = ({ enrolled, capacity }) => {
    const percentage = capacity > 0 ? Math.round((enrolled / capacity) * 100) : 0;
    return (
        <div>
            <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-slate-700">{enrolled} / {capacity}</span>
                <span className="text-sm font-medium text-slate-700">{percentage}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2.5">
                <div className="bg-primary-600 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
            </div>
        </div>
    );
};

const CourseStatusBadge: React.FC<{ status: Course['status'] }> = ({ status }) => {
  const baseClasses = 'px-3 py-1 text-xs font-medium rounded-full inline-block';
  switch (status) {
    case 'Ongoing':
      return <span className={`${baseClasses} bg-green-100 text-green-800`}>جارية</span>;
    case 'Upcoming':
      return <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>قادمة</span>;
    case 'Completed':
      return <span className={`${baseClasses} bg-blue-100 text-blue-800`}>مكتملة</span>;
    default:
      return null;
  }
};


const CourseFormModal: React.FC<{
    course: Partial<Course> | null;
    onClose: () => void;
    onSubmit: (course: Course) => void;
}> = ({ course, onClose, onSubmit }) => {
    const [formData, setFormData] = useState<Partial<Course>>({});
    
    React.useEffect(() => {
        setFormData(course ? { ...course } : { enrolled: 0, status: 'Upcoming', type: 'Offline', location: '' });
    }, [course]);

    if (!course) return null;

    const isEditMode = !!formData.id;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const finalValue = type === 'number' ? parseInt(value, 10) : value;
        setFormData(prev => ({ ...prev, [name]: finalValue }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalCourseData: Course = {
            id: isEditMode ? formData.id! : `C${Math.floor(Math.random() * 1000)}`,
            name: formData.name || '',
            instructor: formData.instructor || '',
            schedule: formData.schedule || '',
            enrolled: formData.enrolled || 0,
            capacity: formData.capacity || 0,
            status: formData.status || 'Upcoming',
            type: formData.type || 'Offline',
            location: formData.location || '',
        };
        onSubmit(finalCourseData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">{isEditMode ? 'تعديل بيانات الدورة' : 'إضافة دورة جديدة'}</h3>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800">{ICONS.close}</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">اسم الدورة</label>
                            <input type="text" name="name" id="name" value={formData.name || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm" />
                        </div>
                        <div>
                            <label htmlFor="instructor" className="block text-sm font-medium text-slate-700 mb-1">المدرب</label>
                            <select name="instructor" id="instructor" value={formData.instructor || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm">
                                <option value="" disabled>اختر مدرب...</option>
                                {mockStaff.filter(s => s.role === 'Instructor').map(i => <option key={i.id} value={i.name}>{i.name}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="schedule" className="block text-sm font-medium text-slate-700 mb-1">الجدول الزمني</label>
                        <input type="text" name="schedule" id="schedule" value={formData.schedule || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm" placeholder="مثال: أحد, ثلاثاء 6-8 مساءً" />
                    </div>
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div>
                           <label htmlFor="capacity" className="block text-sm font-medium text-slate-700 mb-1">السعة</label>
                           <input type="number" name="capacity" id="capacity" value={formData.capacity || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm" />
                        </div>
                        <div>
                           <label htmlFor="status" className="block text-sm font-medium text-slate-700 mb-1">الحالة</label>
                           <select name="status" id="status" value={formData.status || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm">
                               <option value="Upcoming">قادمة</option>
                               <option value="Ongoing">جارية</option>
                               <option value="Completed">مكتملة</option>
                           </select>
                        </div>
                         <div>
                           <label htmlFor="type" className="block text-sm font-medium text-slate-700 mb-1">النوع</label>
                           <select name="type" id="type" value={formData.type || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm">
                               <option value="Offline">حضوري</option>
                               <option value="Online">اونلاين</option>
                           </select>
                        </div>
                    </div>
                     <div>
                        <label htmlFor="location" className="block text-sm font-medium text-slate-700 mb-1">
                            {formData.type === 'Online' ? 'رابط الدورة (اونلاين)' : 'اسم القاعة / العنوان (حضوري)'}
                        </label>
                        <input 
                            type="text" 
                            name="location" 
                            id="location" 
                            value={formData.location || ''} 
                            onChange={handleChange} required 
                            className="w-full border-slate-300 rounded-md shadow-sm"
                            placeholder={formData.type === 'Online' ? 'https://...' : 'مثال: القاعة 101'}
                        />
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


const Courses: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>(mockCourses);
    const [instructorFilter, setInstructorFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [typeFilter, setTypeFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [editingCourse, setEditingCourse] = useState<Partial<Course> | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const uniqueInstructors = [...new Set(mockStaff.filter(s => s.role === 'Instructor').map(item => item.name))];

    const filteredCourses = useMemo(() => {
        return courses.filter(course => {
            const instructorMatch = instructorFilter === 'all' || course.instructor === instructorFilter;
            const statusMatch = statusFilter === 'all' || course.status === statusFilter;
            const typeMatch = typeFilter === 'all' || course.type === typeFilter;
            const searchMatch = course.name.toLowerCase().includes(searchTerm.toLowerCase());
            return instructorMatch && searchMatch && statusMatch && typeMatch;
        });
    }, [courses, instructorFilter, searchTerm, statusFilter, typeFilter]);
    
    const handleEdit = (course: Course) => {
        setEditingCourse(course);
    };

    const handleDelete = (courseId: string) => {
        if (window.confirm('هل أنت متأكد من رغبتك في حذف هذه الدورة؟')) {
            setCourses(prev => prev.filter(c => c.id !== courseId));
        }
    };
    
    const handleFormSubmit = (courseData: Course) => {
        if (editingCourse && editingCourse.id) { // Update
            setCourses(prev => prev.map(c => c.id === courseData.id ? courseData : c));
        } else { // Create
            setCourses(prev => [courseData, ...prev]);
        }
        setEditingCourse(null);
    };

    const handleExport = () => {
        const headers: (keyof Course)[] = ['id', 'name', 'instructor', 'schedule', 'enrolled', 'capacity', 'status', 'type', 'location'];
        const csvContent = [
            headers.join(','),
            ...filteredCourses.map(c => headers.map(header => `"${c[header]}"`).join(','))
        ].join('\n');
        
        const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'courses.csv');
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
            const headers = lines.shift()?.trim().split(',') as (keyof Course)[];
            if (!headers || headers.length < 8) { 
                alert('ملف CSV غير صالح.');
                return;
            }

            const newCourses: Course[] = lines.map(line => {
                 const values = line.trim().split(',');
                 const courseObject = headers.reduce((obj, header, index) => {
                    let value: string | number = values[index].replace(/"/g, '');
                    if (header === 'enrolled' || header === 'capacity') {
                        value = parseInt(value, 10) || 0;
                    }
                    obj[header] = value;
                    return obj;
                }, {} as any);
                return courseObject;
            });
            
            setCourses(prev => [...prev, ...newCourses]);
            alert(`${newCourses.length} دورة تم استيرادها بنجاح.`);
        };
        reader.readAsText(file);
        event.target.value = ''; // Reset file input
    };


    const columns = [
        { header: 'اسم الدورة', accessor: (course: Course) => <span className="font-semibold">{course.name}</span> },
        { header: 'المدرب', accessor: (course: Course) => course.instructor },
        {
          header: 'النوع والمكان/الرابط',
          accessor: (course: Course) => (
            <div>
                <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${course.type === 'Online' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800'}`}>
                    {course.type === 'Online' ? 'اونلاين' : 'حضوري'}
                </span>
                {course.type === 'Online' ? (
                     <a href={course.location} target="_blank" rel="noopener noreferrer" className="block text-sm text-primary-600 hover:underline truncate" title={course.location}>
                        رابط الدورة
                    </a>
                ) : (
                    <span className="block text-sm text-slate-600">{course.location}</span>
                )}
            </div>
          )
        },
        {
        header: 'الإشغال',
        accessor: (course: Course) => <CourseProgress enrolled={course.enrolled} capacity={course.capacity} />
        },
        { header: 'الحالة', accessor: (course: Course) => <CourseStatusBadge status={course.status} /> },
        {
        header: 'إجراء',
        accessor: (course: Course) => (
            <div className="flex space-s-4">
                <button onClick={() => handleEdit(course)} className="text-primary-600 hover:text-primary-800" title="تعديل">{ICONS.edit}</button>
                <button onClick={() => handleDelete(course.id)} className="text-red-600 hover:text-red-800" title="حذف">{ICONS.delete}</button>
            </div>
        )
        }
    ];

    return (
        <div className="space-y-6">
            <CourseFormModal course={editingCourse} onClose={() => setEditingCourse(null)} onSubmit={handleFormSubmit} />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-slate-800">إدارة الدورات</h2>
                <div className="flex items-center gap-2 flex-wrap">
                    <button onClick={handleImportClick} className="bg-white border border-slate-300 text-slate-700 px-3 py-2 rounded-lg font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2">
                        {ICONS.upload} استيراد
                    </button>
                    <input type="file" ref={fileInputRef} onChange={handleFileImport} accept=".csv" className="hidden" />

                    <button onClick={handleExport} className="bg-white border border-slate-300 text-slate-700 px-3 py-2 rounded-lg font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2">
                        {ICONS.download} تصدير
                    </button>
                    <button onClick={() => setEditingCourse({})} className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                        إضافة دورة جديدة
                    </button>
                </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-slate-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="lg:col-span-1">
                    <label htmlFor="search-course" className="sr-only">بحث عن دورة</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-slate-400">
                           {ICONS.search}
                        </div>
                        <input 
                            type="text" 
                            id="search-course" 
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-primary-500 focus:border-primary-500" 
                            placeholder="بحث بالاسم..." 
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="instructor-filter" className="text-sm font-medium text-slate-600 sr-only">تصفية حسب المدرب</label>
                    <select id="instructor-filter" value={instructorFilter} onChange={(e) => setInstructorFilter(e.target.value)} className="block w-full p-2 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-primary-500 focus:border-primary-500">
                        <option value="all">كل المدربين</option>
                        {uniqueInstructors.map(instructor => (
                            <option key={instructor} value={instructor}>{instructor}</option>
                        ))}
                    </select>
                </div>
                 <div>
                    <label htmlFor="status-filter" className="text-sm font-medium text-slate-600 sr-only">تصفية حسب الحالة</label>
                    <select id="status-filter" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="block w-full p-2 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-primary-500 focus:border-primary-500">
                        <option value="all">كل الحالات</option>
                        <option value="Upcoming">قادمة</option>
                        <option value="Ongoing">جارية</option>
                        <option value="Completed">مكتملة</option>
                    </select>
                </div>
                 <div>
                    <label htmlFor="type-filter" className="text-sm font-medium text-slate-600 sr-only">تصفية حسب النوع</label>
                    <select id="type-filter" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="block w-full p-2 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-primary-500 focus:border-primary-500">
                        <option value="all">كل الأنواع</option>
                        <option value="Offline">حضوري</option>
                        <option value="Online">اونلاين</option>
                    </select>
                </div>
            </div>

            <Table columns={columns} data={filteredCourses} />
        </div>
    );
};

export default Courses;
