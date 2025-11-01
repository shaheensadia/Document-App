"use client"
import { ReactNode, useState } from "react"
import Header from "./Header/Header"
import Sidebar from "./Sidebar/Sidebar"

const GeneralLayout = ({ children }: { children: ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="flex h-screen overflow-hidden">
   <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="relative flex flex-1 flex-col">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main>
          <div className="mx-auto max-w-screen-2xl h-screen pb-20 pt-10 px-4 md:px-6 2xl:px-10 overflow-y-auto overflow-x-hidden">
            {children}
          </div>
        </main>
      </div>
           {/* Overlay for mobile */}
           {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={()=> setSidebarOpen(!sidebarOpen)}
        ></div>
      )}
    </div>
  )
}

export default GeneralLayout