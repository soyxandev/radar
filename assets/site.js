(function () {
  var tg = window.Telegram && window.Telegram.WebApp;
  function init() {
    tg = window.Telegram && window.Telegram.WebApp;
    if (!tg) return;
    tg.ready();
    tg.expand();
    try { tg.setHeaderColor('#F3F0FF'); tg.setBackgroundColor('#F3F0FF'); } catch (e) {}
  }
  window.addEventListener('load', init);

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[target="_blank"]');
    if (link && tg && tg.initData && tg.openLink) {
      event.preventDefault();
      tg.openLink(link.href);
      return;
    }
    var copy = event.target.closest('[data-copy]');
    if (copy) {
      var text = copy.getAttribute('data-copy');
      var done = function () {
        var label = copy.textContent;
        copy.textContent = 'Copiado';
        setTimeout(function () { copy.textContent = label; }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done);
      return;
    }
    var video = event.target.closest('[data-video]');
    if (video) {
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(video.getAttribute('data-video')) + '?autoplay=1&rel=0';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture';
      frame.allowFullscreen = true;
      frame.title = 'Vídeo recomendado';
      video.replaceChildren(frame);
      video.removeAttribute('data-video');
    }
  });
})();
