<script setup>
import { useRouter } from 'vue-router';
import { ref, onMounted } from 'vue';

const router = useRouter();
const estaLogueado = ref(false);
const nombreUsuario = ref('');

const verificarSesion = () => {
   const token = localStorage.getItem('token');
   const nombre = localStorage.getItem('nombreUsuario');

   if (token) {
      estaLogueado.value = true;
      nombreUsuario.value = nombre || 'Usuario';
   } else {
      estaLogueado.value = false;
   }
};

const cerrarSesion = () => {
   localStorage.clear();
   estaLogueado.value = false;
   router.push({ name: 'home' }).then(() => {
      window.location.reload() // FUERZO RECARGA PARA LIMPIAR ESTADOS
   });
};

onMounted(verificarSesion);
</script>

<template>
   <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
         <router-link to="/" class="navbar-brand">GestorEventos</router-link>

         <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
         </button>

         <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto align-items-center">
               <li class="nav-item">
                  <router-link class="nav-link" :to="estaLogueado ? { name: 'crear-evento' } : { name: 'login' }">
                     Crear Evento
                  </router-link>
               </li>

               <li v-if="!estaLogueado" class="nav-item">
                  <router-link class="nav-link" :to="{ name: 'login' }">Iniciar Sesión</router-link>
               </li>

               <li v-else class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                     Hola, {{ nombreUsuario }}
                  </a>
                  <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                     <li><router-link class="dropdown-item" to="/perfil">Mi perfil</router-link></li>
                     <li><router-link class="dropdown-item" to="/editar-datos">Editar perfil</router-link></li>
                     <li><hr class="dropdown-divider"></li>
                     <li><button @click="cerrarSesion" class="dropdown-item text-danger">Cerrar sesión</button></li>
                  </ul>
               </li>
            </ul>
         </div>
      </div>
   </nav>
</template>

<style scoped>
.row {
   min-height: 60vh;
}
</style>