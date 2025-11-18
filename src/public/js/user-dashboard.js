/**
 * User Dashboard JavaScript
 * JAMConnect - Dashboard para músicos
 */

document.addEventListener('DOMContentLoaded', () => {
  // MODO DEMO: Permitir acceso sin autenticación para ver la interfaz
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // Si no hay token, usar datos de demo
  const demoUser = {
    name: 'Demo Usuario',
    email: 'demo@jamconnect.com',
    isDemo: true
  };

  const currentUser = token ? user : demoUser;

  // Cargar información del usuario
  if (currentUser.name) {
    document.getElementById('userName').textContent = currentUser.name.split(' ')[0];
    document.getElementById('userNameWelcome').textContent = currentUser.name.split(' ')[0];
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileEmail').textContent = currentUser.email;
  }

  // Mostrar banner de modo demo si no está autenticado
  if (!token) {
    showDemoBanner();
  }

  // Navegación entre secciones
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.section');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionId = item.dataset.section;

      // Actualizar navegación activa
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');

      // Mostrar sección correspondiente
      sections.forEach(section => section.classList.remove('active'));
      const targetSection = document.getElementById(`${sectionId}-section`);
      if (targetSection) {
        targetSection.classList.add('active');
      }
    });
  });

  // Toggle sidebar en móvil
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.querySelector('.sidebar');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });
  }

  // Cerrar sidebar al hacer clic fuera (móvil)
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024) {
      if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
        sidebar.classList.remove('active');
      }
    }
  });

  // Logout
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      if (token) {
        if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = 'index.html';
        }
      } else {
        // Modo demo - ir a login
        window.location.href = 'login.html';
      }
    });
  }

  // Función para mostrar banner de modo demo
  function showDemoBanner() {
    const banner = document.createElement('div');
    banner.className = 'demo-banner';
    banner.innerHTML = `
      <i class="bi bi-info-circle"></i>
      <span>Estás en modo demo. <a href="login.html">Inicia sesión</a> o <a href="register.html">regístrate</a> para acceder a todas las funcionalidades.</span>
      <button class="close-banner"><i class="bi bi-x"></i></button>
    `;
    document.body.appendChild(banner);

    // Cerrar banner
    banner.querySelector('.close-banner').addEventListener('click', () => {
      banner.remove();
    });

    // Auto-cerrar después de 10 segundos
    setTimeout(() => {
      if (banner.parentElement) {
        banner.remove();
      }
    }, 10000);
  }

  // Simulación de búsqueda
  const searchBtn = document.querySelector('.btn-search');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      const searchInput = document.querySelector('.header-search input');
      if (searchInput && searchInput.value) {
        alert(`Buscando: ${searchInput.value}`);
        // Aquí iría la lógica real de búsqueda
      }
    });
  }

  // Simulación de envío de mensajes
  const btnSend = document.querySelector('.btn-send');
  if (btnSend) {
    btnSend.addEventListener('click', () => {
      const messageInput = document.querySelector('.chat-input input');
      if (messageInput && messageInput.value) {
        const messagesContainer = document.querySelector('.chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message sent';
        messageDiv.innerHTML = `
          <p>${messageInput.value}</p>
          <span class="message-time">Ahora</span>
        `;
        messagesContainer.appendChild(messageDiv);
        messageInput.value = '';
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
      }
    });

    // Enter para enviar mensaje
    const messageInput = document.querySelector('.chat-input input');
    if (messageInput) {
      messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          btnSend.click();
        }
      });
    }
  }

  // Simulación de contactar músico
  document.querySelectorAll('.btn-primary-small').forEach(btn => {
    btn.addEventListener('click', function() {
      const musicianName = this.closest('.musician-card').querySelector('h3').textContent;
      alert(`Iniciando conversación con ${musicianName}`);
      // Aquí iría la lógica real para iniciar conversación
    });
  });

  // Cargar datos simulados (en producción vendría del API)
  loadDashboardData();
});

/**
 * Carga datos simulados del dashboard
 * En producción, esto haría llamadas al API
 */
function loadDashboardData() {
  // Aquí irían las llamadas al API para cargar:
  // - Estadísticas del usuario
  // - Actividad reciente
  // - Músicos sugeridos
  // - Mensajes
  // - Notificaciones
  // - Eventos
  // etc.

  console.log('Dashboard cargado con datos simulados');
}
