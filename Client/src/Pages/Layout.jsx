import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Sidebar from "../Components/Sidebar";
import { useUser, SignIn } from "@clerk/clerk-react";

const Layout = () => {
  const [sidebar, setSidebar] = useState(false);
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return (
      <div className="lp h-screen bg-night grid place-items-center">
        <span className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white animate-spin" aria-label="Loading" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="lp min-h-screen bg-night grid place-items-center p-4">
        <SignIn />
      </div>
    );
  }

  return (
    <div className="lp h-screen flex flex-col bg-night text-fg antialiased">
      <header className="shrink-0 h-14 px-4 sm:px-6 flex items-center justify-between border-b border-hair">
        <Link to="/" aria-label="Nexora home">
          <img src="/logo.png" alt="Nexora" width="1041" height="183" className="logo-white h-[18px] w-auto" />
        </Link>
        <button
          type="button"
          onClick={() => setSidebar((s) => !s)}
          aria-label={sidebar ? "Close menu" : "Open menu"}
          aria-expanded={sidebar}
          className="md:hidden grid place-items-center w-11 h-11 -mr-2 text-fg cursor-pointer"
        >
          {sidebar ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      <div className="relative flex-1 min-h-0 flex">
        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
        {sidebar && (
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setSidebar(false)}
            className="md:hidden absolute inset-0 z-10 bg-black/50"
          />
        )}
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
