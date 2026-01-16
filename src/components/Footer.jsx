export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>Contact me:</p>
      <p>Email: <a href="mailto:souravbheron@gmail.com">souravbheron@gmail.com</a> | 
                 <a href="mailto:sourav0976.be23@chitkara.edu.in"> sourav0976.be23@chitkara.edu.in</a></p>
      <p>Phone: <a href="tel:9880699806">9880699806</a></p>
      <p>&copy; 2026 Sourav Bheron</p>
    </footer>
  );
}

const styles = {
  footer: {
    padding: "30px 10%",
    textAlign: "center",
    background: "rgba(0, 0, 20, 0.5)",
    backdropFilter: "blur(10px)",
    color: "white",
    marginTop: "50px"
  }
};
