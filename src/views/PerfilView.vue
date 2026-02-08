<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const nombreUsuario = ref('');

onMounted(() => {
   // RECUPERO EL NOMBRE DEL USUARIO
   nombreUsuario.value = localStorage.getItem('nombreUsuario') || 'Usuario';
});

const cerrarSesion = () => {
   localStorage.clear();

   // REDIRIJO AL HOME Y FUERZO RECARGA
   window.location.href = '/';
};
</script>

<template>
   <div class="container my-5">
      <div class="row">
         <div class="col-12 text-start">
            <h1 class="display-5 fw-bold mb-2">¡Bienvenido, {{ nombreUsuario }}!</h1>
            <p class="lead text-secondary mb-4">
               Desde tu perfil podrás administrar tus datos, revisar tus tickets comprados y crear tus propios eventos.
            </p>

            <hr class="mb-4">

            <h4 class="fw-bold mb-4">Perfil de usuario:</h4>
            
            <div class="d-flex flex-wrap gap-3">
               <router-link to="/mis-tickets" class="btn btn-outline-primary px-4 py-3 shadow-sm d-flex align-items-center">
                  <i class="bi bi-ticket-perforated me-2 fs-5"></i> Mis tickets
               </router-link>

               <router-link to="/mis-eventos" class="btn btn-outline-primary px-4 py-3 shadow-sm d-flex align-items-center">
                  <i class="bi bi-calendar-event me-2 fs-5"></i> Mis eventos
               </router-link>

               <router-link to="/editar-datos" class="btn btn-outline-primary px-4 py-3 shadow-sm d-flex align-items-center">
                  <i class="bi bi-person-gear me-2 fs-5"></i> Datos personales
               </router-link>
            
               <button @click="cerrarSesion" class="btn btn-outline-danger px-4 py-3 shadow-sm d-flex align-items-center">
                  <i class="bi bi-box-arrow-right me-2 fs-5"></i> Cerrar sesión
               </button>
            </div>
         </div>
      </div>
   </div>
</template>

<style scoped>
.btn-outline-primary, .btn-outline-danger {
   border-width: 2px;
   font-weight: 500;
   min-width: 180px;
   justify-content: center;
}

.btn:hover {
   transform: translateY(-3px);
   transition: transform 0.2s ease;
}
</style>