type ThemeSwitchProps = {
  theme: "light" | "dark";
  onToggle: () => void;
};

const ThemeSwitch = ({ theme, onToggle }: ThemeSwitchProps) => {
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={label}
      onClick={onToggle}
      className="group grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-2xl bg-slate-100 shadow-[4px_4px_9px_#b8bcc2,-4px_-4px_9px_#ffffff] ring-1 ring-slate-300/80 transition-shadow duration-200 active:shadow-[inset_3px_3px_7px_#b8bcc2,inset_-3px_-3px_7px_#ffffff] focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none dark:bg-slate-900 dark:shadow-[2px_2px_6px_#0a0a0a,-2px_-2px_6px_#2a2a2a] dark:ring-slate-700 dark:active:shadow-[inset_2px_2px_6px_#0a0a0a,inset_-2px_-2px_6px_#2a2a2a]"
    >
      <span
        className={`relative flex h-9 w-6 flex-col items-center rounded-full p-[3px] shadow-[inset_0_2px_4px_rgba(15,23,42,0.35)] transition-colors duration-300 ${
          isDark ? "bg-slate-950" : "bg-slate-300/90"
        }`}
      >
        <span
          className={`pointer-events-none absolute inset-0 rounded-full bg-amber-300/35 blur-[7px] transition-opacity duration-300 ${
            isDark ? "opacity-100" : "opacity-0"
          }`}
        />
        <span
          className={`relative z-10 grid h-[18px] w-[18px] place-items-center rounded-full bg-gradient-to-b text-[10px] shadow-sm transition-all duration-300 ease-out ${
            isDark
              ? "translate-y-[12px] from-amber-200 to-amber-500 text-amber-950"
              : "translate-y-0 from-white to-slate-200 text-amber-600"
          }`}
        >
          <i className={isDark ? "fa-solid fa-moon" : "fa-solid fa-sun"} aria-hidden="true" />
        </span>
      </span>
    </button>
  );
};

export default ThemeSwitch;
