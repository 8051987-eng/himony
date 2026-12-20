  const textBox = document.getElementById("eng");
  const myButton = document.getElementById("trans");

  function syncButtonVisibility() {
    const hasText = textBox.value.trim().length > 0;
    myButton.style.display = hasText ? "" : "none";
  }

  syncButtonVisibility();
  textBox.addEventListener("input", syncButtonVisibility);

  document.getElementById("trans").addEventListener("click", (event) => {
    window.open("https://translate.google.com/?sl=en&tl=es&text=I%20don%27t%20know%20Spanish%20twin&op=translate");
});
document.getElementById("b").addEventListener("click", (event) => {
    window.location.href="web.html"
});
