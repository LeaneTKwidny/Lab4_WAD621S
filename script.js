const form = document.getElementById("regForm");
const cards = document.getElementById("cards");
const tbody = document.querySelector("#summary tbody");
const live = document.getElementById("live");

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

form.addEventListener("submit", function(e) {
  e.preventDefault();
  
  // Get values
  const data = {
    first: form.first.value.trim(),
    last: form.last.value.trim(),
    email: form.email.value.trim(),
    prog: form.prog.value.trim(),
    year: form.year.value,
    interests: form.interests.value.split(",").map(i => i.trim()),
    photo: form.photo.value.trim()
  };

  // Validation
  let valid = true;
  if (!data.first) { document.getElementById("err-first").textContent = "Required"; valid = false; }
  else document.getElementById("err-first").textContent = "";
  if (!data.last) { document.getElementById("err-last").textContent = "Required"; valid = false; }
  else document.getElementById("err-last").textContent = "";
  if (!validateEmail(data.email)) { document.getElementById("err-email").textContent = "Invalid email"; valid = false; }
  else document.getElementById("err-email").textContent = "";
  if (!data.prog) { document.getElementById("err-prog").textContent = "Required"; valid = false; }
  else document.getElementById("err-prog").textContent = "";

  if (!valid) {
    live.textContent = "Fix errors before submitting.";
    return;
  }

  // Create profile card
  const card = document.createElement("div");
  card.className = "card-person";
  card.innerHTML = `
    <img src="${data.photo || "https://placehold.co/80"}" alt="">
    <div>
      <h3>${data.first} ${data.last}</h3>
      <p><span class="badge">${data.prog}</span>
      <span class="badge">Year ${data.year}</span></p>
      <p>${data.interests.join(", ")}</p>
      <button class="remove">Remove</button>
    </div>`;
  cards.prepend(card);

  // Create table row
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${data.first} ${data.last}</td>
    <td>${data.prog}</td>
    <td>${data.year}</td>
    <td>${data.interests.join(", ")}</td>
    <td><button class="remove">Remove</button></td>`;
  tbody.prepend(tr);

  // Remove action
  tr.querySelector(".remove").addEventListener("click", () => { tr.remove(); card.remove(); });
  card.querySelector(".remove").addEventListener("click", () => { tr.remove(); card.remove(); });

  form.reset();
  live.textContent = "Student added successfully.";
});
