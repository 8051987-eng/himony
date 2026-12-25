  const textBox = document.getElementById("ask");
  const myButton = document.getElementById("answer");

  function syncButtonVisibility() {
    const hasText = textBox.value.trim().length > 0;
    myButton.style.display = hasText ? "" : "none";
  }

  syncButtonVisibility();
  textBox.addEventListener("input", syncButtonVisibility);
  document.getElementById("answer").addEventListener("click", (event) => {
    window.open("https://gemini.google.com/app/5f1f6b90d1c1b76f");
});
document.getElementById("b").addEventListener("click", (event) => {
    window.location.href="web.html"
});
