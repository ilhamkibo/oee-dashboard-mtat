"use client";

import { Button } from "@/src/components/ui/button";
import { useTheme } from "next-themes";
import { FaMoon, FaSun } from "react-icons/fa";

export default function ThemeToggleButton() {
  const { theme, setTheme } = useTheme();

  return (
    <div>
      <Button
        variant={"outline"}
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        size={"icon"}
        className="mt-2"
      >
        <FaSun className="absolute w-10 h-10 rotate-0 scale-100 dark:-rotate-90 dark:scale-0" />
        <FaMoon className="absolute w-10 h-10 rotate-90 scale-0 dark:rotate-0 dark:scale-100" />
      </Button>
    </div>
  );
}
