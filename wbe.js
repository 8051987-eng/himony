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
  window.location.href="expelled.html"
});

const input = document.getElementById("ask");
let spawnedBtn = null;

input?.addEventListener("input", () => {
  if (input.value.toLowerCase().includes("g")) {
    document.getElementById("100")?.remove();
    document.getElementById("fol1")?.remove();
    document.getElementById("fol3")?.remove();

  }
    if (input.value.toLowerCase().includes("s")) {
    document.getElementById("100")?.remove();
    document.getElementById("fol3")?.remove();
    document.getElementById("mail")?.remove();
    document.getElementById("grade")?.remove();

  }
    if (input.value.toLowerCase().includes("m")) {
    document.getElementById("100")?.remove();
    document.getElementById("fol3")?.remove();
    document.getElementById("mail")?.remove();
    document.getElementById("grade")?.remove();
    document.getElementById("fol2")?.remove();

  }
    if (input.value.toLowerCase().includes("e")) {
    document.getElementById("100")?.remove();
    document.getElementById("mail")?.remove();
    document.getElementById("grade")?.remove();
    document.getElementById("fol2")?.remove();
    
  }
    if (input.value.toLowerCase().includes("t")) {
    document.getElementById("100")?.remove();
    document.getElementById("mail")?.remove();
    document.getElementById("grade")?.remove();
    document.getElementById("fol3")?.remove();
    
  }
    if (input.value.toLowerCase().includes("d")) {
    document.getElementById("100")?.remove();
    document.getElementById("mail")?.remove();
    document.getElementById("grade")?.remove();
    document.getElementById("fol1")?.remove();
    document.getElementById("fol3")?.remove();
    
  }
    if (input.value.toLowerCase().includes("d")) {
    document.getElementById("100")?.remove();
    document.getElementById("mail")?.remove();
    document.getElementById("grade")?.remove();
    document.getElementById("fol1")?.remove();
    document.getElementById("fol3")?.remove();
    
  }
    if (input.value.toLowerCase().includes("c")) {
    document.getElementById("100")?.remove();
    document.getElementById("mail")?.remove();
    document.getElementById("grade")?.remove();
    document.getElementById("fol1")?.remove();
    document.getElementById("fol3")?.remove();
    
  }
    if (input.value.toLowerCase().includes("f")) {
    document.getElementById("100")?.remove();
    document.getElementById("mail")?.remove();
    document.getElementById("grade")?.remove();
    document.getElementById("fol1")?.remove();
    document.getElementById("fol3")?.remove();
    
  }
    if (input.value.toLowerCase().includes("p")) {
    document.getElementById("100")?.remove();
    document.getElementById("mail")?.remove();
    document.getElementById("grade")?.remove();
    document.getElementById("fol1")?.remove();
    document.getElementById("fol2")?.remove();
    
  }
    if (input.value.toLowerCase().includes("w")) {
    document.getElementById("100")?.remove();
    document.getElementById("mail")?.remove();
    document.getElementById("grade")?.remove();
    document.getElementById("fol1")?.remove();
    document.getElementById("fol2")?.remove();
    
  }
});
