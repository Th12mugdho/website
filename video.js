// Project videos: nothing loads from YouTube until someone presses play.
// Shared by index.html and payra.html; without JavaScript the link opens YouTube.
document.querySelectorAll('a[data-yt]').forEach(link => {
  link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (link.hasAttribute('data-yt-short')) { openShort(link); return; }   // vertical video: play it big in a pop-up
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

// Vertical YouTube Shorts are too narrow to play inside the card, so they open in a dialog.
function openShort(link) {
  const dlg = document.createElement('dialog');
  dlg.className = 'yt-dialog';
  dlg.setAttribute('aria-label', link.dataset.ytTitle);
  const frame = document.createElement('iframe');
  frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.yt}?autoplay=1&rel=0`;
  frame.title = link.dataset.ytTitle;
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'yt-close';
  close.setAttribute('aria-label', 'Close video');
  close.textContent = '✕';
  close.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });   // click outside the video
  dlg.addEventListener('close', () => { dlg.remove(); link.focus(); });         // stops playback too
  dlg.append(frame, close);
  document.body.append(dlg);
  dlg.showModal();
  close.focus();
}
