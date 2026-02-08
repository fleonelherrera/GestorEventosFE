# Gestor de Eventos - FrontEnd

Interfaz de usuario moderna, reactiva y de alto rendimiento desarrollada con **Vue 3** y **Vite**. Esta aplicación se conecta a la API de Gestor de Eventos (https://github.com/fleonelherrera/GestorEventosBE/) para ofrecer una experiencia completa de administración y participación en eventos deportivos y sociales.

## Tecnologías y Herramientas

* **Framework:** Vue 3
* **Build Tool:** Vite
* **Routing:** Vue Router
* **Estilos:** Bootstrap 5
* **Cliente HTTP:** Axios (con configuración de Interceptores para JWT)
* **Estado:** Manejo de persistencia mediante LocalStorage

## Funcionalidades Principales

- **Autenticación de Usuarios:** Login y Registro integrados con validaciones de sesión.
- **Gestión de Eventos:** Panel completo (CRUD) para que los usuarios puedan crear, editar y eliminar sus propios eventos.
- **Exploración de Eventos:** Listado dinámico de eventos disponibles con detalles técnicos.
- **Sistema de Inscripción:** Flujo de reserva de entradas con validación de disponibilidad.
- **Perfil de Usuario:** Visualización y edición de datos personales.
- **Seguridad:** Protección de rutas (Navigation Guards) según el estado de autenticación.