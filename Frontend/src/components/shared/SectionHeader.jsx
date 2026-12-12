import React from 'react';

export const SectionHeader = ({
  badge,
  title,
  subtitle,
  align = 'left',
  theme = 'dark',
  className = '',
}) => {
  const isDark = theme === 'dark';

  const alignClasses = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  };

  return (
    <div
      className={`max-w-3xl mb-12 sm:mb-16 ${
        alignClasses[align] || alignClasses.left
      } ${className}`}
    >
      {badge && (
        <div
          className={`flex items-center gap-3 mb-5 ${
            align === 'center'
              ? 'justify-center'
              : align === 'right'
                ? 'justify-end'
                : ''
          }`}
        >
          <span
            className={`w-8 h-px ${isDark ? 'bg-teal-400' : 'bg-[#398b7a]'}`}
          />
          <span
            className={`text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] ${
              isDark ? 'text-teal-300' : 'text-[#398b7a]'
            }`}
          >
            {badge}
          </span>
        </div>
      )}
      <h2
        className={`font-display text-3xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-[-0.045em] leading-[0.98] ${
          isDark ? 'text-white' : 'text-[#17252b]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-sm sm:text-base lg:text-lg leading-relaxed ${
            isDark ? 'text-white/65' : 'text-[#53636a]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
