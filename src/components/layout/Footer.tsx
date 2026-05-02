import { Link } from "react-router-dom";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#282A35] text-[#E7E9EB] text-sm">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-2 grid grid-cols-2 md:grid-cols-4 gap-8">

        {/* Learn */}
        <div>
          <h4 className="font-bold mb-4 text-white">Learn</h4>
          <ul className="space-y-2">
            <li><Link to="/html" className="hover:underline">HTML</Link></li>
            <li><Link to="/css" className="hover:underline">CSS</Link></li>
            <li><Link to="/javascript" className="hover:underline">JavaScript</Link></li>
            <li><Link to="/react" className="hover:underline">React</Link></li>
            <li><Link to="/python" className="hover:underline">Python</Link></li>
          </ul>
        </div>

        {/* Tutorials */}
        <div>
          <h4 className="font-bold mb-4 text-white">Tutorials</h4>
          <ul className="space-y-2">
            <li><Link to="/java" className="hover:underline">Java</Link></li>
            <li><Link to="/node" className="hover:underline">Node.js</Link></li>
            <li><Link to="/sql" className="hover:underline">SQL</Link></li>
            <li><Link to="/git" className="hover:underline">Git</Link></li>
            <li><Link to="/docker" className="hover:underline">Docker</Link></li>
          </ul>
        </div>

        {/* References */}
        {/* <div>
          <h4 className="font-bold mb-4 text-white">References</h4>
          <ul className="space-y-2">
            <li><Link to="/reference/html" className="hover:underline">HTML Reference</Link></li>
            <li><Link to="/reference/css" className="hover:underline">CSS Reference</Link></li>
            <li><Link to="/reference/js" className="hover:underline">JavaScript Reference</Link></li>
            <li><Link to="/reference/react" className="hover:underline">React API</Link></li>
            <li><Link to="/reference/sql" className="hover:underline">SQL Reference</Link></li>
          </ul>
        </div> */}

        {/* Tools */}
        <div>
          <h4 className="font-bold mb-4 text-white">Tools</h4>
          <ul className="space-y-2">
            <li><Link to="/all-compilers" className="hover:underline">Kotlin Compiler</Link></li>
            <li><Link to="/all-compilers" className="hover:underline">JS Compiler</Link></li>
            <li><Link to="/all-compilers" className="hover:underline">Python Compiler</Link></li>
            <li><Link to="/all-compilers" className="hover:underline">Java Compiler</Link></li>
            <li><Link to="/all-compilers" className="hover:underline">C Editor</Link></li>
            <li><Link to="/all-compilers" className="hover:underline">C++ Editor</Link></li>
            <li><Link to="/all-compilers" className="hover:underline">C# Editor</Link></li>
            <li><Link to="/all-compilers" className="hover:underline">Rust Editor</Link></li>
            <li><Link to="/all-compilers" className="hover:underline">Go Lang Editor</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#3A3B45]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#9AA0A6]">
          <p>
            © {year} zulqarnain.com • All rights reserved
          </p>
          <div className="flex gap-4">
            <Link to="/about" className="hover:underline">About</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
            <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
