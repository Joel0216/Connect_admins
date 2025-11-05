(() => {
    if (!document.getElementById('eventsTableBody')) return; // No ejecutar si el HTML no está presente
    const eventsTableBody = document.getElementById('eventsTableBody');
    const eventModalElement = document.getElementById('eventModal');
    const eventModalLabel = document.getElementById('eventModalLabel');
    const eventIdInput = document.getElementById('eventId');
    const eventTitleInput = document.getElementById('eventTitle');
    const eventDescriptionInput = document.getElementById('eventDescription');
    const eventDateInput = document.getElementById('eventDate');
    const eventLocationInput = document.getElementById('eventLocation');
    const eventOrganizerIdInput = document.getElementById('eventOrganizerId');
    const eventFormMessage = document.getElementById('eventFormMessage');
    const addEventBtn = document.getElementById('addEventBtn');
    const searchEventInput = document.getElementById('searchEventInput');
    const eventForm = document.getElementById('eventForm');

    const eventModal = new bootstrap.Modal(eventModalElement);

    let events = [];

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/eventos', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (!response.ok) {
                throw new Error(`Error al obtener eventos: ${response.statusText}`);
            }
            events = await response.json();
            renderEvents(events);
        } catch (error) {
            console.error('Error fetching events:', error);
            eventsTableBody.innerHTML = `<tr><td colspan="7" class="text-center text-danger">No se pudieron cargar los eventos. ${error.message}</td></tr>`;
        }
    };

    const renderEvents = (eventsToRender) => {
        eventsTableBody.innerHTML = '';
        if (eventsToRender.length === 0) {
            eventsTableBody.innerHTML = '<tr><td colspan="7" class="text-center">No hay eventos para mostrar.</td></tr>';
            return;
        }
        eventsToRender.forEach(event => {
            const row = eventsTableBody.insertRow();
            row.innerHTML = `
                <td>${event.id_evento}</td>
                <td>${event.titulo}</td>
                <td>${event.descripcion || 'N/A'}</td>
                <td>${new Date(event.fecha_evento).toLocaleString()}</td>
                <td>${event.lugar || 'N/A'}</td>
                <td>${event.id_organizador}</td>
                <td>
                    <button class="btn btn-sm btn-info edit-btn" data-id="${event.id_evento}"><i class="bi bi-pencil"></i></button>
                    <button class="btn btn-sm btn-danger delete-btn" data-id="${event.id_evento}"><i class="bi bi-trash"></i></button>
                </td>
            `;
        });
        addEventListenersToButtons();
    };

    const addEventListenersToButtons = () => {
        document.querySelectorAll('.edit-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                const event = events.find(ev => ev.id_evento == id);
                if (event) {
                    eventModalLabel.textContent = 'Editar Evento';
                    eventIdInput.value = event.id_evento;
                    eventTitleInput.value = event.titulo;
                    eventDescriptionInput.value = event.descripcion;
                    // Formatear la fecha para el input datetime-local
                    const eventDate = new Date(event.fecha_evento);
                    eventDateInput.value = eventDate.toISOString().slice(0, 16);
                    eventLocationInput.value = event.lugar;
                    eventOrganizerIdInput.value = event.id_organizador;
                    eventFormMessage.classList.add('d-none');
                    eventModal.show();
                }
            });
        });

        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', async (e) => {
                const id = e.currentTarget.dataset.id;
                if (confirm('¿Estás seguro de que quieres eliminar este evento?')) {
                    await deleteEvent(id);
                }
            });
        });
    };

    const saveEvent = async (event) => {
        event.preventDefault();
        const id = eventIdInput.value;
        const token = localStorage.getItem('token');
        const eventData = {
            titulo: eventTitleInput.value,
            descripcion: eventDescriptionInput.value,
            fecha_evento: eventDateInput.value, // Ya está en formato ISO para MySQL
            lugar: eventLocationInput.value,
            id_organizador: eventOrganizerIdInput.value,
        };

        try {
            let response;
            if (id) { // Editar
                response = await fetch(`/api/eventos/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(eventData),
                });
            } else { // Crear
                response = await fetch('/api/eventos', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(eventData),
                });
            }

            const data = await response.json();
            if (response.ok) {
                eventFormMessage.classList.remove('alert-danger');
                eventFormMessage.classList.add('alert-success');
                eventFormMessage.textContent = data.message;
                eventFormMessage.classList.remove('d-none');
                fetchData(); // Recargar la lista de eventos
                setTimeout(() => eventModal.hide(), 1500);
            } else {
                eventFormMessage.classList.remove('alert-success');
                eventFormMessage.classList.add('alert-danger');
                eventFormMessage.textContent = data.message || 'Error al guardar evento';
                eventFormMessage.classList.remove('d-none');
            }
        } catch (error) {
            console.error('Error saving event:', error);
            eventFormMessage.classList.remove('alert-success');
            eventFormMessage.classList.add('alert-danger');
            eventFormMessage.textContent = 'Error de conexión con el servidor';
            eventFormMessage.classList.remove('d-none');
        }
    };

    const deleteEvent = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/eventos/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.ok) {
                // Podríamos usar un toast o una notificación más sutil
                fetchData();
            } else {
                const data = await response.json();
                alert(`Error al eliminar evento: ${data.message || response.statusText}`);
            }
        } catch (error) {
            console.error('Error deleting event:', error);
            alert('Error de conexión con el servidor.');
        }
    };

    const filterEvents = () => {
        const searchTerm = searchEventInput.value.toLowerCase();
        const filteredEvents = events.filter(event => 
            event.titulo.toLowerCase().includes(searchTerm) ||
            event.descripcion.toLowerCase().includes(searchTerm) ||
            event.lugar.toLowerCase().includes(searchTerm)
        );
        renderEvents(filteredEvents);
    };

    // Event Listeners
    eventForm.addEventListener('submit', saveEvent);
    addEventBtn.addEventListener('click', () => {
        eventModalLabel.textContent = 'Agregar Evento';
        eventForm.reset();
        eventIdInput.value = '';
        eventFormMessage.classList.add('d-none');
        eventModal.show();
    });
    searchEventInput.addEventListener('keyup', filterEvents);

    // Manejar el cierre del modal para limpiar mensajes y resetear el formulario
    eventModalElement.addEventListener('hidden.bs.modal', () => {
        eventForm.reset();
        eventIdInput.value = '';
        eventFormMessage.classList.add('d-none');
    });

    // Iniciar la carga de datos tan pronto como el script se carga
    fetchData();
})();
