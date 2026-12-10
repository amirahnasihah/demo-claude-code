const borang = document.getElementById("borang");
const input = document.getElementById("tugasan");
const senarai = document.getElementById("senarai");

borang.addEventListener("submit", (e) => {
  e.preventDefault();
  const teks = input.value.trim();
  if (!teks) return;              // abaikan tugasan kosong
  const li = document.createElement("li");
  li.textContent = teks;
  senarai.appendChild(li);
  input.value = "";
});
