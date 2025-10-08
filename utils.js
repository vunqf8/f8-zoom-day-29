function renderStars(rating) {
  const ratingMark = Math.round(rating * 2) / 2;

  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (ratingMark >= i) {
      stars += '<i class="fa-solid fa-star"></i>';
    } else if (ratingMark >= i - 0.5) {
      stars += ' <i class="fa-regular fa-star-half-stroke"></i>';
    } else {
      stars += '<i class="fa-regular fa-star"></i>';
    }
  }
  return stars;
}

function originalPrice(price, discount) {
  const discountPrice = price * (1 - discount / 100);
  return Math.round(discountPrice * 100) / 100;
}
