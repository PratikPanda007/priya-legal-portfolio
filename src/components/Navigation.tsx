
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();
  
  // Check if we're on the blog pages
  const isBlogPage = location.pathname.startsWith('/blog') || location.pathname === '/admin' || location.pathname === '/login';

  const navItems = [
    { name: "About", href: isBlogPage ? "/#about" : "#about" },
    { name: "Skills", href: isBlogPage ? "/#skills" : "#skills" },
    { name: "Experience", href: isBlogPage ? "/#experience" : "#experience" },
    { name: "Education", href: isBlogPage ? "/#education" : "#education" },
    { name: "Projects", href: isBlogPage ? "/#projects" : "#projects" },
    { name: "Blog", href: "/blog", isRoute: true },
    { name: "Contact", href: isBlogPage ? "/#contact" : "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-slate-800 headerBrown" 
              style={{"textTransform": "uppercase"}}
            >
              Priya Banerjee
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                item.isRoute ? (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-slate-700 hover:text-blue-900 px-3 py-2 text-sm font-medium transition-colors duration-300"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-slate-700 hover:text-blue-900 px-3 py-2 text-sm font-medium transition-colors duration-300"
                  >
                    {item.name}
                  </a>
                )
              ))}
              {user ? (
                <Link
                  to="/admin"
                  className="bg-blue-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-800 transition-colors duration-300"
                >
                  Admin
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="text-slate-700 hover:text-blue-900 px-3 py-2 text-sm font-medium transition-colors duration-300"
                >
                  Login
                </Link>
              )}
              <a
                href={isBlogPage ? "/#contact" : "#contact"}
                className="bg-blue-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-800 transition-colors duration-300"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 hover:text-blue-900"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navItems.map((item) => (
                item.isRoute ? (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-slate-700 hover:text-blue-900 block px-3 py-2 text-base font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-slate-700 hover:text-blue-900 block px-3 py-2 text-base font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </a>
                )
              ))}
              {user ? (
                <Link
                  to="/admin"
                  className="text-slate-700 hover:text-blue-900 block px-3 py-2 text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Admin
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="text-slate-700 hover:text-blue-900 block px-3 py-2 text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
              )}
              <a
                href={isBlogPage ? "/#contact" : "#contact"}
                className="bg-blue-900 text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-blue-800 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                Download Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
