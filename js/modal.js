// Modal de confirmación personalizado
function showConfirmModal(message, onConfirm, onCancel) {
    // Eliminar modal existente si hay
    const existingModal = document.getElementById('customModal');
    if (existingModal) {
        existingModal.remove();
    }

    // Crear modal
    const modal = document.createElement('div');
    modal.id = 'customModal';
    modal.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn';
    modal.innerHTML = `
        <div class="bg-white rounded-3xl p-8 max-w-md mx-4 shadow-2xl animate-scaleIn">
            <div class="text-center">
                <div class="text-6xl mb-4">🤔</div>
                <h3 class="text-2xl font-bold text-gray-800 mb-4">¿Seguro/a?</h3>
                <p class="text-gray-600 mb-8">${message}</p>
                <div class="flex gap-4 justify-center">
                    <button id="modalCancel" class="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full font-semibold transition-all">
                        Cancelar
                    </button>
                    <button id="modalConfirm" class="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:opacity-90 transition-all">
                        Sí, eliminar
                    </button>
                </div>
            </div>
        </div>
    `;

    // Agregar estilos de animación
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes scaleIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        .animate-fadeIn {
            animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
            animation: scaleIn 0.3s ease-out;
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(modal);

    // Event listeners
    document.getElementById('modalConfirm').addEventListener('click', () => {
        modal.remove();
        if (onConfirm) onConfirm();
    });

    document.getElementById('modalCancel').addEventListener('click', () => {
        modal.remove();
        if (onCancel) onCancel();
    });

    // Cerrar al hacer clic fuera
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
            if (onCancel) onCancel();
        }
    });
}

// Modal de éxito
function showSuccessModal(message, onClose) {
    const existingModal = document.getElementById('customModal');
    if (existingModal) {
        existingModal.remove();
    }

    const modal = document.createElement('div');
    modal.id = 'customModal';
    modal.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn';
    modal.innerHTML = `
        <div class="bg-white rounded-3xl p-8 max-w-md mx-4 shadow-2xl animate-scaleIn">
            <div class="text-center">
                <div class="text-6xl mb-4">✨</div>
                <h3 class="text-2xl font-bold text-gray-800 mb-4">¡Listo!</h3>
                <p class="text-gray-600 mb-8">${message}</p>
                <button id="modalClose" class="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:opacity-90 transition-all">
                    Cerrar
                </button>
            </div>
        </div>
    `;

    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes scaleIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        .animate-fadeIn {
            animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
            animation: scaleIn 0.3s ease-out;
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(modal);

    document.getElementById('modalClose').addEventListener('click', () => {
        modal.remove();
        if (onClose) onClose();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
            if (onClose) onClose();
        }
    });
}
