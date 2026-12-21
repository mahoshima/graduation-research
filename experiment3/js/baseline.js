// 基準速度（px/ms）
let baselineSpeed = 0;

// スクロール位置・時刻
let lastY = window.scrollY;
let lastTime = null;

// 計測状態
let finished = false;
let validSamples = 0;

// タッチ操作の状態
let touchStartTime = null;
let touchMoved = false;

// 指が画面に触れたとき
window.addEventListener("touchstart", () => {
  if (finished) return;

  touchStartTime = performance.now();
  touchMoved = false;
}, { passive: true });

// 指が動いたとき
window.addEventListener("touchmove", () => {
  if (finished) return;

  touchMoved = true;
}, { passive: true });

// スクロール速度の計測
window.addEventListener("scroll", () => {
  if (finished) return;

  const now = performance.now();
  const currentY = window.scrollY;

  // 前回からのスクロール移動量
  const deltaY = Math.abs(currentY - lastY);

  // 初回は指が触れた時刻から計測
  const deltaTime =
    validSamples === 0 &&
    touchMoved &&
    touchStartTime !== null
      ? now - touchStartTime
      : lastTime !== null
        ? now - lastTime
        : 0;

  // 5ms未満のイベントは次回にまとめる
  if (deltaTime < 5) {
    return;
  }

  // 有効なスクロールだけ計測
  if (deltaTime > 0 && deltaY > 0) {
    const speed = deltaY / deltaTime;

    baselineSpeed = Math.max(
      baselineSpeed,
      speed
    );

    validSamples++;
  }

  // 次の計測に備えて更新
  lastY = currentY;
  lastTime = now;
});

// 条件1の終了処理（共通）
function finishBaseline(nextPage) {
  finished = true;

  // 条件1の閲覧時間
  const start = Number(
    localStorage.getItem("condition1Start")
  );

  const elapsed = Math.round(
    (Date.now() - start) / 1000
  );

  localStorage.setItem(
    "condition1Time",
    elapsed
  );

  // 有効な速度を取得できなかった場合は空文字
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
