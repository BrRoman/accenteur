import { useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleInputChange = (e) => {
    setInput(e.target.value);
    setOutput(e.target.value);
  };

  return (
    <main>
      <header>
        <h1>Accenteur</h1>
        <h2>Numericum instrumentum ad latinos textus accentizandos</h2>
      </header>

      <section className="flex-col md-flex-row">
        <article className="border m-4 p-4">
          <textarea
            type="text"
            placeholder="Hic scribe textum tuum…"
            value={input}
            onChange={handleInputChange}
            className="w-full h-64 p-2 border rounded"
          />
        </article>

        <article className="border m-4 p-4">
          <p className="text-left">{output}</p>
        </article>
      </section>

      <footer>
        <a
          href="https://github.com/BrRoman/accenteur"
          title="View my source code on GitHub"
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

export default App;
