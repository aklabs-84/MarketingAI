import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import type { BusinessProfile } from '../types';
import Card from '../components/Card';
import Button from '../components/Button';

// InputField 컴포넌트를 Profile 컴포넌트 외부로 분리하여 불필요한 리렌더링을 방지합니다.
const InputField: React.FC<{
  label: string;
  name: keyof Omit<BusinessProfile, 'features'>;
  value: string;
  placeholder: string;
  isTextArea?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}> = ({ label, name, value, placeholder, isTextArea = false, onChange }) => (
  <div>
    <label className="text-gray-700 font-medium" htmlFor={name}>
      {label}
    </label>
    {isTextArea ? (
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring"
        rows={3}
      ></textarea>
    ) : (
      <input
        id={name}
        name={name}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring"
      />
    )}
  </div>
);

const Profile: React.FC = () => {
  const { profile, updateProfile } = useAppContext();
  const [formData, setFormData] = useState<BusinessProfile>(profile);
  const [featureInput, setFeatureInput] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddFeature = () => {
    if (featureInput.trim() && formData.features.length < 3 && !formData.features.includes(featureInput.trim())) {
      setFormData((prev) => ({ ...prev, features: [...prev.features, featureInput.trim()] }));
      setFeatureInput('');
    }
  };

  const handleFeatureKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Check if the key event is part of a composition session (e.g., for Korean IME)
    if (e.nativeEvent.isComposing) {
        return;
    }
    if (e.key === 'Enter') {
        e.preventDefault();
        handleAddFeature();
    }
  };

  const handleRemoveFeature = (featureToRemove: string) => {
    setFormData((prev) => ({ ...prev, features: prev.features.filter((f) => f !== featureToRemove) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <Card title="내 비즈니스 정보 관리">
      <p className="text-text-secondary mb-6">이 정보를 바탕으로 AI가 맞춤형 마케팅 문구를 생성합니다. 자세하게 입력할수록 결과가 좋아져요!</p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <InputField label="상호명" name="name" value={formData.name} placeholder="예: 김사장 파스타" onChange={handleChange} />
        <InputField label="업종" name="industry" value={formData.industry} placeholder="예: 이탈리안 레스토랑, 헤어샵" onChange={handleChange} />
        <InputField label="주력 상품/서비스" name="products" value={formData.products} placeholder="예: 로제 파스타, 1인용 피자 세트" isTextArea onChange={handleChange} />
        <InputField label="타겟 고객" name="targetAudience" value={formData.targetAudience} placeholder="예: 근처 직장인, 20대 데이트 커플" onChange={handleChange} />

        <div>
          <label className="text-gray-700 font-medium">비즈니스 특징 (최대 3개)</label>
          <div className="flex mt-2">
            <input
              type="text"
              value={featureInput}
              onChange={(e) => setFeatureInput(e.target.value)}
              onKeyDown={handleFeatureKeyDown}
              placeholder="예: 반려동물 동반 가능"
              className="flex-grow px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-l-md focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring"
            />
            <button type="button" onClick={handleAddFeature} className="px-4 py-2 text-sm font-medium text-white bg-secondary rounded-r-lg hover:bg-green-700 focus:outline-none">
              추가
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {formData.features.map((f) => (
              <span key={f} className="flex items-center px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded-full">
                {f}
                <button type="button" onClick={() => handleRemoveFeature(f)} className="ml-2 text-blue-500 hover:text-blue-700">
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-end items-center gap-4">
          {showSuccess && <span className="text-green-600 font-semibold">성공적으로 저장되었어요!</span>}
          <Button type="submit">저장하기</Button>
        </div>
      </form>
    </Card>
  );
};

export default Profile;