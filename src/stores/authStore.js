import { defineStore } from "pinia";
import { ref } from "vue";

export const useAuthStore = defineStore("auth", () => {
  const user = ref(null);
  const isLoggedIn = ref(false);

  function setUser(newUser) {
    user.value = newUser;
    isLoggedIn.value = !!newUser;
    if (newUser) {
      localStorage.setItem("user", JSON.stringify(newUser));
    } else {
      localStorage.removeItem("user");
    }
  }

  function init() {
    const userParsed = JSON.parse(localStorage.getItem("user") || null);
    const authData = JSON.parse(window.localStorage.getItem("authToken"));

    if (userParsed && authData) {
      const now = new Date();
      if (now.getTime() > authData.expiresAt) {
        window.localStorage.removeItem("authToken"); // Eliminar token expirado
        window.localStorage.removeItem("user");
        setUser(null);
        isLoggedIn.value = false;
      } else {
        user.value = {
          uid: userParsed.uid,
          email: userParsed.email,
        };
        isLoggedIn.value = true;
      }
    } else {
      user.value = null;
      isLoggedIn.value = false;
    }
  }

  return { user, isLoggedIn, init, setUser };
});
