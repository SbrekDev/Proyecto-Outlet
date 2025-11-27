<script setup>
import { formatCurrency } from '@/helpers';
import {useCartStore} from '@/stores/cart'

    const cart = useCartStore()

    defineProps({
        product: {
            type:Object
        }
    })
</script>

<template>
    <div class="rounded bg-white shadow relative p-3 flex flex-col justify-between">
       <img :src="product.image" :alt="'imagen de' + product.name"> 
       <div class="p-3 space-y-2">
            <h3 class="text-xl font-black text-gray-500">{{ product.name }}</h3>
            <p class="text-gray-500">En stock: {{ product.availability }}</p>
            <p class="text-2xl font-extrabold text-green-600">{{ formatCurrency(product.price) }}</p>
       </div>
       <button 
       type="button" 
       class="p-3 w-full bg-green-500 hover:bg-green-600 font-bold rounded text-white"
       @click="cart.addItem(product)"
       >Agregar al Carrito</button>
    </div>
</template>