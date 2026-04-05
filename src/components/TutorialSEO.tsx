// src/components/TutorialSEO.tsx
import { SEO } from './SEO';

interface TutorialSEOProps {
  title: string;
  description: string;
  tutorialPath: string;
  language?: string;
}

export const TutorialSEO = ({ title, description, tutorialPath, language = "HTML" }: TutorialSEOProps) => {
  return (
    <SEO
      title={`${title} - ${language} Tutorial`}
      description={`Learn ${title} in ${language}. ${description} Includes code examples and exercises.`}
      keywords={`${language}, ${title}, ${language} tutorial, learn ${language}, ${language} examples, ${language} for beginners, web development`}
      url={`https://zulqarnain-academy.vercel.app${tutorialPath}`}
    />
  );
};