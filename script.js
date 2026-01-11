// Play button interaction
const playButtons = document.querySelectorAll('.play-btn');

playButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    alert("Playing song! 🎶");
  });
});
