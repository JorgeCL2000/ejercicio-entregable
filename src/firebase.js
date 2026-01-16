import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyBfa2xU736j_j8vwI7oOf3zpFzUOzIuRZg',
  authDomain: 'ejercicioentregable-60cfd.firebaseapp.com',
  projectId: 'ejercicioentregable-60cfd',
  storageBucket: 'ejercicioentregable-60cfd.appspot.com',
  messagingSenderId: '811182962271',
  appId: '1:811182962271:web:b4a209b69f67a377198dea',
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
