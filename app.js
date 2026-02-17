const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const voiceBtn = document.getElementById('voice-btn');
const imageBtn = document.getElementById('image-btn');
const photoBtn = document.getElementById('photo-btn');
const photoInput = document.getElementById('photo-input');
const settingsBtn = document.getElementById('settings-btn');
const settingsMenu = document.getElementById('settings-menu');
const donateBtn = document.getElementById('donate-btn');

// OpenAI Key langsung
const OPENAI_KEY = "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";

// Toggle pengaturan
settingsBtn.addEventListener('click', () => settingsMenu.classList.toggle('hidden'));
donateBtn.addEventListener('click', () => window.open('https://vinnishere11-ux.github.io/paymentvinz/', '_blank'));

sendBtn.addEventListener('click', sendMessage);
voiceBtn.addEventListener('click', startVoiceInput);
imageBtn.addEventListener('click', generateImage);
photoBtn.addEventListener('click', () => photoInput.click());
photoInput.addEventListener('change', sendPhoto);

async function sendMessage() {
  const msg = userInput.value.trim();
  if (!msg) return;
  addMessage('user', msg);
  userInput.value = '';

  if (msg.toLowerCase().includes("kamu itu apa")) {
    addMessage('ai', "Saya adalah asistent AI yang dibuat oleh VinzzTamvann 😎");
    return;
  }

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type":"application/json",
        "Authorization": `Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4",
        messages: [{ role: "user", content: msg }]
      })
    });
    const data = await res.json();
    const reply = (data.choices?.[0]?.message?.content || "AI tidak membalas 😅") + " 🤖";
    addMessage('ai', reply);
  } catch (e) {
    addMessage('ai', "Error: Tidak bisa terhubung 😭");
  }
}

function addMessage(sender, text) {
  const msg = document.createElement('div');
  msg.className = sender;
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function startVoiceInput() {
  if (!('webkitSpeechRecognition' in window)) return alert('Voice belum support 😭');
  const recognition = new webkitSpeechRecognition();
  recognition.lang = 'id-ID';
  recognition.onresult = (e) => {
    userInput.value = e.results[0][0].transcript;
    sendMessage();
  };
  recognition.start();
}

async function generateImage() {
  const prompt = prompt("Masukkan teks untuk gambar:");
  if (!prompt) return;
  try {
    const res = await fetch("https://api.openai.com/v1/images/generations", {
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        "Authorization":`Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify({ prompt, n:1, size:"512x512" })
    });
    const data = await res.json();
    const url = data.data[0].url;
    addImage(url);
  } catch {
    addMessage('ai', "Error: Gagal buat gambar 😭");
  }
}

function sendPhoto(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    addImage(ev.target.result, "user");
    addMessage('ai', "Foto terkirim ✔️ 😎");
  };
  reader.readAsDataURL(file);
}

function addImage(url, sender="ai") {
  const img = document.createElement('img');
  img.src = url;
  img.className = "chat-image";
  chatBox.appendChild(img);
  chatBox.scrollTop = chatBox.scrollHeight;
}