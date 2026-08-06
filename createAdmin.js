// ============================================
// ONE-TIME ADMIN ACCOUNT CREATION SCRIPT
// ============================================
// This script creates an admin account in Firebase
// Run this script ONCE: node createAdmin.js
// DELETE this file after creating your admin account
// ============================================

import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCXgL4RBHkTDsnqkyD7XH91_PjOXaB7hk8",
  authDomain: "campuscrack-37fe3.firebaseapp.com",
  projectId: "campuscrack-37fe3",
  storageBucket: "campuscrack-37fe3.firebasestorage.app",
  messagingSenderId: "52491624122",
  appId: "1:52491624122:web:c2c4346c7951b629a16c83",
  measurementId: "G-9EY07C65LP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Admin account details - CHANGE THESE VALUES
const adminDetails = {
  name: 'Admin User',
  email: 'admin@gmail.com',
  password: '123456',
  role: 'admin'
};

async function createAdminAccount() {
  try {
    console.log('🚀 Starting admin account creation...');
    console.log(`📧 Email: ${adminDetails.email}`);
    console.log(`👤 Name: ${adminDetails.name}`);
    
    // Create user in Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      adminDetails.email,
      adminDetails.password
    );
    
    console.log('✅ User created in Firebase Auth');
    
    // Update user profile
    await updateProfile(userCredential.user, {
      displayName: adminDetails.name
    });
    
    console.log('✅ User profile updated');
    
    // Create user document in Firestore with admin role
    await setDoc(doc(db, 'users', userCredential.user.uid), {
      email: adminDetails.email,
      name: adminDetails.name,
      role: adminDetails.role,
      createdAt: new Date().toISOString(),
      targetCompany: null,
      progress: {
        testsCompleted: 0,
        interviewsCompleted: 0,
        resumeScore: 0,
        overallReadiness: 0
      }
    });
    
    console.log('✅ User document created in Firestore with admin role');
    
    console.log('\n🎉 SUCCESS! Admin account created successfully!');
    console.log('\n📋 Login Details:');
    console.log(`   Email: ${adminDetails.email}`);
    console.log(`   Password: ${adminDetails.password}`);
    console.log(`   Role: ${adminDetails.role}`);
    console.log('\n⚠️  IMPORTANT: Delete this script file (createAdmin.js) after use!');
    console.log('⚠️  IMPORTANT: Change the admin password after first login!');
    
    process.exit(0);
  } catch (error) {
    console.error('\n❌ ERROR creating admin account:');
    console.error(error.message);
    
    if (error.code === 'auth/email-already-in-use') {
      console.error('\n⚠️  This email is already registered. Use a different email or login with existing account.');
    } else if (error.code === 'auth/weak-password') {
      console.error('\n⚠️  Password is too weak. Use a stronger password (min 6 characters).');
    } else if (error.code === 'auth/invalid-email') {
      console.error('\n⚠️  Invalid email format. Please check the email address.');
    }
    
    process.exit(1);
  }
}

// Run the script
createAdminAccount();
