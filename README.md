# 🏡 Real Estate Web Application

A modern real estate web application built with [React](https://realestate-web-application.netlify.app/) and [Firebase](https://firebase.google.com/).  
This app allows users to browse, search, and manage property listings with authentication and cloud database support.



## 🚀 Features

- User authentication (Sign Up / Login with Firebase Auth)
- Property listings (Add / View )
- Responsive design for all devices
- Real-time updates with Firebase Firestore
- Secure image storage with Firebase Storage


## 📸 Demo

Live Site: https://realestate-web-application.netlify.app/

## 🛠️ Tech Stack

- Frontend: React + Vite + Tailwind CSS

- Backend/Database: Firebase Firestore

- Auth: Firebase Authentication

- Storage: Firebase Storage


## ⚙️ Setup Instructions

### 1. Clone the repository

git clone https://github.com/Umeshnaudiyal/Real-estate-web-application.git
cd real-estate-web-app

## Install dependencies:

npm install
# or
yarn install


Start the development server:

npm run dev
# or
yarn dev


## Firebase Setup

- Go to Firebase Console

- Create a new Firebase project

- Add a Web App to the project

- Copy your Firebase config (apiKey, authDomain, etc.)

- Enable the following services in Firebase Console:

- Authentication → Enable Email/Password (and others if needed)

- Firestore Database → Create a database in test or production mode

- Storage → Enable storage for property images

- Create a .env file in your project root and add:

## 🚀 Deployment

- You can deploy your web application using platforms like:
  GitHub

- Netlify

- Vercel

- GitHub Pages
  GitHub

- Deploying to Netlify:

  Push your project to a GitHub repository.

  Log in to Netlify and select "New site from Git".

  Connect your GitHub repository.

- Set the build command to npm run build and the publish directory to dist/.

  Click "Deploy Site".

## 🤝 Contributing

Contributions are welcome! If you have suggestions or improvements, please fork the repository and submit a pull request.
