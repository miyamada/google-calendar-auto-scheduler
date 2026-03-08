<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ユイネちゃんのまほうガイドブック</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Kiwi+Maru:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <style>
        :root {
            --main-pink: #ffafbd;
            --sub-pink: #ffc3a0;
            --text-color: #5a5a5a;
            --bg-color: #fffaf0;
        }

        body {
            font-family: 'Kiwi Maru', serif;
            background-color: var(--bg-color);
            color: var(--text-color);
            margin: 0;
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .container {
            max-width: 800px;
            width: 100%;
            background: white;
            border-radius: 30px;
            padding: 40px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.05);
            border: 6px solid #ffe4e1;
        }

        h1 {
            color: #ff6f91;
            text-align: center;
            font-size: 32px;
            margin-bottom: 30px;
        }

        .step-card {
            background: #fff5f5;
            border-radius: 20px;
            padding: 25px;
            margin-bottom: 30px;
            border-left: 8px solid #ff8c94;
            position: relative;
        }

        .step-num {
            position: absolute;
            top: -15px;
            left: -15px;
            background: #ff6f91;
            color: white;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            font-weight: bold;
            font-size: 20px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        h2 {
            margin-top: 0;
            color: #ff8c94;
            font-size: 24px;
        }

        p {
            font-size: 18px;
            line-height: 1.6;
        }

        .highlight {
            background: linear-gradient(transparent 60%, #fff9c4 60%);
            font-weight: bold;
            padding: 0 4px;
        }

        .code-area {
            background: #2d3436;
            color: #fab1a0;
            padding: 20px;
            border-radius: 15px;
            font-family: monospace;
            font-size: 14px;
            overflow-x: auto;
            position: relative;
            margin-top: 15px;
        }

        .copy-button {
            background: #ff6f91;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 10px;
            cursor: pointer;
            font-family: 'Kiwi Maru', serif;
            font-size: 16px;
            margin-bottom: 10px;
            display: block;
            width: 100%;
        }

        .copy-button:hover {
            background: #ff4757;
        }

        .image-hint {
            display: flex;
            justify-content: center;
            margin-top: 15px;
            font-size: 50px;
            color: #ffccd5;
        }

        .check-list {
            list-style: none;
            padding: 0;
        }

        .check-list li::before {
            content: "✅";
            margin-right: 10px;
        }

        .important {
            color: #d63031;
            font-weight: bold;
            border: 2px solid #fab1a0;
            padding: 10px;
            border-radius: 10px;
            background: #fff0f0;
        }

        footer {
            margin-top: 30px;
            text-align: center;
            color: #aaa;
            font-size: 14px;
        }
    </style>
</head>
<body>

<div class="container">
    <h1>✨ まほうのスケジュールくん 作りかた ✨</h1>

    <!-- STEP 1 -->
    <div class="step-card">
        <div class="step-num">1</div>
        <h2>ノート（スプレッドシート）をよういしよう</h2>
        <p>新しい「Googleスプレッドシート」をひらいてね。<br>左上の<span class="highlight">「B1」のセル</span>から順番にこう書いてね：</p>
        <ul class="check-list">
            <li><b>B1</b>：Indesign または &Livin</li>
            <li><b>B2</b>：2026/03/14（はじめたい日）</li>
            <li><b>B3〜B7</b>：いっしょにお仕事する人のアドレス</li>
        </ul>
        <div class="image-hint"><i class="fa-solid fa-file-invoice"></i></div>
    </div>

    <!-- STEP 2 -->
    <div class="step-card">
        <div class="step-num">2</div>
        <h2>「じゅもん」を書くページをだそう</h2>
        <p>画面の上のほうにある<span class="highlight">「拡張機能（かくちょうきのう）」</span>をおして、その中の<span class="highlight">「Apps Script」</span>というボタンをおしてね！</p>
        <p>あたらしいページが開くよ。もともと書いてある文字はマウスでぜんぶえらんで消して、真っ白にしてね！</p>
        <div class="image-hint"><i class="fa-solid fa-laptop-code"></i></div>
    </div>

    <!-- STEP 3 -->
    <div class="step-card">
        <div class="step-num">3</div>
        <h2>「じゅもん」を貼りつけよう</h2>
        <p>下のピンクのボタンをおすと、魔法のじゅもんがコピーされるよ！<br>それをさっきの真っ白なページに貼りつけて、上の<span class="highlight">「💾（保存ボタン）」</span>をおしてね。</p>
        
        <button class="copy-button" onclick="copyCode()">ここをおして「じゅもん」をコピー！</button>
        <div class="code-area" id="magicCode">
/**
 * まほうのスケジュールくん Ver 2.0
 */
function findSchedules() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const brand = sheet.getRange("B1").getValue();
  const startDate = new Date(sheet.getRange("B2").getValue());
  const emails = [];
  for (let i = 3; i <= 7; i++) {
    let email = sheet.getRange("B" + i).getValue();
    if (email) emails.push(email);
  }
  if (!brand || !startDate || emails.length === 0 || isNaN(startDate.getTime())) {
    Browser.msgBox("エラー", "ブランド名、日にち、アドレスを正しく書いてね！", Browser.Buttons.OK);
    return;
  }
  let steps = [];
  if (brand === "Indesign") {
    steps = [["建築家①", 2, 0], ["建築家②", 2, 3], ["建築家2.5", 3, 1], ["建築家③", 3, 1], ["詳細設計", 4, 2], ["IC①", 4, 2], ["IC②", 4, 2], ["4者引継ぎ", 4, 3]];
  } else if (brand === "&Livin") {
    steps = [["ファーストプラン", 2, 0], ["プラン確定", 2, 2], ["詳細設計", 4, 2], ["IC①", 4, 2], ["IC②", 4, 2], ["4者引継ぎ", 4, 3]];
  }
  sheet.getRange("A10:D50").clearContent();
  sheet.getRange("A10").setValue("【魔法をかけています... まっててね！】");
  let outputRow = 11;
  let currentDate = new Date(startDate);
  for (let i = 0; i < steps.length; i++) {
    let stepName = steps[i][0];
    let duration = steps[i][1];
    let waitWeeks = steps[i][2];
    currentDate.setDate(currentDate.getDate() + (waitWeeks * 7));
    let dayOfWeek = currentDate.getDay();
    if (dayOfWeek !== 6 && dayOfWeek !== 0) {
      currentDate.setDate(currentDate.getDate() + (6 - dayOfWeek));
    } else if (dayOfWeek === 0) {
      currentDate.setDate(currentDate.getDate() - 1);
    }
    let foundSlot = null;
    let searchBaseDate = new Date(currentDate);
    for (let attempt = 0; attempt < 4; attempt++) {
      foundSlot = checkWeekendAvailability(searchBaseDate, duration, emails);
      if (foundSlot) break;
      searchBaseDate.setDate(searchBaseDate.getDate() + 7);
    }
    if (foundSlot) {
      let dateString = Utilities.formatDate(foundSlot.date, "JST", "MM/dd");
      let dayStr = ["(日)", "(月)", "(火)", "(水)", "(木)", "(金)", "(土)"][foundSlot.date.getDay()];
      let timeStr = foundSlot.startHour + ":00〜" + foundSlot.endHour + ":00";
      sheet.getRange("A" + outputRow).setValue("第" + (i+1) + "回 (" + stepName + ")");
      sheet.getRange("B" + outputRow).setValue(dateString + " " + dayStr);
      sheet.getRange("C" + outputRow).setValue(timeStr);
      currentDate = new Date(foundSlot.date);
      outputRow++;
    } else {
      sheet.getRange("A" + outputRow).setValue("第" + (i+1) + "回 (" + stepName + ")");
      sheet.getRange("B" + outputRow).setValue("※調整不可");
      sheet.getRange("C" + outputRow).setValue("空いている時間がありませんでした。");
      break;
    }
  }
  sheet.getRange("A10").setValue("▼ 提案スケジュール（" + brand + "）");
}

function checkWeekendAvailability(baseDate, duration, emails) {
  let timeSlots = [];
  if (duration === 4) { timeSlots = [[9, 13], [13, 17], [14, 18], [15, 19]]; }
  else if (duration === 3) { timeSlots = [[9, 12], [13, 16], [14, 17], [15, 18], [16, 19]]; }
  else { timeSlots = [[9, 11], [10, 12], [13, 15], [14, 16], [15, 17], [16, 18], [17, 19]]; }
  for (let offset = 0; offset <= 1; offset++) {
    let targetDate = new Date(baseDate);
    targetDate.setDate(targetDate.getDate() + offset);
    for (let i = 0; i < timeSlots.length; i++) {
      let slotStart = timeSlots[i][0];
      let slotEnd = timeSlots[i][1];
      let checkStart = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate(), slotStart - 1, 0);
      let checkEnd = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate(), slotEnd + 1, 0);
      let isAllFree = true;
      for (let j = 0; j < emails.length; j++) {
        let cal = CalendarApp.getCalendarById(emails[j]);
        if (!cal) continue;
        if (cal.getEvents(checkStart, checkEnd).length > 0) { isAllFree = false; break; }
      }
      if (isAllFree) { return { date: targetDate, startHour: slotStart, endHour: slotEnd }; }
    }
  }
  return null;
}
        </div>
    </div>

    <!-- STEP 4 -->
    <div class="step-card">
        <div class="step-num">4</div>
        <h2>ボタンを作って「じゅもん」をつなげよう</h2>
        <p>スプレッドシートにもどってね！</p>
        <ol>
            <li>上のメニューの「挿入（そうにゅう）」→<span class="highlight">「図形描画」</span>をおす。</li>
            <li>四角をかいて、中に「ボタン」と書いたら保存する。</li>
            <li>できたボタンを右クリックして、<span class="highlight">「スクリプトを割り当て」</span>をおす。</li>
            <li>出てきたまどに <span class="highlight">findSchedules</span> と書いてね！</li>
        </ol>
        <div class="image-hint"><i class="fa-solid fa-arrow-pointer"></i></div>
    </div>

    <!-- STEP 5 -->
    <div class="step-card">
        <div class="step-num">5</div>
        <h2>ボタンをおして、魔法を使おう！</h2>
        <p>さいごに、つくったボタンをポチッとおしてね！</p>
        <p class="important">
            ※さいしょだけ、「こわい警告（けいこく）」が出るけどだいじょうぶ！<br>
            1. 「権限を確認」をおす。<br>
            2. 自分のアカウントをえらぶ。<br>
            3. 「詳細（しょうさい）」→「スケジュールに移動」→「許可」をおしてね。
        </p>
        <div class="image-hint"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
    </div>

</div>

<footer>
    ユイネちゃん、がんばってね！✨
</footer>

<script>
    function copyCode() {
        const codeText = document.getElementById("magicCode").innerText;
        const tempTextArea = document.createElement("textarea");
        tempTextArea.value = codeText;
        document.body.appendChild(tempTextArea);
        tempTextArea.select();
        document.execCommand("copy");
        document.body.removeChild(tempTextArea);
        alert("じゅもんをコピーしたよ！貼りつけにいこう！");
    }
</script>

</body>
</html>
