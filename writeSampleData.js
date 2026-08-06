import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

// 1. Firebase configuration
// This must match the config in your createAdmin.js or web app
const firebaseConfig = {
  apiKey: "AIzaSyCXgL4RBHkTDsnqkyD7XH91_PjOXaB7hk8",
  authDomain: "campuscrack-37fe3.firebaseapp.com",
  projectId: "campuscrack-37fe3",
  storageBucket: "campuscrack-37fe3.firebasestorage.app",
  messagingSenderId: "52491624122",
  appId: "1:52491624122:web:c2c4346c7951b629a16c83",
  measurementId: "G-9EY07C65LP"
};

// 2. Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 3. The data we want to write to Firestore
const sampleData = {
  title: "Sample Question 1",
  description: "What is the difference between let and const in JavaScript?",
  difficulty: "Easy",
  topic: "JavaScript",
  createdAt: serverTimestamp() // Adds a timestamp automatically
};

// 4. Function to write the data
async function writeDataToFirebase() {
  try {
    console.log("⏳ Attempting to write data to Firebase from terminal...");

    // 'questions' is the name of the collection in Firestore
    // addDoc automatically generates a unique ID for this document
    const docRef = await addDoc(collection(db, "questions"), sampleData);

    console.log(`✅ Success! Data written to 'questions' collection.`);
    console.log(`📄 Document ID created: ${docRef.id}`);
    
    // Exit immediately when finished writing
    process.exit(0);

  } catch (error) {
    console.error("❌ Error writing data to Firebase:", error.message);
    process.exit(1);
  }
}

// 5. Run the function
writeDataToFirebase();
