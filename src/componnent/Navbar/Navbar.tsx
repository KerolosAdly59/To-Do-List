import { Link, useNavigate } from "react-router-dom"
import useAuth from "../UseAuth/UseAuth";
import { useEffect, useState } from "react";
import ThemeSwitch from "../ThemeSwitch/ThemeSwitch";

const Navbar = () => {

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("themeToDoList") || "Night";
  })
  const { user, logout } = useAuth();
  const navegate = useNavigate()



  const handleLogout = async () => {
    await logout();
    navegate("/login")

  };

  useEffect(() => {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    // daisyUI reads data-theme, so keep it in step with the class the app uses.
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    localStorage.setItem("themeToDoList", theme)
  }, [theme])

  return (

    <header className="z-20 flex shrink-0 items-center gap-3 bg-slate-200 px-4 py-2 shadow-sm sm:px-6 md:px-10 dark:bg-slate-800">
      <div className="min-w-0 flex-1">
        <Link to={"/"} className="block truncate text-2xl font-bold text-black md:text-4xl dark:text-white">To-Do List</Link>
      </div>

      <ThemeSwitch theme={theme as "light" | "dark"} onToggle={() => setTheme(theme === "dark" ? "light" : "dark")} />

      <div className="dropdown dropdown-end">
        <button
          type="button"
          aria-label="Account menu"
          className="flex h-11 w-11 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-blue-700 bg-white focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <img
            alt="To-Do List logo"
            src="/download.jpg"
            className="h-full w-full object-contain p-1"
          />
        </button>
        <ul
          className="menu dropdown-content z-30 mt-2 w-44 rounded-box bg-base-100 p-2 shadow">
          {user ? <li><button onPointerDown={() => handleLogout()} >Logout</button></li> : <> <li><Link to="/register" onPointerDown={() => navegate("/register")} className="justify-between">
            Register

          </Link></li>

            <li><Link to="/login" onPointerDown={() => navegate("/login")} className="justify-between">
              Login

            </Link></li></>}
        </ul>
      </div>
    </header>
  )
}

export default Navbar
