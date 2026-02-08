<script setup>
import {ref} from 'vue';
import { useRouter } from 'vue-router';
import api from '@/services/api';

const router = useRouter();
const msjError = ref('');
const formulario = ref({
   Nombre: '',
   Apellido: '',
   Dni: '',
   Correo: '',
   NombreUsuario: '',
   Clave: '',
   Celular: '',
});

const handleRegistro = async() => {
   try {
      const response = await api.post('/usuario/registrar', formulario.value);

      // SI EL REGISTRO ES OK, REDIRIGIMOS AL LOGIN
      alert("Usuario registrado con éxito");
      router.push({name: 'login'});

   } catch (error) {
      msjError.value = error.response?.data?.message || "Error al registrar el usuario";
      console.error(error);
   }
};
</script>

<template>
   <div class="row justify-content-center align-items-center" style="min-height: 80vh;">
      <div class="col-12 col-md-8 col-lg-6">
         <div class="card shadow-sm">
            <div class="card-body p-4 p-md-5">
               
               <h2 class="text-center mb-4">Crear Cuenta</h2>
               
               <form @submit.prevent="handleRegistro">
                  <div class="row">
                     <div class="col-md-6 mb-3">
                        <label for="nombre" class="form-label">Nombre</label>
                        <input v-model="formulario.Nombre" type="text" class="form-control" id="nombre">
                     </div>
                     <div class="col-md-6 mb-3">
                        <label for="apellido" class="form-label">Apellido</label>
                        <input v-model="formulario.Apellido" type="text" class="form-control" id="apellido">
                     </div>
                  </div>
                  
                  <div class="row">
                     <div class="col-md-6 mb-3">
                        <label for="dni" class="form-label">DNI</label>
                        <input v-model="formulario.Dni" type="text" class="form-control" id="dni">
                     </div>
                     <div class="col-md-6 mb-3">
                        <label for="celular" class="form-label">Celular</label>
                        <input v-model="formulario.Celular" type="tel" class="form-control" id="celular">
                     </div>
                  </div>
                  
                  <div class="mb-3">
                     <label for="email" class="form-label">Correo electrónico</label>
                     <input v-model="formulario.Correo" type="email" class="form-control" id="email" placeholder="nombre@ejemplo.com">
                  </div>
                  
                  <div class="mb-3">
                     <label for="usuario" class="form-label">Nombre de usuario</label>
                     <input v-model="formulario.NombreUsuario" type="text" class="form-control" id="usuario">
                  </div>
                  
                  <div class="mb-4">
                     <label for="password" class="form-label">Contraseña</label>
                     <input v-model="formulario.Clave" type="password" class="form-control" id="password" placeholder="********">
                  </div>
                  
                  <div class="d-grid">
                     <button type="submit" class="btn btn-primary py-2">
                        Registrarse
                     </button>
                  </div>
               </form>
               <p v-if="msjError" style="color: red">{{ msjError }}</p>
               <div class="text-center mt-4">
                  <p class="small text-secondary mb-0">
                     ¿Ya tienes una cuenta? 
                     <router-link to="login" class="text-decoration-none fw-bold">
                        Inicia sesión aquí
                     </router-link>
                  </p>
               </div>
            </div>
         </div>
      </div>
   </div>
</template>

<style scoped>
</style>