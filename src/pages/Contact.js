
import { useState } from 'react';
import "./Contact.css";

export default function ContactForm() {
  const [result, setResult] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setResult("");

    const formData = new FormData(event.target);
    formData.append(
      "access_key",
      "f4d5515d-b091-43c9-a1c0-896d889ad1e6"
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setResult("Došlo je do pogreške. Pokušajte ponovno.");
      }
    } catch (error) {
      setResult("Slanje nije uspjelo. Provjerite internetsku vezu.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="contact-container success-message">
        <div className="success-icon">✓</div>
        <h2>Poruka je poslana!</h2>
        <p>
          Hvala što ste nam se javili.
          Vaša poruka uspješno je zaprimljena.
        </p>
      </div>
    );
  }

  return (
    <div className="contact-container">
      <h2>Javite nam se</h2>
      <p>
        Imate pitanje, prijedlog ili želite podijeliti
        svoje mišljenje? Slobodno nam pošaljite poruku!
      </p>

      <form onSubmit={onSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Vaše ime"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Vaša e-mail adresa"
          required
        />

        <textarea
          name="message"
          placeholder="Napišite svoju poruku..."
          required
        ></textarea>

        <button type="submit" disabled={loading}>
          {loading ? "Slanje..." : "Pošalji poruku"}
        </button>

        {result && <p className="error-message">{result}</p>}
      </form>
    </div>
  );
}
