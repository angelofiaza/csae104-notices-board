/* ---------- Splash (2 seconds from page start) ---------- */
const splash = document.querySelector("#splash");
const SPLASH_MS = 2000;

setTimeout(() => {
  splash.classList.add("fade");
  setTimeout(() => splash.remove(), 600);
}, Math.max(0, SPLASH_MS - performance.now()));

/* ---------- Elements ---------- */
const account = document.querySelector("#account");
const loginBox = document.querySelector("#login");
const registerBox = document.querySelector("#register");
const regForm = document.querySelector("#regForm");
const regMsg = document.querySelector("#regMsg");
const logForm = document.querySelector("#logForm");
const logMsg = document.querySelector("#logMsg");
const hello = document.querySelector("#welcomeText");
const openLogin = document.querySelector("#openLogin");
const logoutBtn = document.querySelector("#logout");
const loginPrompt = document.querySelector("#loginPrompt");
const postForm = document.querySelector("#postForm");

/* ---------- Storage helpers ---------- */
const getUsers = () => {
  try {
    const users = JSON.parse(localStorage.getItem("users"));
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
};

const getSession = () => {
  try {
    return localStorage.getItem("session");
  } catch {
    return null;
  }
};

const setSession = (email) => {
  try {
    if (email) localStorage.setItem("session", email);
    else localStorage.removeItem("session");
  } catch {}
};

/* ---------- Page state ---------- */
const render = () => {
  const user = getUsers().find((u) => u.email === getSession());
  const loggedIn = Boolean(user);

  hello.textContent = loggedIn ? `Welcome, ${user.name}!` : "";
  openLogin.classList.toggle("hidden", loggedIn);
  logoutBtn.classList.toggle("hidden", !loggedIn);
  loginPrompt.classList.toggle("hidden", loggedIn);
  postForm.classList.toggle("hidden", !loggedIn);

  if (loggedIn) {
    account.classList.add("hidden");
    postForm.elements.email.value = user.email;
  }
};

const showAccount = (which) => {
  regMsg.textContent = "";
  logMsg.textContent = "";
  account.classList.remove("hidden");
  loginBox.classList.toggle("hidden", which !== "login");
  registerBox.classList.toggle("hidden", which !== "register");
};

/* ---------- Clicks ---------- */
document.addEventListener("click", (e) => {
  const el = e.target.closest(
    "#openLogin, #promptLogin, #toLogin, #toRegister, #logout, .closeAccount"
  );
  if (!el) return;
  e.preventDefault();

  if (el.id === "toRegister") showAccount("register");
  else if (el.id === "logout") {
    setSession(null);
    postForm.reset();
    render();
  } else if (el.classList.contains("closeAccount")) {
    account.classList.add("hidden");
  } else showAccount("login"); // openLogin, promptLogin, toLogin
});

// Close the overlay by clicking the dark backdrop or pressing Escape
account.addEventListener("click", (e) => {
  if (e.target === account) account.classList.add("hidden");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") account.classList.add("hidden");
});

/* ---------- Register ---------- */
regForm.addEventListener("submit", (e) => {
  e.preventDefault();
  regMsg.textContent = "";
  const f = regForm.elements;
  try {
    if (f.password.value.length < 8)
      throw new Error("Password too short");
    if (f.password.value !== f.confirm.value)
      throw new Error("Passwords do not match");

    const email = f.email.value.trim().toLowerCase();
    if (getUsers().some((u) => u.email === email))
      throw new Error("Email already used");

    const users = [
      ...getUsers(),
      { name: f.name.value.trim(), email, password: f.password.value },
    ];
    localStorage.setItem("users", JSON.stringify(users));
    regForm.reset();
    showAccount("login");
  } catch (error) {
    regMsg.textContent = error.message;
  }
});

/* ---------- Login ---------- */
logForm.addEventListener("submit", (e) => {
  e.preventDefault();
  logMsg.textContent = "";
  const f = logForm.elements;
  const mail = f.email.value.trim().toLowerCase();
  const user = getUsers().find((u) => u.email === mail);

  if (user?.password === f.password.value) {
    setSession(user.email);
    logForm.reset();
    render();
  } else {
    logMsg.textContent = "Wrong email or password";
  }
});

/* ---------- Theme ---------- */
const root = document.documentElement;
const toggle = document.querySelector("#themeToggle");

const setTheme = (name) => {
  root.dataset.theme = name;
  toggle.textContent = name === "dark" ? "Light" : "Dark";
  try {
    localStorage.setItem("theme", name);
  } catch {}
};

let saved = null;
try {
  saved = localStorage.getItem("theme");
} catch {}
if (saved !== "dark" && saved !== "light") saved = null;

const systemDark = matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(saved ?? (systemDark ? "dark" : "light"));

toggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

render();