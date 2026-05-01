let currentDigits = 5;      // 開始桁数
let correctCount = 0;       // 現在の桁数での正解数
let wrongCount = 0;         // 現在の桁数での間違い数
let targetNumber = "";      // 提示される数字列

function showSection(id) {
    document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function initGame() {
    currentDigits = 5;
    correctCount = 0;
    wrongCount = 0;
    nextTrial();
}

function nextTrial() {
    targetNumber = "";
    // ランダムな数列を生成（重複あり）
    for (let i = 0; i < currentDigits; i++) {
        targetNumber += Math.floor(Math.random() * 10).toString();
    }

    showSection("sec-display");
    document.getElementById("status-display").innerText = `${currentDigits}桁目 - 試行開始`;
    
    let i = 0;
    const interval = setInterval(() => {
        if (i < targetNumber.length) {
            document.getElementById("digit-display").innerText = targetNumber[indexToChar(i)];
            i++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                document.getElementById("digit-display").innerText = "";
                toInputArea();
            }, 800); // 最後の文字を表示したあとの余韻
        }
    }, 1000); // 1秒間隔で提示
}

// インデックス管理用の補助（読みやすさのため）
function indexToChar(i) { return i; }

function toInputArea() {
    showSection("sec-input");
    const input = document.getElementById("user-answer");
    input.value = "";
    input.focus();
}

function checkAnswer() {
    const userAnswer = document.getElementById("user-answer").value;
    
    if (userAnswer === targetNumber) {
        correctCount++;
        alert("正解！");
    } else {
        wrongCount++;
        alert(`不正解（正解は ${targetNumber} でした）`);
    }

    // 判定ロジック
    if (correctCount >= 3) {
        if (currentDigits >= 7) {
            endGame("すべてのレベルをクリア！");
        } else {
            alert(`${currentDigits}桁を3回正解しました。次のレベルへ進みます。`);
            currentDigits++;
            correctCount = 0;
            wrongCount = 0;
            nextTrial();
        }
    } else if (wrongCount >= 3) {
        endGame(`${currentDigits}桁で3回間違えました。`);
    } else {
        nextTrial();
    }
}

function endGame(reason = "テストを終了しました") {
    showSection("sec-result");
    document.getElementById("result-title").innerText = "テスト終了";
    document.getElementById("result-text").innerHTML = `${reason}<br><br>最終到達レベル: ${currentDigits}桁`;
}