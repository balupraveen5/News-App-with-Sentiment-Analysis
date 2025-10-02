import React from "react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 w-screen bg-gradient-to-r from-blue-300 via-blue-200 to-blue-300 shadow-md mx-4 mt-5">
      <div className="flex items-center justify-center py-3">
        <h2 className="text-2xl font-extrabold tracking-wide text-white drop-shadow-lg">
          NewsAPP
        </h2>
      </div>
    </nav>
  );
};

export default Navbar;
