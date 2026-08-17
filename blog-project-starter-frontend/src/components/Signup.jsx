import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from 'firebase/auth'

import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import auth from '../config/firebase'

function Signup() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')

    const navigate = useNavigate()


    // Check if user is already logged in
    useEffect(() => {

        const unsubscribe = onAuthStateChanged(auth, (user) => {

            if (user) {
                // Already logged in
                // Don't show signup page
                navigate('/home')
            }

        })

        // Cleanup Firebase listener
        return () => unsubscribe()

    }, [navigate])


    // Register user
    const handleSubmit = async (e) => {

        e.preventDefault()

        // Clear previous error
        setError('')


        // Check passwords
        if (password !== confirmPassword) {

            setError('Passwords do not match')

            return
        }


        try {

            // Create Firebase account
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            )

            console.log('User registered:', email)


            // IMPORTANT:
            // Firebase automatically logs the user in
            // after creating the account.
            //
            // We don't want that for your flow.
            // We want the user to login manually.
            await signOut(auth)


            // Send new user to Login page
            navigate('/login')


        } catch (error) {

            console.log('Signup Error:', error)


            if (error.code === 'auth/email-already-in-use') {

                setError('This email is already registered.')

            }
            else if (error.code === 'auth/weak-password') {

                setError('Password should be at least 6 characters.')

            }
            else if (error.code === 'auth/invalid-email') {

                setError('Please enter a valid email.')

            }
            else {

                setError('Something went wrong. Please try again.')

            }

        }

    }


    return (

        <div className="flex justify-center items-center h-screen bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="p-10 bg-white rounded-lg shadow-lg"
                style={{ width: "70%" }}
            >

                <h2 className="text-2xl font-bold mb-5 text-gray-800">
                    Sign Up
                </h2>


                {/* Email */}

                <div className="mb-4">

                    <label className="block text-gray-700">
                        Email:
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="mt-1 p-2 w-full border rounded"
                    />

                </div>


                {/* Password */}

                <div className="mb-4">

                    <label className="block text-gray-700">
                        Password:
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="mt-1 p-2 w-full border rounded"
                    />

                </div>


                {/* Confirm Password */}

                <div className="mb-4">

                    <label className="block text-gray-700">
                        Confirm Password:
                    </label>

                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className="mt-1 p-2 w-full border rounded"
                    />

                </div>


                {/* Error message */}

                {error && (

                    <p className="text-red-500 text-sm mt-2 mb-3">
                        {error}
                    </p>

                )}


                {/* Login link */}

                <p
                    className="text-blue-600 cursor-pointer my-2"
                    onClick={() => navigate("/login")}
                >
                    Already have an account? Login here
                </p>


                {/* Register button */}

                <button
                    type="submit"
                    className="bg-orange-400 text-white py-2 px-4 rounded hover:bg-orange-600 transition duration-200 ease-in-out"
                >
                    Register
                </button>

            </form>

        </div>

    )
}

export default Signup