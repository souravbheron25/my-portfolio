import { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      "service_tp16kf4",
      "template_u5byy6h",
      {
        name: form.name,
        email: form.email,
        message: form.message
      },
      "kPPoNxTECTeX_ZHB0"
    )
    .then(() => {
      alert("Message Sent 🚀");
      setForm({ name: "", email: "", message: "" });
    })
    .catch(() => {
      alert("Failed to send message ❌");
    });
  };

  return (
    <section id="contact">
      <h1>Hire Me</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <textarea
          placeholder="Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
        />

        <button type="submit">Send</button>
      </form>
    </section>
  );
}

const styles = {
  form: {
    maxWidth: "400px",
    margin: "40px auto",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  }
};
