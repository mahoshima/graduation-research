// 現在のページを取得
const page = document.body.dataset.page;

// ページ番号の確認
const validPages = ["2", "3", "4"];

if (!validPages.includes(page)) {
  console.error("動的強調ページの設定が不正です:", page);
}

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

// 現在のページの開始時刻
const startTime = Number(
  localStorage.getItem(`condition${page}Start`)
);

// 強調判定
function checkHighlight() {

  if (isHighlighted || !validPages.includes(page)) return;

  const now = performance.now();
  const currentY = window.scrollY;

  const deltaY = Math.abs(currentY - lastY);
  const deltaTime = now - lastTime;

  // スクロール速度
  let speed = 0;

  if (deltaTime > 0) {
    speed = deltaY / deltaTime;
  }

  // ページ開始からの経過時間
  const elapsed = Date.now() - startTime;

  // ページ全体の高さ
  const pageHeight =
    document.documentElement.scrollHeight * 0.5;

  // 画面上端から25%の位置
  const currentPosition =
    currentY + window.innerHeight * 0.25;

  // A：個人の基準速度の2倍を超えた場合
  const speedCondition =
    baseline !== null &&
    deltaTime > 0 &&
    deltaY > 0 &&
    speed > baseline * 2;

  // B：ページ全体70%地点に13秒未満で到達
  const earlyArrival =
    currentPosition > pageHeight * 0.7 &&
    elapsed >= 0 &&
    elapsed < 13000;

  // どちらかを満たせば発火
  if (speedCondition || earlyArrival) {

    const targets =
      document.querySelectorAll(".scroll-highlight");

    if (targets.length > 0) {

      targets.forEach(el => {
        el.classList.add("active");
      });

      isHighlighted = true;

      // ページごとに発火結果を保存
      localStorage.setItem(
        `highlightTriggered${page}`,
        "true"
      );

      // 発火時刻を保存
      localStorage.setItem(
        `highlightTriggerTime${page}`,
        String(Math.round(elapsed / 1000))
      );

      console.log("強調発生", {
        page,
        speed,
        baseline,
        speedCondition,
        earlyArrival,
        elapsed
      });
    }
  }

  // 次の計測に備えて更新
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
