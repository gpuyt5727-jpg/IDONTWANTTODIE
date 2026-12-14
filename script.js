const spaceS = document.getElementById('spaceS');
const black = ["Shift", "Control", "Enter", "Alphanumeric", "CapsLock", "Hiragana", "Hankaku", "Zenkaku", "Tab", "Meta", "Convert", "NonConvert", "Delete"];
let nowStr = "";
document.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    nowStr = nowStr.slice(0, -1); 
  } else if (!black.includes(e.key)){
    nowStr = nowStr + e.key;
  }
  spaceS.textContent = nowStr;
});

