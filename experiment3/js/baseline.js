let baselineSpeed = 0;
let lastY = window.scrollY;
let lastTime = performance.now();
let finished = false;  // ← 追加：計測終了フラグ
let validSamples = 0;

window.addEventListener("scroll", () => {
  if (finished) return;  // ← 追加：finish後は計測しない

  const now = performance.now();
  const currentY = window.scrollY;

  const deltaY = Math.abs(currentY - lastY);
  const deltaTime = now - lastTime;

  if (deltaTime < 5) {
    return;
  }

  if (deltaTime > 0 && deltaY > 0) {
  const speed = deltaY / deltaTime;
  baselineSpeed = Math.max(baselineSpeed, speed);
  validSamples++;
  }

  lastY = currentY;
  lastTime = now;
});

function finishBaselineA() {
  finished = true;  // ← 追加：計測終了

  // 条件1滞在時間
  const start = Number(localStorage.getItem("condition1Start"));
  const elapsed = Math.round((Date.now() - start) / 1000);

  localStorage.setItem("condition1Time", elapsed);

  // 条件1基準速度
  localStorage.setItem(
  "baselineSpeed",
  validSamples > 0 ? String(baselineSpeed) : ""
  );
  location.href = "A-2.html";
}

function finishBaselineB() {
  finished = true;  // ← 追加：計測終了
  
  // 条件1滞在時間
  const start = Number(localStorage.getItem("condition1Start"));
  const elapsed = Math.round((Date.now() - start) / 1000);

  localStorage.setItem("condition1Time", elapsed);

  // 条件1基準速度
  localStorage.setItem(
  "baselineSpeed",
  validSamples > 0 ? String(baselineSpeed) : ""
  );
  location.href = "B-2.html";
}
