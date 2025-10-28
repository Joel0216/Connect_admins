(() => {
    if (!document.getElementById('usersTableBody')) return; // No ejecutar si el HTML no está presente
    const usersTableBody = document.getElementById('usersTableBody');
    const userModalElement = document.getElementById('userModal');
    const userModal = new bootstrap.Modal(userModalElement);
    const userForm = document.getElementById('userForm');
    const userModalLabel = document.getElementById('userModalLabel');
    const userIdInput = document.getElementById('userId');
    const userEmailInput = document.getElementById('userEmail');
    const userNameInput = document.getElementById('userName');
    const userPasswordInput = document.getElementById('userPassword');
    const userPasswordSmall = userPasswordInput.nextElementSibling; // El small text
    const userStatusInput = document.getElementById('userStatus');
    const userFormMessage = document.getElementById('userFormMessage');
    const addUserBtn = document.getElementById('addUserBtn');
    const searchUserInput = document.getElementById('searchUserInput');

    let users = [];

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/usuarios', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (!response.ok) {
                throw new Error('Error al obtener usuarios');
            }
            users = await response.json();
            renderUsers(users);
        } catch (error) {
            console.error('Error fetching users:', error);
            alert('No se pudieron cargar los usuarios.');
        }
    };

    const renderUsers = (usersToRender) => {
        usersTableBody.innerHTML = '';
        if (usersToRender.length === 0) {
            usersTableBody.innerHTML = '<tr><td colspan="6" class="text-center">No hay usuarios para mostrar.</td></tr>';
            return;
        }
        usersToRender.forEach(user => {
            const row = usersTableBody.insertRow();
            row.innerHTML = `
                <td>${user.id_usuario}</td>
                <td>${user.correo_electronico}</td>
                <td>${user.nombre_completo}</td>
                <td>${new Date(user.fecha_registro).toLocaleDateString()}</td>
                <td>${user.estado_cuenta}</td>
                <td>
                    <button class="btn btn-sm btn-info edit-btn" data-id="${user.id_usuario}"><i class="bi bi-pencil"></i></button>
                    <button class="btn btn-sm btn-danger delete-btn" data-id="${user.id_usuario}"><i class="bi bi-trash"></i></button>
                </td>
            `;
        });
        addEventListenersToButtons();
    };

    const addEventListenersToButtons = () => {
        document.querySelectorAll('.edit-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                const user = users.find(u => u.id_usuario == id);
                if (user) {
                    userModalLabel.textContent = 'Editar Usuario';
                    userIdInput.value = user.id_usuario;
                    userEmailInput.value = user.correo_electronico;
                    userNameInput.value = user.nombre_completo;
                    userPasswordInput.value = ''; // No precargar contraseña
                    userPasswordInput.removeAttribute('required'); // Contraseña no requerida al editar
                    userPasswordSmall.textContent = 'Dejar en blanco para no cambiar la contraseña.';
                    userStatusInput.value = user.estado_cuenta;
                    userFormMessage.classList.add('d-none');
                    userModal.show();
                }
            });
        });

        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', async (e) => {
                const id = e.currentTarget.dataset.id;
                if (confirm('¿Estás seguro de que quieres eliminar este usuario?')) {
                    await deleteUser(id);
                }
            });
        });
    };

    const saveUser = async (event) => {
        event.preventDefault();
        const id = userIdInput.value;
        const token = localStorage.getItem('token');
        const userData = {
            correo_electronico: userEmailInput.value,
            nombre_completo: userNameInput.value,
            estado_cuenta: userStatusInput.value,
        };
        if (userPasswordInput.value) {
            userData.contraseña = userPasswordInput.value;
        } else if (!id) { // Si es un nuevo usuario y la contraseña está vacía
            userFormMessage.classList.remove('alert-success');
            userFormMessage.classList.add('alert-danger');
            userFormMessage.textContent = 'La contraseña es requerida para nuevos usuarios.';
            userFormMessage.classList.remove('d-none');
            return;
        }

        try {
            let response;
            if (id) { // Editar
                response = await fetch(`/api/usuarios/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(userData),
                });
            } else { // Crear
                response = await fetch('/api/usuarios', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(userData),
                });
            }

            const data = await response.json();
            if (response.ok) {
                userFormMessage.classList.remove('alert-danger');
                userFormMessage.classList.add('alert-success');
                userFormMessage.textContent = data.message;
                userFormMessage.classList.remove('d-none');
                fetchUsers(); // Recargar la lista de usuarios
                setTimeout(() => userModal.hide(), 1500);
            } else {
                userFormMessage.classList.remove('alert-success');
                userFormMessage.classList.add('alert-danger');
                userFormMessage.textContent = data.message || 'Error al guardar usuario';
                userFormMessage.classList.remove('d-none');
            }
        } catch (error) {
            console.error('Error saving user:', error);
            userFormMessage.classList.remove('alert-success');
            userFormMessage.classList.add('alert-danger');
            userFormMessage.textContent = 'Error de conexión con el servidor';
            userFormMessage.classList.remove('d-none');
        }
    };

    const deleteUser = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/usuarios/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.ok) {
                alert('Usuario eliminado correctamente.');
                fetchUsers();
            } else {
                const data = await response.json();
                alert(data.message || 'Error al eliminar usuario.');
            }
        } catch (error) {
            console.error('Error deleting user:', error);
            alert('Error de conexión con el servidor.');
        }
    };

    const filterUsers = () => {
        const searchTerm = searchUserInput.value.toLowerCase();
        const filteredUsers = users.filter(user => 
            user.correo_electronico.toLowerCase().includes(searchTerm) ||
            user.nombre_completo.toLowerCase().includes(searchTerm)
        );
        renderUsers(filteredUsers);
    };

    // Event Listeners
    userForm.addEventListener('submit', saveUser);
    addUserBtn.addEventListener('click', () => {
        userModalLabel.textContent = 'Agregar Usuario';
        userForm.reset();
        userIdInput.value = '';
        userPasswordInput.setAttribute('required', 'required'); // Contraseña requerida al crear
        userPasswordSmall.textContent = 'La contraseña es requerida para nuevos usuarios.';
        userFormMessage.classList.add('d-none');
        userModal.show();
    });
    searchUserInput.addEventListener('keyup', filterUsers);

    // Manejar el cierre del modal para limpiar mensajes y resetear el formulario
    userModalElement.addEventListener('hidden.bs.modal', () => {
        userForm.reset();
        userIdInput.value = '';
        userPasswordInput.removeAttribute('required');
        userPasswordSmall.textContent = 'Dejar en blanco para no cambiar la contraseña.';
        userFormMessage.classList.add('d-none');
    });

    // Iniciar la carga de datos tan pronto como el script se carga
    fetchUsers();

})();
