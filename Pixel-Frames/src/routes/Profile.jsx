import React, { useEffect, useState } from 'react'
import Layout from '../components/layouts/Layout'
import { getAuth, signOut, onAuthStateChanged, signInWithPopup, GoogleAuthProvider } from 'firebase/auth'
import { initializeApp } from 'firebase/app'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID
}

initializeApp(firebaseConfig)

export default function Profile(){
  const [user, setUser] = useState(null)
  const auth = getAuth()

  useEffect(()=>{
    return onAuthStateChanged(auth, u => setUser(u))
  },[])

  async function handleSignIn(){
    const provider = new GoogleAuthProvider()
    try { await signInWithPopup(auth, provider) } catch(e){ console.error(e) }
  }

  async function handleSignOut(){
    await signOut(auth)
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-2xl font-semibold">Profile</h2>

        {user ? (
          <div className="mt-4">
            <div className="flex items-center gap-4">
              <img src={user.photoURL} alt="" className="w-12 h-12 rounded-full"/>
              <div>
                <div className="font-semibold">{user.displayName}</div>
                <div className="text-sm text-gray-600">{user.email}</div>
              </div>
            </div>

            <div className="mt-6">
              <button className="border px-4 py-2 rounded" onClick={handleSignOut}>Sign out</button>
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <p className="text-sm text-gray-600">You are not signed in.</p>
            <div className="mt-4">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded" onClick={handleSignIn}>Sign in with Google</button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
