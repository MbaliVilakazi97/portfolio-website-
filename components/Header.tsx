import React, { useState, useEffect } from 'react';

const NavLink: React.FC<{
  href: string;
  label: string;
  isActive: boolean;
}> = ({ href, label, isActive }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      // The header is sticky, so we need to offset the scroll position.
      // 80px is an approximation of the header's height.
      const headerOffset = 80; 
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
        isActive ? 'text-primary-pink' : 'text-gray-300 hover:text-white'
      }`}
    >
      {label}
      {isActive && (
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4 bg-primary-pink rounded-full"></span>
      )}
    </a>
  );
};


const Header: React.FC<{ activeSection: string }> = ({ activeSection }) => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { href: '#home', label: 'Home' },
        { href: '#about', label: 'About' },
        { href: '#experience', label: 'Experience' },
        { href: '#projects', label: 'Projects' },
        { href: '#skills', label: 'Skills' },
        { href: '#certifications', label: 'Certifications' },
    ];

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-dark-bg/80 backdrop-blur-sm shadow-lg shadow-primary-pink/5' : 'bg-transparent'}`}>
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#home" onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
                }} className="font-serif text-xl font-bold text-white">
                    Mbali <span className="text-primary-pink">Vilakazi</span>
                </a>
                <div className="hidden md:flex items-center space-x-2">
                    {navItems.map(item => (
                        <NavLink 
                            key={item.href}
                            href={item.href} 
                            label={item.label}
                            isActive={activeSection === item.href.substring(1)}
                        />
                    ))}
                </div>
                {/* Mobile nav could be added here */}
            </nav>
        </header>
    );
};

export default Header;