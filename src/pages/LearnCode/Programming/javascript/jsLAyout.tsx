import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Code } from "lucide-react";
import Sidebar from "../../../../components/section/SideBarSection";
import { ToggleSideBarButton } from "../../../../components/ui/TogleSideBarButton";



const sidebarSections = [
  {
    title: "1. JavaScript Introduction",
    items: [
      "What is JavaScript?",
      "How JS Works (Browser + Engine)",
      "JS Setup & Environment",
      "First Program",
      // "Console & Output"
    ]
  },

  {
    title: "2. JavaScript Fundamentals",
    items: [
      "Variables (var, let, const)",
      "Data Types",
      "Type Conversion",
      "Operators",
      "Expressions & Statements",
      "Comments"
    ]
  },

  {
    title: "3. Control Flow",
    items: [
      "If Else",
      "Switch",
      "Truthy & Falsy Values",
      "Loops (for, while, do-while)",
      "Break & Continue"
    ]
  },

  {
    title: "4. Functions",
    items: [
      "Function Basics",
      "Parameters & Arguments",
      "Return Values",
      "Function Expressions",
      "Arrow Functions",
      "Default Parameters",
      "Rest Parameters",
      "Spread Operator"
    ]
  },

  {
    title: "5. Execution & Scope (VERY IMPORTANT)",
    items: [
      "Execution Context",
      "Call Stack",
      "Hoisting",
      "Scope (Global, Function, Block)",
      "Closures"
    ]
  },

  {
    title: "6. Objects & Arrays",
    items: [
      "Objects Basics",
      "Object Methods",
      "This Keyword",
      "Arrays Basics",
      "Array Methods (map, filter, reduce)",
      "Destructuring",
      "Optional Chaining"
    ]
  },

  {
    title: "7. Advanced JavaScript Concepts",
    items: [
      "Shallow vs Deep Copy",
      "Pass by Value vs Reference",
      "Debounce & Throttle",
      "Memoization",
      "Currying"
    ]
  },

  {
    title: "8. DOM Manipulation",
    items: [
      "DOM Introduction",
      "Selecting Elements",
      "Changing Content",
      "Styles & Classes",
      "Events",
      "Event Delegation",
      "Forms Handling"
    ]
  },

  {
    title: "9. Asynchronous JavaScript",
    items: [
      "Synchronous vs Asynchronous",
      "Callbacks",
      "Promises",
      "Async/Await",
      "Error Handling (try/catch)",
      "Event Loop (Deep Dive)"
    ]
  },

  {
    title: "10. Web APIs",
    items: [
      "Fetch API",
      "JSON Handling",
      "Local Storage",
      "Session Storage",
      "Cookies",
      "Geolocation API"
    ]
  },

  {
    title: "11. OOP in JavaScript",
    items: [
      "Objects vs Classes",
      "Constructor Functions",
      "Classes",
      "Inheritance",
      "Prototype",
      "Encapsulation"
    ]
  },

  {
    title: "12. Modules & Tooling",
    items: [
      "ES Modules (import/export)",
      "Strict Mode",
      "Bundlers (Intro)",
      "NPM Basics"
    ]
  },

  {
    title: "13. Error Handling & Debugging",
    items: [
      "try/catch",
      "Throw Errors",
      "Debugging in Browser",
      "Common JS Errors"
    ]
  },

  {
    title: "14. Projects",
    items: [
      "Counter App",
      "Todo App",
      "Calculator",
      "Weather App (API)",
      "Quiz App",
      "Notes App"
    ]
  },

  {
    title: "15. Interview Preparation",
    items: [
      "Top Interview Questions",
      "Hoisting Deep Dive",
      "Closures Questions",
      "this Keyword Scenarios",
      "Event Loop Questions",
      "Coding Challenges"
    ]
  }
];

const JavascriptLayout = () => {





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

  navigate(`/javascript/${slug}`);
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

export default JavascriptLayout;