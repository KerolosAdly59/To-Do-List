// import { Outlet } from "react-router-dom"
// import Navbar from "../Navbar/Navbar"

// const Layout = () => {
//   return (
//     <div>
//         <Navbar />
//         <Outlet />
      
//     </div>
//   )
// }

// export default Layout

import { Outlet } from "react-router-dom"
import Navbar from "../Navbar/Navbar"

const Layout = () => {
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <Navbar />
      <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <Outlet />
      </main>
    </div>
  )
}
export default Layout
