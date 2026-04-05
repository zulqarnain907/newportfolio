import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Home,
  Search,
  Filter,
  Star,
  TrendingUp,
  Clock,
  Users,
  Code,
  Zap,
  ArrowRight,
  Menu,
  X,
  Grid3x3,
  List,
  ChevronDown,
} from "lucide-react";
import type { SidebarSection } from "../../components/section/SideBarSection";
import { Button } from "../../components/ui/button";
import Sidebar from "../../components/section/SideBarSection";


// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#6366F1"; // Indigo accent
// const ACCENT_DARK = "#4F46E5";

// ─── Project Categories ───────────────────────────────────────────────────────
const categories = [
  "All Projects",
  "React.js",
  "Angular",
  "Vue.js",
  "HTML/CSS/JS",
  "Full Stack",
  "Mobile Apps",
  "Beginner",
  "Intermediate",
  "Advanced",
];

// ─── Project Data ─────────────────────────────────────────────────────────────
interface Project {
  id: string;
  title: string;
  description: string;
  category: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  image: string;
  technologies: string[];
  duration: string;
  rating: number;
  students: number;
  featured: boolean;
  trending: boolean;
  new: boolean;
  route: string;
}

const projects: Project[] = [
  // React.js Projects
  {
    id: "react-todo-app",
    title: "Todo List Application",
    description: "Build a feature-rich todo app with React hooks, local storage, and drag-drop functionality.",
    category: ["React.js", "Beginner"],
    difficulty: "Beginner",
    image: "📝",
    technologies: ["React", "Hooks", "LocalStorage", "CSS Modules"],
    duration: "2 hours",
    rating: 4.8,
    students: 15234,
    featured: true,
    trending: true,
    new: false,
    route: "/projects/react-todo-app",
  },
  {
    id: "react-ecommerce",
    title: "E-Commerce Website",
    description: "Create a fully functional e-commerce site with product listings, cart, and checkout.",
    category: ["React.js", "Full Stack", "Intermediate"],
    difficulty: "Intermediate",
    image: "🛒",
    technologies: ["React", "Redux", "Node.js", "MongoDB", "Stripe"],
    duration: "8 hours",
    rating: 4.9,
    students: 8745,
    featured: true,
    trending: true,
    new: false,
    route: "/projects/react-ecommerce",
  },
  {
    id: "react-dashboard",
    title: "Admin Dashboard",
    description: "Build a professional admin dashboard with charts, tables, and analytics.",
    category: ["React.js", "Intermediate"],
    difficulty: "Intermediate",
    image: "📊",
    technologies: ["React", "Chart.js", "Material-UI", "Recharts"],
    duration: "5 hours",
    rating: 4.7,
    students: 6234,
    featured: false,
    trending: true,
    new: true,
    route: "/projects/react-dashboard",
  },
  {
    id: "react-social-media",
    title: "Social Media App",
    description: "Build a social media platform with posts, likes, comments, and user profiles.",
    category: ["React.js", "Full Stack", "Advanced"],
    difficulty: "Advanced",
    image: "📱",
    technologies: ["React", "Firebase", "Context API", "Tailwind CSS"],
    duration: "12 hours",
    rating: 4.9,
    students: 4321,
    featured: true,
    trending: false,
    new: false,
    route: "/projects/react-social-media",
  },

  // Angular Projects
  {
    id: "angular-crm",
    title: "Customer CRM System",
    description: "Build a complete CRM system with Angular for customer management.",
    category: ["Angular", "Intermediate"],
    difficulty: "Intermediate",
    image: "👥",
    technologies: ["Angular", "TypeScript", "RxJS", "Angular Material"],
    duration: "6 hours",
    rating: 4.6,
    students: 5432,
    featured: false,
    trending: true,
    new: true,
    route: "/projects/angular-crm",
  },
  {
    id: "angular-blog",
    title: "Blog Platform",
    description: "Create a dynamic blog platform with Angular and Contentful CMS.",
    category: ["Angular", "Beginner"],
    difficulty: "Beginner",
    image: "📖",
    technologies: ["Angular", "Contentful", "SCSS", "Markdown"],
    duration: "3 hours",
    rating: 4.5,
    students: 3210,
    featured: false,
    trending: false,
    new: false,
    route: "/projects/angular-blog",
  },

  // HTML/CSS/JS Projects
  {
    id: "portfolio-website",
    title: "Personal Portfolio",
    description: "Build a stunning personal portfolio website with modern HTML5, CSS3, and JavaScript.",
    category: ["HTML/CSS/JS", "Beginner"],
    difficulty: "Beginner",
    image: "🎨",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    duration: "2 hours",
    rating: 4.8,
    students: 28456,
    featured: true,
    trending: true,
    new: false,
    route: "/projects/portfolio-website",
  },
  {
    id: "weather-app",
    title: "Weather App",
    description: "Create a weather app that fetches real-time data from Weather API.",
    category: ["HTML/CSS/JS", "Beginner"],
    difficulty: "Beginner",
    image: "⛅",
    technologies: ["JavaScript", "Fetch API", "REST API", "CSS Grid"],
    duration: "2 hours",
    rating: 4.7,
    students: 18765,
    featured: false,
    trending: true,
    new: false,
    route: "/projects/weather-app",
  },
  {
    id: "game-development",
    title: "2D Game Development",
    description: "Build a platformer game using HTML5 Canvas and JavaScript.",
    category: ["HTML/CSS/JS", "Intermediate"],
    difficulty: "Intermediate",
    image: "🎮",
    technologies: ["Canvas API", "JavaScript", "Game Loop", "Collision Detection"],
    duration: "5 hours",
    rating: 4.9,
    students: 9876,
    featured: true,
    trending: false,
    new: true,
    route: "/projects/game-development",
  },

  // Vue.js Projects
  {
    id: "vue-music-player",
    title: "Music Player App",
    description: "Build a beautiful music player with Vue.js and audio API.",
    category: ["Vue.js", "Beginner"],
    difficulty: "Beginner",
    image: "🎵",
    technologies: ["Vue.js", "Vuex", "Audio API", "SCSS"],
    duration: "3 hours",
    rating: 4.6,
    students: 4567,
    featured: false,
    trending: true,
    new: true,
    route: "/projects/vue-music-player",
  },
  {
    id: "vue-task-manager",
    title: "Task Manager",
    description: "Create a productivity task manager with drag-drop and reminders.",
    category: ["Vue.js", "Intermediate"],
    difficulty: "Intermediate",
    image: "✅",
    technologies: ["Vue.js", "Vue Router", "Pinia", "Tailwind"],
    duration: "4 hours",
    rating: 4.7,
    students: 3456,
    featured: false,
    trending: false,
    new: false,
    route: "/projects/vue-task-manager",
  },

  // Full Stack Projects
  {
    id: "mern-blog",
    title: "MERN Blog Platform",
    description: "Full-stack blog with React, Node.js, Express, and MongoDB.",
    category: ["Full Stack", "React.js", "Advanced"],
    difficulty: "Advanced",
    image: "📰",
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    duration: "10 hours",
    rating: 4.9,
    students: 7654,
    featured: true,
    trending: true,
    new: false,
    route: "/projects/mern-blog",
  },
  {
    id: "real-chat-app",
    title: "Real-time Chat App",
    description: "Build a real-time chat application with Socket.io and React.",
    category: ["Full Stack", "React.js", "Advanced"],
    difficulty: "Advanced",
    image: "💬",
    technologies: ["React", "Socket.io", "Node.js", "Express", "MongoDB"],
    duration: "6 hours",
    rating: 4.8,
    students: 5432,
    featured: false,
    trending: true,
    new: true,
    route: "/projects/real-chat-app",
  },

  // Mobile Apps
  {
    id: "react-native-todo",
    title: "React Native Todo App",
    description: "Build a cross-platform mobile todo app with React Native.",
    category: ["Mobile Apps", "React.js", "Beginner"],
    difficulty: "Beginner",
    image: "📱",
    technologies: ["React Native", "Expo", "AsyncStorage", "React Navigation"],
    duration: "3 hours",
    rating: 4.6,
    students: 8765,
    featured: false,
    trending: false,
    new: false,
    route: "/projects/react-native-todo",
  },
];

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Projects",
    items: [
      "All Projects",
      "Featured Projects",
      "Trending Projects",
      "New Projects",
      "Most Popular",
      "Recently Updated",
    ],
  },
  {
    title: "By Technology",
    items: [
      "React.js Projects",
      "Angular Projects",
      "Vue.js Projects",
      "HTML/CSS/JS Projects",
      "Full Stack Projects",
      "Mobile App Projects",
    ],
  },
  {
    title: "By Difficulty",
    items: [
      "Beginner Projects",
      "Intermediate Projects",
      "Advanced Projects",
    ],
  },
  {
    title: "Resources",
    items: [
      "Project Ideas",
      "Source Code",
      "Video Tutorials",
      "Documentation",
      "Community Support",
    ],
  },
];

// ─── Components ────────────────────────────────────────────────────────────────

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
    >
      {/* Project Image/Icon */}
      <div className="relative h-48 bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-6xl transform group-hover:scale-110 transition-transform duration-300">
          {project.image}
        </div>
        {project.featured && (
          <span className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
            Featured
          </span>
        )}
        {project.trending && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Trending
          </span>
        )}
        {project.new && (
          <span className="absolute bottom-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            New
          </span>
        )}
      </div>

      {/* Project Content */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            {project.difficulty === "Beginner" && (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Beginner</span>
            )}
            {project.difficulty === "Intermediate" && (
              <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">Intermediate</span>
            )}
            {project.difficulty === "Advanced" && (
              <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">Advanced</span>
            )}
          </div>
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-semibold text-gray-700">{project.rating}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{project.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>{project.students.toLocaleString()} students</span>
            </div>
          </div>
          <Button
            size="sm"
            className="text-white border-0 hover:opacity-80"
            style={{ backgroundColor: ACCENT }}
          >
            Start Project
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function CategoryFilter({
  categories,
  selectedCategory,
  onSelect,
}: {
  categories: string[];
  selectedCategory: string;
  onSelect: (category: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            selectedCategory === category
              ? "text-white shadow-md"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
          style={selectedCategory === category ? { backgroundColor: ACCENT } : {}}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
const ProjectsPage = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<"popular" | "rating" | "newest">("popular");
  const [showSortMenu, setShowSortMenu] = useState(false);

  // Filter and sort projects
  const filteredProjects = projects
    .filter((project) => {
      if (selectedCategory === "All Projects") return true;
      return project.category.includes(selectedCategory);
    })
    .filter((project) => {
      if (!searchQuery) return true;
      return project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
             project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
             project.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    })
    .sort((a, b) => {
      if (sortBy === "popular") return b.students - a.students;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return (b.new ? 1 : 0) - (a.new ? 1 : 0);
      return 0;
    });

  const featuredProjects = projects.filter(p => p.featured);
  const trendingProjects = projects.filter(p => p.trending);
//   const newProjects = projects.filter(p => p.new);

  const handleProjectClick = () => {
    navigate("/projects");
  };

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">

        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Sidebar ───────────────────────────────────────────────────────── */}
        <Sidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem="All Projects"
          onItemClick={(item) => console.log(item)}
          title="Projects"
          icon={<Code className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#6366F1]"
        />

        {/* Mobile FAB */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{ backgroundColor: ACCENT }}
          className="fixed  top-14 right- lg:hidden z-50 p-3 bg-[#04AA6D] text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>

        {/* ── Main Content ──────────────────────────────────────────────────── */}
        <main className="flex-1 w-full lg:w-auto lg:ml-0 bg-gray-50 min-h-[calc(100vh-4rem)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="text-gray-900 font-medium">Projects</span>
            </div>

            {/* Hero Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 mb-8 text-white">
              <h1 className="text-3xl sm:text-4xl font-bold mb-3">
                Hands-on Projects
              </h1>
              <p className="text-lg opacity-90 mb-6 max-w-2xl">
                Learn by building real-world applications. Choose a project, follow the tutorial, and add it to your portfolio!
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <div className="bg-white/20 rounded-full p-2">
                    <Code className="w-5 h-5" />
                  </div>
                  <span className="text-sm">15+ Projects</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-white/20 rounded-full p-2">
                    <Users className="w-5 h-5" />
                  </div>
                  <span className="text-sm">100k+ Students</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-white/20 rounded-full p-2">
                    <Star className="w-5 h-5" />
                  </div>
                  <span className="text-sm">4.8 Avg Rating</span>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Projects</p>
                    <p className="text-2xl font-bold text-gray-900">{projects.length}</p>
                  </div>
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                    <Code className="w-5 h-5 text-indigo-600" />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Students</p>
                    <p className="text-2xl font-bold text-gray-900">98.5k+</p>
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Avg Rating</p>
                    <p className="text-2xl font-bold text-gray-900">4.8/5</p>
                  </div>
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-yellow-600" />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Technologies</p>
                    <p className="text-2xl font-bold text-gray-900">20+</p>
                  </div>
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Zap className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Projects Section */}
            <section className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Star className="w-6 h-6 text-yellow-500 fill-current" />
                  Featured Projects
                </h2>
                <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                  View All →
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProjects.slice(0, 3).map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onClick={() => handleProjectClick()}
                  />
                ))}
              </div>
            </section>

            {/* Search and Filters */}
            <div className="bg-white rounded-lg p-4 mb-8 shadow-sm border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Search Bar */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search projects by title, description, or technology..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* View Mode Toggle */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === "grid"
                        ? "bg-indigo-100 text-indigo-600"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    <Grid3x3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === "list"
                        ? "bg-indigo-100 text-indigo-600"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>

                {/* Sort Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowSortMenu(!showSortMenu)}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50"
                  >
                    <Filter className="w-4 h-4" />
                    <span className="text-sm">
                      Sort by: {sortBy === "popular" ? "Most Popular" : sortBy === "rating" ? "Highest Rated" : "Newest"}
                    </span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {showSortMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                      {[
                        { value: "popular", label: "Most Popular" },
                        { value: "rating", label: "Highest Rated" },
                        { value: "newest", label: "Newest" },
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setSortBy(option.value as any);
                            setShowSortMenu(false);
                          }}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Category Filters */}
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={setSelectedCategory}
            />

            {/* Trending Section */}
            {(selectedCategory === "All Projects" || trendingProjects.some(p => p.category.includes(selectedCategory))) && (
              <section className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-red-500" />
                  <h2 className="text-xl font-bold text-gray-900">Trending Now</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {trendingProjects
                    .filter(p => selectedCategory === "All Projects" || p.category.includes(selectedCategory))
                    .slice(0, 3)
                    .map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        onClick={() => handleProjectClick()}
                      />
                    ))}
                </div>
              </section>
            )}

            {/* All Projects Grid */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCategory === "All Projects" ? "All Projects" : selectedCategory}
                </h2>
                <p className="text-sm text-gray-500">
                  Showing {filteredProjects.length} projects
                </p>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No projects found</h3>
                  <p className="text-gray-600">
                    Try adjusting your search or filter to find what you're looking for.
                  </p>
                </div>
              ) : viewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onClick={() => handleProjectClick()}
                    />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredProjects.map((project) => (
                    <div
                      key={project.id}
                      onClick={() => handleProjectClick()}
                      className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-lg transition-shadow cursor-pointer"
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-4xl">{project.image}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-bold text-gray-900 hover:text-indigo-600">
                              {project.title}
                            </h3>
                            <div className="flex items-center gap-1 text-yellow-500">
                              <Star className="w-4 h-4 fill-current" />
                              <span className="text-sm font-semibold">{project.rating}</span>
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm mb-2">{project.description}</p>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {project.technologies.map((tech) => (
                              <span key={tech} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>{project.duration}</span>
                            <span>{project.students.toLocaleString()} students</span>
                            <span className={`px-2 py-0.5 rounded-full ${
                              project.difficulty === "Beginner" ? "bg-green-100 text-green-700" :
                              project.difficulty === "Intermediate" ? "bg-yellow-100 text-yellow-700" :
                              "bg-red-100 text-red-700"
                            }`}>
                              {project.difficulty}
                            </span>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          className="text-white border-0 hover:opacity-80"
                          style={{ backgroundColor: ACCENT }}
                        >
                          Start
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Newsletter Section */}
            <section className="mt-12 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Get New Projects Weekly
              </h2>
              <p className="text-gray-600 mb-6">
                Subscribe to get the latest projects, tutorials, and coding tips delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Button
                  className="text-white border-0 hover:opacity-80"
                  style={{ backgroundColor: ACCENT }}
                >
                  Subscribe
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </section>

          </div>
        </main>
      </div>
    </div>
  );
};

export default ProjectsPage;