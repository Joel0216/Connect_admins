(() => {
    if (!document.getElementById('instrumentsTableBody')) return; // No ejecutar si el HTML no está presente
    const instrumentsTableBody = document.getElementById('instrumentsTableBody');
    const instrumentModalElement = document.getElementById('instrumentModal');
    const instrumentModalLabel = document.getElementById('instrumentModalLabel');
    const instrumentIdInput = document.getElementById('instrumentId');
    const instrumentNameInput = document.getElementById('instrumentName');
    const instrumentCategoryInput = document.getElementById('instrumentCategory');
    const instrumentFormMessage = document.getElementById('instrumentFormMessage');
    const addInstrumentBtn = document.getElementById('addInstrumentBtn');
    const searchInstrumentInput = document.getElementById('searchInstrumentInput');
    const instrumentForm = document.getElementById('instrumentForm');

    const instrumentModal = new bootstrap.Modal(instrumentModalElement);

    let instruments = [];

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/instrumentos', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (!response.ok) {
                throw new Error('Error al obtener instrumentos');
            }
            instruments = await response.json();
            renderInstruments(instruments);
        } catch (error) {
            console.error('Error fetching instruments:', error);
            alert('No se pudieron cargar los instrumentos.');
        }
    };

    const renderInstruments = (instrumentsToRender) => {
        instrumentsTableBody.innerHTML = '';
        if (instrumentsToRender.length === 0) {
            instrumentsTableBody.innerHTML = '<tr><td colspan="4" class="text-center">No hay instrumentos para mostrar.</td></tr>';
            return;
        }
        instrumentsToRender.forEach(instrument => {
            const row = instrumentsTableBody.insertRow();
            row.innerHTML = `
                <td>${instrument.id_instrumento}</td>
                <td>${instrument.nombre}</td>
                <td>${instrument.categoria || 'N/A'}</td>
                <td>
                    <button class="btn btn-sm btn-info edit-btn" data-id="${instrument.id_instrumento}"><i class="bi bi-pencil"></i></button>
                    <button class="btn btn-sm btn-danger delete-btn" data-id="${instrument.id_instrumento}"><i class="bi bi-trash"></i></button>
                </td>
            `;
        });
        addEventListenersToButtons();
    };

    const addEventListenersToButtons = () => {
        document.querySelectorAll('.edit-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                const instrument = instruments.find(i => i.id_instrumento == id);
                if (instrument) {
                    instrumentModalLabel.textContent = 'Editar Instrumento';
                    instrumentIdInput.value = instrument.id_instrumento;
                    instrumentNameInput.value = instrument.nombre;
                    instrumentCategoryInput.value = instrument.categoria;
                    instrumentFormMessage.classList.add('d-none');
                    instrumentModal.show();
                }
            });
        });

        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', async (e) => {
                const id = e.currentTarget.dataset.id;
                if (confirm('¿Estás seguro de que quieres eliminar este instrumento?')) {
                    await deleteInstrument(id);
                }
            });
        });
    };

    const saveInstrument = async (event) => {
        event.preventDefault();
        const id = instrumentIdInput.value;
        const token = localStorage.getItem('token');
        const instrumentData = {
            nombre: instrumentNameInput.value,
            categoria: instrumentCategoryInput.value,
        };

        try {
            let response;
            if (id) { // Editar
                response = await fetch(`/api/instrumentos/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(instrumentData),
                });
            } else { // Crear
                response = await fetch('/api/instrumentos', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(instrumentData),
                });
            }

            const data = await response.json();
            if (response.ok) {
                instrumentFormMessage.classList.remove('alert-danger');
                instrumentFormMessage.classList.add('alert-success');
                instrumentFormMessage.textContent = data.message;
                instrumentFormMessage.classList.remove('d-none');
                fetchData(); // Recargar la lista de instrumentos
                setTimeout(() => instrumentModal.hide(), 1500);
            } else {
                instrumentFormMessage.classList.remove('alert-success');
                instrumentFormMessage.classList.add('alert-danger');
                instrumentFormMessage.textContent = data.message || 'Error al guardar instrumento';
                instrumentFormMessage.classList.remove('d-none');
            }
        } catch (error) {
            console.error('Error saving instrument:', error);
            instrumentFormMessage.classList.remove('alert-success');
            instrumentFormMessage.classList.add('alert-danger');
            instrumentFormMessage.textContent = 'Error de conexión con el servidor';
            instrumentFormMessage.classList.remove('d-none');
        }
    };

    const deleteInstrument = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/instrumentos/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.ok) {
                alert('Instrumento eliminado correctamente.');
                fetchData();
            } else {
                const data = await response.json();
                alert(data.message || 'Error al eliminar instrumento.');
            }
        } catch (error) {
            console.error('Error deleting instrument:', error);
            alert('Error de conexión con el servidor.');
        }
    };

    const filterInstruments = () => {
        const searchTerm = searchInstrumentInput.value.toLowerCase();
        const filteredInstruments = instruments.filter(instrument => 
            instrument.nombre.toLowerCase().includes(searchTerm) ||
            instrument.categoria.toLowerCase().includes(searchTerm)
        );
        renderInstruments(filteredInstruments);
    };

    // Event Listeners
    instrumentForm.addEventListener('submit', saveInstrument);
    addInstrumentBtn.addEventListener('click', () => {
        instrumentModalLabel.textContent = 'Agregar Instrumento';
        instrumentForm.reset();
        instrumentIdInput.value = '';
        instrumentFormMessage.classList.add('d-none');
        instrumentModal.show();
    });
    searchInstrumentInput.addEventListener('keyup', filterInstruments);

    // Manejar el cierre del modal para limpiar mensajes y resetear el formulario
    instrumentModalElement.addEventListener('hidden.bs.modal', () => {
        instrumentForm.reset();
        instrumentIdInput.value = '';
        instrumentFormMessage.classList.add('d-none');
    });

    // Iniciar la carga de datos tan pronto como el script se carga
    fetchData();
})();
