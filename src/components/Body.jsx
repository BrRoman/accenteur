import { useState, useRef, useEffect } from "react";

// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faCopy } from "@fortawesome/free-solid-svg-icons";

import AccentedText from "./AccentedText.jsx";
// import Modal from "./components/Modal.jsx";

export default function Body() {
  const [input, setInput] = useState("");
  let outputRef = useRef(null);
  // const [isModalOpen, setIsModalOpen] = useState(false);

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  // const handleCopyClick = () => {
  //   navigator.clipboard.writeText(outputRef.current.innerText).then(
  //     () => {
  //       alert("Textus exscriptus est in memoria!");
  //     },
  //     (err) => {
  //       alert("Error copying text to clipboard!");
  //     },
  //   );
  // };

  return (
    <>
      <main className="flex flex-col items-center justify-center">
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

          {/* <button
          className="flex items-center mx-auto justify-center bg-blue-700 hover:bg-blue-900 cursor-pointer text-gray-200 font-bold py-2 px-4 rounded"
          onClick={handleCopyClick}
        >
          <FontAwesomeIcon icon={faCopy} />
          <p>Exscribere</p>
        </button> */}
        </section>

        {/* <Modal isModalOpen={isModalOpen} closeModal={() => setIsModalOpen(false)}>
        <p>Contenu du modal</p>
      </Modal>
      <button onClick={() => setIsModalOpen(true)}>Ouvrir le modal</button> */}
      </main>
    </>
  );
}
