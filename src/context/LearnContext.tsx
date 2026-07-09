import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';

interface LearnContextType {
  selectedSkill: string;
  selectedTopic: string;
  setSelectedSkill: (skill: string) => void;
  setSelectedTopic: (topic: string) => void;
  updateTopicFromPath: (path: string) => void;
}

const LearnContext = createContext<LearnContextType | undefined>(undefined);

// Helper function to convert path to topic name
export const pathToTopicName = (path: string): string => {
  // Extract the last part of the path after the last /
  const lastPart = path.split('/').pop() || '';
  
  // Convert kebab-case to Title Case
  // e.g., "react-use-reducer" -> "useReducer"
  return lastPart
    .split('-')
    .map((word, index) => {
      if (index === 0) return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join('');
};

export const LearnProvider = ({ children }: { children: ReactNode }) => {
  const [selectedSkill, setSelectedSkill] = useState<string>('');
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedSkill = localStorage.getItem('selectedSkill');
    const savedTopic = localStorage.getItem('selectedTopic');

    if (savedSkill) setSelectedSkill(savedSkill);
    if (savedTopic) setSelectedTopic(savedTopic);
    
    setIsLoaded(true);
  }, []);

  // Save to localStorage when skill changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('selectedSkill', selectedSkill);
    }
  }, [selectedSkill, isLoaded]);

  // Save to localStorage when topic changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('selectedTopic', selectedTopic);
    }
  }, [selectedTopic, isLoaded]);

  const updateTopicFromPath = useCallback((path: string) => {
    const topicName = pathToTopicName(path);
    setSelectedTopic(topicName);
  }, []);

  return (
    <LearnContext.Provider value={{ selectedSkill, selectedTopic, setSelectedSkill, setSelectedTopic, updateTopicFromPath }}>
      {children}
    </LearnContext.Provider>
  );
};

export const useLearnContext = () => {
  const context = useContext(LearnContext);
  if (!context) {
    throw new Error('useLearnContext must be used within LearnProvider');
  }
  return context;
};
