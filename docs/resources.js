'use strict';

// Keep the original photo links usable when native modal dialogs are unavailable.
const viewer = document.getElementById('photo-viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const viewerTitle = viewer.querySelector('h2');
  const viewerImage = viewer.querySelector('img');
  const caption = viewer.querySelector('p');
  const [previous, next] = viewer.querySelectorAll('.photo-controls button');
  let photos = [];
  let index = 0;

  function showPhoto(position) {
    index = (position + photos.length) % photos.length;
    const photo = photos[index];
    viewerImage.alt = photo.querySelector('img')?.alt || photo.dataset.caption || photo.textContent;
    viewerImage.src = photo.href;
    caption.textContent = `${index + 1} / ${photos.length} · ${photo.dataset.caption || photo.textContent}`;
  }

  document.querySelectorAll('.facility-photos').forEach((gallery) => {
    const links = Array.from(gallery.querySelectorAll('a'));
    const cover = links[0];
    const title = gallery.closest('article').querySelector('h3').textContent;
    const badge = document.getElementById('photo-badge').content.cloneNode(true);
    badge.querySelector('.photo-badge span').textContent = `${links.length} photos`;
    if (cover.querySelector('img')) cover.append(badge);
    else cover.replaceChildren(badge);
    cover.setAttribute('aria-haspopup', 'dialog');
    cover.setAttribute('aria-label', `View ${links.length} photos of ${title}`);
    links.slice(1).forEach((link) => { link.hidden = true; });
    cover.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      viewerTitle.textContent = title;
      photos = links;
      showPhoto(0);
      viewer.showModal();
    });
  });

  previous.addEventListener('click', () => showPhoto(index - 1));
  next.addEventListener('click', () => showPhoto(index + 1));
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showPhoto(index - 1);
    if (event.key === 'ArrowRight') showPhoto(index + 1);
  });
  const plan = document.getElementById('home-plan');
  const planLink = document.querySelector('.plan-link');
  planLink.setAttribute('aria-haspopup', 'dialog');
  planLink.setAttribute('aria-controls', plan.id);
  planLink.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    plan.showModal();
  });

  [viewer, plan].forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
}
