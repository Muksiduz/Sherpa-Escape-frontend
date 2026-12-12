import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export const Breadcrumb = ({ items = [], theme = 'dark' }) => {
  const isDark = theme === 'dark';

  return (
    <nav
      className={`flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] py-2 ${
        isDark ? 'text-white/50' : 'text-[#53636a]'
      }`}
      aria-label="Breadcrumb"
    >
      <Link
        to="/"
        className={`transition-colors ${
          isDark ? 'hover:text-teal-300' : 'hover:text-[#398b7a]'
        }`}
      >
        Home
      </Link>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRight
              className={`w-3 h-3 shrink-0 ${
                isDark ? 'text-white/30' : 'text-[#53636a]/50'
              }`}
            />
            {isLast || !item.path ? (
              <span
                className={`font-semibold truncate max-w-[260px] sm:max-w-md ${
                  isDark ? 'text-teal-300' : 'text-[#17252b]'
                }`}
              >
                {item.name}
              </span>
            ) : (
              <Link
                to={item.path}
                className={`transition-colors truncate ${
                  isDark ? 'hover:text-teal-300' : 'hover:text-[#398b7a]'
                }`}
              >
                {item.name}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
