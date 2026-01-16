<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import { auth } from '../firebase'
import axios from 'axios'

const router = useRouter()
const personajes = ref([])

const getPersonajes = async () => {
  try {
    const res = await axios.get('https://rickandmortyapi.com/api/character')
    personajes.value = res.data.results
  } catch (error) {
    Swal.fire('Error al cargar personajes: ' + error.message)
  }
}

const addFavorito = (personaje) => {
  const user = auth.currentUser

  if (!user) {
    Swal.fire({
      icon: 'warning',
      title: 'Debes iniciar sesión',
      text: 'Inicia sesión para añadir favoritos',
    })
    router.push('/login')
    return
  }

  const uid = user.uid
  const favoritos = JSON.parse(localStorage.getItem(uid)) || []

  const existe = favoritos.find((p) => p.id === personaje.id)
  if (existe) {
    Swal.fire('Este personaje ya está en favoritos')
    return
  }

  favoritos.push(personaje)
  localStorage.setItem(uid, JSON.stringify(favoritos))

  Swal.fire({
    icon: 'success',
    title: 'Añadido a favoritos',
  })

  router.push('/favoritos')
}

onMounted(getPersonajes)
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Rick and Morty</h1>

      <router-link to="/login" class="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded">
        Login
      </router-link>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div
        v-for="personaje in personajes"
        :key="personaje.id"
        class="bg-gray-800 rounded-xl shadow-lg overflow-hidden"
      >
        <img :src="personaje.image" :alt="personaje.name" class="w-full h-56 object-cover" />

        <div class="p-4">
          <h2 class="text-xl font-bold mb-1">
            {{ personaje.name }}
          </h2>

          <p class="text-sm text-gray-300">Estado: {{ personaje.status }}</p>
          <p class="text-sm text-gray-300 mb-4">Género: {{ personaje.gender }}</p>

          <button
            @click="addFavorito(personaje)"
            class="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded flex items-center justify-center gap-2"
          >
            <i></i>
            Añadir a favoritos
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
img {
  width: 500px;
}
button {
  width: 100px;
}
</style>
