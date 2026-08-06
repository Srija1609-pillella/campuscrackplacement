# Firebase Deployment Commands

## Step 1: Install Firebase CLI (if not installed)
```bash
npm install -g firebase-tools
```

## Step 2: Login to Firebase
```bash
firebase login
```

## Step 3: Initialize Firebase (if not already done)
```bash
firebase init
```
Select:
- Firestore
- Storage
- Functions (optional)
- Hosting (optional)

## Step 4: Deploy Firestore Rules
```bash
firebase deploy --only firestore:rules
```

## Step 5: Deploy Storage Rules
```bash
firebase deploy --only storage
```

## Step 6: Deploy Everything at Once
```bash
firebase deploy
```

## Step 7: Deploy Specific Services
```bash
# Deploy only Firestore rules
firebase deploy --only firestore:rules

# Deploy only Storage rules
firebase deploy --only storage

# Deploy only Functions
firebase deploy --only functions

# Deploy only Hosting
firebase deploy --only hosting
```

## Quick Setup (All in One)
```bash
npm install -g firebase-tools
firebase login
firebase use campuscrack-37fe3
firebase deploy --only firestore:rules,storage
```
