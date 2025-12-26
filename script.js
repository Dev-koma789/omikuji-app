const button = document.getElementById("myButton");
const omikujiResult = document.querySelector(".omikuji-result");
const omikuji = ["大吉", "中吉", "小吉", "吉", "末吉", "凶", "大凶"];

button.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * omikuji.length);
  const result = omikuji[randomIndex];
  omikujiResult.textContent = result;
});
