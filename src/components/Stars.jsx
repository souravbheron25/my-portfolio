import { useEffect } from "react";

export default function Stars() {
  useEffect(() => {
    const createStars = (count, containerId) => {
      const container = document.getElementById(containerId);
      for (let i = 0; i < count; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.style.width = `${Math.random() * 2 + 1}px`;
        star.style.height = star.style.width;
        star.style.top = `${Math.random() * window.innerHeight}px`;
        star.style.left = `${Math.random() * window.innerWidth}px`;
        container.appendChild(star);
      }
    };

    createStars(100, "stars");
    createStars(70, "stars2");
    createStars(50, "stars3");
  }, []);

  return (
    <>
      <div id="stars"></div>
      <div id="stars2"></div>
      <div id="stars3"></div>
    </>
  );
}
