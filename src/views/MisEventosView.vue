<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api';

const eventos = ref([]);
const cargando = ref(true);
const msjError = ref('');

const obtenerMisEventos = async () => {
   try {
      const response = await api.get('evento/mis-eventos');
      if (response.data.esExitoso) {
         eventos.value = response.data.resultado;
      } else {
         msjError.value = response.data.mensajesDeError?.[0] || 'Error al cargar tus eventos.';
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
      month: 'short',
      year: 'numeric'
   });
};

const eliminarEvento = async (id) => {
   if (confirm('Estas seguro de que deseas eliminar este evento?')) {
      try {
         const response = await api.delete(`/evento/${id}`);

         if (response.data.esExitoso) {
            // FILTRO LA LISTA LOCAL PARA ELIMINAR EL EVENTO SIN RECARGAR LA PAGINA
            eventos.value = eventos.value.filter(e => e.id !== id);
         }
      } catch (error) {
         alert("Error al eliminar el evento: " + (error.response?.data?.mensajesDeError[0] || "Error desconocido"));
      }
   }
};

onMounted(obtenerMisEventos);
</script>

<template>
   <div class="container my-5">
      <div class="d-flex justify-content-between align-items-center mb-4">
         <div class="d-flex align-items-center">
            <router-link to="/perfil" class="btn btn-outline-secondary btn-sm me-3">
               <i class="bi bi-arrow-left"></i>
            </router-link>
            <h2 class="fw-bold mb-0">Mis Eventos Creados</h2>
         </div>
         <router-link to="/crear-evento" class="btn btn-primary">
            <i class="bi bi-plus-lg me-2"></i>Crear Nuevo
         </router-link>
      </div>

      <div v-if="cargando" class="text-center my-5">
         <div class="spinner-border text-primary" role="status"></div>
      </div>

      <div v-else-if="msjError" class="alert alert-danger">
         {{ msjError }}
      </div>

      <div v-else-if="eventos.length === 0" class="card border-dashed py-5 text-center">
         <div class="card-body">
            <i class="bi bi-calendar-x display-3 text-secondary mb-3"></i>
            <p class="lead">No has creado ningún evento todavía.</p>
            <router-link to="/crear-evento" class="btn btn-primary btn-lg">
               ¡Comienza ahora!
            </router-link>
         </div>
      </div>

      <div v-else class="row">
         <div v-for="evento in eventos" :key="evento.id" class="col-12 mb-3">
            <div class="card shadow-sm border-0">
               <div class="card-body d-flex align-items-center p-3">
                  <div class="flex-grow-1">
                     <div class="d-flex align-items-center mb-1">
                        <h5 class="fw-bold mb-0 me-2">{{ evento.titulo }}</h5>
                        <span class="badge bg-light text-dark border">{{ evento.tipo }}</span>
                     </div>
                     <p class="text-secondary small mb-0">
                        <i class="bi bi-calendar-event me-2"></i>{{ formatearFecha(evento.fecha) }}
                        <span class="mx-2">|</span>
                        <i class="bi bi-geo-alt me-2"></i>{{ evento.ubicacion }}
                     </p>
                  </div>
                  <div class="d-flex gap-2">
                     <router-link :to="{ name: 'evento', params: { id: evento.id } }" class="btn btn-sm btn-outline-info">
                        <i class="bi bi-eye"></i>
                     </router-link>
                     <router-link :to=" { name: 'editar-evento', params: { id: evento.id } }" class="btn btn-sm btn-outline-warning">
                        <i class="bi bi-pencil"></i>
                     </router-link>
                     <button
                     @click="eliminarEvento(evento.id)"
                     class="btn btn-sm btn-outline-danger"
                     title="Eliminar evento">
                        <i class="bi bi-trash"></i>
                     </button>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </div>
</template>