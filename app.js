// ---------- Daily Music Toggle ----------
const toggleBtn = document.getElementById("toggleBtn");
const toggleIcon = document.getElementById("toggleIcon");
const museumNote = document.getElementById("museumNote");

let isOpen = false;

toggleBtn.addEventListener("click", () => {
    isOpen = !isOpen;

    if (isOpen) {
        museumNote.style.display = "block";
        toggleBtn.classList.add("active");
    } else {
        museumNote.style.display = "none";
        toggleBtn.classList.remove("active");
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

    if (records.length === 0) {
        recordList.innerHTML = '<p style="color:#aaa;text-align:center;padding:20px 0;font-size:14px;">No records yet. Start tracking your listening journey!</p>';
        return;
    }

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
        time: Date.now()
    };

    if (!record.work) return;

    records.unshift(record);
    localStorage.setItem("musicRecords", JSON.stringify(records));

    workInput.value = "";
    composerInput.value = "";
    moodInput.value = "";
    noteInput.value = "";

    renderRecords();
});

renderRecords();

// ---------- What's Your Pick ----------
const pickForm = document.getElementById("pickForm");
const pickSuccess = document.getElementById("pickSuccess");
const recentPicksList = document.getElementById("recentPicksList");

let picks = JSON.parse(localStorage.getItem("communityPicks")) || [];

function renderRecentPicks() {
    recentPicksList.innerHTML = "";

    if (picks.length === 0) {
        recentPicksList.innerHTML = '<p style="color:#bbb;font-size:13px;text-align:center;">No picks yet. Be the first!</p>';
        return;
    }

    // Show the most recent 5
    const display = picks.slice(0, 5);
    display.forEach((p) => {
        const div = document.createElement("div");
        div.className = "pick-item";
        div.innerHTML = `
            <strong>${p.piece} — ${p.composer}</strong>
            <div class="pick-item-reason">"${p.reason}"</div>
        `;
        recentPicksList.appendChild(div);
    });
}

pickForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const piece = document.getElementById("pickPiece").value.trim();
    const composer = document.getElementById("pickComposer").value.trim();
    const reason = document.getElementById("pickReason").value.trim();
    const email = document.getElementById("pickEmail").value.trim();

    if (!piece || !composer || !reason) return;

    const pick = { piece, composer, reason, email, time: Date.now() };
    picks.unshift(pick);
    localStorage.setItem("communityPicks", JSON.stringify(picks));

    // Show success message
    pickForm.style.display = "none";
    pickSuccess.style.display = "block";

    // Reset after 3 seconds
    setTimeout(() => {
        pickForm.style.display = "block";
        pickSuccess.style.display = "none";
        pickForm.reset();
        renderRecentPicks();
    }, 3000);
});

renderRecentPicks();

// ---------- Subscription ----------
const subscribeBtn = document.getElementById("subscribeBtn");

subscribeBtn.addEventListener("click", () => {
    alert("Thank you for your interest! Subscription feature coming soon.");
});
