import { useState } from "react";

const certificates = [
  {
    title: "Python Certification",
    file: "/certificates/Python.pdf"
  },
  {
    title: "Cyber Security Certification",
    file: "/certificates/Cybersecurity.pdf"
  },
  {
    title: "Meta Marketing Certification",
    file: "/certificates/Meta marketing.pdf"
  },
  {
    title: "Social Media Marketing",
    file: "/certificates/Social Media Marketing.pdf"
  },
  {
    title: "C Programming Certification",
    file: "/certificates/C.pdf"
  }
];

export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="certifications">
      <h1>Certifications</h1>

      <div className="cert-grid">
        {certificates.map((cert, index) => (
          <div
            key={index}
            className="cert-card"
            onClick={() => setActiveCert(cert)}
          >
            {cert.title}
          </div>
        ))}
      </div>

      {/* PDF MODAL */}
      {activeCert && (
        <div className="cert-modal" onClick={() => setActiveCert(null)}>
          <div
            className="cert-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="close" onClick={() => setActiveCert(null)}>
              ✕
            </span>

            <iframe
              src={activeCert.file}
              title={activeCert.title}
              width="100%"
              height="500px"
            ></iframe>

            <a
              href={activeCert.file}
              target="_blank"
              rel="noopener noreferrer"
              className="download-btn"
            >
              Download PDF
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
