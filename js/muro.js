// Load notes from Firebase Firestore
let notes = [];
let selectedColor = 'yellow';

// Initialize wall
document.addEventListener('DOMContentLoaded', function() {
    loadNotesFromFirebase();
    selectColor('yellow');
});

async function loadNotesFromFirebase() {
    try {
        const snapshot = await db.collection('notes').orderBy('createdAt', 'desc').get();
        
        notes = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        
        renderNotes();
    } catch (error) {
        console.error('Error loading notes:', error);
    }
}

function selectColor(color) {
    selectedColor = color;
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.classList.remove('border-gray-800', 'border-2');
        if (btn.dataset.color === color) {
            btn.classList.add('border-gray-800', 'border-2');
        }
    });
}

async function addNote() {
    const text = document.getElementById('noteText').value.trim();
    
    if (!text) {
        showConfirmModal('Por favor escribe un mensaje en la nota', null, null);
        return;
    }
    
    try {
        const note = {
            text: text,
            color: selectedColor,
            date: new Date().toLocaleDateString('es-ES', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            }),
            rotation: (Math.random() * 6 - 3).toFixed(1),
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        
        await db.collection('notes').add(note);
        
        document.getElementById('noteText').value = '';
        
        await loadNotesFromFirebase();
        showSuccessModal('Nota agregada al muro');
    } catch (error) {
        console.error('Error adding note:', error);
        showConfirmModal('Error al agregar la nota. Intenta de nuevo.', null, null);
    }
}

function renderNotes() {
    const wall = document.getElementById('notesWall');
    const emptyState = document.getElementById('emptyState');
    
    if (notes.length === 0) {
        wall.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');
    
    wall.innerHTML = notes.map(note => `
        <div class="note-card note-${note.color} rounded-2xl p-6 shadow-lg relative" style="--rotation: ${note.rotation}deg">
            <button onclick="deleteNote('${note.id}')" class="absolute top-2 right-2 bg-white/50 hover:bg-white text-gray-600 w-6 h-6 rounded-full text-sm transition-all">
                ×
            </button>
            <p class="text-gray-800 text-lg leading-relaxed mb-4">${note.text}</p>
            <p class="text-gray-600 text-sm">${note.date}</p>
        </div>
    `).join('');
}

async function deleteNote(id) {
    showConfirmModal(
        '¿Eliminar esta nota del muro? Esta acción no se puede deshacer.',
        async () => {
            try {
                await db.collection('notes').doc(id).delete();
                await loadNotesFromFirebase();
                showSuccessModal('Nota eliminada del muro');
            } catch (error) {
                console.error('Error deleting note:', error);
                showConfirmModal('Error al eliminar la nota. Intenta de nuevo.', null, null);
            }
        }
    );
}
