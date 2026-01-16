<script setup>
import { auth } from '../firebase'

const uid = auth.currentUser.uid
const favoritos = JSON.parse(localStorage.getItem(uid)) || []
</script>

<template>
  <div class="bg-gray-900 text-black p-6">
    <router-link
      to="/personajes"
      class="inline-block mb-6 bg-blue-500 hover:bg-blue-600 text-white font-bold px-4 py-2 rounded"
    >
      Personajes
    </router-link>

    <div class="p-6">
      <h1 class="text-white text-2xl font-bold mb-4">Bienvenido, {{ auth.currentUser.email }}</h1>

      <div v-if="favoritos.length === 0" class="text-white text-2xl">
        No tienes personajes favoritos
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div v-for="personaje in favoritos" :key="personaje.id" class="bg-white rounded shadow p-4">
          <img :src="personaje.image" class="rounded mb-2" />
          <h2 class="font-bold">{{ personaje.name }}</h2>
          <p>{{ personaje.status }} - {{ personaje.gender }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped></style>
