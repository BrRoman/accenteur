// This module returns the accented version(s) of a word.
// TODO: Check that there is no more than 2 accented words in output.

import { accentify, desaccentify, count_vowels } from "../core/accenteur.js";
import "./AccentedText.css";

export default function AccentedWord({ word }) {
  const ACCENT_DETECT_REGEX = /[áéíóúǽ\u0301]/;

  if (ACCENT_DETECT_REGEX.test(word)) {
    const accentedWord = accentify(desaccentify(word));

    if (accentedWord.indexOf(word) === -1) {
      const corrected = [...accentedWord];

      if (corrected.length === 1) {
        return (
          <span
            className="word_checked_and_false"
            title="Hoc verbum erat falso accentizatum in textu tuo. Accenteur correxit illud."
          >
            {corrected[0]}
          </span>
        );
      }

      if (corrected.length === 2) {
        return (
          <span
            className="double word_checked_and_false"
            title="Hoc verbum erat falso accentizatum in textu tuo. Accenteur correxit illud."
          >
            {corrected[0]}
            <span
              className="question_mark"
              title="Preme ut eligas inter duas formas."
            >
              ?
            </span>
            {corrected[1]}
          </span>
        );
      }
    }

    return <span>{word}</span>;
  }

  const accentedWord = accentify(word);
  if (accentedWord.length === 0) {
    if (word.search(/[!?:;]/) === -1 && count_vowels(word) > 2) {
      return (
        <span
          className="word_not_found"
          title="Accenteur non potuit hoc verbum invenire in lexico suo."
        >
          {word}
        </span>
      );
    }

    return <span>{word}</span>;
  }

  if (accentedWord.length === 2) {
    return (
      <span className="double">
        {accentedWord[0]}
        <span
          className="question_mark"
          title="Preme ut eligas inter duas formas."
        >
          ?
        </span>
        {accentedWord[1]}
      </span>
    );
  }

  return <span>{accentedWord[0]}</span>;
}
