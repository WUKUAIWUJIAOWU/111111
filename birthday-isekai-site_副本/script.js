const letterSection = document.querySelector("#letter");
const memorySection = document.querySelector("#memories");
const lanternAlley = document.querySelector(".lantern-alley");
const lanternNote = document.querySelector("#lanternNote");
const lanternFinale = document.querySelector("#lanternFinale");
const musicToggle = document.querySelector("#musicToggle");
const musicDock = document.querySelector("#musicDock");
const musicControls = [musicToggle, musicDock].filter(Boolean);
const bgm = document.querySelector("#bgm");
const fortuneTitle = document.querySelector("#fortuneTitle");
const fortuneText = document.querySelector("#fortuneText");
const drawFortune = document.querySelector("#drawFortune");
const fireworkButton = document.querySelector("#fireworkButton");
const finalWish = document.querySelector("#finalWish");
const fireworkPhotoCard = document.querySelector("#fireworkPhotoCard");
const fireworkPhotoImage = document.querySelector("#fireworkPhotoImage");
const fireworkPhotoCaption = document.querySelector("#fireworkPhotoCaption");
const fireworkPhotoStrip = document.querySelector("#fireworkPhotoStrip");
const fireworkMemoryLine = document.querySelector("#fireworkMemoryLine");
const endingButton = document.querySelector("#endingButton");
const endingCard = document.querySelector("#endingCard");
const endingImage = document.querySelector("#endingImage");
const endingCaption = document.querySelector("#endingCaption");
const endingStatus = document.querySelector("#endingStatus");
const canvas = document.querySelector("#fireworks");
const ctx = canvas.getContext("2d");
const scenes = [...document.querySelectorAll(".scene")];
const navLinks = [...document.querySelectorAll(".nav a")];
const prevSceneButton = document.querySelector("#prevScene");
const nextSceneButton = document.querySelector("#nextScene");
const root = document.documentElement;

const fortunes = [
  {
    title: "超大吉",
    text: "今年的昏昏宝会被很多温柔包围。也会被某个人继续认真喜欢，喜欢到每个普通日子都愿意重新开始。"
  },
  {
    title: "粉色灯笼签",
    text: "今晚适合收下祝福，吃一点甜的，把烦恼暂时交给夏风。明天醒来，依然有人站在你这边。"
  },
  {
    title: "绣球花签",
    text: "你走过的每一段路都会慢慢开花。不是一下子盛大起来，是一点一点，把你喜欢的颜色还给你。"
  },
  {
    title: "隐藏大吉",
    text: "异世界已经认证：昏昏宝是今天最可爱、最值得被偏心的人。此签长期有效，不接受退换。"
  },
  {
    title: "苹果糖大吉",
    text: "今日宜被投喂，宜收下甜甜的话。所有苦味都请先暂停，昏昏宝今天只负责可爱。"
  },
  {
    title: "风铃小吉",
    text: "有些好消息会慢一点来，但一定会来。风铃响的时候，就当是未来先偷偷给你打招呼。"
  },
  {
    title: "面具摊吉",
    text: "不管今天是什么表情，开心也好、发呆也好、皱眉也好，在我这里都很珍贵。"
  },
  {
    title: "金鱼温柔签",
    text: "愿你在热闹里有开心，在安静里有安心。愿我能陪你把很多小日子慢慢养大。"
  },
  {
    title: "月亮偏心签",
    text: "今晚月亮会偏心你一点，星星也会。至于我，偏心你这件事本来就不用等到晚上。"
  },
  {
    title: "迷路也没关系签",
    text: "如果偶尔不知道往哪里走，就慢一点。反正我会在能找到你的地方等你。"
  },
  {
    title: "生日限定签",
    text: "今天所有祝福都自动加倍，所有可爱都被认证。昏昏宝生日快乐，此签只偏向你。"
  },
  {
    title: "海风大吉",
    text: "愿你像海边的光一样，被喜欢照着，也被生活温柔地推向更好的地方。"
  },
  {
    title: "未来同行签",
    text: "以后还有很多路、很多饭、很多照片、很多次见面。签上说：最好都一起。"
  },
  {
    title: "小猪专属签",
    text: "抽到这支的人会被抱抱、被记得、被认真喜欢。落款很简单：爱你小猪。"
  }
];

const fireworkPhotos = [
  {
    src: "./assets/firework-photo-01.jpg",
    caption: "8.19 第一次点奶茶",
    memory: "这是第一次点奶茶，你喜欢烤布蕾和 chiikawa。是我第一次知道你的喜好，是好的开始。"
  },
  {
    src: "./assets/firework-photo-02.jpg",
    caption: "8.28 第一次说我牙撒西",
    memory: "真希望可以一直做一个温柔的人，至少在你这里。"
  },
  {
    src: "./assets/firework-photo-03.jpg",
    caption: "8.28 你的 MBTI 是 ENFP",
    memory: "快乐小狗，我们是彩虹组！"
  },
  {
    src: "./assets/firework-photo-04.jpg",
    caption: "8.30 你最喜欢的口味是抹茶",
    memory: "守护全世界最好的抹茶！"
  },
  {
    src: "./assets/firework-photo-05.jpg",
    caption: "8.31 第一次互道晚安",
    memory: "终于迈出了第一步！"
  },
  {
    src: "./assets/firework-photo-06.png",
    caption: "9.1 你的名字，是杨雨瑾",
    memory: "好好听的名字！"
  },
  {
    src: "./assets/firework-photo-07.png",
    caption: "9.1 希望能和你做很久很久的朋友",
    memory: "其实当时就想，下半辈子都是你就好了。"
  },
  {
    src: "./assets/firework-photo-08.jpg",
    caption: "9.2 2025 年最后的夏夜晚风",
    memory: "夏天结束了，今年的夏天可以和你一起过吗。"
  },
  {
    src: "./assets/firework-photo-09.png",
    caption: "9.3 双人成行大失败",
    memory: "第一次打电话，想和你一起玩游戏。虽然没能成行，但是和你打电话也很开心。"
  },
  {
    src: "./assets/firework-photo-10.jpg",
    caption: "9.4 2025 年最大的奇迹",
    memory: "是遇到你。可能我这一生最大的奇迹，也是遇见你了。"
  },
  {
    src: "./assets/firework-photo-11.png",
    caption: "9.5 柠檬酒",
    memory: "已经决定到日本的第一件事，就是去找这个酒。"
  },
  {
    src: "./assets/firework-photo-12.jpg",
    caption: "9.22 承认自己是小猪",
    memory: "我最爱的小猪。"
  },
  {
    src: "./assets/firework-photo-13.jpg",
    caption: "9.29 一直在思考人生吧",
    memory: "其实我很早就意识到了，但自己却是越做越不好了。"
  },
  {
    src: "./assets/firework-photo-14.jpg",
    caption: "日本时间 10.1 / 北京时间 9.30 我表白啦",
    memory: "其实 9.24 发完那些字之后就想和你表白，但不希望自己的冒昧举动影响这段关系，所以选择在现在表白。"
  }
];

const endingFilms = [
  {
    src: "./assets/finale-anime-pig-v1-hydrangea-light.png",
    alt: "昏昏宝的复古动漫终幕图",
    caption: "爱你小猪"
  },
  {
    src: "./assets/ending-film-01.png",
    alt: "昏昏宝的咖啡店赛璐璐动漫终幕图",
    caption: "把今天悄悄藏进胶片里"
  },
  {
    src: "./assets/ending-film-02.png",
    alt: "昏昏宝的雾夜灯光赛璐璐动漫终幕图",
    caption: "雾气很大，但你一出现，灯就有了方向"
  },
  {
    src: "./assets/ending-film-03.png",
    alt: "昏昏宝的雨中小路赛璐璐动漫终幕图",
    caption: "下雨也没关系，我会记得你撑伞的样子"
  },
  {
    src: "./assets/ending-film-04.png",
    alt: "昏昏宝的海边夕阳赛璐璐动漫终幕图",
    caption: "海风把夕阳吹近，也把你吹进我心里"
  },
  {
    src: "./assets/ending-film-05.png",
    alt: "昏昏宝的海滩远景赛璐璐动漫终幕图",
    caption: "那天海边写下的，不只是年份"
  },
  {
    src: "./assets/ending-film-06.png",
    alt: "昏昏宝的雨伞近景赛璐璐动漫终幕图",
    caption: "雨声落下来，你抬眼的瞬间刚好成画"
  },
  {
    src: "./assets/ending-film-07.png",
    alt: "昏昏宝和富士山的赛璐璐动漫终幕图",
    caption: "富士山在后面，我只看见你在挥手"
  },
  {
    src: "./assets/ending-film-08.png",
    alt: "昏昏宝的海边手势赛璐璐动漫终幕图",
    caption: "这一年有很多光，最亮的是你"
  },
  {
    src: "./assets/ending-film-09.png",
    alt: "昏昏宝的粉色外套赛璐璐动漫终幕图",
    caption: "粉色那天，连秋天都变得很可爱"
  },
  {
    src: "./assets/ending-film-10.png",
    alt: "昏昏宝的夏日公园赛璐璐动漫终幕图",
    caption: "你靠近镜头的时候，夏天也跟着变可爱"
  }
];

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (from, to, amount) => from + (to - from) * amount;

let scrollTimer = null;
let ticking = false;
let currentSceneIndex = Math.max(
  0,
  scenes.findIndex((scene) => `#${scene.id}` === window.location.hash)
);
let isSceneTransitioning = false;
let touchStartY = null;

function setVar(element, name, value) {
  element.style.setProperty(name, value);
}

function updateSceneProgress() {
  const viewport = window.innerHeight || 1;
  const doc = document.documentElement;
  const maxScroll = Math.max(1, doc.scrollHeight - viewport);
  const globalProgress = clamp(window.scrollY / maxScroll);
  let activeScene = scenes[0];
  let activeDistance = Number.POSITIVE_INFINITY;

  setVar(root, "--global-percent", `${(globalProgress * 100).toFixed(2)}%`);
  setVar(root, "--glow-opacity", mix(0.28, 0.56, globalProgress).toFixed(3));
  setVar(root, "--glow-scale", mix(0.82, 1.2, globalProgress).toFixed(3));
  setVar(root, "--beam-x", `${mix(-12, 12, globalProgress).toFixed(2)}%`);

  scenes.forEach((scene) => {
    const rect = scene.getBoundingClientRect();
    const available = Math.max(1, rect.height - viewport);
    const progress = clamp(-rect.top / available);
    const center = rect.top + rect.height / 2;
    const distance = Math.abs(center - viewport / 2);
    const reveal = clamp(1 - distance / (viewport * 0.95));

    if (distance < activeDistance) {
      activeDistance = distance;
      activeScene = scene;
    }

    setVar(scene, "--scene-opacity", (0.18 + reveal * 0.82).toFixed(3));
    setVar(scene, "--scene-y", `${((1 - reveal) * 5).toFixed(2)}rem`);
    setVar(scene, "--scene-scale", (0.965 + reveal * 0.035).toFixed(3));
    setVar(scene, "--scene-left-x", `${((1 - reveal) * -2.6).toFixed(2)}rem`);
    setVar(scene, "--scene-right-x", `${((1 - reveal) * 2.6).toFixed(2)}rem`);
    setVar(scene, "--scene-light-opacity", (0.2 + reveal * 0.44).toFixed(3));
    setVar(scene, "--scene-light-x", `${(16 + progress * 52).toFixed(2)}%`);
    setVar(scene, "--scene-light-y", `${(progress * 6).toFixed(2)}rem`);
    setVar(scene, "--paper-rotate", `${((1 - reveal) * -1.5).toFixed(2)}deg`);
    setVar(scene, "--card-x", `${((1 - reveal) * 4).toFixed(2)}rem`);
    setVar(scene, "--card-rotate-y", `${((1 - reveal) * -12).toFixed(2)}deg`);
    setVar(scene, "--fortune-y", `${((1 - reveal) * 2).toFixed(2)}rem`);
    setVar(scene, "--fortune-rotate", `${((1 - reveal) * 2).toFixed(2)}deg`);
    setVar(scene, "--finale-opacity", (0.3 + reveal * 0.7).toFixed(3));
    setVar(scene, "--finale-flower-opacity", (0.55 + reveal * 0.4).toFixed(3));
    setVar(scene, "--finale-flower-y", `${((1 - reveal) * 5).toFixed(2)}rem`);

    if (scene.classList.contains("hero")) {
      setVar(scene, "--hero-image-scale", (1.04 + progress * 0.08).toFixed(3));
      setVar(scene, "--hero-opacity", (1 - progress * 0.45).toFixed(3));
      setVar(scene, "--hero-y", `${(progress * -4).toFixed(2)}rem`);
      setVar(scene, "--hero-scale", (1 - progress * 0.045).toFixed(3));
    }
  });

  scenes.forEach((scene) => {
    scene.classList.toggle("is-active", scene === activeScene);
  });

  navLinks.forEach((link) => {
    const target = document.querySelector(link.getAttribute("href"));
    link.classList.toggle("is-active", target === activeScene);
  });

  ticking = false;
}

function requestSceneUpdate() {
  if (document.body.classList.contains("portal-mode")) return;
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(updateSceneProgress);
}

window.addEventListener(
  "scroll",
  () => {
    document.body.classList.add("is-scrolling");
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => document.body.classList.remove("is-scrolling"), 180);
    requestSceneUpdate();
  },
  { passive: true }
);

window.addEventListener("pointermove", (event) => {
  setVar(root, "--glow-left", `${8 + (event.clientX / window.innerWidth) * 18}%`);
  setVar(root, "--glow-top", `${8 + (event.clientY / window.innerHeight) * 20}%`);
});

window.addEventListener("resize", requestSceneUpdate);
document.body.classList.add("portal-mode");

function setProgressByScene() {
  const max = Math.max(1, scenes.length - 1);
  setVar(root, "--global-percent", `${((currentSceneIndex / max) * 100).toFixed(2)}%`);
  setVar(root, "--glow-opacity", (0.32 + (currentSceneIndex / max) * 0.24).toFixed(3));
  setVar(root, "--glow-scale", (0.86 + (currentSceneIndex / max) * 0.34).toFixed(3));
  setVar(root, "--beam-x", `${(-12 + (currentSceneIndex / max) * 24).toFixed(2)}%`);
}

function updateSceneButtons() {
  prevSceneButton.disabled = currentSceneIndex === 0;
  nextSceneButton.disabled = currentSceneIndex === scenes.length - 1;
}

function setCurrentScene(index, options = {}) {
  const nextIndex = clamp(index, 0, scenes.length - 1);
  const previousScene = scenes[currentSceneIndex];
  const nextScene = scenes[nextIndex];
  const direction = options.direction || (nextIndex >= currentSceneIndex ? "forward" : "back");

  if (!nextScene || (nextIndex === currentSceneIndex && !options.force)) return;
  if (isSceneTransitioning && !options.force) return;

  isSceneTransitioning = true;
  document.body.classList.toggle("transition-back", direction === "back");
  document.body.classList.add("is-portal-transition");

  scenes.forEach((scene) => {
    scene.classList.remove("scene-entering", "scene-leaving", "scene-current", "is-active");
  });

  if (previousScene && previousScene !== nextScene) {
    previousScene.classList.add("scene-leaving");
  }

  nextScene.classList.add("scene-entering", "scene-current", "is-active");
  currentSceneIndex = nextIndex;
  setProgressByScene();
  updateSceneButtons();

  navLinks.forEach((link) => {
    const target = document.querySelector(link.getAttribute("href"));
    link.classList.toggle("is-active", target === nextScene);
  });

  if (history.replaceState) {
    history.replaceState(null, "", `#${nextScene.id}`);
  }

  window.setTimeout(() => {
    scenes.forEach((scene) => scene.classList.remove("scene-entering", "scene-leaving"));
    nextScene.classList.add("scene-current", "is-active");
    document.body.classList.remove("is-portal-transition", "transition-back");
    isSceneTransitioning = false;
    resizeCanvas();
  }, 980);
}

function moveScene(direction) {
  setCurrentScene(currentSceneIndex + direction, { direction: direction < 0 ? "back" : "forward" });
}

function isInteractiveTarget(target) {
  return Boolean(target.closest("button, a, input, textarea, select"));
}

window.addEventListener(
  "wheel",
  (event) => {
    if (isInteractiveTarget(event.target)) return;
    event.preventDefault();
    if (Math.abs(event.deltaY) < 12) return;
    moveScene(event.deltaY > 0 ? 1 : -1);
  },
  { passive: false }
);

window.addEventListener(
  "touchstart",
  (event) => {
    touchStartY = event.touches[0]?.clientY ?? null;
  },
  { passive: true }
);

window.addEventListener(
  "touchmove",
  (event) => {
    if (touchStartY === null || isInteractiveTarget(event.target)) return;
    const currentY = event.touches[0]?.clientY ?? touchStartY;
    const delta = touchStartY - currentY;
    if (Math.abs(delta) < 46) return;
    event.preventDefault();
    touchStartY = null;
    moveScene(delta > 0 ? 1 : -1);
  },
  { passive: false }
);

window.addEventListener("keydown", (event) => {
  if (["ArrowDown", "PageDown", " "].includes(event.key)) {
    event.preventDefault();
    moveScene(1);
  }
  if (["ArrowUp", "PageUp"].includes(event.key)) {
    event.preventDefault();
    moveScene(-1);
  }
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    const index = scenes.indexOf(target);
    if (index < 0) return;
    event.preventDefault();
    setCurrentScene(index, { direction: index < currentSceneIndex ? "back" : "forward" });
  });
});

function sceneIndexFromHash() {
  const index = scenes.findIndex((scene) => `#${scene.id}` === window.location.hash);
  return index >= 0 ? index : 0;
}

function initializeSceneFromHash() {
  currentSceneIndex = sceneIndexFromHash();
  setCurrentScene(currentSceneIndex, { force: true });
}

prevSceneButton.addEventListener("click", () => moveScene(-1));
nextSceneButton.addEventListener("click", () => moveScene(1));
window.addEventListener("load", initializeSceneFromHash);
window.addEventListener("hashchange", initializeSceneFromHash);
initializeSceneFromHash();

document.querySelectorAll("[data-quiz]").forEach((quiz) => {
  quiz.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-answer]");
    if (!button) return;

    if (button.dataset.answer === "right") {
      quiz.classList.add("is-right");
      if (quiz.dataset.quiz === "start") {
        letterSection.classList.remove("locked");
        letterSection.classList.add("unlocked");
        document.querySelector("#birthdayTicket")?.classList.add("is-stamped");
        quiz.querySelector("[aria-live]")?.replaceChildren("答对了。鸟居打开，车票已经盖好章。");
        window.setTimeout(() => {
          const letterIndex = scenes.indexOf(letterSection);
          if (letterIndex >= 0) {
            setCurrentScene(letterIndex, { direction: "forward" });
          }
        }, 720);
      }
      if (quiz.dataset.quiz === "love") {
        memorySection.classList.remove("locked");
        memorySection.classList.add("unlocked");
        quiz.querySelector("span").textContent = "小巷已开启";
        document.querySelectorAll(".lantern-card").forEach((lantern, index) => {
          window.setTimeout(() => {
            lantern.classList.add("is-ready");
            lantern.animate(
              [
                { transform: "translateY(0.8rem) scale(0.92)", filter: "brightness(0.72)" },
                { transform: "translateY(-0.25rem) scale(1.02)", filter: "brightness(1.06)" },
                { transform: "translateY(0) scale(1)", filter: "brightness(1)" }
              ],
              { duration: 520, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
            );
          }, index * 120);
        });
      }
    } else {
      button.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(-5px)" },
          { transform: "translateX(5px)" },
          { transform: "translateX(0)" }
        ],
        { duration: 220 }
      );
    }
  });
});

document.querySelectorAll(".lantern-card").forEach((lantern) => {
  lantern.addEventListener("click", () => {
    lantern.classList.add("is-lit", "is-read");
    document.querySelectorAll(".lantern-card").forEach((item) => {
      item.classList.toggle("is-selected", item === lantern);
    });

    if (lanternNote) {
      lanternNote.querySelector("h3").textContent = lantern.dataset.lanternTitle;
      lanternNote.querySelector("p:last-child").textContent = lantern.dataset.lanternText;
      lanternNote.classList.remove("is-open");
      void lanternNote.offsetWidth;
      lanternNote.classList.add("is-open");
    }

    const totalLanterns = document.querySelectorAll(".lantern-card").length;
    const litLanterns = document.querySelectorAll(".lantern-card.is-lit").length;
    const alleyProgress = litLanterns / totalLanterns;
    lanternAlley?.style.setProperty("--alley-light", alleyProgress.toFixed(2));
    lanternAlley?.style.setProperty("--alley-glow", (0.12 + alleyProgress * 0.36).toFixed(2));
    lanternAlley?.style.setProperty("--alley-shadow", (0.08 + alleyProgress * 0.24).toFixed(2));
    lanternAlley?.style.setProperty("--alley-floor", (0.16 + alleyProgress * 0.46).toFixed(2));
    lanternAlley?.style.setProperty("--alley-path", (0.24 + alleyProgress * 0.58).toFixed(2));
    lanternAlley?.style.setProperty("--alley-path-shadow", (0.16 + alleyProgress * 0.42).toFixed(2));
    lanternFinale?.classList.toggle("is-shown", litLanterns === totalLanterns);

    lantern.animate(
      [
        { transform: "translateY(0) scale(1)", filter: "brightness(1)" },
        { transform: "translateY(-0.55rem) scale(1.04)", filter: "brightness(1.18)" },
        { transform: "translateY(0) scale(1)", filter: "brightness(1)" }
      ],
      { duration: 520, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
    );
  });
});

function syncMusicControls(isPlaying) {
  document.body.classList.toggle("music-playing", isPlaying);
  musicControls.forEach((control) => {
    control.classList.toggle("is-playing", isPlaying);
    control.setAttribute("aria-label", isPlaying ? "暂停背景音乐" : "播放背景音乐");
  });
  if (musicToggle) {
    musicToggle.textContent = isPlaying ? "暂停流星" : "播放流星";
  }
}

async function toggleMusic() {
  if (!bgm.getAttribute("src")) {
    bgm.setAttribute("src", bgm.dataset.src);
  }

  try {
    if (bgm.paused) {
      bgm.volume = 0.46;
      await bgm.play();
      syncMusicControls(true);
    } else {
      bgm.pause();
      syncMusicControls(false);
    }
  } catch {
    if (musicToggle) {
      musicToggle.textContent = "点一下再播放";
    }
  }
}

musicControls.forEach((control) => {
  control.addEventListener("click", toggleMusic);
});

bgm.addEventListener("pause", () => syncMusicControls(false));
bgm.addEventListener("play", () => syncMusicControls(true));

drawFortune.addEventListener("click", () => {
  const fortune = fortunes[Math.floor(Math.random() * fortunes.length)];
  fortuneTitle.textContent = fortune.title;
  fortuneText.textContent = fortune.text;
  document.querySelector(".fortune-card").animate(
    [
      { transform: "rotate(-1deg) scale(0.98)" },
      { transform: "rotate(1deg) scale(1.02)" },
      { transform: "rotate(0deg) scale(1)" }
    ],
    { duration: 380, easing: "ease-out" }
  );
});

let particles = [];
let animationFrame = null;
let remainingPhotoIndexes = [];
let revealedPhotoCount = 0;
let endingFilmIndex = -1;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(rect.width * dpr);
  canvas.height = Math.floor(rect.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createBurst(x, y, options = {}) {
  const colors = ["#ffd7e8", "#f6a9c9", "#f4be64", "#93d4dc", "#ffffff"];
  const count = options.count || 78;
  const power = options.power || 1;
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.08;
    const speed = (1.2 + Math.random() * 4.2) * power;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 76 + Math.random() * 34,
      age: 0,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 1.5 + Math.random() * 2.4
    });
  }
}

function createPhotoComet(x, y) {
  for (let i = 0; i < 32; i += 1) {
    particles.push({
      x: x + (Math.random() - 0.5) * 18,
      y: y + (Math.random() - 0.5) * 18,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -2.2 - Math.random() * 2.8,
      life: 54 + Math.random() * 28,
      age: 0,
      color: i % 2 ? "#fff1a8" : "#ff9fbd",
      size: 1.2 + Math.random() * 1.8
    });
  }
}

function tick() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  ctx.clearRect(0, 0, width, height);

  particles = particles.filter((particle) => particle.age < particle.life);
  particles.forEach((particle) => {
    particle.age += 1;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.025;
    const alpha = 1 - particle.age / particle.life;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = particle.color;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size || 2.2, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  if (particles.length) {
    animationFrame = requestAnimationFrame(tick);
  } else {
    animationFrame = null;
  }
}

function refillPhotoBag() {
  remainingPhotoIndexes = fireworkPhotos.map((_, index) => index);
}

function nextFireworkPhoto() {
  if (!remainingPhotoIndexes.length) refillPhotoBag();
  const index = remainingPhotoIndexes.shift();
  return { ...fireworkPhotos[index], number: index + 1 };
}

function setFireworkPhoto(photo) {
  revealedPhotoCount += 1;
  const placeholder = `照片 ${String(photo.number).padStart(2, "0")}`;

  fireworkPhotoImage.classList.remove("has-photo");
  fireworkMemoryLine.classList.remove("is-shown");
  fireworkPhotoImage.dataset.placeholder = placeholder;
  fireworkPhotoImage.style.backgroundImage = "";
  fireworkPhotoCaption.textContent = photo.caption;
  fireworkMemoryLine.textContent = photo.memory;
  fireworkPhotoCard.style.setProperty("--photo-spin", `${Math.random() * 360}deg`);
  fireworkPhotoCard.classList.remove("is-revealing");
  void fireworkPhotoCard.offsetWidth;
  fireworkPhotoCard.classList.add("is-revealing");

  const image = new Image();
  image.onload = () => {
    fireworkPhotoImage.style.backgroundImage = `url("${photo.src}")`;
    fireworkPhotoImage.classList.add("has-photo");
    window.setTimeout(() => fireworkMemoryLine.classList.add("is-shown"), 260);
    addPhotoThumb(photo, true);
  };
  image.onerror = () => {
    window.setTimeout(() => fireworkMemoryLine.classList.add("is-shown"), 260);
    addPhotoThumb(photo, false);
  };
  image.src = photo.src;
}

function addPhotoThumb(photo, hasPhoto) {
  const thumb = document.createElement("div");
  const inner = document.createElement("span");
  thumb.className = "firework-photo-thumb";
  thumb.style.setProperty("--thumb-rotate", `${-4 + Math.random() * 8}deg`);
  if (hasPhoto) {
    inner.style.backgroundImage = `url("${photo.src}")`;
  }
  thumb.append(inner);
  fireworkPhotoStrip.prepend(thumb);

  while (fireworkPhotoStrip.children.length > 7) {
    fireworkPhotoStrip.lastElementChild.remove();
  }
}

function nextEndingFilm() {
  endingFilmIndex = (endingFilmIndex + 1) % endingFilms.length;
  return endingFilms[endingFilmIndex];
}

fireworkButton.addEventListener("click", () => {
  resizeCanvas();
  const cardRect = fireworkPhotoCard.getBoundingClientRect();
  const canvasRect = canvas.getBoundingClientRect();
  const x = cardRect.left + cardRect.width / 2 - canvasRect.left;
  const y = cardRect.top + cardRect.height * 0.38 - canvasRect.top;
  const photo = nextFireworkPhoto();
  const nextCount = revealedPhotoCount + 1;

  createPhotoComet(x, canvas.clientHeight * 0.78);
  createBurst(x, y, { count: 108, power: 1.12 });
  setFireworkPhoto(photo);
  finalWish.textContent =
    nextCount === 1
      ? "第一朵照片烟火，送给昏昏宝。"
      : `第 ${nextCount} 朵照片烟火，也还是想送给你。`;
  if (!animationFrame) tick();
});

endingButton.addEventListener("click", () => {
  const film = nextEndingFilm();
  document.body.classList.remove("ending-ritual");
  endingCard.classList.remove("is-shown");
  endingStatus.textContent = "放映机启动中。请等绣球花慢慢亮起来。";
  endingImage.src = film.src;
  endingImage.alt = film.alt;
  endingCaption.textContent = film.caption;
  void endingCard.offsetWidth;
  document.body.classList.add("ending-ritual");
  endingButton.disabled = true;

  window.setTimeout(() => {
    endingCard.classList.add("is-shown");
    endingStatus.textContent =
      endingFilms.length > 1
        ? `今晚的第 ${endingFilmIndex + 1} 张胶片，送给昏昏宝。`
        : "今晚的最后一帧，送给昏昏宝。";
    endingButton.textContent = "再放映一次";
    endingButton.disabled = false;
  }, 720);
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
