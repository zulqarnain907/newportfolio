// src/components/TutorialSchema.tsx
export const TutorialSchema = ({ 
  title, 
  description, 
  date, 
  tutorialPath,
  difficulty = "Beginner" 
}: { 
  title: string;
  description: string;
  date: string;
  tutorialPath: string;
  difficulty?: "Beginner" | "Intermediate" | "Advanced";
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": title,
    "description": description,
    "author": {
      "@type": "Person",
      "name": "Zulqarnain"
    },
    "datePublished": date,
    "dateModified": date,
    "teaches": title,
    "educationalLevel": difficulty,
    "url": `https://zulqarnain-academy.vercel.app${tutorialPath}`
  };

  return (
    <script type="application/ld+json">
      {JSON.stringify(schema)}
    </script>
  );
};