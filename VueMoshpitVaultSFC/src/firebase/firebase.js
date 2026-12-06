// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, collection, doc, setDoc, addDoc, onSnapshot, deleteDoc, getDocs } from "firebase/firestore";
import { Artist } from "@/models/Artist.js";
import { Concert } from "@/models/Concert.js";
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_APP_ID,
    measurementId: import.meta.env.VITE_MEASUREMENT_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//signing in and identifying users
const auth = getAuth(app);
//gives access to sign in with google
const provider = new GoogleAuthProvider();
//storing and retrieving data
export const db = getFirestore(app);
//reference to users collection in firebase
export const usersCollection = collection(db, 'users');
//gets a reference to a user's document in the users collection by uid
export function getUserDoc(uid) {
    return doc(usersCollection, uid);
}
//gets a reference to the user's artists subcollection
export function getArtistsCollection(uid) {
    return collection(getUserDoc(uid), 'artists')
        //uses the conversion methods (toFirestore fromFirestore) defined in the Artist class and artist instances
        .withConverter(Artist);
}
//gets a reference to a specific artist's concerts subcollection
export function getConcertsCollection(uid, artistId) {
    return collection(doc(getArtistsCollection(uid), artistId), 'concerts')
        //uses the conversion methods defined in the Concert class
        .withConverter(Concert);
}
//saves a user and their info to firestore upon signing in
export async function saveUser(user) {
    //creates or updates the user's document using their uid
    await setDoc(getUserDoc(user.uid), {
        //stores the name on their google account
        name: user.displayName
        //preserves existing user data between sign ins
    }, { merge: true });
}
//saves a new artist to the user's artists subcollection in firestore
export async function saveArtist(uid, artist) {
    //creates a new artist document with an automatically generated id
    return await addDoc(getArtistsCollection(uid), artist);
}
//saves a new concert to the artist's concerts subcollection
export async function saveConcert(uid, artistId, concert) {
    //creates a concert document with an automatically generated id
    return await addDoc(getConcertsCollection(uid, artistId), concert);
}
//loads the artists belonging to a specific user
export function loadArtists(uid, artists) {
    //listens for changes to the user's artists subcollection
    return onSnapshot(getArtistsCollection(uid), (snapshot) => {
        //stops the concert listener belonging to each existing artist
        artists.forEach(artist => {
            artist.concertCollection.stopListening();
        });
        //clears the existing array while maintaining its reference to prevent duplicating artists
        artists.splice(0, artists.length);
        //loops through each artist document returned in the snapshot
        //onSnapshot() listens for changes to the collection and provides the updated data to repopulate the artists array
        snapshot.forEach(doc => {
            //reconstructs the Artist instance from firestore
            const artist = doc.data();
            //adds the artist to the existing artists array
            artists.push(artist);
            //starts listening to the artist's concerts
            //accesses the last added artist through the reactive array so vue detects changes to its concerts
            artists[artists.length - 1].concertCollection.startListening(uid);
        });
    });
}
//loads and keeps an artist's concerts synchronized with firestore
export function loadConcerts(uid, artistId, concertCollection) {
    return onSnapshot(getConcertsCollection(uid, artistId), (snapshot) => {
        //clears the existing concerts array while maintaining its reference
        concertCollection.concerts.splice(0);
        //reconstructs each concert and adds it to its artist's collection
        snapshot.forEach(async doc => {
            //reconstructs the Concert instance from firestore
            const concert = doc.data();
            //retrieves the venue details using its saved place id
            await concert.venue.loadDetails();
            //links the concert to its artist and adds it to the collection
            concertCollection.addConcert(concert);
        });
    });
}
//updates an existing concert document in firestore
export async function updateConcert(uid, artistId, concert) {
    //gets a reference to the existing concert document
    const docRef = doc(getConcertsCollection(uid, artistId), concert.id);

    //saves the updated concert data to the existing document
    await setDoc(docRef, concert);
}
//deletes a concert from the artist's concerts subcollection
export async function deleteConcert(uid, artistId, concertId) {
    //gets a reference to the concert document being deleted
    const docRef = doc(getConcertsCollection(uid, artistId), concertId);
    //deletes the concert document from firestore
    await deleteDoc(docRef);
}
//deletes an artist document from the user's artists subcollection
export async function deleteArtist(uid, artistId) {
    const docRef = doc(getArtistsCollection(uid), artistId);
    await deleteDoc(docRef);
}
//checks if the artist has any remaining concerts in firestore
export async function hasConcerts(uid, artistId) {
    //retrieves the artist's concerts from firestore
    const snapshot = await getDocs(getConcertsCollection(uid, artistId));
    //returns true if the concerts subcollection is not empty
    return !snapshot.empty;
}

export { auth, provider }