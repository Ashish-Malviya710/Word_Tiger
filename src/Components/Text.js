import React from "react";

export default function Text(props) {
  function toUpper() {
    props.setText(props.text.toUpperCase());
  }

  function toLower() {
    props.setText(props.text.toLowerCase());
  }

  function clearText() {
    props.setText("");
  }

  function removeExtraSpaces() {
    props.setText(props.text.split(/\s+/).join(" "));
  }

  function copyText() {
    navigator.clipboard.writeText(props.text);
  }

  function handleChange(event) {
    props.setText(event.target.value);
  }
const wordCount = props.text.trim().split(/\s+/).filter(Boolean).length;
  const charCount = props.text.length;
  const readTime = (0.008 * wordCount).toFixed(2);
  return (
    <>
      <div className="container">
        <h1>{props.heading}</h1>

        <textarea
          className="Box"
          rows="9"
          cols="90"
          value={props.text}
          onChange={handleChange}
        ></textarea>

        <button className="btn2" onClick={toUpper}>Upper Case</button>
        <button className="btn2" onClick={toLower}>Lower Case</button>
        <button className="btn2" onClick={removeExtraSpaces}>Remove Spaces</button>
        <button className="btn2" onClick={copyText}>Copy</button>
        <button className="btn2" onClick={clearText}>Clear</button>
      </div>

      <h1>Your Text Summary</h1>
      <p>{wordCount} words and {charCount} characters</p>
    <p>{readTime} minutes read</p>
      <h1>Preview</h1>
      <p>{props.text}</p>
    </>
  );
}
