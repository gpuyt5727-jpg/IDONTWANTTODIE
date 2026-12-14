const spaceS = document.getElementById('spaceS');
let nowStr = "";
document.addEventListener("keydown", (e) => {
  spaceS.textContent = nowStr + e.key;
});

