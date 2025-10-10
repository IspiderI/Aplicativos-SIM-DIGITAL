import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-sky-50/80 text-slate-800 font-inter backdrop-blur-md">
      {children}
    </div>
  );
};

export default Layout;