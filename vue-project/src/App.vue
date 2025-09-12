<template>
      <ProductList @update-cart="updateCart" />
</template>

<script setup>
import { ref } from "vue";
import ProductList from "./components/productlist.vue";
</script>
