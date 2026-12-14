const spaceS = document.getElementById('spaceS');
const black = [];
const pointer = "|";
let nowStr = "";
let nowPoi = 0;
let cursorPos = 0;

function render() {
  const left = nowStr.slice(0, cursorPos);
  const target = nowStr[cursorPos] || " ";
  const right = nowStr.slice(cursorPos + 1);

  spaceS.textContent = "";

  const cursorSpan = document.createElement("span");
  cursorSpan.textContent = target;
  if (nowPoi === 1) {
    cursorSpan.className = "cursor";
  }

  spaceS.append(left, cursorSpan, right);
}


const interId = setInterval(() => {
  nowPoi++;
  nowPoi %= 2;
  render();
}, 500);

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    cursorPos = Math.max(0, cursorPos - 1);
  } else if (e.key === "ArrowRight") {
    cursorPos = Math.min(nowStr.length, cursorPos + 1);
  } else if (e.key === "Backspace") {
    if (cursorPos > 0) {
      nowStr = nowStr.slice(0, cursorPos - 1) + nowStr.slice(cursorPos);
      cursorPos--;
    }
  } else if (e.key === "Enter") {
    nowStr = nowStr.slice(0, cursorPos) + "\n" + nowStr.slice(cursorPos);
    cursorPos++;
  } else if ((!black.includes(e.key)) && e.key.length === 1) {
    nowStr = nowStr.slice(0, cursorPos) + e.key + nowStr.slice(cursorPos);
    cursorPos++;
  }

  nowPoi = 1;
  render();
});
