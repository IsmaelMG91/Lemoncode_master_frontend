<template>
  <div class="card">
    <div class="houseTitle">
      <h1>{{ house?.name }}</h1>
      <h3>{{ house?.price }}€ / noche</h3>
    </div>
    <div class="housePresentation">
      <NuxtImg :src="config.public.apiBase + house?.image" preset="card"/>
      <div class="houseData">
        <h3>Descripción:</h3>
        <p>{{ house?.description }}</p>    
        <h3>Dirección:</h3>
        <p>{{ house?.address }}</p>    
        <h3>Habitaciones: <span>{{ house?.bedrooms }}</span></h3>
        <h3>Camas: <span>{{ house?.beds }}</span></h3>  
        <h3>Baños: <span>{{ house?.bathrooms }}</span></h3>
      </div>
    </div>
    <h3>Reseñas:</h3>
    <div class="houseReview"
     v-for="r in house?.reviews" :key="r.id">
      <p>Fecha: {{ r.date }}</p>
      <p>{{ r.author }}: {{ r.comment }}</p>
      <p>Estrellas: {{ r.rating }}</p>
    </div>
    <!-- <button @click="addToCart()">Add to Cart</button> -->
  </div>
</template>

<script setup lang="ts">
import type { House } from '~/types/houses';

const config = useRuntimeConfig();
const { id } = useRoute().params;
const { addToCart } = useCart();

const {data: house} = await useFetch<House>(`/api/houses/${id}`, {baseURL:config.public.apiBase})

useSeoMeta({
  title: `${house.value?.name}`,
  description: `House ${id} description`
})

</script>

<style scoped>
img {
  height: 20rem;
  object-fit: contain;
  border-radius: 8px;
}

span {
  font-weight: normal;
  font-size: medium;
}

.card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: start;
}

.houseTitle {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.housePresentation{
  display: flex;
  padding: 1rem 0;
}

.houseData{
  margin:0.5rem;
  padding: 0 0.5rem;
  display:flex;
  flex-direction: column;
  gap: 0.5rem;
  justify-content: space-between;
}

.houseReview {
  border: 1px outset black;
  border-radius: 8px;
  margin: 0.5rem 0;
  padding: 0.5rem;
}
</style>