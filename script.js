// Filter functionality
const buttons = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.video-card');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');
    cards.forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Lightbox functionality
const lightbox = document.getElementById('lightbox');
const lightboxVideo = document.getElementById('lightbox-video');
const closeBtn = document.querySelector('.close');

document.querySelectorAll('.video-card video').forEach(video => {
  video.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxVideo.src = video.src;
    lightboxVideo.play();
  });
});

closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
  lightboxVideo.pause();
  lightboxVideo.src = '';
});
