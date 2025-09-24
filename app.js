// Variables globales
let friends = [];
const MAX_FRIENDS = 20;

// Elementos del DOM
const friendNameInput = document.getElementById('friendName');
const addBtn = document.getElementById('addBtn');
const friendsContainer = document.getElementById('friendsContainer');
const friendCount = document.getElementById('friendCount');
const drawBtn = document.getElementById('drawBtn');
const result = document.getElementById('result');
const winnerName = document.getElementById('winnerName');
const newDrawBtn = document.getElementById('newDrawBtn');

// Función para agregar un amigo
function addFriend() {
    const name = friendNameInput.value.trim();
    
    // Validaciones
    if (name === '') {
        showMessage('Por favor ingresa un nombre', 'error');
        return;
    }
    
    if (friends.length >= MAX_FRIENDS) {
        showMessage(`Solo puedes agregar hasta ${MAX_FRIENDS} amigos`, 'error');
        return;
    }
    
    // Verificar si el nombre ya existe (case insensitive)
    if (friends.some(friend => friend.toLowerCase() === name.toLowerCase())) {
        showMessage('Este amigo ya está en la lista', 'error');
        return;
    }
    
    // Agregar el amigo
    friends.push(name);
    updateFriendsList();
    friendNameInput.value = '';
    friendNameInput.focus();
    showMessage(`"${name}" agregado a la lista`, 'success');
}

// Función para eliminar un amigo
function removeFriend(index) {
    const removedName = friends[index];
    friends.splice(index, 1);
    updateFriendsList();
    showMessage(`"${removedName}" eliminado de la lista`, 'info');
}

// Función para actualizar la lista de amigos en la interfaz
function updateFriendsList() {
    // Actualizar contador
    friendCount.textContent = friends.length;
    
    // Limpiar contenedor
    friendsContainer.innerHTML = '';
    
    // Si no hay amigos, mostrar mensaje
    if (friends.length === 0) {
        friendsContainer.innerHTML = '<div class="empty-list">No hay amigos agregados aún</div>';
        return;
    }
    
    // Crear elementos para cada amigo
    friends.forEach((friend, index) => {
        const friendItem = document.createElement('div');
        friendItem.className = 'friend-item fade-in';
        friendItem.innerHTML = `
            <span class="friend-name">${friend}</span>
            <button class="remove-btn" data-index="${index}">Eliminar</button>
        `;
        friendsContainer.appendChild(friendItem);
    });
    
    // Agregar event listeners a los botones de eliminar
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            removeFriend(index);
        });
    });
}

// Función para realizar el sorteo
function drawFriend() {
    if (friends.length === 0) {
        showMessage('Agrega al menos un amigo para realizar el sorteo', 'error');
        return;
    }
    
    if (friends.length === 1) {
        showMessage('Necesitas al menos dos amigos para realizar un sorteo', 'error');
        return;
    }
    
    // Ocultar resultado anterior
    result.style.display = 'none';
    
    // Animación de sorteo
    drawBtn.disabled = true;
    drawBtn.textContent = 'Sorteando...';
    
    // Simular una animación de sorteo
    let count = 0;
    const shuffleInterval = setInterval(() => {
        if (count < 10) {
            const randomIndex = Math.floor(Math.random() * friends.length);
            winnerName.textContent = friends[randomIndex];
            count++;
        } else {
            clearInterval(shuffleInterval);
            
            // Seleccionar el ganador final
            const winnerIndex = Math.floor(Math.random() * friends.length);
            const winner = friends[winnerIndex];
            
            // Mostrar resultado
            winnerName.textContent = winner;
            result.style.display = 'block';
            result.classList.add('fade-in');
            
            // Rehabilitar botón
            drawBtn.disabled = false;
            drawBtn.textContent = 'Sortear Amigo';
            
            // Efectos de confeti
            createConfetti();
            
            showMessage(`¡${winner} ha sido seleccionado!`, 'success');
        }
    }, 100);
}

// Función para nuevo sorteo
function newDraw() {
    result.style.display = 'none';
    drawFriend();
}

// Función para mostrar mensajes (simulados con alert por simplicidad)
function showMessage(message, type) {
    // En una aplicación real, aquí se implementaría un sistema de notificaciones más elegante
    alert(message);
}

// Función para crear efecto de confeti
function createConfetti() {
    const colors = ['#f94144', '#f3722c', '#f8961e', '#f9c74f', '#90be6d', '#43aa8b', '#577590'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        document.body.appendChild(confetti);
        
        // Animación
        const animation = confetti.animate([
            { top: '-10px', opacity: 1, transform: `rotate(0deg)` },
            { top: Math.random() * 100 + 50 + 'vh', opacity: 1, transform: `rotate(${Math.random() * 720}deg)` },
            { top: '100vh', opacity: 0 }
        ], {
            duration: 2000 + Math.random() * 3000,
            easing: 'cubic-bezier(0.1, 0.8, 0.2, 1)'
        });
        
        // Eliminar después de la animación
        animation.onfinish = () => confetti.remove();
    }
}

// Event Listeners
addBtn.addEventListener('click', addFriend);

friendNameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addFriend();
    }
});

drawBtn.addEventListener('click', drawFriend);

newDrawBtn.addEventListener('click', newDraw);

// Inicialización
updateFriendsList();