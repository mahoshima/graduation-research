let baselineSpeed = 0;
let lastY = window.scrollY;
let lastTime = performance.now();
let finished = false;
let validSamples = 0;

window.addEventListener("scroll", () => {
  if (finished) return;

  const now = performance.now();
  const currentY = window.scrollY;

  const deltaY = Math.abs(currentY - lastY);
  const deltaTime = now - lastTime;

  if (deltaTime < 5) return;

  if (deltaTime > 0 && deltaY > 0) {
    const speed = deltaY / deltaTime;
    baselineSpeed = Math.max(baselineSpeed, speed);
    validSamples++;
  }

  lastY = currentY;
  lastTime = now;
});

// 条件1の終了処理
function finishBaseline(nextPage) {
  finished = true;

  // 条件1の閲覧時間を計算
  const start = Number(
    localStorage.getItem("condition1Start")
  );

  const elapsed = Math.round(
    (Date.now() - start) / 1000
  );

  // 閲覧時間を保存
  localStorage.setItem(
    "condition1Time",
    elapsed
  );

  // 基準スクロール速度を保存
  localStorage.setItem(
    "baselineSpeed",
    validSamples > 0
      ? String(baselineSpeed)
      : ""
  );

  // 動作確認用
  console.log("基準速度:", baselineSpeed);
  console.log("有効計測回数:", validSamples);

  // 次のページへ
  window.location.href = nextPage;
}

function finishBaselineA() {
  finishBaseline("A-2.html");
}
function finishBaselineB() {
  finishBaseline("B-2.html");
}
