import React from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import type { Page } from '../App';
import { useAppContext } from '../contexts/AppContext';

interface DashboardProps {
  setCurrentPage: (page: Page) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setCurrentPage }) => {
  const { profile, library } = useAppContext();

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800">
        {profile.name ? `${profile.name} 사장님, 환영합니다!` : '김사장님, 환영합니다!'}
      </h2>
      <p className="mt-2 text-gray-600">오늘도 마케팅 메이트와 함께 비즈니스를 성장시켜보세요.</p>

      <div className="grid gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3">
        <Card title="바로 시작하기">
            <p className="text-text-secondary mb-4">버튼 하나로 마케팅 콘텐츠를 만들어보세요.</p>
            <Button onClick={() => setCurrentPage('generator')}>
                콘텐츠 생성하기
            </Button>
        </Card>
        
        <Card title="내 비즈니스 정보">
            <p className="text-text-secondary mb-4">
                {profile.name ? '정보가 잘 입력되었어요. 수정할 수 있습니다.' : 'AI가 더 좋은 글을 쓰려면 정보가 필요해요!'}
            </p>
            <Button onClick={() => setCurrentPage('profile')} variant="secondary">
                {profile.name ? '정보 수정하기' : '정보 입력하기'}
            </Button>
        </Card>

        <div onClick={() => setCurrentPage('library')} className="cursor-pointer">
            <Card title="최근 생성한 콘텐츠" className="h-full transition-shadow duration-300 hover:shadow-xl">
                {library.length > 0 ? (
                    <div className="space-y-2">
                        {library.slice(0, 2).map(content => (
                            <div key={content.id} className="p-3 bg-primary-light rounded-md">
                                <p className="font-semibold text-blue-800">{content.type}</p>
                                <p className="text-sm text-blue-700 truncate">{content.request}</p>
                            </div>
                        ))}
                        {library.length > 2 && <p className="text-sm text-gray-500 mt-2">...외 {library.length - 2}개</p>}
                    </div>
                ) : (
                    <p className="text-text-secondary">아직 생성한 콘텐츠가 없어요.</p>
                )}
            </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;