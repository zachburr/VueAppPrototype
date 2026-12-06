import {auth, provider, saveUser} from "./firebase.js";
import { signInWithPopup, signOut } from "firebase/auth";



/**
 * signs the user in using their Google account
 * @returns {Promise} the authenticated Firebase user
 */
export async function signInWithGoogle() {
    //opens the Google sign-in popup and waits for authentication
    const result = await signInWithPopup(auth, provider);
    //creates or updates the authenticated user's Firestore document
    await saveUser(result.user);
    //returns the authenticated user from the sign-in result
    return result.user;
}
/**
 * signs the current user out of Firebase
 * @returns {Promise} resolves when the sign out is complete
 */
export async function signOutUser() {
    //waits for Firebase to complete the sign out process
    await signOut(auth);
}