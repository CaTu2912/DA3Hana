import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBIu1r3_-DNrLr41oBtQPcwhuPbYEzwh7w",
  authDomain: "app-datlichhentructuyen.firebaseapp.com",
  projectId: "app-datlichhentructuyen",
  storageBucket: "app-datlichhentructuyen.appspot.com", // Sửa lại storageBucket (bị sai)
  messagingSenderId: "480865658111",
  appId: "1:480865658111:web:9cd4a99c4f846e94bc18ca",
  measurementId: "G-6C26RS5RWL"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Hàm đăng nhập Google
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    console.log("User Info:", result.user);
    return result.user; // Trả về thông tin người dùng để sử dụng sau này
  } catch (error) {
    console.error("Login Error:", error);
    return null;
  }
};

// Hàm đăng xuất
export const logOut = async () => {
  try {
    await signOut(auth);
    console.log("User Logged Out");
  } catch (error) {
    console.error("Logout Error:", error);
  }
};

export { auth };
