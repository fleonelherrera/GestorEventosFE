<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/services/api';

const route = useRoute();
const router = useRouter();
const evento = ref(null);
const cargando = ref(true);
const inscribiendo = ref(false);
const mensajeFeedback = ref({ texto: '', tipo: '' });
const imagenDefault = "https://picsum.photos/600/400";

const obtenerDetalle = async() => {
   try {
      const id = route.params.id;
      const response = await api.get(`/evento/${id}`);

      if (response.data.esExitoso) {
         evento.value = response.data.resultado;
      }
   } catch (error) {
      console.error("Error al obtener el detalle: ", error);
   } finally {
      cargando.value = false;
   }
};

const formatearFecha = (fechaRaw) => {
   const fecha = new Date(fechaRaw);

   const dia = fecha.getDate();
   const mes = fecha.toLocaleString('es-AR', { month: 'long'});
   const anio = fecha.getFullYear();
   const hora = String(fecha.getHours()).padStart(2, '0');
   const minutos = String(fecha.getMinutes()).padStart(2, '0');

   return `${dia} de ${mes} de ${anio} a las ${hora}:${minutos}`;
};

const formatearPrecio = (precio) => {
   return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(precio);
};

const inscribirseAlEvento = async () => {
   const token = localStorage.getItem('token');
   console.log(evento.value.id)

   // VERIFICO SI ESTA LOGUEADO EL USUARIO
   if (!token) {
      router.push({ name: 'login'});
      return;
   }

   inscribiendo.value = true;
   mensajeFeedback.value = { texto: '', tipo: '' };

   try {
      // POST AL BACKEND. ENVIAMOS EL ID DEL EVENTO ACTUAL.
      const response = await api.post('/inscripcion', {
         eventoId: evento.value.id
      });

      console.log(response);

      if (response.data.esExitoso) {
         mensajeFeedback.value = {
            texto: '¡Inscripción exitosa! Te esperamos.',
            tipo: 'success'
         };
      } else {
         mensajeFeedback.value = {
            texto: response.data.mensajesDeError?.[0] || 'No se pudo completar la inscripción.',
            tipo: 'danger'
         };
      }
   } catch (error) {
      mensajeFeedback.value = {
         texto: error.response?.data?.mensajesDeError?.[0] || 'Error al procesar la inscripcion.',
         tipo: 'danger'
      };
   } finally {
      inscribiendo.value = false;
   }
};

onMounted(obtenerDetalle);
</script>

<template>
   <div class="container my-5">
      <div v-if="cargando" class="text-center my-5">
         <div class="spinner-border text-primary" role="status"></div>
      </div>

      <div v-else-if="evento" class="row">
         <div class="col-md-6 mb-4">
            <img 
            :src="evento.portadaUrl !== 'none' ? evento.portadaUrl : imagenDefault" 
            class="img-fluid rounded shadow-sm w-100" 
            :alt="evento.titulo"
            style="object-fit: cover; min-height: 400px;"
            >
         </div>

         <div class="col-md-6">
            <div class="mb-2">
               <span class="badge bg-primary me-2">{{ evento.tipo }}</span>
            </div>

            <h1 class="display-5 fw-bold mb-3">{{ evento.titulo }}</h1>
         
            <p class="lead text-secondary mb-4">
               {{ evento.descripcion }}
            </p>
         
            <div class="card bg-light border-0 mb-4">
               <div class="card-body">
                  <div class="d-flex align-items-center mb-3">
                     <strong class="me-3" style="width: 80px;">Fecha:</strong>
                     <span>{{ formatearFecha(evento.fecha) }}</span>
                  </div>
                  <div class="d-flex align-items-center mb-3">
                     <strong class="me-3" style="width: 80px;">Lugar:</strong>
                     <span>{{ evento.ubicacion }}</span>
                  </div>
                  <div class="d-flex align-items-center">
                     <strong class="me-3" style="width: 80px;">Precio:</strong>
                     <span class="fs-5 fw-bold text-success">{{ formatearPrecio(evento.precioEntrada) }}</span>
                  </div>
               </div>
            </div>

            <div v-if="mensajeFeedback.texto" :class="['alert', `alert-${mensajeFeedback.tipo}`, 'mt-3']">
               {{ mensajeFeedback.texto }}
            </div>

            <div class="d-grid gap-2 d-md-flex">
               <button
               @click="inscribirseAlEvento"
               class="btn btn-primary btn-lg px-4 flex-grow-1"
               :disabled="inscribiendo">
                  <span v-if="inscribiendo" class="spinner-border spinner-border-sm me-2"></span>
                  {{  inscribiendo ? 'Procesando...' : 'Inscribirse' }}
               </button>

               <router-link :to="{ name: 'home' }" class="btn btn-outline-secondary btn-lg px-4">
                  Volver
               </router-link>
            </div>
         </div>
      </div>

      <div v-else class="alert alert-danger text-center">
         No se pudo cargar la información del evento.
      </div>
   </div>
</template>