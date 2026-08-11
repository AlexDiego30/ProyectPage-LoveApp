// Load photos from Firebase Storage
let photos = [];

// Initialize gallery
document.addEventListener('DOMContentLoaded', function() {
    loadPhotosFromFirebase();
});

async function loadPhotosFromFirebase() {
    try {
        const photosRef = storage.ref('photos');
        const snapshot = await photosRef.listAll();
        
        photos = [];
        for (const itemRef of snapshot.items) {
            const url = await itemRef.getDownloadURL();
            const metadata = await itemRef.getMetadata();
            
            photos.push({
                id: itemRef.name,
                data: url,
                date: new Date(metadata.timeCreated).toLocaleDateString('es-ES', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                })
            });
        }
        
        // Sort by date (newest first)
        photos.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        renderGallery();
    } catch (error) {
        console.error('Error loading photos:', error);
    }
}

async function handlePhotoUpload(event) {
    const files = event.target.files;
    const progressDiv = document.getElementById('uploadProgress');
    
    if (files.length === 0) return;
    
    progressDiv.classList.remove('hidden');
    
    for (let file of files) {
        try {
            const fileName = `${Date.now()}_${file.name}`;
            const photoRef = storage.ref(`photos/${fileName}`);
            
            await photoRef.put(file);
            
            // Reload gallery
            await loadPhotosFromFirebase();
            
            showSuccessModal('Foto agregada al álbum');
        } catch (error) {
            console.error('Error uploading photo:', error);
            showConfirmModal('Error al subir la foto. Intenta de nuevo.', null, null);
        }
    }
    
    progressDiv.classList.add('hidden');
    // Reset input
    document.getElementById('photoInput').value = '';
}

function renderGallery() {
    const gallery = document.getElementById('photoGallery');
    const emptyState = document.getElementById('emptyState');
    
    if (photos.length === 0) {
        gallery.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');
    
    gallery.innerHTML = photos.map(photo => `
        <div class="photo-card bg-white rounded-2xl overflow-hidden shadow-lg">
            <div class="relative">
                <img src="${photo.data}" alt="Foto" class="w-full h-64 object-cover">
                <button onclick="deletePhoto('${photo.id}')" class="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white w-8 h-8 rounded-full transition-all shadow-lg">
                    ×
                </button>
            </div>
            <div class="p-4">
                <p class="text-gray-500 text-sm">${photo.date}</p>
            </div>
        </div>
    `).join('');
}

async function deletePhoto(id) {
    showConfirmModal(
        '¿Eliminar esta foto del álbum? Esta acción no se puede deshacer.',
        async () => {
            try {
                const photoRef = storage.ref(`photos/${id}`);
                await photoRef.delete();
                
                await loadPhotosFromFirebase();
                showSuccessModal('Foto eliminada del álbum');
            } catch (error) {
                console.error('Error deleting photo:', error);
                showConfirmModal('Error al eliminar la foto. Intenta de nuevo.', null, null);
            }
        }
    );
}

// Drag and drop support
const uploadZone = document.querySelector('.upload-zone');

uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.style.borderColor = 'rgba(236, 72, 153, 1)';
    uploadZone.style.background = 'rgba(236, 72, 153, 0.1)';
});

uploadZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadZone.style.borderColor = 'rgba(236, 72, 153, 0.5)';
    uploadZone.style.background = 'rgba(255, 255, 255, 0.5)';
});

uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.style.borderColor = 'rgba(236, 72, 153, 0.5)';
    uploadZone.style.background = 'rgba(255, 255, 255, 0.5)';
    
    const files = e.dataTransfer.files;
    const input = document.getElementById('photoInput');
    input.files = files;
    handlePhotoUpload({ target: input });
});
