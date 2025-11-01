import React from "react";
import { Button } from "@/components/ui/button";
import { Menu, Bell, ChevronDown } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ToggleTheme } from "@/widgets/ToggleTheme";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (arg: boolean) => void;
}

const Header = ({ sidebarOpen, setSidebarOpen }: SidebarProps) => {
  return (
    <header className=" border-b w-full h-16 flex items-center lg:justify-end justify-between p-4">
      <Button variant="ghost" size="icon" className="lg:hidden">
        <Menu
          className="h-6 w-6"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        />
      </Button>

      <div className="flex justify-end items-center gap-3">
        <ToggleTheme />
        <Bell className="" />
        <div className="flex flex-wrap items-center justify-center gap-4 cursor-pointer border-l">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-full justify-start">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                XYZ
                <ChevronDown className="ml-auto h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;
