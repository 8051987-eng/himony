function showSection(activeId) {
  const sections = ["a", "b", "c", "d", "e"];
  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.style.display = id === activeId ? "block" : "none";
    }
  });
}

document.getElementById("academic")?.addEventListener("click", () => showSection("a"));
document.getElementById("attendence")?.addEventListener("click", () => showSection("b"));
document.getElementById("plan")?.addEventListener("click", () => showSection("c"));
document.getElementById("grades")?.addEventListener("click", () => showSection("d"));
document.getElementById("pba")?.addEventListener("click", () => showSection("e"));

document.getElementById("gpa").addEventListener("click", (event) => {
    event.target.textContent = 'You have a gpa of 3.20';
});
document.getElementById("credits").addEventListener("click", (event) => {
    event.target.textContent = 'Only 3 credits';
});
document.getElementById("g").addEventListener("click", (event) => {
    window.location.href="web.html"
});
