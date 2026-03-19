import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

const AuthContext = createContext()

export const AuthContextProvider = ({children}) => {
    const [session, setSession] = useState(undefined)

    // 1. FIX: Added {email, password} to catch the data from the form
    const signUpNewUser = async ({ email, password }) => {
        // 2. FIX: Changed [data, error] to {data, error}
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password
        })
        
        if (error) {
            console.log("Error Signing Up", error)
            // 3. FIX: Spelled 'success' correctly
            return { success: false, error }
        } else {
            return { success: true, data }
        }
    }

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session)
        })

        supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session)
        })
    }, [])

    const signOut = async () => {
        // FIX: Changed [] to {}
        const { error } = await supabase.auth.signOut()
        if (error) {
            console.error("there was an error", error)
        }
    }

    const signInUser = async ( email, password ) => {
        try {
            // FIX: Changed [] to {}
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password
            })
            
            if (error) {
                console.log("Error", error)
                return { success: false, error: error.message }
            }
            console.log("Sign In Successful", data)
            return { success: true, data }
            
        } catch (error) {
            console.error("error signing in", error)
        }
    }

    return (
        <AuthContext.Provider value={{ session, signUpNewUser, signOut, signInUser }}>
            {children}
        </AuthContext.Provider>
    )
}

export const UserAuth = () => {
    return useContext(AuthContext)
}