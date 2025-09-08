
import React from 'react';

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-white border-b">
      <h1 className="text-xl font-bold text-gray-800 md:text-2xl">마케팅 메이트</h1>
      <div className="flex items-center space-x-2">
        <span className="hidden sm:block font-semibold">김사장님</span>
        <UserIcon />
      </div>
    </header>
  );
};

export default Header;
