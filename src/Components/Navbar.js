import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import downloadImg from './download.png';

export default function Navbar(props) {
  const [wordToReplace, setWordToReplace] = useState("");
  const [replacementWord, setReplacementWord] = useState("");

  const replaceWord = () => {
    if (!wordToReplace) return;

    const regex = new RegExp(wordToReplace, "gi");
    const newText = props.text.replace(regex, replacementWord);

    props.setText(newText);
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">

        <a className="navbar-brand" href="/">
          {props.title}
        </a>
        <img  className = "tiger" src={downloadImg}></img>

        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <Link className="nav-link" to="/home">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/about">About</Link>
          </li>
        </ul>

        <form className="d-flex" onSubmit={(e) => e.preventDefault()}>
          <input
            className="form-control me-1"
            placeholder="word to replace"
            value={wordToReplace}
            onChange={(e) => setWordToReplace(e.target.value)}
          />

          <input
            className="form-control me-2"
            placeholder="Replacement word"
            value={replacementWord}
            onChange={(e) => setReplacementWord(e.target.value)}
          />

          <button type="button" className="btn btn-success" onClick={replaceWord}>
            Replace
          </button>
        </form>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
};
