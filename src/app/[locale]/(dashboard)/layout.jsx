import MobileNav from "@/components/dashboard/MobileNav";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import React from "react";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#F8F9FC]">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="min-h-screen lg:pl-[250px]">
        {/* Top Navbar */}
        <TopNavbar />

        {/* Page Content */}
        <main className="px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:pb-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav />
    </div>
  );
};

export default DashboardLayout;
