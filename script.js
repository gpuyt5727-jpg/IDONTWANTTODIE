const spaceS = document.getElementById('spaceS');
let nowStr = "";
document.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    nowStr = nowStr.slice(0, -1); 
  } else{
    nowStr = nowStr + e.key;
  }
  spaceS.textContent = nowStr;
});

