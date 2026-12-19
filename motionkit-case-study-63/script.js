/* ==========================================================================
   MotionKit — Case Study No. 63
   JavaScript is intentionally restricted to toggling state classes only.
   All visual motion is authored in CSS (styles.css).
   ========================================================================== */

const stage = document.getElementById("stage");
const form = document.getElementById("registration-form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("college-email");
const validationNote = document.getElementById("validation-note");
const successMessage = document.getElementById("success-message");
const resetBtn = document.getElementById("reset-btn");

const btnSkeleton = document.getElementById("btn-skeleton");
const btnReplay = document.getElementById("btn-replay");
const btnSuccess = document.getElementById("btn-success");
const btnReduced = document.getElementById("btn-reduced");

function setActiveStateButton(activeButton) {
  [btnSkeleton, btnReplay, btnSuccess].forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn === activeButton));
  });
}

function showSkeletonState() {
  stage.classList.add("is-loading");
  stage.classList.remove("is-ready");
  successMessage.classList.remove("is-visible");
  validationNote.classList.remove("is-shown");
  setActiveStateButton(btnSkeleton);
}

function showFormState() {
  stage.classList.remove("is-loading");
  stage.classList.remove("is-ready");
  successMessage.classList.remove("is-visible");
  validationNote.classList.remove("is-shown");
  // Force reflow so the CSS keyframe entrance replays cleanly when toggled
  void stage.offsetWidth;
  stage.classList.add("is-ready");
  setActiveStateButton(btnReplay);
}

function showSuccessState() {
  stage.classList.remove("is-loading");
  stage.classList.remove("is-ready");
  validationNote.classList.remove("is-shown");
  successMessage.classList.add("is-visible");
  setActiveStateButton(btnSuccess);
}

function syncReducedMotionButton(isReduced) {
  btnReduced.setAttribute("aria-pressed", String(isReduced));
  btnReduced.textContent = isReduced ? "Reduced motion: On" : "Reduced motion: Off";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const hasName = fullNameInput.value.trim().length > 0;
  const hasValidEmail = emailInput.value.trim().length > 0 && emailInput.checkValidity();

  if (!hasName || !hasValidEmail) {
    validationNote.classList.add("is-shown");
    return;
  }

  showSuccessState();
});

resetBtn.addEventListener("click", () => {
  form.reset();
  showFormState();
});

btnSkeleton.addEventListener("click", showSkeletonState);
btnReplay.addEventListener("click", showFormState);
btnSuccess.addEventListener("click", showSuccessState);

btnReduced.addEventListener("click", () => {
  const isReduced = document.body.classList.toggle("reduce-motion");
  syncReducedMotionButton(isReduced);
});

const systemReducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
if (systemReducedQuery.matches) {
  document.body.classList.add("reduce-motion");
  syncReducedMotionButton(true);
}
