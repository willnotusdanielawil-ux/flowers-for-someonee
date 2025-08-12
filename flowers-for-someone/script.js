const flowerCards = document.querySelectorAll('.flower-card');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const resultSection = document.querySelector('.result');
const resultText = document.getElementById('result-text');

let selectedFlower = null;

flowerCards.forEach(card => {
  card.addEventListener('click', () => {
    flowerCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    selectedFlower = card.getAttribute('data-name');
  });
});

sendBtn.addEventListener('click', () => {
  const message = messageInput.value.trim();

  if (!selectedFlower) {
    alert('Silakan pilih bunga terlebih dahulu!');
    return;
  }

  if (!message) {
    alert('Tolong tulis pesanmu!');
    return;
  }

  resultText.textContent = `Kamu mengirim bunga "${selectedFlower}" dengan pesan: "${message}" 💐`;
  resultSection.style.display = 'block';
});
