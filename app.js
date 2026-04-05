const screens = {
  start: document.getElementById("start-screen"),
  regions: document.getElementById("regions-screen"),
  experience: document.getElementById("experience-screen"),
  foodExperience: document.getElementById("food-experience-screen"),
  traditionExperience: document.getElementById("tradition-experience-screen"),
  landmarkExperience: document.getElementById("landmark-experience-screen"),
};

const subtitleText = document.getElementById("subtitle-text");
const audioPlayer = document.getElementById("audio-player");

const infoModal = document.getElementById("info-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalImage = document.getElementById("modal-image");

const souvenirModal = document.getElementById("souvenir-modal");

const content = {
  intro: {
    title: "نبذة عن نجران",
    description:
      "أهلًا بك في نجران، إحدى أبرز مناطق جنوب المملكة، تتميز بتاريخ عريق، وتنوع جغرافي، وإرث ثقافي غني. تشتهر بتراثها المعماري، ومزارعها، وعمقها الاجتماعي والثقافي.",
    subtitle:
      "أهلًا بك في نجران، هنا يلتقي التاريخ بالهوية، وتُروى الثقافة كأنك تعيشها بنفسك.",
    image: "assets/landmark.jpg",
    audio: "assets/intro.mp3",
  },
  food: {
    title: "أكلات نجران",
    description:
      "من أبرز الأكلات الشعبية: الرقش، وهو خبز تقليدي يُقدَّم مع المرق واللحم والخضار. كما تشتهر المنطقة بالبر والسمن كجزء من المائدة المحلية المرتبطة بالكرم والضيافة.",
    subtitle:
      "في نجران، المائدة ليست طعامًا فقط، بل جزء من الحكاية والكرم والهوية.",
    image: "assets/food.jpg",
    audio: "assets/food.mp3",
  },
  tradition: {
    title: "التقاليد والفلكلور",
    description:
      "تُعرف نجران بعاداتها الراسخة، ومن فنونها الرزاف والفلكلور الشعبي الذي يعكس روح الجماعة والفرح والاعتزاز بالموروث، ويظهر في الرقصات والأهازيج واللباس التقليدي.",
    subtitle:
      "هنا تتحدث التقاليد بلغة الرقص والصوت واللباس، وتبقى الذاكرة حيّة.",
    image: "assets/dance.jpg",
    audio: "assets/tradition.mp3",
  },
  landmarks: {
    title: "المعالم السياحية",
    description:
      "من أبرز معالم نجران: قصر العان، ومنطقة الأخدود ذات العمق التاريخي، إلى جانب المزارع والمساحات الطبيعية التي تمنح الزائر إحساسًا حيًا بجمال المنطقة وتنوعها.",
    subtitle:
      "معالم نجران ليست أماكن فقط، بل شواهد حيّة على حضارة ضاربة في العمق.",
    image: "assets/landmark.jpg",
    audio: "assets/landmarks.mp3",
  },
};
function showScreen(screenName) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const target = document.getElementById(screenName + "-screen");
  if (target) {
    target.classList.add("active");
  }
}

function goToRegions() {
  showScreen("regions");
}

function enterExperience() {
  showScreen("experience");

  const bgVideo = document.getElementById("bg-video");
  if (bgVideo) {
    bgVideo.pause();
    bgVideo.currentTime = 0;
    bgVideo.play().catch(() => {});
  }

  if (typeof startCinematicIntro === "function") {
    startCinematicIntro();
  }
}

function backToRegions() {
  const bgVideo = document.getElementById("bg-video");
  if (bgVideo) {
    bgVideo.pause();
    bgVideo.currentTime = 0;
  }

  const subtitleBox = document.getElementById("subtitle-box");
  const controls = document.getElementById("controls");

  if (subtitleBox) {
    subtitleBox.classList.remove("show-ui");
    subtitleBox.classList.add("hidden-ui");
  }

  if (controls) {
    controls.classList.remove("show-ui");
    controls.classList.add("hidden-ui");
  }

  if (typeof audioPlayer !== "undefined" && audioPlayer) {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
  }

  showScreen("regions");
}

function showSection(key) {
  if (key === "food") {
    openFoodMenu();
    return;
  }

  if (key === "landmarks") {
    openLandmarksMenu();
    return;
  }

  if (key === "tradition") {
    openTraditionMenu();
    return;
  }

  const item = content[key];
  typeText(item.subtitle);
  modalTitle.textContent = item.title;
  modalDescription.textContent = item.description;
  modalImage.src = item.image;

  infoModal.classList.remove("hidden");
}

function startCinematicIntro() {
  const subtitleBox = document.getElementById("subtitle-box");
  const controls = document.getElementById("controls");

  subtitleBox.classList.remove("show-ui");
  controls.classList.remove("show-ui");
  subtitleBox.classList.add("hidden-ui");
  controls.classList.add("hidden-ui");

  audioPlayer.src = "assets/Introd.mp3.m4a";
  audioPlayer.load();
  audioPlayer.play().catch(() => {
    console.log("Autoplay blocked until user interaction.");
  });

  setTimeout(() => {
    subtitleBox.classList.remove("hidden-ui");
    subtitleBox.classList.add("show-ui");
    playNajranSubtitles();
  }, 500);

  // لما يخلص الصوت تظهر الخانات
  audioPlayer.onended = () => {
    subtitleBox.classList.remove("show-ui");
    subtitleBox.classList.add("hidden-ui");

    controls.classList.remove("hidden-ui");
    controls.classList.add("show-ui");
  };
}

function typeText(text) {
  let i = 0;
  subtitleText.textContent = "";
  
  const interval = setInterval(() => {
    subtitleText.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 30);
}

function closeModal() {
  infoModal.classList.add("hidden");
}

function showSouvenir() {
  souvenirModal.classList.remove("hidden");
}

function closeSouvenir() {
  souvenirModal.classList.add("hidden");
}

function submitStory() {
  const story = document.getElementById("story-input").value.trim();

  if (!story) {
    alert("اكتب تجربتك أو قصتك أولًا");
    return;
  }

  alert("تم إرسال مشاركتك للمراجعة بنجاح ✨");
  document.getElementById("story-input").value = "";
  closeSouvenir();
}
function playNajranSubtitles() {
  const subtitleTimeline = [
    { time: 0, text: "أهلًا بك في نجران…" },
    { time: 3, text: "إحدى أعرق مناطق جنوب المملكة العربية السعودية." },

    { time: 8, text: "هنا، لا نعرض لك التاريخ…" },
    { time: 10, text: "بل نأخذك لتعيشه بنفسك." },

    { time: 14, text: "بين الجبال والمزارع،" },
    { time: 17, text: "وبين العادات والتقاليد،" },
    { time: 19, text: "تتشكل هوية نجران الفريدة." },

    { time: 22, text: "في هذه التجربة،" },
    { time: 24, text: "ستكتشف الثقافة،" },
    { time: 26, text: "وتتذوق الحكاية،" },
    { time: 28, text: "وترى المكان وكأنك فيه." },

    { time: 31, text: "مرحبًا بك في رِوَاق…" },
    { time: 34, text: "حيث تبدأ الرحلة." }
  ];

  subtitleText.textContent = "";

  subtitleTimeline.forEach(item => {
    setTimeout(() => {
      subtitleText.textContent = item.text;
    }, item.time * 1000);
    setTimeout(() => {
  showRowaqClosing();
}, 36000);
  });
}

function showRowaqClosing() {
  const overlay = document.getElementById("door-close-overlay");
  const subtitleBox = document.getElementById("subtitle-box");

  subtitleBox.classList.remove("show-ui");
  subtitleBox.classList.add("hidden-ui");

  overlay.classList.add("show");
  
}

function showMainChoices() {
  const overlay = document.getElementById("door-close-overlay");
  const controls = document.getElementById("controls");

  overlay.classList.remove("show");
  controls.classList.remove("hidden-ui");
  controls.classList.add("show-ui");
}

document.querySelectorAll("#controls button").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.add("clicked");

    setTimeout(() => {
      button.classList.remove("clicked");
    }, 180);
  });
});

function openFoodMenu() {
  document.getElementById("food-menu-modal").classList.remove("hidden");
}

function closeFoodMenu() {
  document.getElementById("food-menu-modal").classList.add("hidden");
}
function openFoodItem(type) {
  const screen = document.getElementById("food-experience-screen");
  const title = document.getElementById("food-full-title");
  const video = document.getElementById("food-full-video");
  const source = document.getElementById("food-full-video-source");

  if (type === "ragsh") {
    title.textContent = "الرقش";
    source.src = "assets/ragsh.mp4";
  }

  if (type === "bar") {
    title.textContent = "البر والسمن";
    source.src = "assets/bar.mp4";
  }

  video.load();
  screen.classList.add("active");
  video.play().catch(() => {});
}
function closeFoodExperience() {
  const screen = document.getElementById("food-experience-screen");
  const video = document.getElementById("food-full-video");

  video.pause();
  video.currentTime = 0;
  screen.classList.remove("active");
}

function openLandmarksMenu() {
  document.getElementById("landmarks-menu-modal").classList.remove("hidden");
}

function closeLandmarksMenu() {
  document.getElementById("landmarks-menu-modal").classList.add("hidden");
}

function openTraditionMenu() {
  document.getElementById("tradition-menu-modal").classList.remove("hidden");
}

function closeTraditionMenu() {
  document.getElementById("tradition-menu-modal").classList.add("hidden");
}

function openLandmarkItem(type) {
  alert("المعلم المختار: " + type);
}

function openTraditionItem(type) {
  alert("التقليد المختار: " + type);
}
function openLandmarkItem(type) {
  const screen = document.getElementById("landmark-experience-screen");
  const title = document.getElementById("landmark-full-title");
  const video = document.getElementById("landmark-full-video");
  const source = document.getElementById("landmark-full-video-source");

  if (type === "alan") {
    title.textContent = "قصر العان";
    source.src = "assets/alan.mp4";
  }

  if (type === "ukhdood") {
    title.textContent = "الأخدود";
    source.src = "assets/ukhdood.mp4";
  }

  closeLandmarksMenu();
  video.load();
  screen.classList.add("active");
  video.play().catch(() => {});
}

function closeLandmarkExperience() {
  const screen = document.getElementById("landmark-experience-screen");
  const video = document.getElementById("landmark-full-video");

  video.pause();
  video.currentTime = 0;
  screen.classList.remove("active");
}

function openTraditionItem(type) {
  const screen = document.getElementById("tradition-experience-screen");
  const title = document.getElementById("tradition-full-title");
  const video = document.getElementById("tradition-full-video");
  const source = document.getElementById("tradition-full-video-source");

  if (type === "razfa") {
    title.textContent = "الرزفة";
    source.src = "assets/razfa.mp4";
  }

  if (type === "dress") {
    title.textContent = "اللباس التقليدي";
    source.src = "assets/dress.mp4";
  }

  closeTraditionMenu();
  video.load();
  screen.classList.add("active");
  video.play().catch(() => {});
}

function closeTraditionExperience() {
  const screen = document.getElementById("tradition-experience-screen");
  const video = document.getElementById("tradition-full-video");

  video.pause();
  video.currentTime = 0;
  screen.classList.remove("active");
}
document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("intro-video");
  const title = document.getElementById("title");
  const subtitle = document.getElementById("subtitle");
  const btn = document.getElementById("start-btn");

  if (!video || !title) return;

  setInterval(() => {
    const t = video.currentTime;

    // يظهر رواق
    if (t >= 8) {
      title.classList.add("intro-show");
    }

    // يظهر النص والزر
    if (t >= 9) {
      subtitle.classList.add("intro-show");
      btn.classList.add("intro-show");
    }

    // يوقف الفيديو
    if (t >= 10) {
      video.pause();
      video.currentTime = 10;
    }
  }, 100);
});
