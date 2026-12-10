import { FaGithub, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

// isi "#" dengan link akun Anda
const socials = [
  { name: "GitHub", href: "https://github.com/rifaldibayu12", Icon: FaGithub },
  //   { name: "Twitter", href: "https://twitter.com/rifaldibayu12", Icon: FaTwitter },
  //   { name: "LinkedIn", href: "https://linkedin.com/in/rifaldibayu12", Icon: FaLinkedinIn },
  {
    name: "Instagram",
    href: "https://www.instagram.com/rifaldibayu_/",
    Icon: FaInstagram,
  },
];

export default function Socials() {
  return (
    <div className="socials">
      {socials.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
