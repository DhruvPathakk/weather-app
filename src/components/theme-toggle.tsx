import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <div
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="relative flex items-center justify-center cursor-pointer h-8 w-8"
        >
            <Sun
                className={`absolute h-6 w-6 text-yellow-500 transition-all duration-500 ${isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-0"
                    }`}
            />

            <Moon
                className={`absolute h-6 w-6 text-blue-500 transition-all duration-500 ${isDark ? "opacity-0 -rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"
                    }`}
            />
        </div>
    );
}