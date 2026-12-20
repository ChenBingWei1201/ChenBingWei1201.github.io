import { useNavigate, useLocation } from "react-router-dom";
import PropTypes from "prop-types";
import { useState } from "react";

export default function PersonalInfo({ data }) {
  const location = useLocation();
  const route = location.pathname;
  const navigate = useNavigate();
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  const themeLabel =
    route === "/zh"
      ? dark
        ? "切換至淺色模式"
        : "切換至深色模式"
      : dark
        ? "Switch to light mode"
        : "Switch to dark mode";

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark", !dark);
    localStorage.setItem("theme", dark ? "light" : "dark");
    setDark(!dark);
  };

  const handleLanguageClick = () => {
    if (route === "/en") {
      navigate("/zh");
    } else {
      navigate("/en");
    }
  };

  return (
    <div className="flex items-center justify-center h-fit w-11/12 my-4 flex-col xl:flex-row lg:flex-row md:flex-row sm:flex-col">
      <div className="flex flex-col items-start justify-center xl:w-[20%] lg:w-[20%] md:w-[20%] sm:w-full xl:mr-5 lg:mr-5 md:mr-5 sm:mr-0">
        <img
          src="/me.png"
          alt="Bing-Wei, Chen (陳秉緯)"
          className="rounded-full bg-white shadow-2xl aspect-square w-40 h-40"
        />
      </div>
      <div className="flex flex-col items-start justify-center xl:w-[80%] lg:w-[80%] md:w-[80%] sm:w-full">
        <h1 className="font-sans text-3xl mb-3 w-11/12 sm:mx-auto md:mx-0 lg:mx-0 xl:mx-0 font-bold">
          Bing-Wei, Chen
        </h1>
        <div>
          {data.map(([key, value]) => (
            <p
              key={key}
              className="text-sm sm:text-sm md:text-base lg:text-base xl:text-base font-sans text-neutral-500 dark:text-neutral-400 m-1"
            >
              <span className="font-semibold">{key}:</span>{" "}
              {value.includes("https") ? (
                <a
                  href={value}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  {value}
                </a>
              ) : (
                <>{value}</>
              )}
            </p>
          ))}
          <p className="flex items-center gap-3 text-sm font-sans text-neutral-500 dark:text-neutral-400 m-1 font-semibold">
            <button onClick={handleLanguageClick}>
              {route === "/zh" ? "Switch Language" : "切換語言"}
            </button>
            <button
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="hover:text-neutral-800 dark:hover:text-neutral-100"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {dark ? (
                  <>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </>
                ) : (
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                )}
              </svg>
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

PersonalInfo.propTypes = {
  data: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)).isRequired,
};
