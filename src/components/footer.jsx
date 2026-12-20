import GithubURL from "../images/github.png";
import XURL from "../images/x.png";
import LinkedInURL from "../images/linkedin.png";
import FacebookURL from "../images/facebook.png";

const icons = [
  {
    href: "https://github.com/ChenBingWei1201",
    src: GithubURL,
    alt: "github link",
  },
  {
    href: "https://www.linkedin.com/in/chenbingwei1201/",
    src: LinkedInURL,
    alt: "linkedin link",
  },
  {
    href: "https://x.com/ChenBingWei1201",
    src: XURL,
    alt: "x link",
  },
  {
    href: "https://www.facebook.com/ChenBingWei1201",
    src: FacebookURL,
    alt: "facebook link",
  },
];

export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-center h-24 w-full border-t border-black bg-gray-100 dark:border-neutral-600 dark:bg-neutral-800">
      <div className="flex flex-row items-center justify-center">
        {icons.map((icon) => (
          <a href={icon.href} target="_blank" rel="noreferrer" key={icon.alt}>
            <img
              src={icon.src}
              alt={icon.alt}
              className="w-9 m-2 rounded-md dark:bg-white"
            />
          </a>
        ))}
      </div>
      <p className="text-base">
        © {new Date().getFullYear()} Bing-Wei, Chen (陳秉緯)
      </p>
    </footer>
  );
}
