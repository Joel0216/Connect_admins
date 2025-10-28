(() => {
    if (!document.getElementById('samplesTableBody')) return;
    const sampleModalElement = document.getElementById('sampleModal');
    const sampleModalLabel = document.getElementById('sampleModalLabel');
    const sampleIdInput = document.getElementById('sampleId');
    const sampleProfileIdInput = document.getElementById('sampleProfileId');
    const sampleTypeInput = document.getElementById('sampleType');
    const sampleFilePathInput = document.getElementById('sampleFilePath');
    const sampleDescriptionInput = document.getElementById('sampleDescription');
    const sampleFormMessage = document.getElementById('sampleFormMessage');
    const addSampleBtn = document.getElementById('addSampleBtn');
    const searchSampleInput = document.getElementById('searchSampleInput');
    const sampleForm = document.getElementById('sampleForm');

    const sampleModal = new bootstrap.Modal(sampleModalElement);

    let samples = [];

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/muestras', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (!response.ok) {
                throw new Error('Error al obtener muestras');
            }
            samples = await response.json();
            renderSamples(samples);
        } catch (error) {
            console.error('Error fetching samples:', error);
            alert('No se pudieron cargar las muestras.');
        }
    };

    const renderSamples = (samplesToRender) => {
        samplesTableBody.innerHTML = '';
        if (samplesToRender.length === 0) {
            samplesTableBody.innerHTML = '<tr><td colspan="7" class="text-center">No hay muestras para mostrar.</td></tr>';
            return;
        }
        samplesToRender.forEach(sample => {
            const row = samplesTableBody.insertRow();
            row.innerHTML = `
                <td>${sample.id_muestra}</td>
                <td>${sample.id_perfil}</td>
                <td>${sample.tipo}</td>
                <td><a href="${sample.ruta_archivo}" target="_blank">${sample.ruta_archivo}</a></td>
                <td>${sample.descripcion || 'N/A'}</td>
                <td>${new Date(sample.fecha_subida).toLocaleDateString()}</td>
                <td>
                    <button class="btn btn-sm btn-info edit-btn" data-id="${sample.id_muestra}"><i class="bi bi-pencil"></i></button>
                    <button class="btn btn-sm btn-danger delete-btn" data-id="${sample.id_muestra}"><i class="bi bi-trash"></i></button>
                </td>
            `;
        });
        addEventListenersToButtons();
    };

    const addEventListenersToButtons = () => {
        document.querySelectorAll('.edit-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                const sample = samples.find(s => s.id_muestra == id);
                if (sample) {
                    sampleModalLabel.textContent = 'Editar Muestra Multimedia';
                    sampleIdInput.value = sample.id_muestra;
                    sampleProfileIdInput.value = sample.id_perfil;
                    sampleTypeInput.value = sample.tipo;
                    sampleFilePathInput.value = sample.ruta_archivo;
                    sampleDescriptionInput.value = sample.descripcion;
                    sampleFormMessage.classList.add('d-none');
                    sampleModal.show();
                }
            });
        });

        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', async (e) => {
                const id = e.currentTarget.dataset.id;
                if (confirm('¿Estás seguro de que quieres eliminar esta muestra?')) {
                    await deleteSample(id);
                }
            });
        });
    };

    const saveSample = async (event) => {
        event.preventDefault();
        const id = sampleIdInput.value;
        const token = localStorage.getItem('token');
        const sampleData = {
            id_perfil: sampleProfileIdInput.value,
            tipo: sampleTypeInput.value,
            ruta_archivo: sampleFilePathInput.value,
            descripcion: sampleDescriptionInput.value,
        };

        try {
            let response;
            if (id) { // Editar
                response = await fetch(`/api/muestras/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(sampleData),
                });
            } else { // Crear
                response = await fetch('/api/muestras', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(sampleData),
                });
            }

            const data = await response.json();
            if (response.ok) {
                sampleFormMessage.classList.remove('alert-danger');
                sampleFormMessage.classList.add('alert-success');
                sampleFormMessage.textContent = data.message;
                sampleFormMessage.classList.remove('d-none');
                fetchData(); // Recargar la lista de muestras
                setTimeout(() => sampleModal.hide(), 1500);
            } else {
                sampleFormMessage.classList.remove('alert-success');
                sampleFormMessage.classList.add('alert-danger');
                sampleFormMessage.textContent = data.message || 'Error al guardar muestra';
                sampleFormMessage.classList.remove('d-none');
            }
        } catch (error) {
            console.error('Error saving sample:', error);
            sampleFormMessage.classList.remove('alert-success');
            sampleFormMessage.classList.add('alert-danger');
            sampleFormMessage.textContent = 'Error de conexión con el servidor';
            sampleFormMessage.classList.remove('d-none');
        }
    };

    const deleteSample = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/muestras/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.ok) {
                alert('Muestra eliminada correctamente.');
                fetchData();
            } else {
                const data = await response.json();
                alert(data.message || 'Error al eliminar muestra.');
            }
        } catch (error) {
            console.error('Error deleting sample:', error);
            alert('Error de conexión con el servidor.');
        }
    };

    const filterSamples = () => {
        const searchTerm = searchSampleInput.value.toLowerCase();
        const filteredSamples = samples.filter(sample => 
            sample.ruta_archivo.toLowerCase().includes(searchTerm) ||
            sample.descripcion.toLowerCase().includes(searchTerm)
        );
        renderSamples(filteredSamples);
    };

    // Event Listeners
    sampleForm.addEventListener('submit', saveSample);
    addSampleBtn.addEventListener('click', () => {
        sampleModalLabel.textContent = 'Agregar Muestra Multimedia';
        sampleForm.reset();
        sampleIdInput.value = '';
        sampleFormMessage.classList.add('d-none');
        sampleModal.show();
    });
    searchSampleInput.addEventListener('keyup', filterSamples);

    // Manejar el cierre del modal para limpiar mensajes y resetear el formulario
    sampleModalElement.addEventListener('hidden.bs.modal', () => {
        sampleForm.reset();
        sampleIdInput.value = '';
        sampleFormMessage.classList.add('d-none');
    });

    // Iniciar la carga de datos tan pronto como el script se carga
    fetchData();
})();
