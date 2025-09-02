<template>
  <form @submit.prevent="handleSubmit">
    <div>
      <label for="name">Name:</label>
      <input id="name" v-model="form.name" type="text" @blur="validateField('name')"/>
      <span class="error" v-if="errors.name">{{ errors.name }}</span>
    </div>
    <div>
      <label for="email">Email:</label>
      <input id="email" v-model="form.email" type="email" @blur="validateField('email')"/>
      <span class="error" v-if="errors.email">{{ errors.email }}</span>
    </div>
    <div>
      <label for="password">Password:</label>
      <input id="password" v-model="form.password" type="password" @blur="validateField('password')"/>
      <span class="error" v-if="errors.password">{{ errors.password }}</span>
    </div>

    <button type="submit">Submit</button>
  </form>
</template>

<script setup>
import { reactive } from "vue";
const form = reactive({
  name: "",
  email: "",
  password: ""
});
const errors = reactive({
  name: "",
  email: "",
  password: ""
});
function validateField(field) {
  if (field === "name") {
    errors.name = form.name.length>=2 ? "" : "please enter at least 2 characters";
  }
  if (field === "email") {
    errors.email = form.email.includes("@") ? "" : "Please enter a valid email";
  }
  if (field === "password") {
    errors.password = form.password.length >= 6  ? "" : "Password must be at least 6 characters";
  }
}
function validateAll() {
  validateField("name");
  validateField("email");
  validateField("password");
  return !errors.name && !errors.email && !errors.password;
}
function handleSubmit() {
  if (validateAll()) {
    alert("Form submitted successfully ✅");
  } else {
    alert("Please fix the errors ❌");
  }
}
</script>
<style scoped>
.error {
  color: red;
  font-size: 0.9rem;
}
</style>
