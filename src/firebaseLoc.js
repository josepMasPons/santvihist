// -------  Versió   per base de dades SANTVIFLIX -----------------
import { initializeApp } from "firebase/app"; 
import {
  getFirestore,
  collection, 
  addDoc,
  getDocs,
  doc,
  getDoc,
  query,
  where,
  setDoc,
  deleteDoc,
} from "firebase/firestore";
//-------------------------------------
import {
  getStorage as getStorageCar,
  ref as refCar,
  uploadBytes,
  getDownloadURL,
  getBytes,
} from "firebase/storage";
//----------------------------------
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  // configuracio de santvihist propietat Josep Mas   
  /* 
  apiKey: "AIzaSyBcE7d1JW_KxDUJhkTaT7OoVZg3FEOXpHc",
  authDomain: "santvi-8fb50.firebaseapp.com",
  projectId: "santvi-8fb50",
  storageBucket: "santvi-8fb50.appspot.com",
  messagingSenderId: "766943641539",
  appId: "1:766943641539:web:f395a6e6e0a33766334776",
  measurementId: "G-5MDSTW1YWR"
   
   configuració actual de SANTVIFLIX  propietat de centre sant Vicenç
   apiKey: "AIzaSyDAk_k6iWPq_uV1a-RQFQ4rnQ0MSikHKe4",
   authDomain: "santviflix-160e4.firebaseapp.com",
   projectId: "santviflix-160e4",
   storageBucket: "santviflix-160e4.appspot.com",
   messagingSenderId: "751517568116",
   appId: "1:751517568116:web:9fadd681ca4ff1a8445521",
   measurementId: "G-3TQQ9DMBC2"
   */

   apiKey: "AIzaSyBMVsS_00Z_Ntnk9CdBljtlLXJJIVwG8nE",
   authDomain: "santvi-hist.firebaseapp.com",
   projectId: "santvi-hist",
   storageBucket: "santvi-hist.firebasestorage.app",
   messagingSenderId: "1035344108729",
   appId: "1:1035344108729:web:a2faaedaef0008cf30cf68",
   measurementId: "G-MML05D6VZJ"
};
// Initialize Firebase
export const appL = initializeApp(firebaseConfig);
export const auth = getAuth(appL);
export const db = getFirestore();
//export const dbw = writeBatch(getFirestore());
const storageCar = getStorageCar();
//console.log('valor storageCar a firebaseLoc = '+ storageCar);
export {storageCar };
//export function storageF() {  
//}
export async function registerNewUser(user) {
  try {
    const usersRef = collection(db, "users");
    await setDoc(doc(usersRef, user.uid), user);
  } catch (e) {
    console.error("Error afagint document : ", e);
  }
}

export async function getUserInfo(uid) {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);
  return docSnap.data();
}

export async function userExists(uid) {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);

  return docSnap.exists();
}

export async function updateUser(user) {
  
  try {
    const usersRef = collection(db, "users");
    await setDoc(doc(usersRef, user.uid), user);
  } catch (e) {
    console.error("Error afagint document: ", e);
  }
}

export async function fetchLinkData(uid) {
  const links = [];
  const q = query(collection(db, "links"), where("uid", "==", uid));

  const querySnapshot = await getDocs(q);

  querySnapshot.forEach((doc) => {
    // doc.data() is never undefined for query doc snapshots
    const link = { ...doc.data() };
    link.docId = doc.id;
    //console.log(doc.id, " => ", doc.data());
    console.log(link);
    links.push(link);
  });
  return links;
}

export async function insertNewLink(link) {
  try {
    const linksRef = collection(db, "links");
    const res = await addDoc(linksRef, link);
    return res;
  } catch (e) {
    console.error("Error adding document: ", e);
  }
}

export async function existsUsername(username) {
  const users = [];
  const q = query(collection(db, "users"), where("username", "==", username));

  const querySnapshot = await getDocs(q);

  querySnapshot.forEach((doc) => {
    //console.log(doc.id, " => ", doc.data());
    users.push(doc.data());
  });
  return users.length > 0 ? users[0].uid : null;
}

export async function getUserPublicProfileInfo(uid) {
  const profileInfo = await getUserInfo(uid);
  const linksInfo = await fetchLinkData(uid);
  return {
    profile: profileInfo,
    links: linksInfo,
  };
}

export async function getUserProfilePhoto(usernamePhoto) {
  // Create a child reference
  const imagesRef = refCar(storageCar, `images/${usernamePhoto}`);
  // imagesRef now points to 'images'
}
 /*
export async function llegirDirectori(directori){
  const storageRef = storage().ref().child(directori);
  storageRef.listAll().then((resultat) => {
    const urls = [];
    resultat.items.forEach((itemRef) => {
      itemRef.getDownloadURL().then((url) => {
        urls.push(url);
        setUrlsImatges([...urls]);
      });
    });
  });
}
 */
export async function setUserProfilePhoto(uid, file) {
  // Create a root reference
  
  const storage = getStorageCar();

  // Create a reference to 'mountains.jpg'
  //const mountainsRef = ref(storage, username);

  // Create a reference to 'images/mountains.jpg'
  const mountainImagesRef = refCar(storage, `images/${uid}`);

  // While the file names are the same, the references point to different files
  //mountainsRef.name === mountainImagesRef.name; // true
  //mountainsRef.fullPath === mountainImagesRef.fullPath; // false
  // 'file' comes from the Blob or File API
  const res = await uploadBytes(mountainImagesRef, file);
  //console.log("fitxer carregat ! ", res);
  return res;
}

export async function getProfilePhotoUrl(profilePicture) {
  const profileRef = refCar(storageCar, profilePicture);
 // console.log(profilePicture);

  /* const url = await getDownloadURL(
    ref(storage, "images/MBr3m7RbiWSlnskhZ94EZ9Vkh542")
  ); */
  const url = await getDownloadURL(profileRef);
  /* .then((url) => {
      // `url` is the download URL for 'images/stars.jpg'
      console.log("url", url);

      // Or inserted into an <img> element
      const img = document.getElementById("myimg");
      img.setAttribute("src", url);
    })
    .catch((error) => {
      // Handle any errors
    }); */
  //console.log({ url });
  return url;
}

export async function logoutFirebase() {
  await auth.signOut();
}

export async function deleteLink(docId) {
  await deleteDoc(doc(db, "links", docId));
}

export async function updateLink(docId, link) {
  const res = await setDoc(doc(db, "links", docId), link);
 // console.log("update link", docId, link, res);
}
 
