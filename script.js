// Step 1: Mood Tracker with suggestion
const moodSuggestions = {
    "😃": "You seem happy! Keep spreading positivity and gratitude today 😊",
    "😐": "Feeling neutral? Try a short walk or listen to music to refresh your mind 🎵",
    "😔": "Feeling down? Take a deep breath and write down your thoughts ✍️",
    "😢": "Feeling sad? Talk to a friend or take a short break 🌿"
};

function trackMood(mood) {
    document.getElementById('moodFeedback').innerText = `Your mood today: ${mood}`;
    document.getElementById('moodSuggestion').innerText = moodSuggestions[mood];
    localStorage.setItem('todayMood', mood);
}

// Step 2: Daily Tips Carousel
const tips = [
  "Take a 5 min break every hour.",
  "Talk to someone you trust.",
  "Listen to calming music.",
  "Drink water and stay hydrated.",
  "Go for a short walk to refresh your mind."
];

let tipIndex = 0;
function nextTip() {
  tipIndex = (tipIndex + 1) % tips.length;
  document.getElementById('dailyTip').innerText = tips[tipIndex];
}

// Step 3: Quote of the Day
const quotes = [
  "Believe you can and you're halfway there.",
  "Every day may not be good, but there's something good in every day.",
  "You are stronger than you think.",
  "Take a deep breath and keep going.",
  "Small steps every day lead to big changes."
];

function newQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("dailyQuote").innerText = quotes[random];
}

// Step 4: Anonymous Posts with Like + Delete
function saveMessage() {
  let message = document.getElementById("message").value;
  if (message.trim() === "") {
    alert("Please write something before sharing!");
    return;
  }

  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.push({ text: message, likes: 0 });
  localStorage.setItem("posts", JSON.stringify(posts));
  document.getElementById("message").value = "";
  displayPosts();
}

function likePost(index) {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts[index].likes += 1;
  localStorage.setItem("posts", JSON.stringify(posts));
  displayPosts();
}

function deletePost(index) {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.splice(index, 1); // remove post at that index
  localStorage.setItem("posts", JSON.stringify(posts));
  displayPosts();
}

function displayPosts() {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  let postList = document.getElementById("postList");
  postList.innerHTML = "";

  posts.forEach((post, index) => {
    let div = document.createElement("div");
    div.classList.add("post");
    div.innerHTML = `
      ${post.text} 
      <span class="emoji" onclick="likePost(${index})">❤️ ${post.likes}</span>
      <button class="delete-btn" onclick="deletePost(${index})">Delete</button>
    `;
    postList.appendChild(div);
  });
}

// Step 5: Dark Mode Toggle
function toggleTheme() {
  document.body.classList.toggle('dark');
}

// Load posts and quote on page load
window.onload = () => {
    displayPosts();
    newQuote();
};
