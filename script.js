const spaceS = document.getElementById('spaceS');
const black = [];
const pointer = "|";
let nowStr = "";
let nowPoi = 0;

const interId = setInterval(() => {
  nowPoi++;
  nowPoi %= 2;
  spaceS.textContent = nowStr + (nowPoi === 1 ? pointer : "");
}, 500);

document.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    nowStr = nowStr.slice(0, -1); 
  } else if (e.key === "Enter"){
    nowStr = nowStr + "\n";
  } else if ((!black.includes(e.key)) && e.key.length === 1){
    nowStr = nowStr + e.key;
  }
  spaceS.textContent = nowStr + (nowPoi === 1 ? pointer : "");
});

