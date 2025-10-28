(() => {
    if (!document.getElementById('blocksTableBody')) return;
    const blockModalElement = document.getElementById('blockModal');
    const blockModalLabel = document.getElementById('blockModalLabel');
    const blockIdInput = document.getElementById('blockId');
    const blockerIdInput = document.getElementById('blockerId');
    const blockedIdInput = document.getElementById('blockedId');
    const blockFormMessage = document.getElementById('blockFormMessage');
    const addBlockBtn = document.getElementById('addBlockBtn');
    const searchBlockInput = document.getElementById('searchBlockInput');
    const blockForm = document.getElementById('blockForm');

    const blockModal = new bootstrap.Modal(blockModalElement);

    let blocks = [];

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/bloqueos', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (!response.ok) {
                throw new Error('Error al obtener bloqueos');
            }
            blocks = await response.json();
            renderBlocks(blocks);
        } catch (error) {
            console.error('Error fetching blocks:', error);
            alert('No se pudieron cargar los bloqueos.');
        }
    };

    const renderBlocks = (blocksToRender) => {
        blocksTableBody.innerHTML = '';
        if (blocksToRender.length === 0) {
            blocksTableBody.innerHTML = '<tr><td colspan="5" class="text-center">No hay bloqueos para mostrar.</td></tr>';
            return;
        }
        blocksToRender.forEach(block => {
            const row = blocksTableBody.insertRow();
            row.innerHTML = `
                <td>${block.id_bloqueo}</td>
                <td>${block.id_bloqueador}</td>
                <td>${block.id_bloqueado}</td>
                <td>${new Date(block.fecha_bloqueo).toLocaleDateString()}</td>
                <td>
                    <button class="btn btn-sm btn-info edit-btn" data-id="${block.id_bloqueo}"><i class="bi bi-pencil"></i></button>
                    <button class="btn btn-sm btn-danger delete-btn" data-id="${block.id_bloqueo}"><i class="bi bi-trash"></i></button>
                </td>
            `;
        });
        addEventListenersToButtons();
    };

    const addEventListenersToButtons = () => {
        document.querySelectorAll('.edit-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                const block = blocks.find(b => b.id_bloqueo == id);
                if (block) {
                    blockModalLabel.textContent = 'Editar Bloqueo';
                    blockIdInput.value = block.id_bloqueo;
                    blockerIdInput.value = block.id_bloqueador;
                    blockedIdInput.value = block.id_bloqueado;
                    blockFormMessage.classList.add('d-none');
                    blockModal.show();
                }
            });
        });

        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', async (e) => {
                const id = e.currentTarget.dataset.id;
                if (confirm('¿Estás seguro de que quieres eliminar este bloqueo?')) {
                    await deleteBlock(id);
                }
            });
        });
    };

    const saveBlock = async (event) => {
        event.preventDefault();
        const id = blockIdInput.value;
        const token = localStorage.getItem('token');
        const blockData = {
            id_bloqueador: blockerIdInput.value,
            id_bloqueado: blockedIdInput.value,
        };

        try {
            let response;
            if (id) { // Editar
                response = await fetch(`/api/bloqueos/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(blockData),
                });
            } else { // Crear
                response = await fetch('/api/bloqueos', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(blockData),
                });
            }

            const data = await response.json();
            if (response.ok) {
                blockFormMessage.classList.remove('alert-danger');
                blockFormMessage.classList.add('alert-success');
                blockFormMessage.textContent = data.message;
                blockFormMessage.classList.remove('d-none');
                fetchData(); // Recargar la lista de bloqueos
                setTimeout(() => blockModal.hide(), 1500);
            } else {
                blockFormMessage.classList.remove('alert-success');
                blockFormMessage.classList.add('alert-danger');
                blockFormMessage.textContent = data.message || 'Error al guardar bloqueo';
                blockFormMessage.classList.remove('d-none');
            }
        } catch (error) {
            console.error('Error saving block:', error);
            blockFormMessage.classList.remove('alert-success');
            blockFormMessage.classList.add('alert-danger');
            blockFormMessage.textContent = 'Error de conexión con el servidor';
            blockFormMessage.classList.remove('d-none');
        }
    };

    const deleteBlock = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/bloqueos/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.ok) {
                alert('Bloqueo eliminado correctamente.');
                fetchData();
            } else {
                const data = await response.json();
                alert(data.message || 'Error al eliminar bloqueo.');
            }
        } catch (error) {
            console.error('Error deleting block:', error);
            alert('Error de conexión con el servidor.');
        }
    };

    const filterBlocks = () => {
        const searchTerm = searchBlockInput.value.toLowerCase();
        const filteredBlocks = blocks.filter(block => 
            block.id_bloqueador.toString().includes(searchTerm) ||
            block.id_bloqueado.toString().includes(searchTerm)
        );
        renderBlocks(filteredBlocks);
    };

    // Event Listeners
    blockForm.addEventListener('submit', saveBlock);
    addBlockBtn.addEventListener('click', () => {
        blockModalLabel.textContent = 'Agregar Bloqueo';
        blockForm.reset();
        blockIdInput.value = '';
        blockFormMessage.classList.add('d-none');
        blockModal.show();
    });
    searchBlockInput.addEventListener('keyup', filterBlocks);

    // Manejar el cierre del modal para limpiar mensajes y resetear el formulario
    blockModalElement.addEventListener('hidden.bs.modal', () => {
        blockForm.reset();
        blockIdInput.value = '';
        blockFormMessage.classList.add('d-none');
    });

    // Iniciar la carga de datos tan pronto como el script se carga
    fetchData();
})();
