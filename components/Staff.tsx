
import React, { useState, useMemo, useRef, useEffect } from 'react';
import Table from './Table';
import { mockStaff, ICONS } from '../constants';
import type { Staff } from '../types';


const StaffFormModal: React.FC<{
    staffMember: Partial<Staff> | null;
    onClose: () => void;
    onSubmit: (staffMember: Staff) => void;
}> = ({ staffMember, onClose, onSubmit }) => {
    const [formData, setFormData] = useState<Partial<Staff>>({});

    useEffect(() => {
        setFormData(staffMember ? { ...staffMember } : { role: 'Instructor' });
    }, [staffMember]);

    if (!staffMember) return null;

    const isEditMode = !!formData.id;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalStaffData: Staff = {
            id: isEditMode ? formData.id! : `T${Math.floor(Math.random() * 1000)}`,
            name: formData.name || '',
            avatar: formData.avatar || `https://i.pravatar.cc/150?u=staff${Math.random()}`,
            role: formData.role || 'Instructor',
            email: formData.email || '',
            phone: formData.phone || '',
        };
        onSubmit(finalStaffData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">{isEditMode ? 'تعديل بيانات عضو الفريق' : 'إضافة عضو فريق جديد'}</h3>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800">{ICONS.close}</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">الاسم الكامل</label>
                        <input type="text" name="name" id="name" value={formData.name || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">البريد الإلكتروني</label>
                        <input type="email" name="email" id="email" value={formData.email || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">الهاتف</label>
                        <input type="tel" name="phone" id="phone" value={formData.phone || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="role" className="block text-sm font-medium text-slate-700 mb-1">الدور</label>
                        <select name="role" id="role" value={formData.role || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm">
                            <option value="Instructor">مدرب</option>
                            <option value="Admin">مسؤول</option>
                            <option value="Support">دعم فني</option>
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

const Staff: React.FC = () => {
    const [staffList, setStaffList] = useState<Staff[]>(mockStaff);
    const [roleFilter, setRoleFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [editingStaff, setEditingStaff] = useState<Partial<Staff> | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const filteredStaff = useMemo(() => {
        return staffList.filter(staff => {
            const roleMatch = roleFilter === 'all' || staff.role === roleFilter;
            const searchMatch = staff.name.toLowerCase().includes(searchTerm.toLowerCase()) || staff.email.toLowerCase().includes(searchTerm.toLowerCase());
            return roleMatch && searchMatch;
        });
    }, [staffList, roleFilter, searchTerm]);

    const handleEdit = (staff: Staff) => {
        setEditingStaff(staff);
    };
    
    const handleDelete = (staffId: string) => {
        if (window.confirm('هل أنت متأكد من رغبتك في حذف عضو الفريق هذا؟')) {
            setStaffList(prev => prev.filter(s => s.id !== staffId));
        }
    };

    const handleFormSubmit = (staffData: Staff) => {
        if (editingStaff && editingStaff.id) { // Update
            setStaffList(prev => prev.map(s => s.id === staffData.id ? staffData : s));
        } else { // Create
            setStaffList(prev => [staffData, ...prev]);
        }
        setEditingStaff(null);
    };

    const handleExport = () => {
        const headers: (keyof Staff)[] = ['id', 'name', 'avatar', 'role', 'email', 'phone'];
        const csvContent = [
            headers.join(','),
            ...filteredStaff.map(s => headers.map(header => `"${s[header]}"`).join(','))
        ].join('\n');
        
        const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'staff.csv');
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
            const headers = lines.shift()?.trim().split(',') as (keyof Staff)[];
            if (!headers || headers.length < 5) {
                alert('ملف CSV غير صالح.');
                return;
            }

            const newStaff: Staff[] = lines.map(line => {
                const values = line.trim().split(',');
                return headers.reduce((obj, header, index) => {
                    obj[header] = values[index].replace(/"/g, '');
                    return obj;
                }, {} as any);
            });
            
            setStaffList(prev => [...prev, ...newStaff]);
            alert(`${newStaff.length} عضو فريق تم استيرادهم بنجاح.`);
        };
        reader.readAsText(file);
        event.target.value = ''; // Reset file input
    };

    const getRoleTranslation = (role: Staff['role']) => {
        switch(role) {
            case 'Instructor': return 'مدرب';
            case 'Admin': return 'مسؤول';
            case 'Support': return 'دعم فني';
            default: return role;
        }
    }

    const columns = [
      {
        header: 'عضو الفريق',
        accessor: (staff: Staff) => (
          <div className="flex items-center">
            <img className="w-10 h-10 rounded-full" src={staff.avatar} alt={staff.name} />
            <div className="ps-3">
              <div className="text-base font-semibold">{staff.name}</div>
              <div className="font-normal text-slate-500">{staff.email}</div>
            </div>
          </div>
        )
      },
      {
        header: 'الدور',
        accessor: (staff: Staff) => <span className="font-medium">{getRoleTranslation(staff.role)}</span>
      },
      { header: 'الهاتف', accessor: (staff: Staff) => <span className="font-mono">{staff.phone}</span> },
      {
          header: 'إجراء',
          accessor: (staff: Staff) => (
            <div className="flex space-s-4">
                <button onClick={() => handleEdit(staff)} className="text-primary-600 hover:text-primary-800" title="تعديل">{ICONS.edit}</button>
                <button onClick={() => handleDelete(staff.id)} className="text-red-600 hover:text-red-800" title="حذف">{ICONS.delete}</button>
            </div>
          )
      }
    ];
  
    return (
        <div className="space-y-6">
            <StaffFormModal staffMember={editingStaff} onClose={() => setEditingStaff(null)} onSubmit={handleFormSubmit} />
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-slate-800">إدارة المحاضرين والفريق</h2>
                <div className="flex items-center gap-2 flex-wrap">
                     <button onClick={handleImportClick} className="bg-white border border-slate-300 text-slate-700 px-3 py-2 rounded-lg font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2">
                        {ICONS.upload} استيراد
                    </button>
                    <input type="file" ref={fileInputRef} onChange={handleFileImport} accept=".csv" className="hidden" />

                    <button onClick={handleExport} className="bg-white border border-slate-300 text-slate-700 px-3 py-2 rounded-lg font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2">
                        {ICONS.download} تصدير
                    </button>
                    <button onClick={() => setEditingStaff({})} className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                        إضافة عضو جديد
                    </button>
                </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-slate-200 flex flex-wrap items-center gap-4">
                <div className="flex-grow">
                    <label htmlFor="search-staff" className="sr-only">بحث</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-slate-400">
                           {ICONS.search}
                        </div>
                        <input 
                            type="text" 
                            id="search-staff" 
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-primary-500 focus:border-primary-500" 
                            placeholder="بحث بالاسم أو البريد..." 
                        />
                    </div>
                </div>
                <div className="flex-1 min-w-[200px]">
                    <label htmlFor="role-filter" className="text-sm font-medium text-slate-600">تصفية حسب الدور</label>
                    <select id="role-filter" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
                        <option value="all">الكل</option>
                        <option value="Instructor">مدرب</option>
                        <option value="Admin">مسؤول</option>
                        <option value="Support">دعم فني</option>
                    </select>
                </div>
            </div>

            <Table columns={columns} data={filteredStaff} />
        </div>
    );
};
  
export default Staff;
