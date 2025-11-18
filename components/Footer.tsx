
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 p-4 text-center">
      <p className="text-sm text-slate-500">
        &copy; {new Date().getFullYear()} ClassPlus. جميع الحقوق محفوظة. تطوير بواسطة{' '}
        <a href="https://eplusweb.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-600 hover:underline">
          eplusweb.com
        </a>
      </p>
    </footer>
  );
};

export default Footer;
