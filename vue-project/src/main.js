import { createApp } from "vue";
import App from "./App.vue";
import newv from "./components/newvalid.vue";
const app = createApp(App);
app.component("Form", newv);
app.mount("#app");