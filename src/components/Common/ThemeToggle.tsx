import React from 'react'
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';


function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const isDark = theme === 'dark';
  return (
    <div>
        <button
  onClick={() => setTheme(isDark ? 'light' : 'dark')}
>
  {isDark ? <Sun /> : <Moon />}
</button>
    </div>
  )
}

export default ThemeToggle