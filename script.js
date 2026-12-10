const borang = document.getElementById("borang");
const input = document.getElementById("tugasan");
const senarai = document.getElementById("senarai");

borang.addEventListener("submit", (e) => {
  e.preventDefault();
  const li = document.createElement("li");
  li.textContent = input.value;   // pepijat: tugasan kosong pun ditambah
  senarai.appendChild(li);
  input.value = "";
});
