const ratingState = document.getElementById('rating-state');
const thankYouState = document.getElementById('thank-you-state');
const submitBtn = document.getElementById('submit-btn');
const rateBtns = document.querySelectorAll('.rate-btn');
const selectedRatingText = document.getElementById('selected-rating');

let ratingValue = 0;

rateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        ratingValue = btn.textContent;
    });
});

submitBtn.addEventListener('click', () => {
    if (ratingValue > 0) {
        selectedRatingText.textContent = ratingValue;
        ratingState.classList.add('hidden');
        thankYouState.classList.remove('hidden');
    } else {
        alert("Please select a rating before submitting!");
    }
});