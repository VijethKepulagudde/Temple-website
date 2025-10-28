const modal = document.getElementById('serviceModal');
const title = document.getElementById('serviceTitle');
const subOptions = document.getElementById('subOptions');

function openService(serviceName) {
  modal.style.display = 'flex';
  title.textContent = serviceName;

  // Clear previous options
  subOptions.innerHTML = '';

  // Show different options depending on service
  if (serviceName === 'Daily Pooja') {
    subOptions.innerHTML = `
      <div class="sub-option">
        <h3>🪔 Kartika Pooja</h3>
        <p>Special pooja performed during Kartika month.</p>
        <button onclick="bookPooja('Kartika Pooja')">Select</button>
      </div>
      <div class="sub-option">
        <h3>🌼 Nithya Pooje</h3>
        <p>Daily pooja with blessings of Lord Subramanya.</p>
        <button onclick="bookPooja('Nithya Pooje')">Select</button>
      </div>
    `;
  } else {
    subOptions.innerHTML = `
      <p>No additional options available for ${serviceName}.</p>
      <button onclick="bookPooja('${serviceName}')">Continue</button>
    `;
  }
}

function closeModal() {
  modal.style.display = 'none';
}

function bookPooja(poojaType) {
  alert(`🙏 You selected: ${poojaType}\nOur team will contact you soon for booking.`);
  closeModal();
}

// Close modal when clicking outside
window.onclick = (e) => {
  if (e.target === modal) closeModal();
};
