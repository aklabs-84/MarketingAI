
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import type { BusinessProfile, GeneratedContent } from '../types';

interface AppContextType {
  profile: BusinessProfile;
  updateProfile: (newProfile: BusinessProfile) => void;
  library: GeneratedContent[];
  addContentToLibrary: (content: GeneratedContent) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<BusinessProfile>({
    name: '',
    industry: '',
    products: '',
    targetAudience: '',
    features: [],
  });

  const [library, setLibrary] = useState<GeneratedContent[]>([]);

  const updateProfile = useCallback((newProfile: BusinessProfile) => {
    setProfile(newProfile);
  }, []);

  const addContentToLibrary = useCallback((content: GeneratedContent) => {
    setLibrary(prevLibrary => [content, ...prevLibrary]);
  }, []);

  return (
    <AppContext.Provider value={{ profile, updateProfile, library, addContentToLibrary }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
