function buatStiker() {
  const text = document.getElementById("textInput").value;
  const textColor = document.getElementById("textColor").value;
  const bgColor = document.getElementById("bgColor").value;

  const sticker = document.getElementById("stiker");
  const stickerText = document.getElementById("stikerText");

  stickerText.innerText = text || "Stiker Kamu";
  stickerText.style.color = textColor;
  sticker.style.background = bgColor;

  // AUTO RESIZE FONT
  let fontSize = 72;
  stickerText.style.fontSize = fontSize + "px";

  while (
    stickerText.scrollHeight > sticker.clientHeight &&
    fontSize > 20
  ) {
    fontSize -= 2;
    stickerText.style.fontSize = fontSize + "px";
  }
}

function downloadStiker() {
  html2canvas(document.getElementById("stiker")).then(canvas => {
    const link = document.createElement("a");
    link.download = "stiker.png";
    link.href = canvas.toDataURL();
    link.click();
  });
}
  
  
function buatStiker() {
  const text = document.getElementById("textInput").value;
  const textColor = document.getElementById("textColor").value;
  const bgColor = document.getElementById("bgColor").value;

  const stickerText = document.getElementById("stikerText");
  const sticker = document.getElementById("stiker");

  stickerText.innerText = text || "Stiker Kamu";
  stickerText.style.color = textColor;
  sticker.style.background = bgColor;
}

function downloadStiker() {
  html2canvas(document.getElementById("stiker")).then(canvas => {
    const link = document.createElement("a");
    link.download = "stiker.png";
    link.href = canvas.toDataURL();
    link.click();
  });
}

function downloadStiker() {
  html2canvas(document.getElementById("stiker")).then(canvas => {
    const link = document.createElement("a");
    link.download = "stiker.png";
    link.href = canvas.toDataURL();
    link.click();
  });
}