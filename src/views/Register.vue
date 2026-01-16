<script setup>
import { ref } from 'vue'
import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth'
import { auth } from '../firebase'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'

const email = ref('')
const password = ref('')
const router = useRouter()

const register = async () => {
  if (!email.value || !password.value) {
    Swal.fire('Completa todos los campos')
    return
  }

  try {
    const credenciales = await createUserWithEmailAndPassword(auth, email.value, password.value)

    const user = credenciales.user

    await sendEmailVerification(user)

    Swal.fire({
      icon: 'success',
      title: 'Registro exitoso',
      text: 'Te hemos enviado un correo para verificar tu cuenta',
    })

    router.push('/login')
  } catch (error) {
    Swal.fire('Error al registrar usuario' + error)
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6">
    <div class="bg-gray-800 rounded-xl shadow-lg p-8 w-full max-w-md">
      <h1 class="text-3xl font-bold mb-6 text-center">Registro</h1>

      <input
        v-model="email"
        type="email"
        placeholder="Email"
        class="w-full mb-3 p-2 rounded text-black"
      />

      <input
        v-model="password"
        type="password"
        placeholder="Contraseña"
        class="w-full mb-6 p-2 rounded text-black"
      />

      <button
        @click="register"
        class="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded mb-4"
      >
        Registrarse
      </button>

      <div class="flex justify-between text-sm">
        <router-link to="/login" class="text-blue-400 hover:underline">
          Ya tengo cuenta
        </router-link>

        <router-link to="/personajes" class="text-blue-400 hover:underline">
          Volver a personajes
        </router-link>
      </div>

      <img
        src="https://undraw.co/api/illustrations/secure_login.svg"
        alt="Register illustration"
        class="mt-6"
      />
    </div>
  </div>
</template>

<style scoped></style>
