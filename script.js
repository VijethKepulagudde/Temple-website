function openService(serviceName) {
  const modal = document.getElementById("serviceModal");
  const title = document.getElementById("serviceTitle");
  const subOptions = document.getElementById("subOptions");
  modal.style.display = "block";
  title.innerText = serviceName;

  if (serviceName === "Daily Pooja") {
    subOptions.innerHTML = `
      <button onclick="makePayment('Kartika Pooja', 50)">Kartika Pooja - $50</button><br><br>
      <button onclick="makePayment('Nithya Pooje', 500)">Nithya Pooje - $500</button><br><br>
      <button onclick="makePayment('Deeparadane', 50)">Deeparadane - $50</button><br><br>
      <button onclick="makePayment('Mangalarathi', 10)">Mangalarathi - $10</button>
    `;
  } else {
    subOptions.innerHTML = `<p>Booking available soon for ${serviceName}</p>`;
  }
}

function closeModal() {
  document.getElementById("serviceModal").style.display = "none";
}

function makePayment(service, amount) {
  document.getElementById("serviceModal").style.display = "none";
  const payModal = document.getElementById("paymentModal");
  const payText = document.getElementById("paymentText");
  payText.innerHTML = `You selected <strong>${service}</strong> — Please pay <strong>$${amount}</strong> by scanning the UPI QR below.`;
  payModal.style.display = "block";
}

function closePayment() {
  document.getElementById("paymentModal").style.display = "none";
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById("serviceModal");
  const payModal = document.getElementById("paymentModal");
  if (event.target == modal) modal.style.display = "none";
  if (event.target == payModal) payModal.style.display = "none";
};
