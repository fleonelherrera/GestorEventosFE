<script setup>
import { defineProps } from 'vue';

const props = defineProps({
   evento: {
      type: Object,
      required: true
   }
});

const imagenDefault = "https://picsum.photos/600/400";
</script>

<template>
   <div class="card h-100 shadow-sm">
      <img 
         :src="evento.portadaUrl !== 'none' ? evento.portadaUrl : imagenDefault" 
         class="card-img-top" 
         :alt="evento.titulo"
      >

      <div class="card-body d-flex flex-column">
         <h5 class="card-title">{{ evento.titulo }}</h5>
         <p class="card-text">{{ evento.descripcion }}</p>

         <router-link
         :to="{ name: 'evento', params: { id: evento.id} }"
         class="btn btn-primary mt-auto"
         >
            Ver más
         </router-link>
      </div>
   </div>
</template>

<style scoped>
.card-img-top {
   height: 280px;
   object-fit: cover;
}
</style>