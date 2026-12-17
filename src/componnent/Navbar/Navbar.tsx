// import { Link, useNavigate } from "react-router-dom"
// import useAuth from "../UseAuth/UseAuth";
// import { useEffect, useState } from "react";
// import image from "./../../../public/download.jpg"

// const Navbar = () => {

//   const [theme, setTheme] = useState(() => {
//     return localStorage.getItem("themeToDoList") || "light";
//   })
//   const { user, logout } = useAuth();
//   const navegate = useNavigate()



//   const handleLogout = async () => {
//     await logout();
//     navegate("/login")

//   };

//   useEffect(() => {

//     if (theme === "dark") {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//     localStorage.setItem("themeToDoList", theme)
//   }, [theme])
//   return (


//     <div className="navbar bg-slate-200 dark:bg-slate-800  ps-20  pt-3 flex gap-4  flex-wrap shadow-sm px-28">
//       <div className=" flex-1  ">
//         <Link to={"/"} className="btn btn-ghost text-[30px] whitespace-nowrap pt-4 md:pt-0 md:text-[40px] font-bold text-black dark:text-white hover:bg-transparent border-0">To-Do List</Link>
//       </div>
//       <div className="flex justify-between items-center w-1/3">
//         <div className=' mb-1 mx-4   '>
//         <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className='bg-slate-600 dark:bg-gray-800 px-4 py-0.5 rounded-xl dark:shadow-[1px_2px_5px_#0a0a0a,-1px_-3px_5px_#2a2a2a] shadow-[5px_5px_10px_#bababa,-5px_-5px_10px_#ffffff] active:shadow-[inset_5px_5px_10px_#bababa,inset_-5px_-5px_10px_#ffffff] cursor-pointer'><i className="fa-solid fa-circle-half-stroke"></i></button>
//       </div>
//       <div className="flex  gap-2">
//         <div className="dropdown dropdown-center md:dropdown-end">
//           <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar border-0">
//             <div className="w-10 rounded-full border-3 border-blue-700 ">
//               <img
//                 alt="Tailwind CSS Navbar component"
//                 src={image} />

//             </div>
//           </div>
//           <ul
//             className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
//             {user ? <li><button  onPointerDown={() => handleLogout()} >Logout</button></li> : <> <li><Link to="/register"   onPointerDown={() => navegate("/register")} className="justify-between">
//               Register

//             </Link></li>

//               <li><Link to="/login"   onPointerDown={() => navegate("/login")} className="justify-between">
//                 Login

//               </Link></li></>}
//           </ul>
//         </div>
//       </div>
//       </div>
      
//     </div>
//   )
// }

// export default Navbar

import { Link, useNavigate } from "react-router-dom"
import useAuth from "../UseAuth/UseAuth";
import { useEffect, useState } from "react";
import ThemeSwitch from "../ThemeSwitch/ThemeSwitch";

const Navbar = () => {

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("themeToDoList") || "light";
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
