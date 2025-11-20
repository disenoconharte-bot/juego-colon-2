const animals = [
    {type: 'perro', emoji: '🐕', label: 'Perro'},
    {type: 'gato', emoji: '🐱', label: 'Gato'},
    {type: 'pajaro', emoji: '🐦', label: 'Pájaro'},
    {type: 'pez', emoji: '🐟', label: 'Pez'}
];
let placedCount = 0;
const totalAnimals = animals.length;

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createDraggable(animal) {
    const div = document.createElement('div');
    div.className = 'draggable';
    div.draggable = true;
    div.id = `item-${animal.type}`;
    div.dataset.type = animal.type;
    div.innerHTML = animal.emoji;
    div.setAttribute('aria-label', `Arrastra el ${animal.label}`);
    div.setAttribute('role', 'button');
    div.setAttribute('tabindex', '0');
    div.addEventListener('dragstart', dragStart);
    return div;
}

function createDropzone(animal) {
    const zone = document.createElement('div');
    zone.className = 'dropzone';
    zone.dataset.accept = animal.type;
    zone.innerHTML = `
        <div class="zone-label">Casa del ${animal.label}</div>
        <div class="zone-icon">${animal.emoji}</div>
    `;
    zone.setAttribute('aria-label', `Casa del ${animal.label}`);
    zone.addEventListener('dragover', dragOver);
    zone.addEventListener('dragleave', dragLeave);
    zone.addEventListener('drop', handleDrop);
    return zone;
}

function initGame() {
    const shuffledAnimals = shuffle([...animals]);
    const items = document.getElementById('items');
    const zones = document.getElementById('zones');
    items.innerHTML = '';
    zones.innerHTML = '';

    shuffledAnimals.forEach(animal => {
        items.appendChild(createDraggable(animal));
    });

    animals.forEach(animal => {
        zones.appendChild(createDropzone(animal));
    });

    placedCount = 0;
    document.getElementById('message').textContent = '¡Arrastra los animales a su casa!';
}

function dragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.id);
    e.dataTransfer.effectAllowed = 'move';
}

function dragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    e.currentTarget.classList.add('dragover');
}

function dragLeave(e) {
    e.currentTarget.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    const itemId = e.dataTransfer.getData('text/plain');
    const dragged = document.getElementById(itemId);
    const zone = e.currentTarget;
    const draggedType = dragged.dataset.type;
    const zoneType = zone.dataset.accept;

    if (draggedType === zoneType) {
        zone.appendChild(dragged);
        dragged.draggable = false;
        dragged.style.position = 'absolute';
        dragged.style.top = '50%';
        dragged.style.left = '50%';
        dragged.style.transform = 'translate(-50%, -50%)';
        dragged.style.margin = '0';
        dragged.style.width = '130px';
        dragged.style.height = '130px';
        dragged.style.zIndex = '10';
        zone.classList.add('success');
        zone.querySelector('.zone-icon').style.opacity = '0';
        placedCount++;
        const message = document.getElementById('message');
        if (placedCount === totalAnimals) {
            message.textContent = '🎉 ¡Felicidades! ¡Ganaste! 🎉';
        } else {
            message.textContent = '✅ ¡Correcto!';
        }
    } else {
        const items = document.getElementById('items');
        setTimeout(() => {
            items.appendChild(dragged);
            zone.classList.add('shake');
            setTimeout(() => zone.classList.remove('shake'), 600);
        }, 150);
        document.getElementById('message').textContent = '❌ ¡Inténtalo de nuevo!';
    }
}

document.getElementById('reset').addEventListener('click', initGame);
document.addEventListener('DOMContentLoaded', initGame);
