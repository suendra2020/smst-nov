import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export default function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'books', label: 'Books & Downloads' },
    { id: 'satsang', label: 'Satsang' },
    { id: 'saints', label: 'Saints & Living' },
  ];

  const handleNavClick = (section: string) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top Bar - Orange */}
      <div className="smst-header-top">
        <p className='font-bold'>🕉️ సత్యం | ధర్మం | సంపన్నత్వం | సాధారణత్వం | సద్గురుసేవ 🕉️</p>
      </div>

      {/* Main Header - White Background */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center gap-3">
              <div className="smst-logo"><img src="./logo-smst.png" alt="" /></div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800 font-serif">Sai Master Seva Trust</h1>
                <p className="text-orange-600 text-sm">Golagamudi, Andhra Pradesh</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-semibold px-3 py-1 rounded-full transition-all duration-300 relative group ${
                    activeSection === item.id
                      ? 'text-orange-600 bg-orange-100'
                      : 'text-gray-700 hover:text-orange-600'
                  }`}
                >
                  {item.label}
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-orange-500 rounded-full transition-all duration-300 ${
                    activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </button>
              ))}
            </nav>

            {/* Donate Button */}
            <div className="hidden md:block">
              <button className="bg-orange-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-600 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 transform">
                ❤️ Donate Now
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-orange-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-semibold px-3 py-2 rounded-lg transition-all duration-300 text-left ${
                    activeSection === item.id
                      ? 'text-orange-600 bg-orange-100'
                      : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button className="bg-orange-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-600 transition-all w-full mt-2 shadow-md hover:shadow-lg">
                ❤️ Donate Now
              </button>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
