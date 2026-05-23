import { createI18n } from "vue-i18n";

const messages = {
  en: {
    nav: {
      home: "Home",
      product: "Product",
      pricing: "Pricing",
      help: "Help",
      about: "About",
      login: "Login",
      logout: "Logout",
    },
    // 更多文字……
  },
  zh: {
    nav: {
      home: "首页",
      product: "产品",
      pricing: "价格",
      help: "帮助",
      about: "关于我们",
      login: "登录",
      logout: "退出",
    },
    // 更多文字……
  },
  th: {
    nav: {
      home: "หน้าหลัก",
      product: "ผลิตภัณฑ์",
      pricing: "ราคา",
      help: "ช่วยเหลือ",
      about: "เกี่ยวกับเรา",
      login: "เข้าสู่ระบบ",
      logout: "ออกจากระบบ",
    },
    // 更多文字……
  },
};

export const i18n = createI18n({
  locale: "en",
  fallbackLocale: "en",
  messages,
});
