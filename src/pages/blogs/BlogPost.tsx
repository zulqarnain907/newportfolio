import { SEO } from "../../components/SEO";

// src/pages/blog/BlogPost.tsx
export const BlogPost = () => {
  return (
    <>
      <SEO
        title="10 JavaScript Tricks Every Developer Should Know"
        description="Discover powerful JavaScript techniques that will make you a more efficient developer. Learn modern JS patterns and best practices."
        article={true}
      />
      {/* Blog content */}
    </>
  );
};