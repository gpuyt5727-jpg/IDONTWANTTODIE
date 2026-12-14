const spaceS = document.getElementById('spaceS');
let nowStr = "";
document.addEventListener("keydown", (e) => {
  nowStr = nowStr + e.key;
  spaceS.textContent = nowStr;
});

