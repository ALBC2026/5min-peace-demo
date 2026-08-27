const state = {
  mood: null,
  intensity: 5,
  variant: null
};

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/REPLACE_WITH_YOUR_FORM_ID/viewform";

const audioMap = {
  A: { label: "🗣️ Voice only", file: "audio/voice-only.mp3" },
  B: { label: "💧 Voice + stream", file: "audio/voice-stream.mp3" },
  C: { label: "🌊 Voice + ocean", file: "audio/voice-ocean.mp3" }
};

const moodNames = {
  stress: "Stress / เครียด",
  overthinking: "Overthinking / คิดมาก",
  irritated: "Irritated / หงุดหงิด",
  tired: "Tired / เหนื่อย",
  sad: "Sad / เศร้า",
  worried: "Worried / กังวล"
};

const meditationScript = `
<p><strong>00:00–00:45 — Breathing</strong><br>
หาที่นั่งที่สบาย วางโทรศัพท์ไว้ใกล้ตัวอย่างผ่อนคลาย แล้วค่อย ๆ หลับตา
ไม่ต้องพยายามทำอะไรให้สมบูรณ์แบบ เพียงสังเกตลมหายใจตามธรรมชาติ
หายใจเข้าอย่างช้า ๆ … และหายใจออกยาว ๆ</p>

<p><strong>00:45–02:00 — Body release</strong><br>
ผ่อนคลายหน้าผาก กราม ไหล่ และมือ
ทุกครั้งที่หายใจออก ลองปล่อยความตึงเครียดลงอีกเล็กน้อย
วันนี้อาจมีหลายเรื่องที่หนักอยู่ในใจ แต่ในช่วงเวลานี้ คุณไม่จำเป็นต้องแก้ทุกอย่าง</p>

<p><strong>02:00–03:30 — Observe thoughts</strong><br>
หากมีความคิดเข้ามา ไม่ต้องผลักมันออกไป
เพียงรับรู้ว่า “นี่คือความคิด” แล้วค่อย ๆ กลับมาที่ลมหายใจ
เหมือนมองเมฆลอยผ่านท้องฟ้า ความคิดมาได้ และก็ผ่านไปได้</p>

<p><strong>03:30–04:30 — Letting go</strong><br>
พูดกับตัวเองเบา ๆ ว่า
“ตอนนี้ฉันอนุญาตให้ตัวเองพัก”
“ฉันไม่จำเป็นต้องถือทุกอย่างไว้พร้อมกัน”
หายใจเข้าอย่างอ่อนโยน และปล่อยออกช้า ๆ</p>

<p><strong>04:30–05:00 — Close</strong><br>
สังเกตร่างกายอีกครั้ง สังเกตเสียงรอบตัว และรับรู้ว่าคุณอยู่ตรงนี้
เมื่อพร้อม ค่อย ๆ ลืมตา
พาความสงบเล็ก ๆ นี้กลับไปกับคุณในช่วงเวลาที่เหลือของวัน</p>
`;

function showScreen(name) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.querySelector(`[data-screen="${name}"]`).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-next]").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.next;
    if (target === "variant" && !state.mood) return;
    showScreen(target);
  });
});

document.querySelectorAll("[data-back]").forEach(btn => {
  btn.addEventListener("click", () => showScreen(btn.dataset.back));
});

document.querySelectorAll("[data-mood]").forEach(btn => {
  btn.addEventListener("click", () => {
    state.mood = btn.dataset.mood;
    document.querySelectorAll("[data-mood]").forEach(x => x.classList.remove("selected"));
    btn.classList.add("selected");
    document.getElementById("intensityWrap").classList.remove("hidden");
  });
});

const intensity = document.getElementById("intensity");
intensity.addEventListener("input", () => {
  state.intensity = Number(intensity.value);
  document.getElementById("intensityValue").textContent = `${state.intensity}/10`;
});

document.querySelectorAll("[data-variant]").forEach(btn => {
  btn.addEventListener("click", () => {
    state.variant = btn.dataset.variant;
    const cfg = audioMap[state.variant];
    document.getElementById("soundLabel").textContent = cfg.label;
    document.getElementById("audioSource").src = cfg.file;
    document.getElementById("audioPlayer").load();
    document.getElementById("sessionMeta").textContent =
      `${moodNames[state.mood]} • Intensity ${state.intensity}/10 • Version ${state.variant}`;
    document.getElementById("scriptText").innerHTML = meditationScript;
    showScreen("player");
  });
});

document.getElementById("finishMeditation").addEventListener("click", () => {
  const summary = `
    <strong>Test session</strong><br>
    Mood: ${moodNames[state.mood]}<br>
    Intensity: ${state.intensity}/10<br>
    Version: ${state.variant} — ${audioMap[state.variant].label}
  `;
  document.getElementById("feedbackSummary").innerHTML = summary;

  // Basic version: opens the form. Later you can replace this with a Google Forms
  // prefilled URL so mood/intensity/version are passed automatically.
  document.getElementById("googleFormLink").href = GOOGLE_FORM_URL;
  showScreen("feedback");
});

document.getElementById("restart").addEventListener("click", () => showScreen("mood"));
