document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    // Lógica para el toggle del sidebar
    const menuToggle = document.getElementById('menu-toggle');
    const wrapper = document.getElementById('wrapper');
    if (menuToggle && wrapper) {
        menuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            wrapper.classList.toggle('toggled');
        });
    }

    // Lógica para cerrar sesión
    const logoutButtons = document.querySelectorAll('#logoutButton, #logoutButtonDropdown');
    logoutButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('token');
            window.location.href = 'login.html';
        });
    });

    // Lógica para cargar contenido de módulos
    const navLinks = document.querySelectorAll('.sidebar .list-group-item-action');
    const moduleContent = document.getElementById('moduleContent');
    const currentModuleTitle = document.getElementById('currentModuleTitle');
    const dashboardMainContent = document.getElementById('dashboard-main-content');

    // Función para limpiar y cargar un nuevo script
    const loadScript = (moduleName) => {
        // Eliminar el script del módulo anterior si existe
        const oldScript = document.getElementById('module-script');
        if (oldScript) {
            oldScript.remove();
        }

        // Crear y añadir el nuevo script
        const script = document.createElement('script');
        script.id = 'module-script';
        script.src = `js/${moduleName}.js`;
        // El script se ejecutará automáticamente al cargarse.
        // Los scripts de los módulos ahora usan un patrón IIFE que se auto-ejecuta
        // o se adjuntan a window.currentModule.init() que es llamado por loadModule.
        // Vamos a estandarizar a un patrón que se auto-ejecuta.
        // La nueva estructura de los archivos de módulo se encargará de la inicialización.
        document.body.appendChild(script);
    };

    const loadModule = async (moduleName) => {
        try {
            const response = await fetch(`modules/${moduleName}.html`);
            if (!response.ok) {
                throw new Error(`No se pudo cargar el módulo ${moduleName}`);
            }
            const html = await response.text();
            moduleContent.innerHTML = html;
            if (dashboardMainContent) dashboardMainContent.classList.add('d-none'); // Ocultar dashboard principal

            loadScript(moduleName); // Cargar el script asociado

        } catch (error) {
            console.error('Error loading module:', error);
            moduleContent.innerHTML = `<div class="alert alert-danger">Error al cargar el contenido del módulo: ${moduleName}.html. Verifique que el archivo exista.</div>`;
        }
    };

    // Función para mostrar el contenido principal del dashboard
    const showDashboardMain = () => {
        if (dashboardMainContent) dashboardMainContent.classList.remove('d-none');
        moduleContent.innerHTML = ''; // Limpiar contenido de módulos
        currentModuleTitle.textContent = 'Dashboard';
        navLinks.forEach(nav => nav.classList.remove('active'));
        document.querySelector('.list-group-item-action[data-module="dashboard"]').classList.add('active');
    };

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');

            const moduleName = link.dataset.module;
            if (moduleName === 'dashboard') {
                showDashboardMain();
            } else if (moduleName) {
                currentModuleTitle.textContent = link.textContent.trim();
                loadModule(moduleName);
            }
        });
    });

    // Al cargar la página, mostrar el dashboard principal por defecto.
    const moduleFromHash = window.location.hash.substring(1);

    if (moduleFromHash && document.querySelector(`[data-module="${moduleFromHash}"]`)) {
        // Si hay un módulo en la URL, cárgalo
        document.querySelector(`[data-module="${moduleFromHash}"]`).click();
    } else {
        // De lo contrario, muestra el dashboard principal
        const dashboardLink = document.querySelector('[data-module="dashboard"]');
        dashboardLink.classList.add('active');
        showDashboardMain();
    }

    // Función para actualizar las tarjetas de estadísticas del dashboard
    const updateDashboardCards = async () => {
        const token = localStorage.getItem('token');
        const headers = { 'Authorization': `Bearer ${token}` };

        try {
            // Mapeo de endpoints a IDs de elementos
            const endpoints = {
                '/api/usuarios': 'usersCount',
                '/api/eventos': 'eventsCount',
                '/api/mensajes': 'messagesCount',
                '/api/reportes': 'reportsCount',
            };

            for (const [endpoint, elementId] of Object.entries(endpoints)) {
                const response = await fetch(endpoint, { headers });
                if (!response.ok) {
                    console.error(`Error al obtener datos de ${endpoint}: ${response.statusText}`);
                    const countElement = document.getElementById(elementId);
                    if (countElement) countElement.textContent = 'Error';
                    continue; // Continuar con el siguiente endpoint
                }
                const data = await response.json();
                const countElement = document.getElementById(elementId);
                if (countElement) {
                    // Asumimos que la API puede devolver un array o un objeto con una propiedad 'total' o 'count'
                    const count = Array.isArray(data) ? data.length : (data.total || data.count || 0);
                    countElement.textContent = count;
                }
            }
            // Una vez actualizadas las tarjetas, actualizamos el gráfico
            updateChart();
        } catch (error) {
            console.error('Error al actualizar las tarjetas del dashboard:', error);
        }
    };

    // --- Lógica del Gráfico ---
    let statsChart = null;
    const updateChart = () => {
        const ctx = document.getElementById('statsChart');
        if (!ctx) return;

        const usersCount = document.getElementById('usersCount').textContent;
        const eventsCount = document.getElementById('eventsCount').textContent;
        const messagesCount = document.getElementById('messagesCount').textContent;
        const reportsCount = document.getElementById('reportsCount').textContent;

        const data = {
            labels: ['Usuarios', 'Eventos', 'Mensajes', 'Reportes'],
            datasets: [{
                label: 'Total',
                data: [usersCount, eventsCount, messagesCount, reportsCount],
                backgroundColor: [
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(255, 99, 132, 0.6)'
                ],
                borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(255, 99, 132, 1)'
                ],
                borderWidth: 1
            }]
        };

        if (statsChart) {
            statsChart.data = data;
            statsChart.update();
        } else {
            statsChart = new Chart(ctx, {
                type: 'bar',
                data: data,
                options: {
                    scales: { y: { beginAtZero: true } },
                    plugins: { legend: { display: false } }
                }
            });
        }
    };

    // --- Lógica del Bloc de Notas ---
    const notesContainer = document.getElementById('notes-container');
    const noteForm = document.getElementById('noteForm');
    const noteInput = document.getElementById('noteInput');

    const fetchNotes = async () => {
        if (!notesContainer) return;
        try {
            const response = await fetch('/api/notes', { headers: { 'Authorization': `Bearer ${token}` } });
            if (!response.ok) {
                throw new Error(`Error al obtener notas: ${response.statusText}`);
            }
            const notes = await response.json();
            notesContainer.innerHTML = notes.map(note => `
                <p class="mb-1">
                    <strong class="text-primary">${note.author ? note.author.split('@')[0] : 'Anónimo'}</strong>: ${note.text}
                    <br>
                    <small class="text-muted">${new Date(note.timestamp).toLocaleString()}</small>
                </p>
            `).join('');
            notesContainer.scrollTop = notesContainer.scrollHeight; // Auto-scroll al final
        } catch (error) {
            console.error(error);
            if (notesContainer) notesContainer.innerHTML = '<p class="text-danger">No se pudieron cargar las notas.</p>';
        }
    };

    if (noteForm) {
        noteForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const text = noteInput.value.trim();
            if (text) {
                try {
                    const response = await fetch('/api/notes', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                        body: JSON.stringify({ text })
                    });
                    if (!response.ok) {
                        throw new Error('No se pudo guardar la nota.');
                    }
                    noteInput.value = '';
                    fetchNotes(); // Recargar notas
                } catch (error) {
                    console.error('Error al guardar la nota:', error);
                }
            }
        });
    }

    // Llamar a la función para actualizar las tarjetas al cargar la página
    updateDashboardCards();
    fetchNotes();
    setInterval(fetchNotes, 15000); // Actualizar notas cada 15 segundos

});