// ---------- Daily Museum Toggle ----------
const toggleBtn = document.getElementById("toggleBtn");
const museumNote = document.getElementById("museumNote");

let isOpen = false;

toggleBtn.addEventListener("click", () => {
    isOpen = !isOpen;

    if (isOpen) {
        museumNote.style.display = "block";
        toggleBtn.innerText = "▴ Hide Program Note";
    } else {
        museumNote.style.display = "none";
        toggleBtn.innerText = "▾ Show Program Note";
    }
});

// ---------- My History ----------
const workInput = document.getElementById("workInput");
const composerInput = document.getElementById("composerInput");
const moodInput = document.getElementById("moodInput");
const noteInput = document.getElementById("noteInput");
const saveBtn = document.getElementById("saveBtn");
const recordList = document.getElementById("recordList");

let records = JSON.parse(localStorage.getItem("musicRecords")) || [];

function formatTime(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function renderRecords() {
    recordList.innerHTML = "";

    records.forEach((r) => {
        const div = document.createElement("div");
        div.className = "record-item";
        div.innerHTML = `
            <div class="record-header">
                <strong>${r.work}</strong>
                <span class="record-time">${formatTime(r.time)}</span>
            </div>
            <div>${r.composer}</div>
            <div>🎭 ${r.mood}</div>
            <div class="record-note">${r.note}</div>
        `;
        recordList.appendChild(div);
    });
}

saveBtn.addEventListener("click", () => {
    const record = {
        work: workInput.value.trim(),
        composer: composerInput.value.trim(),
        mood: moodInput.value.trim(),
        note: noteInput.value.trim(),
        time: Date.now()   // ✅ 时间戳
    };

    if (!record.work) return;

    records.unshift(record); // 最新在最上
    localStorage.setItem("musicRecords", JSON.stringify(records));

    workInput.value = "";
    composerInput.value = "";
    moodInput.value = "";
    noteInput.value = "";

    renderRecords();
});

// 初始加载
renderRecords();