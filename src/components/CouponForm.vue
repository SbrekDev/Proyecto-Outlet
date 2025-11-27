<script setup>
    import { useCouponStore } from '@/stores/coupons';

    const store = useCouponStore()
</script>

<template>
    <p class="mt-5 py-5 font-bold border-t border-gray-200">¿Tienes un Cupón?</p>

    <div class="flex">
        <input type="text" placeholder="Ingresa tu codigo" class="p-2 bg-white border-gray-300 w-full" v-model="store.couponInput"/>

        <button class="p-3 font-bold bg-green-500 text-white disabled:bg-gray-500 disabled:opacity-60" @click="store.applyCoupon" :disabled="store.isValidCoupon">Canjear</button>
    </div>

    <p class="py-2 font-bold">{{ store.couponValidationMessage }}</p>
</template>