window.onload = function () {
  const name = prompt("Masukkan nama kamu:");
  if (name) {
    document.getElementById("welcome").innerText = `Hi ${name}, Welcome To Website`;
  }
};

const form = document.getElementById("message-form");
const output = document.getElementById("form-output");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const dob = document.getElementById("dob").value;
  const gender = document.querySelector('input[name="gender"]:checked');
  const message = document.getElementById("message-text").value;

  if (!name || !dob || !gender || !message) {
    alert("Semua field harus diisi!");
    return;
  }

  const currentTime = new Date().toString();
  const result = `
    <strong>Current time:</strong> ${currentTime}<br>
    <strong>Nama:</strong> ${name}<br>
    <strong>Tanggal Lahir:</strong> ${dob}<br>
    <strong>Jenis Kelamin:</strong> ${gender.value}<br>
    <strong>Pesan:</strong> ${message}
  `;

  output.innerHTML = result;
});