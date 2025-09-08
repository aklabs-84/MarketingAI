import React, { useState } from 'react';
import { AppProvider } from './contexts/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Generator from './pages/Generator';
import Library from './pages/Library';
import Card from './components/Card';
import Button from './components/Button';

export type Page = 'dashboard' | 'generator' | 'library' | 'profile';

// --- Home/Landing Page Component ---
const Home: React.FC<{ onEnter: () => void }> = ({ onEnter }) => {
    return (
        <div className="bg-background min-h-screen text-text-primary">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-primary">마케팅 메이트</h1>
                    <Button onClick={onEnter} variant="secondary">앱 시작하기</Button>
                </div>
            </header>

            {/* Hero Section */}
            <main className="container mx-auto px-6 pt-24 pb-16 text-center">
                <h2 className="text-4xl font-bold text-text-primary md:text-5xl leading-tight">
                    사장님, 마케팅은 AI에게 맡기고<br />비즈니스에만 집중하세요.
                </h2>
                <p className="mt-6 text-lg text-text-secondary max-w-3xl mx-auto">
                    마케팅 메이트는 바쁜 소상공인 사장님들을 위한 가장 쉬운 AI 마케팅 자동화 솔루션입니다.
                    3분 만에 블로그, 인스타그램 콘텐츠를 만들어보세요.
                </p>
                <div className="mt-10">
                    <Button onClick={onEnter} className="px-10 py-4 text-xl font-bold">
                        무료로 시작하기
                    </Button>
                </div>
            </main>

            {/* Features Section */}
            <section id="features" className="bg-primary-light py-20">
                <div className="container mx-auto px-6">
                    <h3 className="text-3xl font-bold text-center text-text-primary mb-12">마케팅 메이트의 주요 기능</h3>
                    <div className="grid gap-8 md:grid-cols-3">
                        <Card title="🤖 똑똑한 AI 콘텐츠 생성">
                            <p className="text-text-secondary">
                                몇 가지 정보만 입력하면 AI가 블로그, 인스타그램 등 맞춤형 마케팅 콘텐츠를 바로 생성해줘요.
                            </p>
                        </Card>
                        <Card title="📝 업종별 맞춤 템플릿">
                            <p className="text-text-secondary">
                                신메뉴 출시, 이벤트 홍보 등 어려운 마케팅도 템플릿을 사용하면 막막함 없이 시작할 수 있어요.
                            </p>
                        </Card>
                        <Card title="📚 간편한 콘텐츠 관리">
                            <p className="text-text-secondary">
                                만들어진 모든 콘텐츠는 보관함에 자동 저장되어 언제든지 다시 보고 쉽게 복사해서 사용할 수 있어요.
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-background py-8">
                <p className="text-center text-text-secondary">© 2024 마케팅 메이트. All rights reserved.</p>
            </footer>
        </div>
    );
};


// --- Main Application Component ---
const MainApp: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard setCurrentPage={setCurrentPage} />;
      case 'generator':
        return <Generator />;
      case 'library':
        return <Library />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <AppProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar 
            isOpen={isSidebarOpen} 
            toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            currentPage={currentPage} 
            setCurrentPage={setCurrentPage} 
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background">
            <div className="container mx-auto px-6 py-8">
              {renderPage()}
            </div>
          </main>
        </div>
      </div>
    </AppProvider>
  );
};


// --- Top-level App Component ---
const App: React.FC = () => {
  const [isAppEntered, setIsAppEntered] = useState(false);

  if (!isAppEntered) {
    return <Home onEnter={() => setIsAppEntered(true)} />;
  }

  return <MainApp />;
};

export default App;