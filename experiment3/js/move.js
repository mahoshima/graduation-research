// 最初のページへ
function goToA1() {
  window.location.href = "./A-1.html";
}

// 条件2終了 → 条件3へ
function goToA3() {

  const start = Number(
    localStorage.getItem("condition2Start")
  );

  const elapsed =
    Math.round((Date.now() - start) / 1000);

  localStorage.setItem("condition2Time", elapsed);

  window.location.href = "./A-3.html";
}

// 条件3終了 → 条件4へ
function goToA4() {

  const start = Number(
    localStorage.getItem("condition3Start")
  );

  const elapsed =
    Math.round((Date.now() - start) / 1000);

  localStorage.setItem("condition3Time", elapsed);

  window.location.href = "./A-4.html";
}

// 条件4終了 → 終了ページへ
function goTofinish() {

  const start = Number(
    localStorage.getItem("condition4Start")
  );

  const elapsed =
    Math.round((Date.now() - start) / 1000);

  localStorage.setItem("condition4Time", elapsed);

  window.location.href = "./finish.html";
}
