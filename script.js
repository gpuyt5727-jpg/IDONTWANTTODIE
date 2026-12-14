const spaceS = document.getElementById('spaceS');
const black = [];
const pointer = "█";
let nowStr = "";
document.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    nowStr = nowStr.slice(0, -1); 
  } else if (e.key === "Enter"){
    nowStr = nowStr + "\n";
  } else if ((!black.includes(e.key)) && e.key.length === 1){
    nowStr = nowStr + e.key
  }
  spaceS.textContent = nowStr + pointer;
});

