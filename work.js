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
document.getElementById("start")?.addEventListener("click", () => showSection("d"));

document.getElementById("b").addEventListener("click", (event) => {
    window.location.href="web.html"
});
let score = 0;
document.getElementById("1").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("2").addEventListener("click", (event) => {
   event.target.textContent = 'You chose this';
   event.target.style.backgroundColor = 'gray';
});
document.getElementById("3").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("4").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("5").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("6").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("7").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("8").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("9").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("10").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("11").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("12").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("13").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("14").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("15").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("16").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("17").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("18").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("19").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});
document.getElementById("20").addEventListener("click", (event) => {
    event.target.textContent = 'You chose this';
    event.target.style.backgroundColor = 'gray';
});

