import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => scrollToSection('hero')}
            className="text-xl font-semibold tracking-tight text-gray-900"
          >
            AIK
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('about')} 
              className="text-gray-600 hover:text-purple-600 transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('projects')} 
              className="text-gray-600 hover:text-purple-600 transition-colors"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('skills')} 
              className="text-gray-600 hover:text-purple-600 transition-colors"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-900"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pt-6 pb-4 flex flex-col gap-4">
            <button 
              onClick={() => scrollToSection('about')} 
              className="text-gray-600 hover:text-purple-600 transition-colors text-left py-2"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('projects')} 
              className="text-gray-600 hover:text-purple-600 transition-colors text-left py-2"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('skills')} 
              className="text-gray-600 hover:text-purple-600 transition-colors text-left py-2"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors text-center"
            >
              Contact
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
