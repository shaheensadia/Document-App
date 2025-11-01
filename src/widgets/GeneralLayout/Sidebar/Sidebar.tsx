"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Home, ServerCog, SaveAll } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (arg: boolean) => void;
}

const Sidebar = ({ sidebarOpen, setSidebarOpen }: SidebarProps) => {
  const pathname = usePathname();
  return (
    <aside
      className={` bg-background border-r w-64 min-h-screen flex flex-col transition-all duration-300 ease-in-out ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      } fixed left-0 top-0 z-40 lg:translate-x-0 lg:static lg:z-auto`}
    >
      <div className="flex items-center ml-4 h-16">
        <span className="text-2xl font-semibold">Dashboard</span>
      </div>
      <nav className="flex-grow">
        <ul className="p-4 space-y-2">
          {[
            { url: "/", icon: Home, text: "Home" },
            { url: "/documents-table", icon: ServerCog, text: "Documents" },
            { url: "/entries-table", icon: SaveAll, text: "Entries" },
          ].map((item, index) => (
            <li key={index}>
              <Button variant="ghost" className="w-full justify-start" asChild>
                <Link
                  href={item.url}
                  className={`${pathname == item.url ? "bg-accent" : ""}`}
                >
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.text}
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
