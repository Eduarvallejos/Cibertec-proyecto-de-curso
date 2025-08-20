

  document.querySelectorAll('.item-card').forEach(card => {
    const mainImg = card.querySelector('.card img');
    const thumbnails = card.querySelectorAll('.images img');

    thumbnails.forEach(thumbnail => {
      thumbnail.addEventListener('mouseenter', () => {
        mainImg.src = thumbnail.src;
      });
    });
  });