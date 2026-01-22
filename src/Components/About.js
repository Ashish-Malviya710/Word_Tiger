import React from "react";
import { Link } from "react-router-dom";
function About() {
  return (
    <div>
      <section
        id="about"
        style={{ background: "#0f172a", color: "#e6e7eaff", padding: "3rem 1rem" }}
      >
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "0.5rem" ,  color:"#e5ecffff" }}>
            About Word_Tiger
          </h2>
          <p style={{ color: "#9ca3af", marginBottom: "2rem" }}>
            Fast, simple, and reliable tools to clean, transform, and analyze your text.
          </p>
          <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr" }}>
            <div
              style={{
                background: "#111827",
                border: "1px solid #1f2937",
                borderRadius: "12px",
                padding: "1rem 1.25rem",
              }}
            >
              <h3>Our mission</h3>
              <p>
                Text Utils helps students, developers, and writers quickly format and process text—no sign-up, no clutter.
                Everything runs in your browser for speed and privacy.
              </p>
            </div>

            <div
              style={{
                background: "#111827",
                border: "1px solid #1f2937",
                borderRadius: "12px",
                padding: "1rem 1.25rem",
              }}
            >
              <h3>Key features</h3>
              <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.25rem" }}>
                <li><strong>Case tools:</strong> Uppercase, lowercase, title case</li>
                <li><strong>Cleanup:</strong> Trim spaces, remove extra lines, deduplicate</li>
                <li><strong>Counts:</strong> Word/character count, reading time</li>
                <li><strong>Conversions:</strong> Slugify, URL encode/decode</li>
                <li><strong>Extras:</strong> Copy to clipboard, download as file</li>
              </ul>
            </div>

            <div
              style={{
                background: "#111827",
                border: "1px solid #1f2937",
                borderRadius: "12px",
                padding: "1rem 1.25rem",
              }}
            >
              <h3>How it works</h3>
              <ol style={{ margin: "0.5rem 0 0", paddingLeft: "1.25rem" }}>
                <li><strong>Paste:</strong> Add your text in the input area</li>
                <li><strong>Choose:</strong> Select the tool you need</li>
                <li><strong>Apply:</strong> See instant results—copy or download</li>
              </ol>
            </div>

            <div
              style={{
                background: "#111827",
                border: "1px solid #1f2937",
                borderRadius: "12px",
                padding: "1rem 1.25rem",
              }}
            >
              <h3>Privacy</h3>
              <p>Your text never leaves your device. All operations are performed locally in your browser.</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem" }}>
            <Link
              to="/contact"
              style={{
                 background: "#22c55e",
                color: "#e5e7eb",
                border: "1px solid #1f2937",
                padding: "0.6rem 1rem",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Contact us
            </Link>
          </div>
          <details
            style={{
              marginTop: "1rem",
              background: "#0b1220",
              border: "1px dashed #1f2937",
              borderRadius: "10px",
              padding: "0.75rem 1rem",
            }}
          >
            <summary>FAQ</summary>
            <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.25rem" }}>
              <li><strong>Is it free?</strong> Yes—no login required.</li>
              <li><strong>Does it support Hindi?</strong> Yes, Unicode text is fully supported.</li>
              <li><strong>Can I use it offline?</strong> If cached, most tools work offline.</li>
            </ul>
          </details>
          <div style={{ marginTop: "1rem", color: "#9ca3af", fontSize: "0.95rem" }}>
            <h3>हिंदी में</h3>
            <p>
              Text Utils आपके टेक्स्ट को जल्दी से साफ, बदलने और विश्लेषण करने के लिए सरल टूल देता है।
              सब कुछ आपके ब्राउज़र में चलता है—तेज़ और निजी।
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;