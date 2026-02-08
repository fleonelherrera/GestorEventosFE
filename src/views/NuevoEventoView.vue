<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/services/api';

const router = useRouter();
const cargando = ref(false);
const msjError = ref('');

const nuevoEvento = ref({
   titulo: '',
   descripcion: '',
   tipo: 'Publico',
   precioEntrada: 0,
   portadaUrl: '',
   ubicacion: '',
   fecha: '',
   capacidadMax: 10
});

const crearEvento = async () => {
   cargando.ref = true;
   msjError.value = '';

   try {
      // SI LA URL ESTA VACIA MANDO 'NONE'
      const datosAEnviar = {
         ...nuevoEvento.value,
         portadaUrl: nuevoEvento.value.portadaUrl || 'none'
      };

      const response = await api.post('/evento', datosAEnviar);

      if (response.data.esExitoso) {
         router.push({ name: 'home' });
      } else {
         msjError.value = response.data.mensajesDeError[0] || 'Error al crear el evento';
      }
   } catch (error) {
      console.error("Error: ", error);
      msjError.value = "Hubo un problema al conectar con el servidor.";
   } finally {
      cargando.value = false;
   }
};
</script>

<template>
   <div class="row justify-content-center align-items-center" style="min-height: 80vh;">
      <div class="col-12 col-md-8 col-lg-6">
         <div class="card shadow-sm">
            <div class="card-body p-4 p-md-5">
               
               <h2 class="text-center mb-4">Crear Nuevo Evento</h2>

               <div v-if="msjError" class="alert alert-danger">{{ msjError }}</div>
               
               <form @submit.prevent="crearEvento">
                  <div class="mb-3">
                     <label for="titulo" class="form-label">Título del Evento</label>
                     <input v-model="nuevoEvento.titulo" type="text" class="form-control" id="titulo" required placeholder="Ej: Torneo de Verano">
                  </div>
                  
                  <div class="row">
                     <div class="col-md-6 mb-3">
                        <label for="fecha" class="form-label">Fecha y Hora</label>
                        <input v-model="nuevoEvento.fecha" type="datetime-local" class="form-control" id="fecha">
                     </div>
                     <div class="col-md-6 mb-3">
                        <label for="tipo" class="form-label">Tipo de Evento</label>
                        <select v-model="nuevoEvento.tipo" class="form-select" id="tipo">
                           <option value="Publico">Público</option>
                           <option value="Privado">Privado</option>
                        </select>
                     </div>
                  </div>
                  
                  <div class="mb-3">
                     <label for="ubicacion" class="form-label">Ubicación</label>
                     <input v-model="nuevoEvento.ubicacion" type="text" class="form-control" id="ubicacion" required placeholder="Dirección o nombre del lugar">
                  </div>
                  
                  <div class="row">
                     <div class="col-md-6 mb-3">
                        <label for="capacidad" class="form-label">Capacidad Máxima</label>
                        <input v-model="nuevoEvento.capacidadMax" type="number" class="form-control" id="capacidad" min="1">
                     </div>
                     <div class="col-md-6 mb-3">
                        <label for="precio" class="form-label">Precio Entrada</label>
                        <input v-model="nuevoEvento.precioEntrada" type="number" class="form-control" id="precio" step="0.01" placeholder="0.00">
                     </div>
                  </div>
                  
                  <div class="mb-3">
                     <label for="portada" class="form-label">URL de la Portada</label>
                     <input v-model="nuevoEvento.portadaUrl" type="url" class="form-control" id="portada" placeholder="https://...">
                  </div>
                  
                  <div class="mb-4">
                     <label for="descripcion" class="form-label">Descripción</label>
                     <textarea v-model="nuevoEvento.descripcion" class="form-control" id="descripcion" rows="3" required></textarea>
                  </div>
                  
                  <div class="d-grid">
                     <button type="submit" class="btn btn-primary py-2" :disabled="cargando">
                        <span v-if="cargando" class="spinner-border spinner-border-sm me-2"></span>
                        {{ cargando ? 'Publicando...' : 'Publicar Evento' }}
                     </button>
                  </div>
               </form>
               
               <div class="text-center mt-4">
                  <p class="small text-secondary mb-0">
                     <router-link to="/" class="text-decoration-none text-secondary">
                        Cancelar y volver al inicio
                     </router-link>
                  </p>
               </div>
               
            </div>
         </div>
      </div>
   </div>
</template>

<style scoped>
/* Sin estilos extra */
</style>