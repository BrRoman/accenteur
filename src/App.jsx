import { useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import AccentedText from "./components/AccentedText.jsx";

export default function App() {
  const [input, setInput] = useState("");
  let outputRef = useRef(null);

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleCopyClick = () => {
    navigator.clipboard.writeText(outputRef.current.innerText).then(
      () => {
        alert("Textus exscriptus est in memoria!");
      },
      (err) => {
        alert("Error copying text to clipboard!");
      },
    );
  };

  return (
    <main className="flex flex-col items-center justify-center">
      <header>
        <h1>Accenteur</h1>
        <h2>Numericum instrumentum ad latinos textus accentizandos</h2>
      </header>

      <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
        <article className="h-64 max-h-64 p-0">
          <textarea
            type="text"
            placeholder="Hic scribe textum tuum…"
            value={input}
            onChange={handleInputChange}
            className="w-full h-full border rounded m-0 p-2 resize-none"
          />
        </article>

        <article id="output" className="h-64 max-h-64 p-0">
          <AccentedText text={input} ref={outputRef} />
        </article>

        <div></div>

        <button
          className="flex items-center mx-auto justify-center bg-blue-700 hover:bg-blue-900 cursor-pointer text-gray-200 font-bold py-2 px-4 rounded"
          onClick={handleCopyClick}
        >
          <FontAwesomeIcon icon={faCopy} />
          <p>Exscribere</p>
        </button>
      </section>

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
    </main>
  );
}
