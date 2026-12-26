document.getElementById("work").addEventListener("click", (event) => {
    window.open("https://canva.link/3dafxr44rey7ltq");
});
document.getElementById("b").addEventListener("click", (event) => {
    window.location.href="web.html"
});
document.getElementById("class")?.addEventListener("click", () => {
  const paragraph = document.querySelector("p");
  if (paragraph) {
    paragraph.textContent = "Your class has no projects yet";
  }
});
document.getElementById("work")?.addEventListener("click", () => {
  const paragraph = document.querySelector("p");
  if (paragraph) {
    paragraph.textContent = "Please open this savas assignment you can only make one copy of the assignment link may not work"
  }
});
