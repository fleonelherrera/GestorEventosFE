<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/services/api';

const route = useRoute();
const router = useRouter();
const cargando = ref(true);
const enviando = ref(false);
const msjError = ref('');

const evento = ref({
   titulo: '',
   descripcion: '',
   tipo: 'Publico',
   precioEntrada: 0,
   portadaUrl: '',
   ubicacion: '',
   fecha: '',
   capacidadMax: 10
});

// CARGO LOS DATOS DEL EVENTO AL ENTRAR EN LA PAGINA
const obtenerEvento = async () => {
   try {
      const id = route.params.id;
      const response = await api.get(`/evento/${id}`);

      if (response.data.esExitoso) {
         const data = response.data.resultado;

         // FORMATEO DE FECHA
         if (data.fecha) {
            data.fecha = data.fecha.substring(0, 16);
         }

         evento.value = data;
      } else {
         msjError.value = "No se encontró el evento.";
      }
   } catch (error) {
      console.error("Error al obtener detalle: ", error);
      msjError.value = "Error al cargar los datos del evento.";
   } finally {
      cargando.value = false;
   }
};

// ENVIO LOS DATOS ACTUALIZADOS
const actualizarEvento = async () => {
   enviando.value = true;
   msjError.value = '';

   try {
      const datosAEnviar = {
         ...evento.value,
         portadaUrl: evento.value.portadaUrl || 'none'
      };

      const response = await api.put(`/evento/${evento.value.id}`, datosAEnviar);

      if (response.data.esExitoso) {
         router.push({ name: 'mis-eventos' }); // REDIRIJO A LA LISTA DE EVENTOS DEL USUARIO
      } else {
         msjError.value = response.data.mensajesDeError?.[0] || 'Error al actualizar evento.';
      }
   } catch (error) {
      console.error("Error: ", error);
      msjError.value = "Hubo un problema al conectar con el servidor.";
   } finally {
      enviando.value = false;
   }
};

onMounted(obtenerEvento);
</script>

<template>
   <div class="row justify-content-center align-items-center" style="min-height: 80vh;">
      <div class="col-12 col-md-8 col-lg-6 my-5">
         <div v-if="cargando" class="text-center">
            <div class="spinner-border text-primary" role="status"></div>
            <p class="mt-2">Cargando datos del evento...</p>
         </div>

         <div v-else class="card shadow-sm">
            <div class="card-body p-4 p-md-5">
               <h2 class="text-center mb-4">Editar Evento</h2>

               <div v-if="msjError" class="alert alert-danger">{{ msjError }}</div>
               
               <form @submit.prevent="actualizarEvento">
                  <div class="mb-3">
                     <label for="titulo" class="form-label fw-bold">Título del Evento</label>
                     <input v-model="evento.titulo" type="text" class="form-control" id="titulo" required>
                  </div>
                  
                  <div class="row">
                     <div class="col-md-6 mb-3">
                        <label for="fecha" class="form-label fw-bold">Fecha y Hora</label>
                        <input v-model="evento.fecha" type="datetime-local" class="form-control" id="fecha">
                     </div>
                     <div class="col-md-6 mb-3">
                        <label for="tipo" class="form-label fw-bold">Tipo de Evento</label>
                        <select v-model="evento.tipo" class="form-select" id="tipo">
                           <option value="Publico">Público</option>
                           <option value="Privado">Privado</option>
                        </select>
                     </div>
                  </div>
                  
                  <div class="mb-3">
                     <label for="ubicacion" class="form-label fw-bold">Ubicación</label>
                     <input v-model="evento.ubicacion" type="text" class="form-control" id="ubicacion" required>
                  </div>
                  
                  <div class="row">
                     <div class="col-md-6 mb-3">
                        <label for="capacidad" class="form-label fw-bold">Capacidad Máxima</label>
                        <input v-model="evento.capacidadMax" type="number" class="form-control" id="capacidad" min="1">
                     </div>
                     <div class="col-md-6 mb-3">
                        <label for="precio" class="form-label fw-bold">Precio Entrada</label>
                        <input v-model="evento.precioEntrada" type="number" class="form-control" id="precio" step="0.01">
                     </div>
                  </div>
                  
                  <div class="mb-3">
                     <label for="portada" class="form-label fw-bold">URL de la Portada</label>
                     <input v-model="evento.portadaUrl" type="url" class="form-control" id="portada">
                  </div>
                  
                  <div class="mb-4">
                     <label for="descripcion" class="form-label fw-bold">Descripción</label>
                     <textarea v-model="evento.descripcion" class="form-control" id="descripcion" rows="3" required></textarea>
                  </div>
                  
                  <div class="d-grid gap-2">
                     <button type="submit" class="btn btn-primary py-2" :disabled="enviando">
                        <span v-if="enviando" class="spinner-border spinner-border-sm me-2"></span>
                        {{ enviando ? 'Guardando cambios...' : 'Guardar Cambios' }}
                     </button>
                     <router-link :to="{ name: 'mis-eventos' }" class="btn btn-outline-secondary py-2">
                        Cancelar
                     </router-link>
                  </div>
               </form>
            </div>
         </div>
      </div>
   </div>
</template>