import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Code } from "lucide-react";
import { ToggleSideBarButton } from "../../../../../components/ui/TogleSideBarButton";
import ReactSidebar from "./ReactSidebar";

interface SidebarSection {
  title: string;
  items: string[];
}

const sidebarSections: SidebarSection[] = [
  {
    title: "React Basics",
    items: [
      "React Introduction",
      "React ES6",
      "React Getting Started",
      "React Render HTML",
      "React JSX",
      "React Components",
      "React Function Components",
      "React Class Components",
      "React Props",
      "React State",
      "React Lifecycle",
      "React Events",
      "React Forms",
      "React Conditional Rendering",
      "React Lists",
      "React Keys",
      "React Styling",
      "React CSS",
      "React Sass",
      "React Bootstrap",
      "React Tailwind",
      "React Router",
      "React Hooks",
      "React useState",
      "React useEffect",
      "React useContext",
      "React useRef",
      "React useMemo",
      "React useCallback",
      "React HOC",
    ],
  },
  {
    title: "Advanced React",
    items: [
      "React Context API",
      "React ForwardRef",
      "React Custom Hooks",
      "React Performance",
      "React Code Splitting",
      "React Lazy Loading",
      "React Suspense",
      "React Error Boundaries",
    ],
  },
  {
    title: "React Ecosystem",
    items: [
      "React Axios",
      "React useQuery",
      "React Redux",
      "React Toolkit",
      "React Jest",
      "React Deployment",
    ],
  },
  // {
  //   title: "React Projects",
  //   items: ["React Todo App", "React Calculator", "React Weather App"],
  // },
  {
    title:"React Interview Questios",
    items:["React Interview Questions"]
  }
];

// Single source of truth: item name <-> slug conversion
// Isse duplicate logic aur case-mismatch bug dono fix hote hain
const itemToSlug = (item: string): string =>
  item.toLowerCase().split(" ").join("-");

// Reverse lookup map: "react-introduction" -> "React Introduction"
// Yeh string-based reverse-capitalization guess karne se zyada reliable hai
const slugToItemMap: Record<string, string> = sidebarSections
  .flatMap((section) => section.items)
  .reduce((acc, item) => {
    acc[itemToSlug(item)] = item;
    return acc;
  }, {} as Record<string, string>);

const DEFAULT_ITEM = "React Introduction";

type PrevNextProps = {
  topic:string
  currentSlug: string;
  navigate: ReturnType<typeof useNavigate>;
  itemToSlug: (item: string) => string;
  allTopics: string[];
};

export function PrevNextNavigation({
  topic,
  currentSlug,
  navigate,
  itemToSlug,
  allTopics,
}: PrevNextProps) {
  const currentTopic = allTopics.find((t) => itemToSlug(t) === currentSlug);
  const currentIndex = currentTopic ? allTopics.indexOf(currentTopic) : -1;

  const prevTopic = currentIndex > 0 ? allTopics[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < allTopics.length - 1
      ? allTopics[currentIndex + 1]
      : null;

  const buttonBase =
    "px-4 py-2 rounded text-sm font-medium transition disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <div className="mt-6 flex items-center justify-between gap-3">
      <button
        type="button"
        className={`${buttonBase} bg-[#E7E9EB] hover:bg-gray-200 text-gray-800 `}
        disabled={!prevTopic}
        onClick={() => {
          if (!prevTopic) return;
          navigate(`/${topic}/${itemToSlug(prevTopic)}`);
        }}
      >
        ←Previous
      </button>

  <div className="font-semibold text-gray-800 whitespace-nowrap">
  <span className="sm:hidden">
    {currentTopic
      ? currentTopic.length > 20
        ? `${currentTopic.slice(0, 10)}..`
        : currentTopic
      : ""}
  </span>

  <span className="hidden sm:inline">
    {currentTopic}
  </span>
</div>

      <button
        type="button"
        className={`${buttonBase} bg-emerald-600 hover:bg-emerald-700 rounded-lg text-white `}
        disabled={!nextTopic}
        onClick={() => {
          if (!nextTopic) return;
          navigate(`/${topic}/${itemToSlug(nextTopic)}`);
        }}
      >
        Next→
      </button>
    </div>
  );
}

const ReactLayout = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const currentSlug = pathname.split("/").pop() ?? "";
  const [activeItem, setActiveItem] = useState<string>(DEFAULT_ITEM);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  useEffect(() => {
    const matchedItem = slugToItemMap[currentSlug];
    setActiveItem(matchedItem ?? DEFAULT_ITEM);
  }, [currentSlug]);

  const handleItemClick = (item: string) => {
    setActiveItem(item);
    navigate(`/React/${itemToSlug(item)}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <div className="flex flex-col lg:flex-row relative">
        {/* Sidebar */}
        <ReactSidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
          onItemClick={handleItemClick}
          title="React Tutorial"
          icon={<Code className="w-5 h-5 text-[#04AA6D]" />}
          accentBgClass="bg-[#04AA6D]"
        />

        {/* Mobile toggle */}
        <ToggleSideBarButton
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          bg="bg-[#20232A]"
        />

        {/* Page content injected here by React Router */}
        <main className="flex-1 min-w-0">
          <Outlet />

          {/* Prev / Next navigation */}
          <div className="pb-28 mx-5"><PrevNextNavigation
          topic="React"
            currentSlug={currentSlug}
            navigate={navigate}
            itemToSlug={itemToSlug}
            allTopics={sidebarSections.flatMap((s) => s.items)}
          /></div>
        </main>
      </div>
    </div>
  );
};

export default ReactLayout;