'use strict';

// Coordinates are relative to each image. All cameras share a single Blender scene.
const views = {
  cutaway:  { size: [2304,2039], pins: [[41.5,38.3],[34,71],[54.3,60.5],[79.8,52]] },
  overhead: { size: [2304,2304], pins: [[45.8,34.9],[19.9,72.8],[45.8,71.4],[82.7,77.1]] },
  plan:     { size: [1320,1460], pins: [[30,38.2],[16.4,77],[43.8,77],[71.5,77]] },
  entrance: { size: [1584,1200], pins: [] }
};
const drawing = document.querySelector('.drawing');
const modelImage = drawing.querySelector('img');
const markers = drawing.querySelector('.room-markers');
const fullView = document.querySelector('.full-view');
const viewLinks = Array.from(document.querySelectorAll('.views a'));
const rooms = Array.from(document.querySelectorAll('.tour-rooms details'));
const pins = rooms.map((room, index) => {
  const summary = room.querySelector('summary');
  const pin = document.createElement('button');
  pin.type = 'button';
  pin.textContent = summary.querySelector('span').textContent;
  pin.title = summary.textContent.trim();
  pin.setAttribute('aria-label', pin.title);
  pin.setAttribute('aria-controls', room.id);
  pin.addEventListener('click', () => {
    rooms.forEach((item) => { item.open = item === room; });
    updateRooms();
    const rect = room.getBoundingClientRect();
    const top = matchMedia('(max-width:600px)').matches ? 0 : 105;
    if (rect.bottom > window.innerHeight || rect.top < top) room.scrollIntoView({block:'nearest'});
  });
  room.addEventListener('toggle', updateRooms);
  markers.append(pin);
  return pin;
});

function updateRooms() {
  rooms.forEach((room, i) => pins[i].setAttribute('aria-pressed', String(room.open)));
}
function displayView(link) {
  const key = link.dataset.view;
  const view = views[key];
  viewLinks.forEach((item) => item.setAttribute('aria-pressed', String(item === link)));
  drawing.dataset.view = key;
  [modelImage.width, modelImage.height] = view.size;
  modelImage.src = link.href;
  modelImage.alt = link.dataset.alt;
  fullView.href = link.href;
  const name = 'Open full-size ' + link.textContent.toLowerCase() + ' in a new tab';
  fullView.title = name;
  fullView.setAttribute('aria-label', name);
  markers.hidden = view.pins.length === 0;
  view.pins.forEach(([x, y], i) => {
    pins[i].style.left = x + '%';
    pins[i].style.top = y + '%';
  });
}
viewLinks.forEach((link) => {
  link.setAttribute('role','button');
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    displayView(link);
  });
  link.addEventListener('keydown', (event) => {
    if (event.key === ' ') {
      event.preventDefault();
      displayView(link);
    }
  });
});
displayView(viewLinks[0]);
updateRooms();
