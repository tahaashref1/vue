<template>
  <div class="container my-5">
    <div class="row">

      <div v-for="product in products" :key="product.id" class="col-md-4 mb-4">
        <div class="card h-100">
          <img :src="product.image" class="card-img-top" />

          <div class="card-body text-center">
            <h5 class="card-title">{{ product.name }}</h5>
            <p class="card-text">${{ product.price }}</p>

            <button
              v-if="product.quantity === 0"
              class="btn btn-outline-dark"
              @click="addToCart(product)"
            >
              <img
                src="/assets/images/icon-add-to-cart.svg"
                alt="add"
                style="width: 20px; margin-right: 5px"
              />
              Add to Cart
            </button>

            <div v-else class="d-flex justify-content-center align-items-center gap-3">
              <button class="btn btn-dark" @click="decrease(product)">
                <img
                  src="/assets/images/icon-decrement-quantity.svg"
                  alt="minus"
                  style="width: 20px"
                />
              </button>

              <span class="fs-5">{{ product.quantity }}</span>

              <button class="btn btn-dark" @click="increase(product)">
                <img
                  src="/assets/images/icon-increment-quantity.svg"
                  alt="plus"
                  style="width: 20px"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 mt-5">
        <div class="p-4 border rounded bg-light">
          <h3>Your Cart</h3>

          <div v-if="cartItems.length === 0" class="text-center py-4">
            <p class="text-muted">Your cart is empty</p>
          </div>

          <div v-else>
            <div
              v-for="item in cartItems"
              :key="item.id"
              class="d-flex justify-content-between align-items-center border-bottom py-2"
            >
              <div class="d-flex align-items-center gap-3">
                <img :src="item.image" class="cart-img" style="width: 60px; border-radius: 10px;" />
                <span>{{ item.name }} × {{ item.quantity }}</span>
              </div>
              <span class="fw-bold">${{ item.price * item.quantity }}</span>
            </div>

            <div class="d-flex justify-content-between align-items-center mt-3">
              <h5>Total</h5>
              <h5 class="fw-bold">${{ total }}</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed } from "vue";

const products = reactive([
  { id: 1, name: "Waffle", price: 5, image: "/assets/images/image-waffle-desktop.jpg", quantity: 0 },
  { id: 2, name: "Baklava", price: 7, image: "/assets/images/image-baklava-desktop.jpg", quantity: 0 },
  { id: 3, name: "Crème Brûlée", price: 6, image: "/assets/images/image-creme-brulee-desktop.jpg", quantity: 0 },
  { id: 4, name: "Classic Tiramisu", category: "Tiramisu", price: 5.5, image: "/assets/images/image-tiramisu-desktop.jpg" },
  { id: 5, name: "Pistachio Baklava", category: "Baklava", price: 4.0, image: "/assets/images/image-baklava-desktop.jpg" },
  { id: 6, name: "Lemon Meringue Pie", category: "Pie", price: 5.0, image: "/assets/images/image-meringue-desktop.jpg" },
  { id: 7, name: "Red Velvet Cake", category: "Cake", price: 4.5, image: "/assets/images/image-cake-desktop.jpg" },
  { id: 8, name: "Salted Caramel Brownie", category: "Brownie", price: 5.5, image: "/assets/images/image-brownie-desktop.jpg" },
  { id: 9, name: "Vanilla Panna Cotta", category: "Panna Cotta", price: 6.5, image: "/assets/images/image-panna-cotta-desktop.jpg" },

]);

const addToCart = (product) => {
  product.quantity = 1;
};

const increase = (product) => {
  product.quantity++;
};

const decrease = (product) => {
  if (product.quantity > 0) {
    product.quantity--;
  }
};

const cartItems = computed(() => products.filter((p) => p.quantity > 0));

const total = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
);
</script>

<style>
.cart-img {
  object-fit: cover;
}
</style>
