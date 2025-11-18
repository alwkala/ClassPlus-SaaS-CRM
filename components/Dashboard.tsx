
import React from 'react';
import Card from './Card';
import Table from './Table';
import { ICONS, mockStudents, mockPayments } from '../constants';
import { Student } from '../types';

const Dashboard: React.FC = () => {
    const recentStudentsColumns = [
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
    ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">أهلاً بعودتك، مدير!</h2>
        <p className="text-slate-500 mt-1">هنا ملخص نشاط الأكاديمية.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="إجمالي الطلاب" value="125" icon={ICONS.students} change="+5.2% هذا الشهر" changeType="increase" />
        <Card title="الدورات النشطة" value="8" icon={ICONS.courses} />
        <Card title="إجمالي الإيرادات" value="$25,650" icon={ICONS.billing} change="+12% هذا الشهر" changeType="increase" />
        <Card title="الموظفين" value="12" icon={ICONS.staff} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold mb-4">الطلاب الجدد</h3>
            <Table columns={recentStudentsColumns} data={mockStudents.slice(0, 4)} />
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-4">المدفوعات الأخيرة</h3>
          <div className="bg-white p-4 rounded-lg shadow space-y-4">
            {mockPayments.slice(0,4).map(payment => (
                <div key={payment.id} className="flex items-center justify-between">
                    <div>
                        <p className="font-semibold">{payment.studentName}</p>
                        <p className="text-xs text-slate-500">{payment.invoiceId}</p>
                    </div>
                    <div className="text-left">
                        <p className="font-bold text-lg">${payment.amount}</p>
                         <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          payment.status === 'Paid' ? 'bg-green-100 text-green-800' :
                          payment.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {payment.status === 'Paid' ? 'مدفوع' : payment.status === 'Pending' ? 'قيد الانتظار' : 'متأخر'}
                        </span>
                    </div>
                </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
