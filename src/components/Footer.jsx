import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <footer className="mt-8 mb-4">
      <a
        href="https://github.com/BrRoman/accenteur"
        title="Inspice codicem apud GitHub."
      >
        <FontAwesomeIcon
          icon={faGithub}
          className="text-4xl text-gray-400 hover:text-gray-100 hover:scale-110 transition-transform duration-300"
        />
      </a>
    </footer>
  );
}
