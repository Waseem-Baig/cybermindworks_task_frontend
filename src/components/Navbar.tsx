import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onCreateJobClick: () => void;
}

const Navbar = ({ onCreateJobClick }: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);
  const navItems = [
    "Home",
    "Find Jobs",
    "Find Talents",
    "About us",
    "Testimonials",
  ];

  return (
    <nav className="sticky top-0 z-50 w-full flex justify-center items-center">
      <div className="bg-[#FFFFFF] border border-[#FCFCFC] shadow-[0px_0px_20px_0px_#7F7F7F26] max-w-7xl w-full md:w-fit mx-auto px-4 sm:px-6 lg:px-8 rounded-2xl md:rounded-full mt-5">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center mr-8">
            <div className="flex-shrink-0">
              <img
                src="/logo.jpg"
                alt="Logo"
                className="w-10 h-10 rounded-lg"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="font-satoshi text-sm font-semibold transition-colors"
              >
                {item}
              </a>
            ))}
            <Button
              variant="secondary"
              onClick={onCreateJobClick}
              className="bg-gradient-to-b from-[#A128FF] to-[#6100AD] font-satoshi font-semibold text-[16px] leading-[1] tracking-[0] text-center text-white rounded-full px-4 py-2"
            >
              Create Jobs
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden animate-fade-in">
            <div className="px-4 pt-4 pb-4 space-y-3 bg-white border-t border-gray-100">
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="block px-3 py-3 text-base font-semibold text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg font-satoshi transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="pt-2">
                <Button
                  variant="secondary"
                  onClick={() => {
                    onCreateJobClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full bg-gradient-to-b from-[#A128FF] to-[#6100AD] font-satoshi font-semibold text-[16px] leading-[1] tracking-[0] text-center text-white rounded-full px-4 py-3"
                >
                  Create Jobs
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
