import React from 'react';

interface CardProps {
  title: string;
  value: string;
  // Fix: Specified that icon accepts a className prop to satisfy React.cloneElement's typing.
  icon: React.ReactElement<{ className?: string }>;
  change?: string;
  changeType?: 'increase' | 'decrease';
}

const Card: React.FC<CardProps> = ({ title, value, icon, change, changeType }) => {
  const changeColor = changeType === 'increase' ? 'text-green-500' : 'text-red-500';
  
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between transition-transform transform hover:-translate-y-1">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-3xl font-bold text-slate-800 mt-1">{value}</p>
        {change && (
          <p className={`text-sm mt-2 ${changeColor}`}>
            {change}
          </p>
        )}
      </div>
      <div className="bg-primary-100 text-primary-600 rounded-full p-4">
        {/* The icon prop is now correctly typed, allowing `className` to be passed without error. */}
        {React.cloneElement(icon, { className: "h-8 w-8" })}
      </div>
    </div>
  );
};

export default Card;
