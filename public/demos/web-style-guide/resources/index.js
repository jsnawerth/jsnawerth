const themeButtons = [
  document.getElementById("btn1"),
  document.getElementById("btn2"),
];
const formatButtons = [...document.querySelectorAll(".btn-color")];
const formatValues = ["hex", "rgb", "hsl"];

function setTheme(isDark) {
  document.body.classList.toggle("dark-theme", isDark);
  themeButtons[0].hidden = isDark;
  themeButtons[1].hidden = !isDark;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content",
    isDark ? "#171b1d" : "#f5f7f8",
  );
}

function setFormat(format) {
  document.body.classList.remove("show-rgb", "show-hsl");
  if (format !== "hex") {
    document.body.classList.add(`show-${format}`);
  }

  formatButtons.forEach((button) => {
    const isActive = button.id === format;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

themeButtons[0].addEventListener("click", () => setTheme(true));
themeButtons[1].addEventListener("click", () => setTheme(false));
formatButtons.forEach((button) => {
  if (formatValues.includes(button.id)) {
    button.addEventListener("click", () => setFormat(button.id));
  }
});
