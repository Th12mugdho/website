// Project videos: nothing loads from YouTube until someone presses play.
// Shared by index.html and payra.html; without JavaScript the link opens YouTube.
document.querySelectorAll('a[data-yt]').forEach(link => {
  link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const img = link.querySelector('img');
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.yt}?autoplay=1&rel=0`;
    frame.title = link.dataset.ytTitle;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.className = 'pf-frame';
    frame.style.aspectRatio = `${img.clientWidth} / ${img.clientHeight}`;   // same size as the poster, so nothing jumps
    link.replaceWith(frame);
    frame.focus();
  });
});
