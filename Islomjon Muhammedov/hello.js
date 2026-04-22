const tourCards = document.querySelector('.tour-cards');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

nextBtn.addEventListener('click', () => {
  tourCards.scrollBy({ left: 300, behavior: 'smooth' }); // O'ngga 300px suradi
});

prevBtn.addEventListener('click', () => {
  tourCards.scrollBy({ left: -300, behavior: 'smooth' }); // Chapga 300px suradi
});