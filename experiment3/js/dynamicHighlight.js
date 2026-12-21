// 条件1で記録した基準速度
const savedBaseline = localStorage.getItem("baselineSpeed");

const baseline =
  savedBaseline !== null &&
  savedBaseline !== "" &&
  Number.isFinite(Number(savedBaseline))
    ? Number(savedBaseline)
    : null;

// スクロール速度計測用
let lastY = window.scrollY;
let lastTime = performance.now();

// 一度でも強調されたか
let isHighlighted = false;

// 条件3の開始時刻
const startTime = Number(
  localStorage.getItem("condition3Start")
);

// 強調判定
function checkHighlight() {

  if (isHighlighted) return;

  const now = performance.now();
  const currentY = window.scrollY;

  // 前回からの移動距離と経過時間
  const deltaY = Math.abs(currentY - lastY);
  const deltaTime = now - lastTime;

  // 速度計算
  let speed = 0;

  if (deltaTime > 0) {
    speed = deltaY / deltaTime;
  }

  // ページ開始からの経過時間
  const elapsed = Date.now() - startTime;

  // ページ全体の高さ
  const pageHeight =
    document.documentElement.scrollHeight;

  // 画面下端の位置
  const currentPosition =
    currentY + window.innerHeight;

  // A：個人の基準速度を超えた場合
  const speedCondition =
    baseline !== null &&
    deltaTime > 0 &&
    deltaY > 0 &&
    speed > baseline;

  // B：70%地点に15秒未満で到達
  const earlyArrival =
    currentPosition > pageHeight * 0.7 &&
    elapsed >= 0 &&
    elapsed < 15000;

  // どちらかを満たせば発火
  if (speedCondition || earlyArrival) {

    const targets =
      document.querySelectorAll(".scroll-highlight");

    if (targets.length > 0) {

      targets.forEach(el => {
        el.classList.add("active");
      });

      isHighlighted = true;

      // 発火記録
      localStorage.setItem(
        "highlightTriggered",
        "true"
      );

      localStorage.setItem(
        "highlightTriggerTime",
        String(Math.round(elapsed / 1000))
      );

      console.log("強調発生", {
        speed,
        baseline,
        speedCondition,
        earlyArrival,
        elapsed
      });
    }
  }

  // 次の計測に備えて更新
  // 時間差0の場合は更新せず、次回の計測にまとめる
  if (deltaTime > 0) {
    lastY = currentY;
    lastTime = now;
  }
}

// スクロール中に判定
window.addEventListener("scroll", checkHighlight, {
  passive: true
});

// スクロール終了時にも判定
if ("onscrollend" in document) {
  document.addEventListener("scrollend", checkHighlight);
}
