import { defineStore } from "pinia";
import axios from "axios";

interface User {
  id: string;
  email: string;
  role: string;
}

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: localStorage.getItem("token") ?? "",
    user: null as User | null,
    language: "en",
  }),
  actions: {
    async login(email: string, password: string) {
      const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/auth/login`, {
        email,
        password,
      });
      this.token = res.data.token;
      this.user = res.data.user;
      localStorage.setItem("token", this.token);
    },
    logout() {
      this.token = "";
      this.user = null;
      localStorage.removeItem("token");
    },
    setLanguage(lang: string) {
      this.language = lang;
      // 同步到 i18n
      import("../i18n").then(({ i18n }) => {
        i18n.global.locale.value = lang;
      });
    },
  },
});
