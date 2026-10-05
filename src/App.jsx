import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import AccentedText from "./components/AccentedText.jsx";
import "./App.css";

export default function App() {
  const [input, setInput] = useState("");

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  return (
    <main>
      <header>
        <h1>Accenteur</h1>
        <h2>Numericum instrumentum ad latinos textus accentizandos</h2>
      </header>

      <section className="flex flex-col md:flex-row md:gap-4">
        <article className="flex-1 border rounded m-4 p-0">
          <textarea
            type="text"
            placeholder="Hic scribe textum tuum…"
            value={input}
            onChange={handleInputChange}
            className="w-full h-64 m-0 p-2"
          />
        </article>

        <article className="flex-1 relative border rounded m-4 p-2">
          <AccentedText text={input} />
          <FontAwesomeIcon
            icon={faCopy}
            className="absolute top-0 right-0 text-gray-400 hover:text-gray-100 hover:scale-110 transition-transform duration-300"
          />
        </article>
      </section>

      <footer>
        <a
          href="https://github.com/BrRoman/accenteur"
          title="View source code on GitHub"
        >
          <FontAwesomeIcon
            icon={faGithub}
            className="my-8 text-4xl text-gray-400 hover:text-gray-100 hover:scale-110 transition-transform duration-300"
          />
        </a>
      </footer>
    </main>
  );
}
