import { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function SideNav({ children }) {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <>
      <Sidebar
        openSidebar={openSidebar}
        setOpenSidebar={setOpenSidebar}
      />

      <div className="lg:ml-72">
        <Navbar
          setOpenSidebar={setOpenSidebar}
        />

        <main className="p-6">
          {children}
        </main>
      </div>
    </>
  );
}