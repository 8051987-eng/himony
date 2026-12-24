document.getElementById("fol1").addEventListener("click", (event) => {
    window.location.href="edu.html"
});
document.getElementById("fol2").addEventListener("click", (event) => {
    window.location.href="google.html"
});
document.getElementById("fol3").addEventListener("click", (event) => {
    window.location.href="micro.html"
});
document.getElementById("grade").addEventListener("click", (event) => {
    window.location.href="grade.html"
});
document.getElementById("mail").addEventListener("click", (event) => {
    window.location.href="mail.html"
});
document.getElementById("sign").addEventListener("click", (event) => {
    window.location.href="index.html"
});
document.getElementById("100")?.addEventListener("click", () => {
  document.getElementById("grade")?.remove();
  event.target.textContent =  'HAHA YOU FOT SCAMED!';

});
