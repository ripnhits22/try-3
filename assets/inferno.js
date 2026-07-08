document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.embers').forEach(function (holder) {
    if (holder.dataset.loaded === 'true') return;
    holder.dataset.loaded = 'true';
    var count = parseInt(holder.dataset.embers || '45', 10);
    for (var i = 0; i < count; i++) {
      var ember = document.createElement('span');
      ember.style.left = Math.random() * 100 + '%';
      ember.style.animationDuration = (5 + Math.random() * 9) + 's';
      ember.style.animationDelay = (Math.random() * 7) + 's';
      ember.style.transform = 'scale(' + (0.6 + Math.random() * 1.8) + ')';
      holder.appendChild(ember);
    }
  });
});
