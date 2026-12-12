import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../common/Navbar';
import Footer from '../common/Footer';
import ScrollToTop from '../common/ScrollToTop';

export const MainLayout = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div
      className={`flex flex-col min-h-screen ${
        isHomePage ? 'bg-slate-50 text-slate-800' : 'bg-[#07111c] text-white'
      }`}
    >
      <ScrollToTop />
      <Navbar />
      {/*
        On Homepage: Keep exact original padding and light canvas wrapper.
        On Internal Pages: Seamless dark navy canvas matching the fixed navbar.
      */}
      <main className={`flex-grow ${isHomePage ? 'pt-20' : 'pt-20 sm:pt-24'}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
