<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api';

const inscripciones = ref([]);
const cargando = ref(true);
const msjError = ref('');

const obtenerMisTickets = async () => {
   try {
      const response = await api.get('/inscripcion/mis-eventos');
      if (response.data.esExitoso) {
         inscripciones.value = response.data.resultado;
      } else {
         msjError.value = response.data.mensajesDeError?.[0] || 'Error al cargar tickets';
      }
   } catch (error) {
      msjError.value = 'No se pudo conectar con el servidor.';
      console.error(error);
   } finally {
      cargando.value = false;
   }
};

const formatearFecha = (fechaRaw) => {
   return new Date(fechaRaw).toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
   });
};

onMounted(obtenerMisTickets);
</script>

<template>
   <div class="container my-5">
      <div class="d-flex align-items-center mb-4">
         <router-link to="/perfil" class="btn btn-outline-secondary btn-sm me-3">
            <i class="bi bi-arrow-left"></i>
         </router-link>
         <h2 class="fw-bold mb-0">Mis Tickets</h2>
      </div>

      <div v-if="cargando" class="text-center my-5">
         <div class="spinner-border text-primary" role="status"></div>
      </div>

      <div v-else-if="msjError" class="alert alert-danger">
         {{ msjError }}
      </div>

      <div v-else-if="inscripciones.length === 0" class="text-center my-5">
         <i class="bi bi-ticket-detailed display-1 text-secondary"></i>
         <p class="lead mt-3">Aún no tienes inscripciones a eventos.</p>
         <router-link to="/" class="btn btn-primary">Explorar eventos</router-link>
      </div>

      <div v-else class="row">
         <div v-for="item in inscripciones" :key="item.id" class="col-12 mb-3">
            <div class="card shadow-sm border-0">
               <div class="card-body d-flex align-items-center p-3">
                  <div class="flex-grow-1">
                     <h5 class="fw-bold mb-1">{{ item.evento.titulo }}</h5>
                     <p class="text-secondary small mb-0">
                        <i class="bi bi-calendar3 me-2"></i>{{ formatearFecha(item.evento.fecha) }}
                     </p>
                     <p class="text-secondary small mb-0">
                        <i class="bi bi-geo-alt me-2"></i>{{ item.evento.ubicacion }}
                     </p>
                  </div>
                  <div class="text-end">
                     <span class="badge bg-success mb-2 d-block">Confirmado</span>
                     <router-link :to="{ name: 'evento', params: { id: item.evento.id } }" class="btn btn-sm btn-outline-primary">
                        Ver detalle
                     </router-link>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </div>
</template>