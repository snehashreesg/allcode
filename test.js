const colors = [ "#00FF00", "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF"];
const a = document.querySelector(".mydiv");
const c = document.querySelector(".b")


function change() {
  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  a.style.backgroundColor = randomColor;
  c.style.backgroundColor=randomColor;
  c.innerHTML=randomColor;
}