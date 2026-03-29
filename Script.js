/* ==========================================================
   GOD MODE EAS SCRIPT
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================================
       LOADING SCREEN 0 - 100
    ========================================================== */
    const progressBar = document.getElementById("progressBar");
    const progressPercent = document.getElementById("progressPercent");
    const loadingScreen = document.getElementById("loadingScreen");
    const app = document.getElementById("app");

    let percent = 0;
    const loadingInterval = setInterval(() => {
        percent++;
        progressBar.style.width = percent + "%";
        progressPercent.textContent = percent + "%";

        if (percent >= 100) {
            clearInterval(loadingInterval);
            setTimeout(() => {
                loadingScreen.style.opacity = "0";
                setTimeout(() => {
                    loadingScreen.style.display = "none";
                    app.classList.remove("hidden");
                }, 500);
            }, 500);
        }
    }, 30);

    /* ==========================================================
       STARFIELD BACKGROUND
    ========================================================== */
    const canvas = document.getElementById("starCanvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let stars = [];
    for (let i = 0; i < 200; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            speed: Math.random() * 0.5
        });
    }

    function drawStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "white";
        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();
            star.y += star.speed;
            if (star.y > canvas.height) star.y = 0;
        });
        requestAnimationFrame(drawStars);
    }
    drawStars();

    /* ==========================================================
       LIVE CLOCK
    ========================================================== */
    const liveClock = document.getElementById("liveClock");
    setInterval(() => {
        const now = new Date();
        liveClock.textContent = now.toLocaleTimeString();
    }, 1000);

    /* ==========================================================
       NAVIGATION SYSTEM
    ========================================================== */
    const navBtns = document.querySelectorAll(".nav-btn");
    const sections = document.querySelectorAll(".section");

    navBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-target");
            sections.forEach(sec => sec.classList.remove("active"));
            document.getElementById(target).classList.add("active");
        });
    });

    /* ==========================================================
       FORM PROGRESS TRACKER
    ========================================================== */
    const form = document.getElementById("memberForm");
    const formInputs = form.querySelectorAll("input, textarea, select");
    const formProgressBar = document.getElementById("formProgressBar");

    function updateFormProgress() {
        let filled = 0;
        formInputs.forEach(input => {
            if (input.type === "checkbox") {
                if (input.checked) filled++;
            } else {
                if (input.value.trim() !== "") filled++;
            }
        });
        const percent = (filled / formInputs.length) * 100;
        formProgressBar.style.width = percent + "%";
    }

    formInputs.forEach(input => {
        input.addEventListener("input", updateFormProgress);
        input.addEventListener("change", updateFormProgress);
    });

    /* ==========================================================
       TOAST NOTIFICATION
    ========================================================== */
    function showToast(message) {
        const toast = document.createElement("div");
        toast.className = "toast";
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }

    /* ==========================================================
       FORM SUBMIT → SAVE + WA ADMIN
    ========================================================== */
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const formData = new FormData(form);
        let data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });

        // Simpan ke localStorage
        let database = JSON.parse(localStorage.getItem("easApplicants")) || [];
        database.push(data);
        localStorage.setItem("easApplicants", JSON.stringify(database));

        showToast("Seleksi berhasil dikirim 🚀");

        // Auto kirim ke WA
        const nama = data.namaLengkap || "Member";
        const waNumber = "6285833193713";
        const message = `Halo Admin EAS 👋%0ASaya ${nama} telah mengisi seleksi EAS.%0ATerima kasih 🙏`;
        window.open(`https://wa.me/${waNumber}?text=${message}`, "_blank");

        form.reset();
        formProgressBar.style.width = "0%";
    });

    /* ==========================================================
       AI EAS SIMPLE LOGIC
    ========================================================== */
    const chatInput = document.getElementById("chatInput");
    const sendChatBtn = document.getElementById("sendChatBtn");
    const chatMessages = document.getElementById("chatMessages");

    function addMessage(text, sender) {
        const bubble = document.createElement("div");
        bubble.className = "chat-bubble " + sender;
        bubble.textContent = text;
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function aiResponse(message) {
        message = message.toLowerCase();

        if (message.includes("planet"))
            return "Planet adalah benda langit yang mengorbit bintang 🌍";
        if (message.includes("galaksi"))
            return "Galaksi adalah kumpulan miliaran bintang 🌌";
        if (message.includes("matahari"))
            return "Matahari adalah bintang pusat tata surya ☀️";
        if (message.includes("eas"))
            return "EAS adalah Education Astronomy Sains 🚀";

        return "AI EAS sedang mempelajari pertanyaanmu 🔭";
    }

    sendChatBtn.addEventListener("click", () => {
        const message = chatInput.value.trim();
        if (!message) return;

        addMessage(message, "user");
        chatInput.value = "";

        setTimeout(() => {
            addMessage(aiResponse(message), "ai");
        }, 500);
    });

    /* ==========================================================
       ADMIN PANEL (HIDDEN SYSTEM)
    ========================================================== */
    const exportBtn = document.getElementById("exportJSON");
    const resetBtn = document.getElementById("resetDB");
    const applicantList = document.getElementById("applicantList");

    function loadApplicants() {
        let database = JSON.parse(localStorage.getItem("easApplicants")) || [];
        applicantList.innerHTML = "";
        database.forEach((app, index) => {
            const div = document.createElement("div");
            div.textContent = `${index + 1}. ${app.namaLengkap} (${app.kota})`;
            applicantList.appendChild(div);
        });
    }

    exportBtn.addEventListener("click", () => {
        let data = localStorage.getItem("easApplicants");
        const blob = new Blob([data], { type: "application/json" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "eas_database.json";
        link.click();
    });

    resetBtn.addEventListener("click", () => {
        localStorage.removeItem("easApplicants");
        loadApplicants();
        showToast("Database direset ⚠️");
    });

    // Hidden Admin Access: tekan 5x logo
    const logo = document.querySelector(".logo-text");
    let clickCount = 0;
    logo.addEventListener("click", () => {
        clickCount++;
        if (clickCount >= 5) {
            sections.forEach(sec => sec.classList.remove("active"));
            document.getElementById("adminPanelSection").classList.add("active");
            loadApplicants();
            clickCount = 0;
        }
    });

});