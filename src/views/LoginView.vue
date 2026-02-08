<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/services/api';

const router = useRouter();
const user = ref('');
const pass = ref('');
const msjError = ref('');

const handleLogin = async() => {
   try {
      // ENVIO CREDENCIALES A .NET
      const response = await api.post('/usuario/login', {
         NombreUsuario: user.value,
         Clave: pass.value
      });

      if (response.data.esExitoso) {
         // EXTRAIGO TOKEN Y USUARIO DE LA RESPUESTA
         const token = response.data.resultado.token;
         const usuario = response.data.resultado.usuario.nombre;

         // GUARDO EN LOCALSTORAGE
         localStorage.setItem('token', token);
         localStorage.setItem('nombreUsuario', usuario);

         // REDIRIJO A UNA RUTA PROTEGIDA
         window.location.href = '/';
      }

   } catch (error) {
      msjError.value = "Credenciales invalidas o error de conexion";
      console.error(error);
   }
}
</script>

<template>
   <div class="row justify-content-center align-items-center h-100">
      <div class="col-12 col-md-8 col-lg-5">
         <div class="card shadow-sm">
            <div class="card-body p-4">
               <h3 class="text-center mb-4">Iniciar Sesión</h3>
               
               <form @submit.prevent="handleLogin">
                  <div class="mb-3">
                     <label for="user" class="form-label">Usuario</label>
                     <input
                        type="text"
                        class="form-control"
                        id="user"
                        v-model="user"
                        placeholder="nombre@ejemplo.com"
                        required
                     >
                  </div>

                  <div class="mb-3">
                     <label for="password" class="form-label">Contraseña</label>
                     <input 
                        type="password" 
                        class="form-control" 
                        id="password" 
                        v-model="pass" 
                        placeholder="********" 
                        required
                     >
                  </div>

                  <div class="d-grid gap-2">
                     <button type="submit" class="btn btn-primary">
                        Ingresar
                     </button>
                  </div>
               </form>
               <p v-if="msjError" style="color: red">{{ msjError }}</p>
               <div class="text-center mt-3">
                  <p class="small text-secondary">
                     ¿No tienes cuenta? 
                     <router-link to="/registro" class="text-decoration-none">
                        Regístrate aquí
                     </router-link>
                  </p>
               </div>
            </div>
         </div>
      </div>
   </div>
</template>

<style scoped>
.row {
   min-height: 60vh;
}
</style>