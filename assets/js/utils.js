
window.ARTIK = window.ARTIK || {};

window.ARTIK.formatDate = function(date) {
  return new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
};

window.ARTIK.formatNumber = function(number) {
  return new Intl.NumberFormat('fa-IR').format(number);
};

window.ARTIK.showMessage = function(element, message, type = 'success') {
  if (!element) return;

  element.textContent = message;
  element.dataset.type = type;
  element.hidden = false;
};

window.ARTIK.escapeHTML = function(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[char]);
};
