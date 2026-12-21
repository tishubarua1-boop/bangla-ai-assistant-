const chat = document.querySelector("#chat");
const form = document.querySelector("#chat-form");
const input = document.querySelector("#question");

function addMessage(text, who) {
  const row = document.createElement("div");
  row.className = `message ${who}`;
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = who === "user" ? "আপনি" : "ব";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  row.append(avatar, bubble);
  chat.append(row);
  chat.scrollTop = chat.scrollHeight;
}

function demoAnswer(question) {
  const q = question.toLowerCase();
  if (q.includes("কারক") || q.includes("বিভক্তি")) {
    return "কারক হলো বাক্যে বিশেষ্য বা সর্বনামের সঙ্গে ক্রিয়ার সম্পর্ক। আর বিভক্তি হলো সেই সম্পর্ক বোঝাতে শব্দের শেষে যুক্ত চিহ্ন বা বর্ণ। উদাহরণ: ‘রাহিম বই পড়ে’—এখানে ‘রাহিম’ কর্তৃকারক; শূন্য বিভক্তি ব্যবহৃত হয়েছে।\n\nএটি ডেমো উত্তর; AI সংযোগ করলে আরও বিস্তারিত ব্যাখ্যা পাওয়া যাবে।";
  }
  if (q.includes("রবীন্দ্র") || q.includes("ঠাকুর")) {
    return "রবীন্দ্রনাথ ঠাকুর (১৮৬১–১৯৪১) বাংলা সাহিত্যের অন্যতম প্রধান সাহিত্যিক। কবিতা, গান, গল্প, উপন্যাস, নাটক ও প্রবন্ধে তাঁর অসামান্য অবদান রয়েছে। ১৯১৩ সালে ‘গীতাঞ্জলি’র ইংরেজি অনুবাদের জন্য তিনি সাহিত্যে নোবেল পুরস্কার পান।";
  }
  if (q.includes("অনুচ্ছেদ")) {
    return "অনুচ্ছেদ লেখার সহজ পদ্ধতি:\n১. বিষয়টি স্পষ্টভাবে বুঝুন।\n২. একটি মূল বক্তব্য দিয়ে শুরু করুন।\n৩. প্রাসঙ্গিক তথ্য ও উদাহরণ সাজান।\n৪. বাক্যগুলোর মধ্যে ধারাবাহিকতা রাখুন।\n৫. শেষে সংক্ষিপ্ত উপসংহার দিন।";
  }
  return "আপনার প্রশ্নটি পেয়েছি। এই সংস্করণটি একটি ফ্রন্টএন্ড প্রোটোটাইপ, তাই এখন নির্দিষ্ট কিছু নমুনা প্রশ্নের উত্তর দিতে পারে। যেকোনো প্রশ্নের প্রকৃত AI-উত্তর চালু করতে একটি ব্যাকএন্ড সার্ভার ও AI API সংযুক্ত করতে হবে—API Key কখনো এই ওয়েবসাইটের JavaScript ফাইলে রাখা উচিত নয়।";
}

function send(text) {
  const question = text.trim();
  if (!question) return;
  addMessage(question, "user");
  input.value = "";
  window.setTimeout(() => addMessage(demoAnswer(question), "assistant"), 350);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  send(input.value);
});
document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => send(button.dataset.prompt));
});
input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});const chat = document.querySelector("#chat");
const form = document.querySelector("#chat-form");
const input = document.querySelector("#question");

const API_URL =
  "https://bangla-ai-backend.tishubarua1.workers.dev";

function addMessage(text, who) {
  const row = document.createElement("div");
  row.className = `message ${who}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = who === "user" ? "আপনি" : "ব";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  row.append(avatar, bubble);
  chat.append(row);
  chat.scrollTop = chat.scrollHeight;
  return bubble;
}

async function send(text) {
  const question = text.trim();
  if (!question) return;

  addMessage(question, "user");
  input.value = "";

  const reply = addMessage("উত্তর তৈরি হচ্ছে...", "assistant");
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: question })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Backend সমস্যা");
    }

    reply.textContent = data.reply || "উত্তর পাওয়া যায়নি।";

  } catch (error) {
    reply.textContent =
      "AI সংযোগে সমস্যা হয়েছে। আবার চেষ্টা করুন।";
  } finally {
    button.disabled = false;
    input.focus();
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  send(input.value);
});

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    send(button.dataset.prompt);
  });
});

input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});
