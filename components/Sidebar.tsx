import React from 'react';
import type { Page } from '../App';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const DashboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const GeneratorIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>;
const LibraryIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>;
const ProfileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const ToggleLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>;
const ToggleRightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>;


const NavItem: React.FC<{
  icon: JSX.Element;
  label: string;
  isActive: boolean;
  isSidebarOpen: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, isSidebarOpen, onClick }) => (
  <a
    href="#"
    onClick={(e) => { e.preventDefault(); onClick(); }}
    className={`flex items-center px-4 py-2 mt-5 rounded-lg transition-colors duration-300 transform ${
      isActive ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-200 hover:text-gray-700'
    } ${!isSidebarOpen && 'justify-center'}`}
    title={isSidebarOpen ? '' : label}
  >
    {React.cloneElement(icon, { className: isSidebarOpen ? 'h-6 w-6' : 'h-8 w-8' })}
    {isSidebarOpen && <span className="mx-4 font-medium">{label}</span>}
  </a>
);

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, isOpen, toggleSidebar }) => {
  const navItems = [
    { id: 'dashboard', label: '대시보드', icon: <DashboardIcon />, page: 'dashboard' as Page },
    { id: 'generator', label: '콘텐츠 생성', icon: <GeneratorIcon />, page: 'generator' as Page },
    { id: 'library', label: '내 콘텐츠', icon: <LibraryIcon />, page: 'library' as Page },
    { id: 'profile', label: '내 비즈니스 정보', icon: <ProfileIcon />, page: 'profile' as Page },
  ];

  return (
    <div className={`flex flex-col h-screen px-4 py-8 bg-white border-r transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
        <div className="flex-1">
            <h2 className="text-3xl font-semibold text-center text-primary">
                {isOpen ? '마케팅 메이트' : 'M'}
            </h2>
            <div className="flex flex-col justify-between mt-6">
                <nav>
                {navItems.map((item) => (
                    <NavItem
                    key={item.id}
                    icon={item.icon}
                    label={item.label}
                    isActive={currentPage === item.page}
                    isSidebarOpen={isOpen}
                    onClick={() => setCurrentPage(item.page)}
                    />
                ))}
                </nav>
            </div>
        </div>
        <div className="flex-shrink-0">
             <button 
                onClick={toggleSidebar} 
                className="w-full flex items-center justify-center p-2 rounded-lg text-gray-600 hover:bg-gray-200"
                aria-label={isOpen ? "사이드바 접기" : "사이드바 펼치기"}
            >
                {isOpen ? <ToggleLeftIcon /> : <ToggleRightIcon />}
             </button>
        </div>
    </div>
  );
};

export default Sidebar;