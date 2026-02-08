<script setup>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
</script>

<template>
   <div class="d-flex flex-column min-vh-100">
      <Navbar />

      <div class="container mt-4 flex-grow-1">
         <RouterView />
      </div>
      
      <Footer />
   </div>
</template>

<style>
</style>