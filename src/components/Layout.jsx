import React from 'react';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#F5E6D3] text-gray-800 font-sans selection:bg-[#E05D6F] selection:text-white overflow-x-hidden">
      <main className="relative w-full">
        {children}
      </main>
    </div>
  );
};

export default Layout;
