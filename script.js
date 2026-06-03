document.getElementById('contact-form').addEventListener('submit', function(event) {
  event.preventDefault();
  this.style.display = 'none';
  document.getElementById('success-message').style.display = 'block';
});