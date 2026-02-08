<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api';
import EventoCard from '@/components/EventoCard.vue'

const eventos = ref([]);
const cargando = ref(true);

const obtenerEventos = async() => {
   try {
      const response = await api.get('/evento');

      // ACCEDO AL ATRIBUTO RESULTADO DE MI APIRESPONSE
      if (response.data.esExitoso) {
         eventos.value = response.data.resultado;
      }
   } catch (error) {
      console.error("Error al obtener eventos: ", error);
   } finally {
      cargando.value = false;
   }
};

onMounted(obtenerEventos);
</script>

<template>
   <div class="container my-5">
      <h1 class="mb-4">Eventos destacados</h1>

      <div v-if="cargando" class="text-center">
         <div class="spinner-border" role="status"></div>
      </div>

      <div v-else class="row g-4">
         <div
         v-for="evento in eventos"
         :key="evento.id"
         class="col-12 col-md-6 col-lg-3"
         >
            <EventoCard :evento="evento" />
         </div>
      </div>
   </div>
</template>