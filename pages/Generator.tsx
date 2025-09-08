import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { generateMarketingContent } from '../services/geminiService';
import { CONTENT_TYPE_OPTIONS, TEMPLATE_OPTIONS } from '../constants';
import type { ContentType, Template } from '../types';
import Button from '../components/Button';
import Spinner from '../components/Spinner';

const Step: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">{title}</h3>
        {children}
    </div>
);

const OptionButton: React.FC<{ onClick: () => void; isSelected: boolean; children: React.ReactNode }> = ({ onClick, isSelected, children }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 text-sm font-medium border rounded-full transition-colors duration-200 ${
            isSelected
                ? 'bg-primary text-white border-primary'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
        }`}
    >
        {children}
    </button>
);

const formatGeneratedContent = (text: string): string => {
    let processedText = text;

    // 1. 마크다운 형식의 볼드(**) 기호를 제거합니다.
    processedText = processedText.replace(/\*\*/g, '');

    // 2. [이미지 N] 플레이스홀더가 문장 중간에 있더라도 앞뒤로 줄바꿈을 추가하여 독립된 줄로 만듭니다.
    processedText = processedText.replace(/(\[이미지\s*\d+\])/g, '\n\n$1\n\n');
    
    // 3. '블로그 제목:', '내용:'과 같은 불필요한 레이블을 제거합니다.
    processedText = processedText.replace(/블로그\s*제목:/g, '');
    processedText = processedText.replace(/내용:/g, '');

    // 4. 각 줄을 순회하며 줄 시작 부분의 마크다운 기호(#, *, -)를 제거합니다.
    const lines = processedText.split('\n');
    const formattedLines = lines.map(line => {
        let trimmedLine = line.trim();

        if (trimmedLine.startsWith('#')) {
            trimmedLine = trimmedLine.replace(/^[#\s]+/, '');
        } else if (trimmedLine.startsWith('* ') || trimmedLine.startsWith('- ')) {
            trimmedLine = trimmedLine.substring(2);
        }
        
        return trimmedLine;
    });

    // 5. 모든 줄을 합친 후, 여러 개의 연속된 줄바꿈을 2개로 통일하여 문단 구분을 명확하게 합니다.
    return formattedLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
};

const Generator: React.FC = () => {
    const { profile, addContentToLibrary } = useAppContext();
    const [view, setView] = useState<'form' | 'result'>('form');
    const [contentType, setContentType] = useState<ContentType | null>(null);
    const [template, setTemplate] = useState<Template | null>(null);
    const [request, setRequest] = useState('');
    const [generatedContent, setGeneratedContent] = useState('');
    const [imagePrompts, setImagePrompts] = useState<string[]>([]);
    const [photoSuggestions, setPhotoSuggestions] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);

    const isProfileComplete = profile.name && profile.industry;

    const handleGenerate = async () => {
        if (!contentType || !template) {
            setError('콘텐츠 종류와 주제를 선택해주세요.');
            return;
        }
        setError('');
        setIsLoading(true);
        setGeneratedContent('');
        setImagePrompts([]);
        setPhotoSuggestions([]);
        
        try {
            const result = await generateMarketingContent(profile, contentType, template, request);
            const formattedContent = formatGeneratedContent(result.marketingText);
            setGeneratedContent(formattedContent);
            setImagePrompts(result.imagePrompts);
            setPhotoSuggestions(result.photoSuggestions);

            addContentToLibrary({
                id: new Date().toISOString(),
                type: contentType,
                template,
                request,
                result: formattedContent, // Save the formatted content
                createdAt: new Date().toLocaleDateString('ko-KR')
            });
            setView('result'); // Switch to result view on success
        } catch (e) {
            setError('콘텐츠 생성 중 오류가 발생했습니다.');
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleCopyTextInModal = (textToCopy: string, alertMessage: string) => {
        navigator.clipboard.writeText(textToCopy);
        alert(alertMessage);
    };

    const handleMainContentCopy = () => {
        navigator.clipboard.writeText(generatedContent).then(() => {
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 2000);
        });
    };

    if (!isProfileComplete) {
        return (
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <h3 className="text-xl font-bold text-gray-800">잠깐만요!</h3>
                <p className="mt-2 text-gray-600">AI가 더 좋은 콘텐츠를 만들 수 있도록 '내 비즈니스 정보'를 먼저 입력해주세요.</p>
            </div>
        )
    }

    return (
        <div className="bg-white p-8 rounded-lg shadow-md transition-all duration-300">
            {view === 'form' ? (
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">AI 마케팅 콘텐츠 생성</h2>
                    
                    <Step title="1. 어떤 종류의 콘텐츠를 만들까요?">
                        <div className="flex flex-wrap gap-2">
                            {CONTENT_TYPE_OPTIONS.map(opt => (
                                <OptionButton key={opt} isSelected={contentType === opt} onClick={() => setContentType(opt)}>{opt}</OptionButton>
                            ))}
                        </div>
                    </Step>

                    <Step title="2. 어떤 주제로 만들까요?">
                        <div className="flex flex-wrap gap-2">
                            {TEMPLATE_OPTIONS.map(opt => (
                                <OptionButton key={opt} isSelected={template === opt} onClick={() => setTemplate(opt)}>{opt}</OptionButton>
                            ))}
                        </div>
                    </Step>

                    <Step title="3. AI에게 추가로 요청할 내용이 있나요? (선택사항)">
                        <textarea
                            value={request}
                            onChange={(e) => setRequest(e.target.value)}
                            placeholder="예: 특히 20대 여성 고객에게 어필해주세요."
                            className="w-full h-24 p-3 border border-gray-300 rounded-md focus:ring-primary focus:border-primary bg-gray-800 text-white placeholder-gray-400"
                        />
                    </Step>

                    {error && <p className="text-red-500 mb-4">{error}</p>}
                    
                    <Button onClick={handleGenerate} isLoading={isLoading} disabled={!contentType || !template || isLoading}>
                        콘텐츠 생성하기
                    </Button>
                </div>
            ) : (
                <div>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-800">생성 결과 (직접 수정 가능)</h2>
                        <Button variant="secondary" onClick={() => setView('form')}>
                            &larr; 뒤로가기
                        </Button>
                    </div>
                    <div className="p-4 bg-primary-light border border-blue-200 rounded-md">
                        <textarea
                            value={generatedContent}
                            onChange={(e) => setGeneratedContent(e.target.value)}
                            className="w-full bg-transparent border-0 focus:ring-0 focus:outline-none resize-none text-gray-800 leading-relaxed placeholder-gray-500"
                            style={{ minHeight: '50vh' }}
                            aria-label="생성된 콘텐츠 결과 (편집 가능)"
                        />
                    </div>

                    <div className="mt-6 flex justify-between items-center">
                         <Button variant="secondary" onClick={() => setIsModalOpen(true)}>
                            이미지 아이디어 보기
                        </Button>
                        <div className="flex items-center gap-4">
                            {copySuccess && <span className="text-green-600 font-semibold">복사되었어요!</span>}
                            <Button onClick={handleMainContentCopy}>
                                전체 내용 복사하기
                            </Button>
                        </div>
                    </div>
                </div>
            )}
            
            {isModalOpen && (
                <div 
                  className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" 
                  onClick={() => setIsModalOpen(false)}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="image-idea-modal-title"
                >
                    <div 
                      className="bg-white rounded-lg shadow-xl w-11/12 md:w-2/3 lg:w-1/2 max-h-[90vh] flex flex-col" 
                      onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-6 border-b flex justify-between items-center">
                            <h3 id="image-idea-modal-title" className="text-lg font-medium leading-6 text-gray-900">이미지 아이디어</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <div className="p-6 flex-1 overflow-y-auto space-y-8">
                             {imagePrompts.map((prompt, index) => (
                                <div key={index}>
                                    <h4 className="font-semibold text-gray-800 mb-2">🤖 [이미지 {index + 1}] AI 프롬프트</h4>
                                    <div className="p-4 bg-gray-100 rounded-md relative group">
                                        <p className="text-sm text-gray-700 whitespace-pre-wrap font-mono">{prompt}</p>
                                        <Button 
                                            variant="secondary" 
                                            onClick={() => handleCopyTextInModal(prompt, `[이미지 ${index + 1}] 프롬프트가 복사되었습니다!`)}
                                            className="absolute top-3 right-3 px-3 py-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            복사
                                        </Button>
                                    </div>
                                    {photoSuggestions[index] && (
                                        <div className="mt-3">
                                            <h5 className="font-semibold text-gray-700 text-sm mb-1">📸 직접 촬영 TIP</h5>
                                            <p className="text-sm text-gray-600 whitespace-pre-wrap">{photoSuggestions[index]}</p>
                                        </div>
                                    )}
                                </div>
                             ))}
                        </div>
                        <div className="px-6 py-4 bg-gray-50 flex justify-end">
                            <Button onClick={() => setIsModalOpen(false)}>닫기</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Generator;