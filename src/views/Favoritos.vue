<script setup>
import { auth } from '../firebase'

const uid = auth.currentUser.uid
const favoritos = JSON.parse(localStorage.getItem(uid)) || []
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Hola, {{ auth.currentUser.email }}</h1>

    <div v-if="favoritos.length === 0">No tienes personajes favoritos</div>

    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div v-for="personaje in favoritos" :key="personaje.id" class="bg-white rounded shadow p-4">
        <img :src="personaje.image" class="rounded mb-2" />
        <h2 class="font-bold">{{ personaje.name }}</h2>
        <p>{{ personaje.status }} - {{ personaje.gender }}</p>
      </div>
    </div>
  </div>
</template>
<style scoped></style>
