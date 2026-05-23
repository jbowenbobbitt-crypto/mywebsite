const button = document.getElementById("button");
const messageEl = document.getElementById("dragon-message");

const roars = [
  "The dragon stirs… your website works!",
  "Flames rise — the realm acknowledges you.",
  "A mighty roar echoes through the lair. All systems operational.",
  "Scales shimmer. The hoard is secure. You are worthy.",
];

button.addEventListener("click", () => {
  document.body.classList.add("fire-active");
  setTimeout(() => document.body.classList.remove("fire-active"), 600);

  const roar = roars[Math.floor(Math.random() * roars.length)];
  messageEl.textContent = roar;
  messageEl.hidden = false;
});
