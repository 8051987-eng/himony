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
document.getElementById("1").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'green';
    event.target.textContent = 'Correct!';
    score = score + 10;
});
document.getElementById("2").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'red';
    event.target.textContent = 'wrong!';
    score = score - 10;
});
document.getElementById("3").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'green';
    event.target.textContent = 'Correct!';
    score = score + 10;
});
document.getElementById("4").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'red';
    event.target.textContent = 'wrong!';
    score = score - 10;
});
document.getElementById("5").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'red';
    event.target.textContent = 'wrong!';
    score = score - 10;
});
document.getElementById("6").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'green';
    event.target.textContent = 'correct!';
    score = score + 10;
});
document.getElementById("7").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'green';
    event.target.textContent = 'correct!';
    score = score + 10;
});
document.getElementById("8").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'red';
    event.target.textContent = 'wrong!';
    score = score - 10;
});
document.getElementById("9").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'red';
    event.target.textContent = 'wrong!';
    score = score - 10;
});
document.getElementById("10").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'green';
    event.target.textContent = 'correct!';
    score = score + 10;
});
document.getElementById("11").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'green';
    event.target.textContent = 'Correct!';
    score = score - 10;
});
document.getElementById("12").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'red';
    event.target.textContent = 'Wrong!';
    score = score + 10;
});
document.getElementById("13").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'green';
    event.target.textContent = 'Correct!';
    score = score - 10;
});
document.getElementById("14").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'red';
    event.target.textContent = 'Wrong!';
    score = score + 10;
});
document.getElementById("15").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'green';
    event.target.textContent = 'correct!';
    score = score + 10;
});
document.getElementById("16").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'red';
    event.target.textContent = 'wrong!';
    score = score - 10;
});
document.getElementById("17").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'green';
    event.target.textContent = 'Correct!';
    score = score - 10;
});
document.getElementById("18").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'red';
    event.target.textContent = 'Wrong!';
    score = score + 10;
});
document.getElementById("19").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'green';
    event.target.textContent = 'correct!';
    score = score + 10;
});
document.getElementById("20").addEventListener("click", (event) => {
    event.target.style.backgroundColor = 'red';
    event.target.textContent = 'wrong!';
    score = score - 10;
});
