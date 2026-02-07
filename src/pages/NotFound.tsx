import { useLocation, useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { AlertTriangle, BookOpen } from "lucide-react";

const skills = [
  "HTML","CSS","JavaScript","TypeScript","React","Next.js","Vue.js","Angular",
  "Tailwind CSS","Bootstrap","SASS","Node.js","Express.js","NestJS","Java",
  "Spring Boot","Python","Django","Flask","PHP","Laravel","Ruby on Rails",
  "SQL Basics","MySQL","PostgreSQL","MongoDB","Redis","Firebase","SQLite",
  "React Native","Flutter","Android (Java)","Android (Kotlin)","iOS (Swift)",
  "Git","GitHub","Docker","Kubernetes","AWS","Azure","Google Cloud","CI/CD",
  "Linux Basics","Nginx","Data Structures","Algorithms","OOP Concepts",
  "Design Patterns","Operating Systems","Computer Networks","Database Design",
];

const NotFound = () => {
  const location = useLocation();
  const { skill } = useParams<{ skill: string }>();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  const isValidSkill = skill && skills.includes(skill);

  // ✅ Coming Soon Page
  if (isValidSkill) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white px-4">
        <div className="max-w-md text-center border border-slate-700 rounded-xl p-8 bg-slate-800">
          <BookOpen className="mx-auto mb-4 text-green-400" size={40} />
          <h1 className="text-2xl font-bold mb-2">
            {skill} Course
          </h1>
          <p className="text-slate-400 mb-6">
            This course is under preparation.  
            High-quality content coming very soon 🚀
          </p>

          <Link
            to="/"
            className="inline-block bg-green-600 hover:bg-green-700 px-6 py-2 rounded text-white"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // ❌ 404 Page
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white px-4">
      <div className="text-center max-w-md">
        <AlertTriangle className="mx-auto mb-4 text-red-500" size={42} />
        <h1 className="text-4xl font-bold mb-2">404</h1>
        <p className="text-slate-400 mb-6">
          Oops! The page you’re looking for doesn’t exist.
        </p>

        <Link
          to="/"
          className="text-blue-400 underline hover:text-blue-300"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
