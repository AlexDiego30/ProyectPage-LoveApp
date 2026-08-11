// Load memories from Firebase Firestore
let memories = [];
let currentPage = 0;

// Initialize timeline
document.addEventListener('DOMContentLoaded', function() {
    loadMemoriesFromFirebase();
});

async function loadMemoriesFromFirebase() {
    try {
        const snapshot = await db.collection('memories').orderBy('date').get();
        
        memories = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        
        renderBook();
    } catch (error) {
        console.error('Error loading memories:', error);
    }
}

async function addMemory() {
    const title = document.getElementById('memoryTitle').value.trim();
    const date = document.getElementById('memoryDate').value;
    const description = document.getElementById('memoryDescription').value.trim();
    
    if (!title || !date || !description) {
        showConfirmModal('Por favor completa todos los campos del momento', null, null);
        return;
    }
    
    try {
        const memory = {
            title: title,
            date: date,
            description: description
        };
        
        await db.collection('memories').add(memory);
        
        // Clear form
        document.getElementById('memoryTitle').value = '';
        document.getElementById('memoryDate').value = '';
        document.getElementById('memoryDescription').value = '';
        
        await loadMemoriesFromFirebase();
        showSuccessModal('Página agregada a nuestro libro');
    } catch (error) {
        console.error('Error adding memory:', error);
        showConfirmModal('Error al agregar el momento. Intenta de nuevo.', null, null);
    }
}

function renderBook() {
    const book = document.getElementById('book');
    const emptyState = document.getElementById('emptyState');
    const pageIndicator = document.getElementById('pageIndicator');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (memories.length === 0) {
        book.innerHTML = '';
        emptyState.classList.remove('hidden');
        pageIndicator.textContent = 'Página 0 de 0';
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        return;
    }
    
    emptyState.classList.add('hidden');
    
    // Reset to first page if current page is out of bounds
    if (currentPage >= memories.length) {
        currentPage = memories.length - 1;
    }
    
    const memory = memories[currentPage];
    const formattedDate = new Date(memory.date).toLocaleDateString('es-ES', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    book.innerHTML = `
        <div class="page-content rounded-lg p-8 h-full relative overflow-hidden">
            <div class="absolute top-4 right-4">
                <button onclick="deleteMemory('${memory.id}')" class="bg-red-500 hover:bg-red-600 text-white w-8 h-8 rounded-full text-sm transition-all shadow-lg">
                    ×
                </button>
            </div>
            <div class="h-full flex flex-col justify-center">
                <h3 class="text-3xl font-bold text-gray-800 mb-4 text-center">${memory.title}</h3>
                <p class="text-pink-500 text-lg mb-6 text-center">${formattedDate}</p>
                <p class="text-gray-600 text-lg leading-relaxed text-center">${memory.description}</p>
            </div>
            <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div class="text-4xl">💕</div>
            </div>
        </div>
    `;
    
    // Update navigation
    pageIndicator.textContent = `Página ${currentPage + 1} de ${memories.length}`;
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === memories.length - 1;
}

function nextPage() {
    if (currentPage < memories.length - 1) {
        currentPage++;
        renderBook();
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        renderBook();
    }
}

async function deleteMemory(id) {
    showConfirmModal(
        '¿Eliminar esta página del libro? Esta acción no se puede deshacer.',
        async () => {
            try {
                await db.collection('memories').doc(id).delete();
                
                // Adjust current page if needed
                if (currentPage >= memories.length - 1 && memories.length > 1) {
                    currentPage = memories.length - 2;
                } else if (memories.length === 1) {
                    currentPage = 0;
                }
                
                await loadMemoriesFromFirebase();
                showSuccessModal('Página eliminada del libro');
            } catch (error) {
                console.error('Error deleting memory:', error);
                showConfirmModal('Error al eliminar el momento. Intenta de nuevo.', null, null);
            }
        }
    );
}
