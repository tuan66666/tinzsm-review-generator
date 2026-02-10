const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// 背景模板（1080 x 1920）
const templateImg = new Image();
templateImg.src = "template.png";

// 產生圖片
function generate() {
  const fileInput = document.getElementById("imgInput");
  const name = document.getElementById("name").value;
  const comment = document.getElementById("comment").value;

  if (!fileInput.files[0]) {
    alert("請先上傳圖片");
    return;
  }

  const userImg = new Image();
  userImg.src = URL.createObjectURL(fileInput.files[0]);

  userImg.onload = () => {
    // 清空畫布
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 背景模板
    ctx.drawImage(templateImg, 0, 0, 1080, 1920);

    // ===== 顧客名字（已整體下移）=====
    ctx.fillStyle = "#000";
    ctx.font = "bold 34px Arial";
    ctx.fillText(`顧客名字：${name}`, 330, 560);

    // ===== 客人圖片（中間，下移）=====
    ctx.drawImage(userImg, 290, 600, 500, 500);

    // ===== 評價（圖片下方）=====
    ctx.font = "28px Arial";
    wrapText(
      ctx,
      `評價：${comment}`,
      330,
      1140,
      420,
      40
    );
  };
}

// 自動換行
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  let line = "";

  for (let char of text) {
    const testLine = line + char;
    const width = ctx.measureText(testLine).width;

    if (width > maxWidth) {
      ctx.fillText(line, x, y);
      line = char;
      y += lineHeight;
    } else {
      line = testLine;
    }
  }

  ctx.fillText(line, x, y);
}

// 下載圖片（本機 / Chrome / Edge 100% 可用）
function download() {
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = "tinzsm-review.png";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
