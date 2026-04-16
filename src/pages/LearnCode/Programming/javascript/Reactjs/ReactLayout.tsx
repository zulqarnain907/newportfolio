import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Code } from "lucide-react";
import Sidebar from "../../../../../components/section/SideBarSection";
import { ToggleSideBarButton } from "../../../../../components/ui/TogleSideBarButton";


// const sidebarSections = [
//   {
//     title: "React Tutorial",
//     items: [
//       "React HOME",
//       "React Introduction",
//       "React Getting Started",
//       "React ES6",
//       "React Render HTML",
//       "React JSX",

//       "React Components",
//       "React Function Components",
//       "React Class Components",

//       "React Props",
//       "React State",
//       "React Lifecycle",

//       "React Events",
//       "React Forms",

//       "React Conditional Rendering",
//       "React Lists",
//       "React Keys",

//       "React Styling",
//       "React CSS",
//       "React Sass",
//       "React Bootstrap",
//       "React Tailwind",

//       "React Router",

//       "React Hooks",
//       "React useState",
//       "React useEffect",
//       "React useContext",
//       "React useRef",
//       "React useMemo",
//       "React useCallback",

//       "React HOC"
//     ],
//   },

//   {
//     title: "Advanced React",
//     items: [
//       "React Context API",
//       "React ForwardRef",
//       "React Custom Hooks",

//       "React Performance",
//       "React Code Splitting",
//       "React Lazy Loading",
//       "React Suspense",
//       "React Error Boundaries"
//     ],
//   },

//   {
//     title: "React Ecosystem",
//     items: [
//       "React Axios",
//       "React useQuery",
//       "React Redux",
//       "React Toolkit",
//       "React Jest",
//       "React Deployment"
//     ],
//   },

//   // {
//   //   title: "React Interview Preparation",
//   //   items: [
//   //     "React Interview Questions",
//   //     "React Basic Questions",
//   //     "React Advanced Questions",

//   //     "React State vs Props",
//   //     "React Virtual DOM",
//   //     "React Controlled vs Uncontrolled Components",

//   //     "React Hooks Interview Questions",
//   //     "React useState Questions",
//   //     "React useEffect Questions",
//   //     "React useRef Questions",
//   //     "React useMemo vs useCallback",

//   //     "React Context API Questions",
//   //     "React Redux Interview Questions",
//   //     "React Lifecycle Questions",
//   //     "React Routing Questions",
//   //     "React Forms Questions",
//   //     "React Error Boundaries",
//   //     "React Performance Optimization",

//   //     "React Coding Challenges",
//   //     "React Scenario Based Questions",
//   //     "React MCQ Questions",
//   //     "React System Design Questions"
//   //   ]
//   // },

//   {
//     title: "React Projects",
//     items: [
//       "React Todo App",
//       "React Weather App",
//       "React Calculator"
//     ],
//   },
// ];
const sidebarSections = [
  {
    title: "React Tutorial",
    items: [
      // Basics First
      "React HOME",
      "React Introduction",
      "React Getting Started",

      // Core JS needed for React
      "React ES6",

      // Rendering + Syntax
      "React Render HTML",
      "React JSX",

      // Components (foundation)
      "React Components",
      "React Function Components",
      "React Class Components",

      // Data Handling
      "React Props",
      "React State",

      // Lifecycle (after state understanding)
      "React Lifecycle",

      // User Interaction
      "React Events",
      "React Forms",

      // Rendering Logic
      "React Conditional Rendering",
      "React Lists",
      "React Keys",

      // Styling
      "React Styling",
      "React CSS",
      "React Sass",
      "React Bootstrap",
      "React Tailwind",

      // Routing (after basics)
      "React Router",

      // Hooks (very important modern React)
      "React Hooks",
      "React useState",
      "React useEffect",
      "React useContext",
      "React useRef",
      "React useMemo",
      "React useCallback",

      // Higher Order Components (advanced pattern)
      "React HOC"
    ],
  },

  {
    title: "Advanced React",
    items: [
      // Advanced Patterns
      "React Context API",
      "React ForwardRef",
      "React Custom Hooks",

      // Performance & Optimization
      "React Performance",
      "React Code Splitting",
      "React Lazy Loading",
      "React Suspense",
      "React Error Boundaries"
    ],
  },

  {
    title: "React Ecosystem",
    items: [
      // API & Data Fetching
      "React Axios",
      "React useQuery",

      // State Management
      "React Redux",
      "React Toolkit",

      // Testing & Deployment
      "React Jest",
      "React Deployment"
    ],
  },

  {
    title: "React Projects",
    items: [
      // Beginner → Intermediate progression
      "React Todo App",
      "React Calculator",
      "React Weather App"
    ],
  },
];
const ReactLayout = () => {
    const navigate = useNavigate()
  const [activeItem, setActiveItem] = useState(localStorage.getItem("activeItem") || "React Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  localStorage.setItem("activeItem", activeItem);
useEffect(() => {
 const saved = localStorage.getItem("activeItem");
 if(saved) setActiveItem(saved);
}, []);
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        marginTop: 96,
      }}
    >
      <div className="flex flex-col lg:flex-row relative">

        {/* Sidebar */}
        <Sidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
        onItemClick={(item) => {
  setActiveItem(item);

  const slug = item
    .toLowerCase()
    .replace(/\s+/g, "-"); // convert to URL

  navigate(`/React/${slug}`);
}}
          title="React Tutorial"
          icon={<Code className="w-5 h-5 text-[#04AA6D]" />}
          accentBgClass="bg-[#04AA6D]"
        />

        {/* Mobile toggle */}
        <ToggleSideBarButton
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          bg="bg-[#04AA6D]"
        />

        {/* Page content injected here by React Router */}
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default ReactLayout;