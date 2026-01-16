export default function Hero() {
  return (
    <section style={styles.hero}>
      <h1 style={styles.name}>Sourav Bheron</h1>
      <p1 style={styles.tagline}>Exploring Code Like The Cosmos 🌌</p1>

      <div style={styles.buttons}>
        <a href="/Sourav_Resume -2.pdf" download style={styles.btn}>Download Resume</a>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    minHeight: "90vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center"
  },
  name: {
    fontSize: "3.5rem",
    marginBottom: "10px"
  },
  tagline: {
    fontSize: "1.3rem",
    opacity: 0.8
  },
  buttons: {
    marginTop: "30px",
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },
  btn: {
    padding: "12px 30px",
    border: "1px solid #7f9cff",
    borderRadius: "30px",
    transition: "0.3s",
  }
};
