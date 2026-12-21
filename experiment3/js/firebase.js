// Firebase SDK 読み込み（HTML側で CDN を読み込む前提）
const firebaseConfig = {
  apiKey: "AIzaSyAdT49zjU6a27Ud5it1tnH9LubC50dYD6E",
  authDomain: "graduation-research-b7223.firebaseapp.com",
  projectId: "graduation-research-b7223",
  storageBucket: "graduation-research-b7223.firebasestorage.app",
  messagingSenderId: "131819979074",
  appId: "1:131819979074:web:5c61ee7b7927c8fd2b48db"
};

// Firebase初期化
firebase.initializeApp(firebaseConfig);

// Firestore取得
const db = firebase.firestore();

// Firebaseへ保存
function sendLog(data) {

  db.collection("experiment3").add(data)

    .then(() => {
      console.log("ログ送信完了");
    })

    .catch((error) => {
      console.error("ログ送信エラー:", error);
    });
}

// Googleフォームへ進むボタン用
function saveAndOpenForm() {

    sendLog({
      
      // 被験者ID
      participantId:
        localStorage.getItem("participantId"),
    
      // 実験パターン
      experimentPattern:
        localStorage.getItem("experimentPattern"),
    
      // 滞在時間
      condition1Time:
        localStorage.getItem("condition1Time"),
      condition2Time:
        localStorage.getItem("condition2Time"),
      condition3Time:
        localStorage.getItem("condition3Time"),
      condition4Time:
        localStorage.getItem("condition4Time"),
    
      // 条件1で測定した基準速度
      baselineCheck:
        String(localStorage.getItem("baselineSpeed")),
    
      // 2ページ目：動的青文字(強調の発生があったか、ページを開いて何秒後か)
      highlightTriggered2:
        localStorage.getItem("highlightTriggered2"),
      highlightTriggerTime2:
        localStorage.getItem("highlightTriggerTime2"),
    
      // 3ページ目：動的黄色マーカー
      highlightTriggered3:
        localStorage.getItem("highlightTriggered3"),
      highlightTriggerTime3:
        localStorage.getItem("highlightTriggerTime3"),
    
      // 4ページ目：動的囲み枠
      highlightTriggered4:
        localStorage.getItem("highlightTriggered4"),
      highlightTriggerTime4:
        localStorage.getItem("highlightTriggerTime4")

});

  // Googleフォームを開く
  window.open(
    "https://forms.gle/UTijoLz6dN3anKJ19",
    "_blank"
  );
}
