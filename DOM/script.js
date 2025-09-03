for (let i = 0; i < 500; i++) {
  let h1 = document.createElement("h1");
  h1.textContent = i + " Hello World!";
  h1.style.color = "blue";
  h1.style.fontFamily = "Arial";
  h1.style.fontSize = "20px";
  document.body.appendChild(h1);
}
