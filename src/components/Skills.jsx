export default function Skills() {
  const skills = ["C", "C++", "Java", "HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"];

  return (
    <section id="skills">
      <h1>Skills</h1>
      <div style={styles.grid}>
        {skills.map(skill => (
          <div key={skill} style={styles.card}>{skill}</div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "20px",
    marginTop: "40px"
  },
  card: {
    padding: "20px",
    borderRadius: "15px",
    background: "rgba(255,255,255,0.08)",
    boxShadow: "0 0 15px rgba(127,156,255,0.2)"
  }
};
