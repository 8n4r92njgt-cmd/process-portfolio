let logs = JSON.parse(localStorage.getItem("devlogs")) || [];
let editIndex = null;

function saveLog() {
  const problem = document.getElementById("problem").value;
  const solution = document.getElementById("solution").value;
  const learning = document.getElementById("learning").value;
  const memo = document.getElementById("memo").value;

  const imageInput = document.getElementById("codeImage");
  const file = imageInput.files[0];

  const logData = {
    problem: problem,
    solution: solution,
    learning: learning,
    memo: memo,
    image: file ? URL.createObjectURL(file) : "",
    date: new Date().toLocaleDateString()
  };

  if (editIndex === null) {
    logs.push(logData);
  } else {
    if (!logData.image) {
      logData.image = logs[editIndex].image;
    }
    logData.date = logs[editIndex].date;
    logs[editIndex] = logData;
    editIndex = null;
    document.getElementById("submit-button").textContent = "投稿する";
  }

  localStorage.setItem("devlogs", JSON.stringify(logs));

  clearForm();
  displayLogs();
}

function displayLogs() {
  const logList = document.getElementById("log-list");
  logList.innerHTML = "";

  logs.forEach(function(log, index) {
    const logCard = document.createElement("div");
    logCard.className = "log-card";

    logCard.innerHTML = `
      <p><strong>投稿日：</strong>${log.date}</p>

      <h3>課題点</h3>
      <p>${log.problem}</p>

      <h3>改善点</h3>
      <p>${log.solution}</p>

      <h3>学んだこと</h3>
      <p>${log.learning}</p>

      <h3>その他メモ</h3>
      <p>${log.memo}</p>

      ${log.image ? `<img src="${log.image}" class="code-image">` : ""}

      <button onclick="editLog(${index})">編集</button>
      <button onclick="deleteLog(${index})">削除</button>
    `;

    logList.appendChild(logCard);
  });
}

function editLog(index) {
  const log = logs[index];

  document.getElementById("problem").value = log.problem;
  document.getElementById("solution").value = log.solution;
  document.getElementById("learning").value = log.learning;
  document.getElementById("memo").value = log.memo;

  editIndex = index;

  document.getElementById("submit-button").textContent = "更新する";
}

function deleteLog(index) {
  logs.splice(index, 1);
  localStorage.setItem("devlogs", JSON.stringify(logs));
  displayLogs();
}

function clearForm() {
  document.getElementById("problem").value = "";
  document.getElementById("solution").value = "";
  document.getElementById("learning").value = "";
  document.getElementById("memo").value = "";
  document.getElementById("codeImage").value = "";
}

displayLogs();

function clearImage() {
  document.getElementById("codeImage").value = "";
}

