<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api';

const cargando = ref(true);
const enviando = ref(false);
const feedback = ref({ texto: '', tipo: '' });

const usuario = ref({
   nombre: '',
   apellido: '',
   dni: '',
   correo: '',
   celular: ''
});

const obtenerDatos = async () => {
   try {
      const response = await api.get('/usuario/mi-perfil');
      if (response.data.esExitoso) {
         usuario.value = response.data.resultado;
      }
   } catch (error) {
      feedback.value = { texto: 'No se pudieron cargar los datos.', tipo: 'danger' };
   } finally {
      cargando.value = false;
   }
};

const guardarCambios = async () => {
   enviando.value = true;
   feedback.value = { texto: '', tipo: ''};

   try {
      const response = await api.put('/usuario/editar-perfil', usuario.value);
      if (response.data.esExitoso) {
         feedback.value = { text: 'Perfil actualizado con éxito.', tipo: 'success' };

         // ACTUALIZO EL NOMBRE EN EL LOCALSTORAGE POR SI CAMBIO
         localStorage.setItem('nombreUsuario', usuario.value.nombre);
      } else {
         feedback.value = {
            texto: response.data.mensajesDeError?.[0] || 'Error al actualizar.',
            tipo: 'danger'
         };
      }
   } catch (error) {
      feedback.value = { texto: 'Error de conexion con el servidor.', tipo: 'danger' };
   } finally {
      enviando.value = false;
   }
};

onMounted(obtenerDatos);
</script>

<template>
   <div class="container my-5">
      <div class="row justify-content-center">
         <div class="col-md-8 col-lg-6">
            <div class="d-flex align-items-center mb-4">
               <router-link to="/perfil" class="btn btn-outline-secondary btn-sm me-3">
                  <i class="bi bi-arrow-left"></i>
               </router-link>
               <h2 class="fw-bold mb-0">Datos Personales</h2>
            </div>

            <div v-if="cargando" class="text-center my-5">
               <div class="spinner-border text-primary" role="status"></div>
            </div>

            <div v-else class="card shadow border-0">
               <div class="card-body p-4">
                  <div v-if="feedback.texto" :class="['alert', `alert-${feedback.tipo}`, 'mb-4']">
                     {{ feedback.texto }}
                  </div>

                  <form @submit.prevent="guardarCambios">
                     <div class="row mb-3">
                        <div class="col-md-6">
                           <label class="form-label fw-bold">Nombre</label>
                           <input v-model="usuario.nombre" type="text" class="form-control" required>
                        </div>
                        <div class="col-md-6">
                           <label class="form-label fw-bold">Apellido</label>
                           <input v-model="usuario.apellido" type="text" class="form-control" required>
                        </div>
                     </div>
                           
                     <div class="mb-3">
                        <label class="form-label fw-bold">DNI</label>
                        <input v-model="usuario.dni" type="text" class="form-control" required>
                     </div>

                     <div class="mb-3">
                        <label class="form-label fw-bold">Correo Electrónico</label>
                        <input v-model="usuario.correo" type="email" class="form-control" required>
                     </div>

                     <div class="mb-4">
                        <label class="form-label fw-bold">Celular</label>
                        <input v-model="usuario.celular" type="tel" class="form-control">
                     </div>

                     <div class="d-grid">
                        <button type="submit" class="btn btn-primary py-2 fw-bold" :disabled="enviando">
                           <span v-if="enviando" class="spinner-border spinner-border-sm me-2"></span>
                           {{ enviando ? 'Guardando...' : 'Guardar Cambios' }}
                        </button>
                     </div>
                  </form>
               </div>
            </div>
         </div>
      </div>
   </div>
</template>