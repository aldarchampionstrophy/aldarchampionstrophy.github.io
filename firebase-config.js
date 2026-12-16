// Site settings. Paste the firebaseConfig block from Firebase → Project settings → Your apps.
// These values are not secret: they identify the project. The security rules in firestore.rules protect the data.
window.FF_CONFIG = {
  firebase: {
    apiKey: "AIzaSyAj_M3-ocQBqTd00K0Byq9XOoyIJUthWrI",
    authDomain: "aldarchampionstrophy.firebaseapp.com",
    projectId: "aldarchampionstrophy",
    storageBucket: "aldarchampionstrophy.firebasestorage.app",
    messagingSenderId: "1050843830886",
    appId: "1:1050843830886:web:5eaca6e11029b9daf16ba7"
  },
  // Logins listed here see the Setup tab. They must also be listed in firestore.rules.
  admins: ["dallen.olson@gmail.com", "aldar-claude@gemsclaude.com"],
  // Only these logins see "Reset game" on the referee screen.
  resetAdmins: ["dallen.olson@gmail.com"]
};
