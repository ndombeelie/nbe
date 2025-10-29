document.querySelectorAll('.order-btn, .btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    window.open('https://wa.me/+243820555042?text=Je souhaite commander ce service', '_blank');
  });

});
