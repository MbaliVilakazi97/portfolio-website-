
import React from 'react';

const Hero: React.FC = () => {
  return (
    <>
      <div className="absolute inset-0 bg-dark-bg z-10 opacity-70"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1550745165-9bc0b252726a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}
      ></div>
    
      <div className="relative z-20 container mx-auto px-6">
        <img 
          src="https://avatars.githubusercontent.com/u/211520941?v=4" 
          alt="Mbali Vilakazi profile picture" 
          className="rounded-full w-40 h-40 mx-auto mb-6 border-4 border-primary-pink" 
        />
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight">
          Mbali Vilakazi
        </h1>
        <p className="text-xl md:text-2xl text-accent-gold mt-2 mb-8">
          IT Professional & Tech Enthusiast
        </p>
        <div className="flex justify-center space-x-4">
            <a 
              href="https://capeitinitiative-my.sharepoint.com/:b:/g/personal/mbali_vilakazi_capaciti_org_za/ETm10x0jRWRPjPd5rD0fJPYBYyom5sPbyDEqPisEXp3pZQ?e=ZIWd3d"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-pink text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-80 transition-all duration-300"
            >
                Download CV
            </a>
            <a href="mailto:vilakazimbali888@gmail.com" className="bg-gray-500/20 text-white font-bold py-3 px-8 rounded-full hover:bg-gray-500/40 transition-all duration-300">
                Contact Me
            </a>
        </div>
      </div>
    </>
  );
};

export default Hero;
