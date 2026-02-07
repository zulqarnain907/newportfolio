import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Terminal, MenuIcon, } from "lucide-react";
import { Button } from "../../components/ui/button";
import { cn } from "../../lib/utils";
const  skills= [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Vue.js",
  "Angular",
  "Tailwind CSS",
  "Bootstrap",
  "SASS",  "Node.js",
  "Express.js",
  "NestJS",
  "Java",
  "Spring Boot",
  "Python",
  "Django",
  "Flask",
  "PHP",
  "Laravel",
  "Ruby on Rails","SQL Basics",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Firebase",
  "SQLite","React Native",
  "Flutter",
  "Android (Java)",
  "Android (Kotlin)",
  "iOS (Swift)",
 "Git",
  "GitHub",
  "Docker",
  "Kubernetes",
  "AWS",
  "Azure",
  "Google Cloud",
  "CI/CD",
  "Linux Basics",
  "Nginx", "Data Structures",
  "Algorithms",
  "OOP Concepts",
  "Design Patterns",
  "Operating Systems",
  "Computer Networks",
  "Database Design",
];

const navLinks = [
   { href: "/startToLearn", label: "Coding Tutorials" },
  { href: "/about", label: "About Me" },
  { href: "/all-compilers", label: "Compilers" },
  

{ href: "/interview-preparation", label: "Interview Preparation" },
 
   

  
];

export function Navbar() {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-700">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
        
          <div
            className="flex items-center gap-5 text-xl cursor-pointer font-bold font-mono"
          >
              <MenuIcon  className="w-6 h-6 text-primary " />
            <Terminal      className="w-6 h-6 text-primary" />
            <span onClick={()=>navigate("/")} className="gradient-text">zulqarnain</span>
            <span className="text-primary animate-blink">_</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 ">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-green-500  relative",
                  location.pathname === link.href
                    ? "text-primary"
                    : "text-white"
                )}
              >
                {link.label}
                {location.pathname === link.href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block ">
            
              
                <Button onClick={()=>navigate("/login")}
                className="glow-primary font-mono mx-3">
                Login
              </Button>  <Button onClick={()=>navigate("/signup")}
               className="glow-primary font-mono">
                Sign Up
              </Button>
          
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary py-2",
                    location.pathname === link.href
                      ? "text-primary"
                      : "text-white"
                  )}
                >
                  {link.label}
                </Link>
              ))}
             <Button onClick={()=>{navigate("/login")

setIsOpen(!isOpen)

             }}
              className="mt-2 glow-primary font-mono w-full">
                 Login
                </Button>
                <Button onClick={()=>navigate("/signup")}
                 className="mt-2 glow-primary font-mono w-full">
                  Sign Up
                </Button>
            </div>
          </div>
        )}
      </nav>
      
      <div className="flex p-2 text-gray-800 cursor-pointer gap-7 text-md border overflow-x-auto whitespace-nowrap scrollbar-hide bg-white">
  {skills.map((skill, index) => (
    <span onClick={()=>navigate(`/${skill}`)} key={index} className="inline-block">
      {skill}
    </span>
  ))}
</div>

    </header>
  );
}
