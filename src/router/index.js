import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import RegistroView from '@/views/RegistroView.vue'
import NuevoEventoView from '@/views/NuevoEventoView.vue'
import DetalleEventoView from '@/views/DetalleEventoView.vue'
import PerfilView from '@/views/PerfilView.vue'
import MisTicketsView from '@/views/MisTicketsView.vue'
import EditarPerfilView from '@/views/EditarPerfilView.vue'
import MisEventosView from '@/views/MisEventosView.vue'
import EditarEventoView from '@/views/EditarEventoView.vue'

const routes = [
   { path: '/'                  , name: 'home'         , component: HomeView },
   { path: '/login'             , name: 'login'        , component: LoginView },
   { path: '/registro'          , name: 'registro'     , component: RegistroView },
   { path: '/crear-evento'      , name: 'crear-evento' , component: NuevoEventoView },
   { path: '/evento/:id'        , name: 'evento'       , component: DetalleEventoView },
   { path: '/perfil'            , name: 'perfil'       , component: PerfilView },
   { path: '/mis-tickets'       , name:'mis-tickets'   , component: MisTicketsView },
   { path: '/editar-datos'      , name:'editar-datos'  , component: EditarPerfilView },
   { path: '/mis-eventos'       , name:'mis-eventos'   , component: MisEventosView },
   { path: '/editar-evento/:id' , name:'editar-evento' , component: EditarEventoView }
]

const router = createRouter({
   history: createWebHistory(import.meta.env.BASE_URL),
   routes
})

router.beforeEach((to, from, next) => {
   const token = localStorage.getItem('token')

   const esTokenInvalido = !token || token === 'undefined' || token === 'null';

   if (to.name === 'crear-evento' && esTokenInvalido) {
      // SI NO ESTA LOGUEADO, LO MANDO A LOGUEARSE
      next({ name: 'login' });
   } else {
      next();
   }
});

export default router