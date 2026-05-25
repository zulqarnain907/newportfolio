import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {Terminal, Camera, LogOut, User, Settings, ChevronDown, X, Menu } from "lucide-react";
import { Button } from "../../components/ui/button";
import { cn } from "../../lib/utils";
import dp from "../../../public/dp.png"


// ─── Types ────────────────────────────────────────────────────────────────────
interface NavUser {
  id: string;
  name: string;
  email: string;
  photo?: string; // locally stored base64 avatar
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getUserFromStorage = (): NavUser | null => {
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("accessToken");

  if (!userId || !token) return null;

  const cached = localStorage.getItem("userData");
  if (!cached) return null;

  try {
    const parsed = JSON.parse(cached);

    const user = parsed?.data?.user;

    if (user?.id && user?.name) {
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        photo:
          localStorage.getItem(`profile_avatar_${user.id}`) ?? undefined,
      };
    }
  } catch (error) {
    console.log("Error parsing userData:", error);
  }

  return null;
};

// ─── Skills ticker ─────────────────────────────────────────────────────────────
const skills = [
  "HTML", "CSS", "JavaScript","React","DSA-with-java","C", "C++","Go-Lang","Numpy","Pandas",  "C-sharp", "Kotlin", "Rust", "TypeScript","Ethical-Hacking","Cyber-Security","Data-Science", "Next.js", "Vue.js", "Angular",
  "TailwindCSS",  "Node.js",  "NestJS", "Java", "LoopBack",
  "SpringBoot", "Python", "Django", "Flask", "PHP", "Laravel", "Ruby",
  "SQL", "PostgreSQL", "MongoDB", "Redis", "Firebase", 
  "React-Native", "Flutter",
  //  "Android-(Java)","Android-(Kotlin)", 
   "iOS-(Swift)",
  "Git", "GitHub", "Docker", "Kubernetes", "AWS",  "Google-Cloud",
  "CI/CD", "Linux", "Nginx",  "Operating-Systems", "Network-Security", "DBMS",
];
// const skills = [
//   "HTML",
//   "CSS",
//   "JavaScript",
//   "TypeScript",
//   "React",
//   "Next.js",
//   "Vue.js",
//   "Angular",
//   "TailwindCSS",
//   "Bootstrap",
//   "Sass",
//   "jQuery",
//   "Material UI",
//   "Chakra UI",
//   "Redux",
//   "React Query",
//   "Vite",
//   "Webpack",

//   "Node.js",
//   "Express.js",
//   "NestJS",
//   "LoopBack",
//   "Spring Boot",
//   "Django",
//   "Flask",
//   "Laravel",
//   "Ruby on Rails",
//   "Fastify",
//   "GraphQL",
//   "Prisma",
//   "REST API",
//   "Socket.IO",
//   "Microservices",

//   "C",
//   "C++",
//   "Java",
//   "Python",
//   "Go",
//   "Rust",
//   "Kotlin",
//   "Swift",
//   "C#",
//   "PHP",
//   "Ruby",
//   "Dart",
//   "Scala",
//   "R",
//   "Perl",

//   "SQL",
//   "PostgreSQL",
//   "MongoDB",
//   "Redis",
//   "Firebase",
//   "MySQL",
//   "MariaDB",
//   "SQLite",
//   "Oracle",
//   "Supabase",

//   "React Native",
//   "Flutter",
//   "Android Development",
//   "iOS Development",
//   "Expo",
//   "Ionic",
//   "Xamarin",

//   "Git",
//   "GitHub",
//   "Docker",
//   "Kubernetes",
//   "AWS",
//   "Google Cloud",
//   "CI/CD",
//   "Linux",
//   "Nginx",
//   "Jenkins",
//   "Terraform",
//   "Ansible",
//   "Azure",
//   "DigitalOcean",
//   "Prometheus",
//   "Grafana",

//   "Data Science",
//   "Machine Learning",
//   "Deep Learning",
//   "Data Analytics",
//   "NumPy",
//   "Pandas",
//   "TensorFlow",
//   "PyTorch",

//   "Ethical Hacking",
//   "Cyber Security",
//   "Penetration Testing",
//   "Bug Bounty",
//   "OWASP",
//   "Kali Linux",

//   "DSA",
//   "Operating Systems",
//   "DBMS",
//   "Computer Networks",
//   "OOP",
//   "Design Patterns",
//   "System Design",
//   "Compiler Design",
//   "Software Engineering"
// ];

const navLinks = [
  
  { href: "/order-your-project",                          label: "Order Projects" },
  // { href: "/startToLearn",                          label: "Coding Tutorials" },
  { href: "/all-compilers",                         label: "Compilers" },
  { href: "/interview-preparation",                 label: "Interview Preparation" },
  { href: "/projects",                              label: "Make Projects" },
  // { href: "/talk-to-ai",                            label: "Talk To AI" },
];

// ─── Avatar ───────────────────────────────────────────────────────────────────
function Avatar({ src, name, size = 36 }: { src?: string; name: string; size?: number }) {
  const initials = name
    ? name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  return (
    <div
      style={{ width: size, height: size }}
      className="relative rounded-full overflow-hidden ring-2 ring-green-500 ring-offset-2 ring-offset-gray-700 flex-shrink-0"
    >
      {src ? (
        <img src={src} alt={name} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center text-white font-bold font-mono text-xs">
          {initials}
        </div>
      )}
    </div>
  );
}

// ─── Profile Dropdown ─────────────────────────────────────────────────────────
function ProfileDropdown({
  user,
  onPhotoChange,
  onLogout,
  onClose,
}: {
  user: NavUser;
  onPhotoChange: (dataUrl: string) => void;
  onLogout: () => void;
  onClose: () => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (ev.target?.result) onPhotoChange(ev.target.result as string);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <div className="absolute right-0 top-full mt-2 w-64 rounded-xl bg-gray-800 border border-gray-600 shadow-2xl shadow-black/50 z-50 overflow-hidden">
      {/* User info header */}
      <div className="p-4 border-b border-gray-700 flex items-center gap-3">
        <div
          className="relative group cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          <Avatar src={user.photo} name={user.name} size={48} />
          <div className="absolute inset-0 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera className="w-4 h-4 text-white" />
          </div>
        </div>

        <div className="min-w-0">
          <p className="text-white font-semibold font-mono text-sm truncate">{user.name}</p>
          <p className="text-gray-400 text-xs truncate">{user.email}</p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="text-green-400 text-xs mt-0.5 hover:text-green-300 transition-colors font-mono"
          >
            Change photo
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* Menu items */}
      <div className="py-1">
        {[
          { icon: User,     label: "My Profile", href: "/profile"  },
          { icon: Settings, label: "Change Password",   href: "" },
        ].map(({ icon: Icon, label, href }) => (
          <button
            key={href}
            onClick={() => { navigate(href); onClose(); }}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:bg-gray-700 hover:text-white transition-colors font-mono text-left"
          >
            <Icon className="w-4 h-4 text-green-400" />
            {label}
          </button>
        ))}
      </div>

      <div className="border-t border-gray-700 py-1">
        <button
          onClick={() => { onLogout(); onClose(); }}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors font-mono text-left"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );
}

// ─── Mobile user card ─────────────────────────────────────────────────────────
function MobileUserCard({
  user,
  onPhotoChange,
  onLogout,
  onNavigate,
}: {
  user: NavUser;
  onPhotoChange: (dataUrl: string) => void;
  onLogout: () => void;
  onNavigate: (href: string) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (ev.target?.result) onPhotoChange(ev.target.result as string);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <div className="bg-gray-800 rounded-xl p-4 mb-2">
      <div className="flex items-center gap-3">
        <div
          className="relative group cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          <Avatar src={user.photo} name={user.name} size={52} />
          <div className="absolute inset-0 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera className="w-4 h-4 text-white" />
          </div>
        </div>

        <div className="min-w-0">
          <p className="text-white font-semibold font-mono text-sm truncate">{user.name}</p>
          <p className="text-gray-400 text-xs truncate">{user.email}</p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="text-green-400 text-xs mt-0.5 font-mono hover:text-green-300"
          >
            Change photo
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      <div className="flex gap-2 mt-3">
        <button
          onClick={() => onNavigate("/profile")}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs text-gray-300 hover:text-white bg-gray-700 hover:bg-gray-600 rounded-lg py-2 transition-colors font-mono"
        >
          <User className="w-3.5 h-3.5" /> Profile
        </button>
        <button
          onClick={() => onNavigate("/settings")}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs text-gray-300 hover:text-white bg-gray-700 hover:bg-gray-600 rounded-lg py-2 transition-colors font-mono"
        >
          <Settings className="w-3.5 h-3.5" /> Settings
        </button>
        <button
          onClick={onLogout}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs text-red-400 hover:text-red-300 bg-red-950/30 hover:bg-red-950/50 rounded-lg py-2 transition-colors font-mono"
        >
          <LogOut className="w-3.5 h-3.5" /> Logout
        </button>
      </div>
    </div>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────
export function Navbar() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const [isOpen,      setIsOpen]      = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user,        setUser]        = useState<NavUser | null>(getUserFromStorage);
  const profileRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    setUser(getUserFromStorage());
  }, [location.pathname]);


  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ── Photo change — save to localStorage keyed by userId ──────────────────
  const handlePhotoChange = (dataUrl: string) => {
    if (!user) return;
    localStorage.setItem(`profile_avatar_${user.id}`, dataUrl);
    setUser((prev) => prev ? { ...prev, photo: dataUrl } : prev);
    // TODO: upload dataUrl to your backend / storage
  };

  // ── Logout — clear all auth keys ─────────────────────────────────────────
  const handleLogout = () => {
    localStorage.clear()
    setUser(null);
    navigate("/");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-700">
      <nav className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <div  onClick={() => navigate("/")}
          className="flex items-center gap-3 text-sm cursor-pointer font-bold font-mono">
            <img src={dp} alt="Profile" className="size-10 rounded-full" />
            <Terminal className="w-6 h-6 text-green-400" />
            <span  className="gradient-text">Deep Logicz</span>
            <span className="text-green-400 animate-pulse">_</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-green-400 relative whitespace-nowrap",
                  location.pathname === link.href ? "text-green-400" : "text-white"
                )}
              >
                {link.label}
                {location.pathname === link.href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-green-400 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Area */}
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen((p) => !p)}
                  className="flex items-center gap-2 rounded-full px-2 py-1 hover:bg-gray-600 transition-colors"
                >
                  <Avatar src={user.photo} name={user.name} size={34} />
                  <span className="text-white text-sm font-mono hidden lg:block max-w-[120px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-gray-400 transition-transform hidden lg:block",
                      profileOpen && "rotate-180"
                    )}
                  />
                </button>

                {profileOpen && (
                  <ProfileDropdown
                    user={user}
                    onPhotoChange={handlePhotoChange}
                    onLogout={handleLogout}
                    onClose={() => setProfileOpen(false)}
                  />
                )}
              </div>
            ) : (
              <>
                <Button
                  onClick={() => navigate("/login")}
                  variant="ghost"
                  className="font-mono text-white hover:text-green-400 border border-gray-500 hover:border-green-500"
                >
                  Login
                </Button>
                <Button
                  onClick={() => navigate("/signup")}
                  className="glow-primary font-mono bg-green-600 hover:bg-green-500 text-white"
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
        <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button> 
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-600 pt-4">
            {user && (
              <MobileUserCard
                user={user}
                onPhotoChange={handlePhotoChange}
                onLogout={() => { handleLogout(); setIsOpen(false); }}
                onNavigate={(href) => { navigate(href); setIsOpen(false); }}
              />
            )}

            <div className="flex flex-col gap-3 mt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-green-400 py-2 border-b border-gray-600/50",
                    location.pathname === link.href ? "text-green-400" : "text-white"
                  )}
                >
                  {link.label}
                </Link>
              ))}

              {!user && (
                <div className="flex flex-col gap-2 mt-2">
                  <Button
                    onClick={() => { navigate("/login"); setIsOpen(false); }}
                    variant="outline"
                    className="font-mono w-full border-gray-500 text-white"
                  >
                    Login
                  </Button>
                  <Button
                    onClick={() => { navigate("/signup"); setIsOpen(false); }}
                    className="glow-primary font-mono w-full bg-green-600 hover:bg-green-500"
                  >
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

  
  

<div className="flex items-center border-t bg-white overflow-hidden">
  {/* <button onClick={setSideBar}  className="md:hidden flex-shrink-0 flex items-center justify-center w-11 h-11 border-r border-gray-200 hover:bg-gray-100 transition-colors">
    {isSideBarOpen ? <X className="size-5 text-gray-700" /> : <Menu className="size-5 text-gray-700" />}
  </button> */}

  <div className="flex gap-1.5 px-2.5 py-1.5 overflow-x-auto scrollbar-hide items-center">
    {skills.map((skill, index) => (
      <span
        key={index}
        onClick={() => navigate(`/${skill}`)}
        className={`flex-shrink-0 px-3 py-1 rounded text-[12.5px] font-medium cursor-pointer whitespace-nowrap hover:opacity-80 transition-opacity ${
           "bg-gray-200 text-gray-800"
        }`}
      >
        {skill}
      </span>
    ))}
  </div>
</div>
    </header>
  );
}