import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Code } from "lucide-react";
import Sidebar from "../../../../../components/section/SideBarSection";
import { ToggleSideBarButton } from "../../../../../components/ui/TogleSideBarButton";


const sidebarSections = [
  {
    title: "React Tutorial",
    items: [
      "React HOME", "React Introduction", "React Getting Started", "React ES6",
      "React Render HTML", "React JSX", "React Components", "React Class Components",
      "React Function Components", "React Props", "React State", "React Lifecycle",
      "React Events", "React Forms", "React Router", "React Hooks", "React useState",
      "React useEffect", "React useContext", "React useRef", "React useMemo",
      "React useCallback", "React useQuery","React ForwardRef","React HOC","React Conditional Rendering", "React Lists", "React Keys",
      "React Styling", "React CSS", "React Sass", "React Bootstrap", "React Tailwind",
    ],
  },
  {
    title: "Advanced React",
    items: [
      "React Performance", "React Code Splitting", "React Lazy Loading", "React Suspense",
      "React Error Boundaries", "React Context API", "React Portals", "React Refs",
      "React ForwardRef", "React Custom Hooks",
    ],
  },
  {
    title: "React Ecosystem",
    items: [
      "React Redux", "React Toolkit", "React Query", "React Axios", "React Testing",
      "React Jest", "React Deployment",
    ],
  },
];

const ReactLayout = () => {
    const navigate = useNavigate()
  const [activeItem, setActiveItem] = useState("React Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);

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