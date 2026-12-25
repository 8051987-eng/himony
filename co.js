  const textBox = document.getElementById("ask");
  const myButton = document.getElementById("work");

  function syncButtonVisibility() {
    const hasText = textBox.value.trim().length > 0;
    myButton.style.display = hasText ? "" : "none";
  }

  syncButtonVisibility();
  textBox.addEventListener("input", syncButtonVisibility);
  document.getElementById("work").addEventListener("click", (event) => {
    window.open("https://www.bing.com/search?q=i+dont+know+twin&form=ANNH01&refig=6b2d7b3ce12f46cdaddd6d839cfd742d&pc=U531");
});
document.getElementById("b").addEventListener("click", (event) => {
    window.location.href="web.html"
});
