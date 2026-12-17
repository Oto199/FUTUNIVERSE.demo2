import React from 'react';
import { Snowflake } from 'lucide-react';
import { HOLIDAY_THEME_ENABLED } from '../../lib/holidayTheme';

interface HolidayGarlandProps {
  lang: 'ka' | 'en';
}

const BULB_COLORS = ['#ef4444', '#f5c451', '#10b981', '#e0f2fe', '#ef4444', '#f5c451', '#10b981', '#e0f2fe'];

/**
 * Slim, refined top festive strip + delicate twinkling string lights
 * rendered at the very top of the sticky header during the holiday season.
 */
export const HolidayGarland: React.FC<HolidayGarlandProps> = ({ lang }) => {
  if (!HOLIDAY_THEME_ENABLED) return null;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#091c15] via-[#132a20] to-[#091c15] text-white border-b border-amber-300/25">
      {/* Slim festive greeting strip */}
      <div className="max-w-7xl mx-auto px-4 h-7 flex items-center justify-center gap-2.5 text-[11px] font-medium tracking-wide">
        <Snowflake className="w-3 h-3 text-amber-300 shrink-0" aria-hidden="true" />
        <span className="truncate text-zinc-100">
          {lang === 'ka'
            ? 'გილოცავთ შობა-ახალ წელს 2027 · გახსენი საჩუქარი მთავარ გვერდზე და მიიღე -30%'
            : 'Merry Christmas & Happy New Year 2027 · Pop the mystery gift on Home for 30% off'}
        </span>
        <Snowflake className="w-3 h-3 text-amber-300 shrink-0 hidden sm:block" aria-hidden="true" />
      </div>

      {/* Subtle twinkling light-dots hairline along the bottom border */}
      <div
        aria-hidden="true"
        className="w-full h-[3px] flex items-center justify-around px-3 bg-black/30"
      >
        {Array.from({ length: 16 }).map((_, idx) => {
          const color = BULB_COLORS[idx % BULB_COLORS.length];
          return (
            <span
              key={idx}
              className="holiday-bulb w-1.5 h-1.5 rounded-full"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 6px ${color}`,
                animationDelay: `${(idx % 4) * 0.45}s`
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
