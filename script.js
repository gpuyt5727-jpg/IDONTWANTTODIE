const spaceS = document.getElementById('spaceS');
let nowNum = 0;
document.addEventListener("keydown", (e) => {
  spaceS.textContent = nowNum++;
});

