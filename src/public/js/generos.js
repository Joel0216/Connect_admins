(() => {
    if (!document.getElementById('genresTableBody')) return; // No ejecutar si el HTML no está presente
    const genresTableBody = document.getElementById('genresTableBody');
    const genreModalElement = document.getElementById('genreModal');
    const genreModalLabel = document.getElementById('genreModalLabel');
    const genreIdInput = document.getElementById('genreId');
    const genreNameInput = document.getElementById('genreName');
    const genreFormMessage = document.getElementById('genreFormMessage');
    const addGenreBtn = document.getElementById('addGenreBtn');
    const searchGenreInput = document.getElementById('searchGenreInput');
    const genreForm = document.getElementById('genreForm');

    const genreModal = new bootstrap.Modal(genreModalElement);

    let genres = [];

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/generos', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (!response.ok) {
                throw new Error('Error al obtener géneros');
            }
            genres = await response.json();
            renderGenres(genres);
        } catch (error) {
            console.error('Error fetching genres:', error);
            alert('No se pudieron cargar los géneros.');
        }
    };

    const renderGenres = (genresToRender) => {
        genresTableBody.innerHTML = '';
        if (genresToRender.length === 0) {
            genresTableBody.innerHTML = '<tr><td colspan="3" class="text-center">No hay géneros para mostrar.</td></tr>';
            return;
        }
        genresToRender.forEach(genre => {
            const row = genresTableBody.insertRow();
            row.innerHTML = `
                <td>${genre.id_genero}</td>
                <td>${genre.nombre}</td>
                <td>
                    <button class="btn btn-sm btn-info edit-btn" data-id="${genre.id_genero}"><i class="bi bi-pencil"></i></button>
                    <button class="btn btn-sm btn-danger delete-btn" data-id="${genre.id_genero}"><i class="bi bi-trash"></i></button>
                </td>
            `;
        });
        addEventListenersToButtons();
    };

    const addEventListenersToButtons = () => {
        document.querySelectorAll('.edit-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                const genre = genres.find(g => g.id_genero == id);
                if (genre) {
                    genreModalLabel.textContent = 'Editar Género';
                    genreIdInput.value = genre.id_genero;
                    genreNameInput.value = genre.nombre;
                    genreFormMessage.classList.add('d-none');
                    genreModal.show();
                }
            });
        });

        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', async (e) => {
                const id = e.currentTarget.dataset.id;
                if (confirm('¿Estás seguro de que quieres eliminar este género?')) {
                    await deleteGenre(id);
                }
            });
        });
    };

    const saveGenre = async (event) => {
        event.preventDefault();
        const id = genreIdInput.value;
        const token = localStorage.getItem('token');
        const genreData = {
            nombre: genreNameInput.value,
        };

        try {
            let response;
            if (id) { // Editar
                response = await fetch(`/api/generos/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(genreData),
                });
            } else { // Crear
                response = await fetch('/api/generos', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(genreData),
                });
            }

            const data = await response.json();
            if (response.ok) {
                genreFormMessage.classList.remove('alert-danger');
                genreFormMessage.classList.add('alert-success');
                genreFormMessage.textContent = data.message;
                genreFormMessage.classList.remove('d-none');
                fetchData(); // Recargar la lista de géneros
                setTimeout(() => genreModal.hide(), 1500);
            } else {
                genreFormMessage.classList.remove('alert-success');
                genreFormMessage.classList.add('alert-danger');
                genreFormMessage.textContent = data.message || 'Error al guardar género';
                genreFormMessage.classList.remove('d-none');
            }
        } catch (error) {
            console.error('Error saving genre:', error);
            genreFormMessage.classList.remove('alert-success');
            genreFormMessage.classList.add('alert-danger');
            genreFormMessage.textContent = 'Error de conexión con el servidor';
            genreFormMessage.classList.remove('d-none');
        }
    };

    const deleteGenre = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/generos/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.ok) {
                alert('Género eliminado correctamente.');
                fetchData();
            } else {
                const data = await response.json();
                alert(data.message || 'Error al eliminar género.');
            }
        } catch (error) {
            console.error('Error deleting genre:', error);
            alert('Error de conexión con el servidor.');
        }
    };

    const filterGenres = () => {
        const searchTerm = searchGenreInput.value.toLowerCase();
        const filteredGenres = genres.filter(genre => 
            genre.nombre.toLowerCase().includes(searchTerm)
        );
        renderGenres(filteredGenres);
    };

    // Event Listeners
    genreForm.addEventListener('submit', saveGenre);
    addGenreBtn.addEventListener('click', () => {
        genreModalLabel.textContent = 'Agregar Género';
        genreForm.reset();
        genreIdInput.value = '';
        genreFormMessage.classList.add('d-none');
        genreModal.show();
    });
    searchGenreInput.addEventListener('keyup', filterGenres);

    // Manejar el cierre del modal para limpiar mensajes y resetear el formulario
    genreModalElement.addEventListener('hidden.bs.modal', () => {
        genreForm.reset();
        genreIdInput.value = '';
        genreFormMessage.classList.add('d-none');
    });

    // Iniciar la carga de datos tan pronto como el script se carga
    fetchData();
})();
