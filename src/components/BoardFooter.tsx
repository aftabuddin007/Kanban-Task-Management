import { KanbanSquare, HelpCircle, Activity } from "lucide-react";

interface BoardFooterProps {
  darkMode: boolean;
  totalTasks: number;
}

export default function BoardFooter({ darkMode, totalTasks }: BoardFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-gray-200/60 dark:border-gray-800/60 bg-white/50 dark:bg-gray-950/20 backdrop-blur-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 dark:text-gray-400">
        
        {/* Left Side: Brand & Metrics */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2">
          <div className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-300">
            <KanbanSquare size={14} className="text-blue-500" />
            <span>TaskFlow Studio</span>
          </div>
          <span className="hidden sm:inline text-gray-300 dark:text-gray-700">|</span>
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-medium text-gray-600 dark:text-gray-400">
              {totalTasks} active {totalTasks === 1 ? "task" : "tasks"} loaded
            </span>
          </div>
        </div>

        {/* Center: System Status */}
        <div className="flex items-center gap-1.5 bg-gray-100/80 dark:bg-gray-900/50 px-2.5 py-1 rounded-full border border-gray-200/30 dark:border-gray-800/30">
          <Activity size={12} className="text-emerald-500 dark:text-emerald-400" />
          <span className="font-medium text-gray-600 dark:text-gray-400 tracking-wide uppercase text-[10px]">
            All Systems Operational
          </span>
        </div>

        {/* Right Side: Links & Copyright */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-3.5 font-medium">
            <a
              href="#"
              className="flex items-center gap-1 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              <HelpCircle size={13} />
              <span>Guides</span>
            </a>
            
          </div>
          <span className="text-gray-300 dark:text-gray-700">|</span>
          <span>&copy; {currentYear} TaskFlow</span>
        </div>

      </div>
    </footer>
  );
}