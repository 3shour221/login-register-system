import {
  AuthError,
  MissingIdentityError,
  getUser,
  handleAuthCallback,
  login,
  logout,
  signup,
} from "@netlify/identity";
import "../style.css";

const views = {
  loading: document.querySelector("#loading-view"),
  login: document.querySelector("#login-view"),
  register: document.querySelector("#register-view"),
  dashboard: document.querySelector("#dashboard-view"),
};

const notice = document.querySelector("#notice");
const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");
const logoutButton = document.querySelector("#logout-button");

function showView(name) {
  Object.entries(views).forEach(([viewName, element]) => {
    element.hidden = viewName !== name;
  });
  clearNotice();
}

function showNotice(message, type = "error") {
  notice.textContent = message;
  notice.className = `notice notice-${type}`;
  notice.hidden = false;
}

function clearNotice() {
  notice.hidden = true;
  notice.textContent = "";
}

function setSubmitting(form, isSubmitting) {
  const button = form.querySelector("button[type='submit']");
  form.querySelectorAll("input, button").forEach((control) => {
    control.disabled = isSubmitting;
  });
  button.classList.toggle("is-loading", isSubmitting);
}

function showDashboard(user) {
  const name = user.name || user.email?.split("@")[0] || "صديقنا";
  document.querySelector("#user-name").textContent = name;
  document.querySelector("#user-email").textContent = user.email || "غير متاح";
  document.querySelector("#avatar-letter").textContent = name.trim().charAt(0).toUpperCase();
  showView("dashboard");
}

function getArabicError(error, fallback) {
  if (error instanceof MissingIdentityError) {
    return "خدمة تسجيل الدخول غير مفعّلة بعد. افتح الموقع من خلال Netlify أو netlify dev.";
  }
  if (error instanceof AuthError) {
    if (error.status === 401) return "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
    if (error.status === 403) return "إنشاء الحسابات غير متاح حاليًا.";
    if (error.status === 422) return "راجع البريد الإلكتروني وكلمة المرور ثم حاول مرة أخرى.";
    if (error.status === 404) return "لم يتم العثور على هذا الحساب.";
    return error.message || fallback;
  }
  return fallback;
}

document.querySelectorAll("[data-show]").forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.show));
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearNotice();
  if (!loginForm.reportValidity()) return;

  const data = new FormData(loginForm);
  setSubmitting(loginForm, true);
  try {
    const user = await login(data.get("email").trim(), data.get("password"));
    loginForm.reset();
    showDashboard(user);
  } catch (error) {
    showNotice(getArabicError(error, "تعذّر تسجيل الدخول. حاول مرة أخرى."));
  } finally {
    setSubmitting(loginForm, false);
  }
});

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearNotice();
  if (!registerForm.reportValidity()) return;

  const data = new FormData(registerForm);
  const password = data.get("password");
  if (password !== data.get("confirmPassword")) {
    showNotice("كلمتا المرور غير متطابقتين.");
    return;
  }

  setSubmitting(registerForm, true);
  try {
    const user = await signup(data.get("email").trim(), password, {
      full_name: data.get("name").trim(),
    });
    registerForm.reset();
    if (user.confirmedAt) {
      showDashboard(user);
      showNotice("تم إنشاء الحساب وتسجيل الدخول بنجاح.", "success");
    } else {
      showView("login");
      showNotice("تم إنشاء الحساب. راجع بريدك الإلكتروني لتأكيده قبل تسجيل الدخول.", "success");
    }
  } catch (error) {
    showNotice(getArabicError(error, "تعذّر إنشاء الحساب. حاول مرة أخرى."));
  } finally {
    setSubmitting(registerForm, false);
  }
});

logoutButton.addEventListener("click", async () => {
  logoutButton.disabled = true;
  try {
    await logout();
    showView("login");
    showNotice("تم تسجيل الخروج.", "success");
  } catch (error) {
    showNotice(getArabicError(error, "تعذّر تسجيل الخروج. حاول مرة أخرى."));
  } finally {
    logoutButton.disabled = false;
  }
});

async function initialize() {
  let callbackResult = null;
  try {
    callbackResult = await handleAuthCallback();
  } catch (error) {
    showView("login");
    showNotice(getArabicError(error, "تعذّر إكمال عملية تأكيد الحساب."));
    return;
  }

  const currentUser = callbackResult?.user || (await getUser());
  if (currentUser) {
    showDashboard(currentUser);
    if (callbackResult?.type === "confirmation") {
      showNotice("تم تأكيد البريد الإلكتروني وتسجيل الدخول بنجاح.", "success");
    }
    return;
  }
  showView("login");
}

initialize();
