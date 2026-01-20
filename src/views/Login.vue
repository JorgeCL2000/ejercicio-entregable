<script setup>
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const router = useRouter()

const login = async () => {
  try {
    const credenciales = await signInWithEmailAndPassword(auth, email.value, password.value)

    const user = credenciales.user

    if (!user.emailVerified) {
      Swal.fire('Verifica tu email antes de iniciar sesión')
      return
    }

    router.push('/favoritos')
  } catch (error) {
    Swal.fire('Email o contraseña incorrectos')
    console.log(error)
  }
}
</script>
<template>
  <div class="p-6 max-w-md mx-auto">
    <h1 class="text-2xl font-bold mb-4">Login</h1>

    <input v-model="email" type="email" placeholder="Email" class="border p-2 w-full mb-2" />
    <input
      v-model="password"
      type="password"
      placeholder="Password"
      class="border p-2 w-full mb-4"
    />

    <button @click="login" class="bg-blue-500 text-white px-4 py-2 rounded w-full">
      Iniciar sesión
    </button>

    <div class="mt-4 flex justify-between text-sm">
      <router-link to="/register">Registrarse</router-link>
      <router-link to="/personajes">Volver</router-link>
    </div>
  </div>
</template>
