function showSection(activeId) {
  const sections = ["a", "d"];
  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.style.display = id === activeId ? "block" : "none";
    }
  });
}

document.getElementById("submit")?.addEventListener("click", () => showSection("a"));
document.getElementById("read")?.addEventListener("click", () => showSection("d"));

document.getElementById("b").addEventListener("click", (event) => {
    window.location.href="web.html"
});
let score = 0;
document.getElementById("1").addEventListener("click", (event) => {
    event.target.textContent = 'Correct!';
    event.target.style.backgroundColor = 'green';
});
document.getElementById("2").addEventListener("click", (event) => {
   event.target.textContent = 'Wrong!';
   event.target.style.backgroundColor = 'red';
});
