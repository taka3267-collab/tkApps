const viewer = document.querySelector('#viewer');
let trigger;
document.querySelectorAll('[data-shot]').forEach(button => button.addEventListener('click', () => {
 trigger = button;
 const image = viewer.querySelector('img');
 image.src = button.dataset.shot;
 image.alt = button.querySelector('img').alt;
 viewer.showModal();
}));
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => trigger?.focus());
