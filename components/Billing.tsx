
import React, { useState, useMemo, useRef, useEffect } from 'react';
import Table from './Table';
import { mockPayments, mockStudents, ICONS } from '../constants';
import type { Payment } from '../types';

const PaymentStatusBadge: React.FC<{ status: Payment['status'] }> = ({ status }) => {
    const baseClasses = 'px-3 py-1 text-xs font-medium rounded-full inline-block';
    switch (status) {
      case 'Paid':
        return <span className={`${baseClasses} bg-green-100 text-green-800`}>مدفوع</span>;
      case 'Pending':
        return <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>قيد الانتظار</span>;
      case 'Overdue':
        return <span className={`${baseClasses} bg-red-100 text-red-800`}>متأخر</span>;
      default:
        return null;
    }
};

const PaymentFormModal: React.FC<{
    payment: Partial<Payment> | null;
    onClose: () => void;
    onSubmit: (payment: Payment) => void;
}> = ({ payment, onClose, onSubmit }) => {
    const [formData, setFormData] = useState<Partial<Payment>>({});

    useEffect(() => {
        setFormData(payment ? { ...payment } : { 
            status: 'Pending', 
            date: new Date().toISOString().split('T')[0],
            paymentMethod: 'Cash'
        });
    }, [payment]);

    if (!payment) return null;

    const isEditMode = !!formData.id;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const finalValue = type === 'number' ? parseFloat(value) : value;
        setFormData(prev => ({ ...prev, [name]: finalValue }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalPaymentData: Payment = {
            id: isEditMode ? formData.id! : `P${Math.floor(Math.random() * 1000)}`,
            invoiceId: isEditMode ? formData.invoiceId! : `INV-${Math.floor(Math.random() * 10000)}`,
            studentName: formData.studentName || '',
            amount: formData.amount || 0,
            date: formData.date || '',
            status: formData.status || 'Pending',
            paymentMethod: formData.paymentMethod || 'Cash',
            transactionCode: formData.status === 'Paid' 
                ? (formData.transactionCode || `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`)
                : '',
        };
        onSubmit(finalPaymentData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold">{isEditMode ? 'تعديل الفاتورة' : 'إنشاء فاتورة جديدة'}</h3>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800">{ICONS.close}</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="studentName" className="block text-sm font-medium text-slate-700 mb-1">الطالب</label>
                            <select name="studentName" id="studentName" value={formData.studentName || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm">
                                <option value="" disabled>اختر طالب...</option>
                                {mockStudents.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                            </select>
                        </div>
                         <div>
                            <label htmlFor="amount" className="block text-sm font-medium text-slate-700 mb-1">المبلغ</label>
                            <input type="number" name="amount" id="amount" value={formData.amount || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm" />
                        </div>
                         <div>
                            <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-1">تاريخ الاستحقاق</label>
                            <input type="date" name="date" id="date" value={formData.date || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm" />
                        </div>
                         <div>
                            <label htmlFor="status" className="block text-sm font-medium text-slate-700 mb-1">الحالة</label>
                            <select name="status" id="status" value={formData.status || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm">
                                <option value="Pending">قيد الانتظار</option>
                                <option value="Paid">مدفوع</option>
                                <option value="Overdue">متأخر</option>
                            </select>
                        </div>
                         <div>
                            <label htmlFor="paymentMethod" className="block text-sm font-medium text-slate-700 mb-1">وسيلة الدفع</label>
                            <select name="paymentMethod" id="paymentMethod" value={formData.paymentMethod || ''} onChange={handleChange} required className="w-full border-slate-300 rounded-md shadow-sm">
                                <option value="Cash">نقدي</option>
                                <option value="Credit Card">بطاقة ائتمان</option>
                                <option value="Bank Transfer">تحويل بنكي</option>
                                <option value="PayPal">PayPal</option>
                            </select>
                        </div>
                         {formData.status === 'Paid' && (
                            <div>
                                <label htmlFor="transactionCode" className="block text-sm font-medium text-slate-700 mb-1">كود العملية</label>
                                <input type="text" name="transactionCode" id="transactionCode" value={formData.transactionCode || ''} onChange={handleChange} className="w-full border-slate-300 rounded-md shadow-sm" placeholder="يتم إنشاؤه تلقائياً إذا ترك فارغاً" />
                            </div>
                        )}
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


const Billing: React.FC = () => {
    const [payments, setPayments] = useState<Payment[]>(mockPayments);
    const [statusFilter, setStatusFilter] = useState('all');
    const [paymentMethodFilter, setPaymentMethodFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [editingPayment, setEditingPayment] = useState<Partial<Payment> | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const filteredPayments = useMemo(() => {
        return payments.filter(payment => {
            const statusMatch = statusFilter === 'all' || payment.status === statusFilter;
            const methodMatch = paymentMethodFilter === 'all' || payment.paymentMethod === paymentMethodFilter;
            const searchMatch = payment.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || payment.invoiceId.toLowerCase().includes(searchTerm.toLowerCase());
            return statusMatch && methodMatch && searchMatch;
        });
    }, [payments, statusFilter, paymentMethodFilter, searchTerm]);

    const handleEdit = (payment: Payment) => {
        setEditingPayment(payment);
    };

    const handleDelete = (paymentId: string) => {
        if (window.confirm('هل أنت متأكد من رغبتك في حذف هذه الفاتورة؟')) {
            setPayments(prev => prev.filter(p => p.id !== paymentId));
        }
    };
    
    const handleFormSubmit = (paymentData: Payment) => {
        if (editingPayment && editingPayment.id) { // Update
            setPayments(prev => prev.map(p => p.id === paymentData.id ? paymentData : p));
        } else { // Create
            setPayments(prev => [paymentData, ...prev]);
        }
        setEditingPayment(null);
    };

    const handleExport = () => {
        const headers: (keyof Payment)[] = ['id', 'studentName', 'invoiceId', 'amount', 'date', 'status', 'paymentMethod', 'transactionCode'];
        const csvContent = [
            headers.join(','),
            ...filteredPayments.map(p => headers.map(header => `"${p[header]}"`).join(','))
        ].join('\n');
        
        const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'payments.csv');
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
            try {
                const text = e.target?.result as string;
                const lines = text.split('\n').filter(line => line.trim() !== '');
                const headers = lines.shift()?.trim().split(',') as (keyof Payment)[];
                if (!headers || !headers.includes('invoiceId') || !headers.includes('studentName')) {
                    throw new Error('ملف CSV غير صالح أو يفتقد لأعمدة أساسية.');
                }

                const newPayments: Payment[] = lines.map(line => {
                    const values = line.trim().split(',');
                    const paymentObject = headers.reduce((obj, header, index) => {
                        let value: string | number = values[index]?.replace(/"/g, '') || '';
                        if (header === 'amount') {
                            value = parseFloat(value) || 0;
                        }
                        obj[header] = value;
                        return obj;
                    }, {} as any);
                    return paymentObject;
                });
                
                setPayments(prev => [...prev, ...newPayments]);
                alert(`${newPayments.length} فاتورة تم استيرادها بنجاح.`);
            } catch (error) {
                alert(`فشل الاستيراد: ${error instanceof Error ? error.message : 'خطأ غير معروف'}`);
            }
        };
        reader.readAsText(file);
        event.target.value = ''; // Reset file input
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text).then(() => {
            alert('تم نسخ الكود!');
        }, (err) => {
            console.error('Failed to copy: ', err);
        });
    };

    const columns = [
        { header: 'رقم الفاتورة', accessor: (p: Payment) => <span className="font-mono font-semibold">{p.invoiceId}</span> },
        { header: 'اسم الطالب', accessor: (p: Payment) => p.studentName },
        { header: 'المبلغ', accessor: (p: Payment) => `$${p.amount.toFixed(2)}` },
        { header: 'تاريخ الاستحقاق', accessor: (p: Payment) => p.date },
        { header: 'الحالة', accessor: (p: Payment) => <PaymentStatusBadge status={p.status} /> },
        { header: 'وسيلة الدفع', accessor: (p: Payment) => p.paymentMethod },
        { 
            header: 'كود العملية', 
            accessor: (p: Payment) => p.transactionCode ? (
                <div className="flex items-center gap-2 font-mono">
                    <span>{p.transactionCode}</span>
                    <button onClick={() => copyToClipboard(p.transactionCode)} className="text-slate-500 hover:text-primary-600" title="نسخ">{ICONS.copy}</button>
                </div>
            ) : '-'
        },
        {
          header: 'إجراء',
          accessor: (p: Payment) => (
            <div className="flex space-s-4">
                <button onClick={() => handleEdit(p)} className="text-primary-600 hover:text-primary-800" title="تعديل">{ICONS.edit}</button>
                <button onClick={() => handleDelete(p.id)} className="text-red-600 hover:text-red-800" title="حذف">{ICONS.delete}</button>
            </div>
          )
        }
    ];

    return (
        <div className="space-y-6">
            <PaymentFormModal payment={editingPayment} onClose={() => setEditingPayment(null)} onSubmit={handleFormSubmit} />
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-slate-800">الفواتير والمدفوعات</h2>
                 <div className="flex items-center gap-2 flex-wrap">
                    <button onClick={handleImportClick} className="bg-white border border-slate-300 text-slate-700 px-3 py-2 rounded-lg font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2">
                        {ICONS.upload} استيراد
                    </button>
                    <input type="file" ref={fileInputRef} onChange={handleFileImport} accept=".csv" className="hidden" />

                    <button onClick={handleExport} className="bg-white border border-slate-300 text-slate-700 px-3 py-2 rounded-lg font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2">
                        {ICONS.download} تصدير
                    </button>
                    <button onClick={() => setEditingPayment({})} className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                        إنشاء فاتورة
                    </button>
                </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                     <label htmlFor="search-payment" className="sr-only">بحث</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-slate-400">
                           {ICONS.search}
                        </div>
                        <input 
                            type="text" 
                            id="search-payment" 
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-primary-500 focus:border-primary-500" 
                            placeholder="بحث بالطالب أو الفاتورة..." 
                        />
                    </div>
                </div>
                 <div className="flex-1 min-w-[150px]">
                    <label htmlFor="status-filter" className="text-sm font-medium text-slate-600">تصفية حسب الحالة</label>
                    <select id="status-filter" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
                        <option value="all">الكل</option>
                        <option value="Paid">مدفوع</option>
                        <option value="Pending">قيد الانتظار</option>
                        <option value="Overdue">متأخر</option>
                    </select>
                </div>
                <div className="flex-1 min-w-[150px]">
                    <label htmlFor="method-filter" className="text-sm font-medium text-slate-600">تصفية حسب وسيلة الدفع</label>
                    <select id="method-filter" value={paymentMethodFilter} onChange={(e) => setPaymentMethodFilter(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
                        <option value="all">الكل</option>
                        <option value="Cash">نقدي</option>
                        <option value="Credit Card">بطاقة ائتمان</option>
                        <option value="Bank Transfer">تحويل بنكي</option>
                        <option value="PayPal">PayPal</option>
                    </select>
                </div>
            </div>

            <Table columns={columns} data={filteredPayments} />
        </div>
    );
};

export default Billing;
