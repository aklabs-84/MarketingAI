
import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import type { GeneratedContent } from '../types';
import Card from '../components/Card';
import Button from '../components/Button';

const Library: React.FC = () => {
  const { library } = useAppContext();
  const [selectedContent, setSelectedContent] = useState<GeneratedContent | null>(null);
  
  const handleCopy = () => {
    if(selectedContent){
        navigator.clipboard.writeText(selectedContent.result);
        alert('복사되었습니다!');
    }
  };

  if (library.length === 0) {
    return (
      <Card title="내 콘텐츠 보관함">
        <p className="text-text-secondary">아직 생성된 콘텐츠가 없습니다. '콘텐츠 생성' 메뉴에서 새로운 마케팅 콘텐츠를 만들어보세요!</p>
      </Card>
    );
  }

  return (
    <div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">내 콘텐츠 보관함</h2>
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <ul className="divide-y divide-gray-200">
                {library.map((content) => (
                    <li key={content.id} className="px-6 py-4 hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedContent(content)}>
                        <div className="flex items-center justify-between">
                            <div className="flex-1 truncate">
                                <div className="flex items-center space-x-3">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${content.type === '블로그 포스팅' ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'}`}>
                                        {content.type}
                                    </span>
                                    <h3 className="text-sm font-medium text-primary truncate">{content.template}</h3>
                                </div>
                                <p className="mt-1 text-sm text-gray-500 truncate">{content.request || '추가 요청 없음'}</p>
                            </div>
                            <div className="ml-2 flex-shrink-0">
                                <p className="text-sm text-gray-500">{content.createdAt}</p>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
        
        {selectedContent && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" onClick={() => setSelectedContent(null)}>
                <div className="bg-white rounded-lg shadow-xl w-11/12 md:w-2/3 lg:w-1/2 max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
                    <div className="p-6 border-b">
                        <h3 className="text-lg font-medium leading-6 text-gray-900">{selectedContent.type} - {selectedContent.template}</h3>
                    </div>
                    <div className="p-6 flex-1 overflow-y-auto">
                        <p className="whitespace-pre-wrap text-sm text-gray-700">{selectedContent.result}</p>
                    </div>
                    <div className="px-6 py-4 bg-gray-50 flex justify-end gap-3">
                        <Button variant="secondary" onClick={handleCopy}>복사하기</Button>
                        <button onClick={() => setSelectedContent(null)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">닫기</button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default Library;
