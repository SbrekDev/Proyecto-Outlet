
<script setup>
    import VueTailwindDatePicker from 'vue-tailwind-datepicker'
    import {ref} from 'vue'
    import {useSalesStore} from '@/stores/sales'
    import SalesDetails from '@/components/SalesDetails.vue';
    import {formatCurrency} from '@/helpers'
    
    const sales = useSalesStore()

    const formatter = ref({
            date: 'DD/MM/YYYY',
            month: 'MMMM'
    })
</script>
<template>
    <h1 class="text-4xl font-black my-10">Resumen de ventas</h1>
    <div class="md:flex md:items-center gap-5">
        <div class="md:w-1/2 lg:w-1/3 bg-white flex justify-center p-5">
        
            <VueTailwindDatePicker
                i18n="es-mx"
                as-single
                no-input
                v-model="sales.date"
                :formatter="formatter"
            />
        </div>
        <div class="md:w-1/2 lg:w-2/3 space-y-5 lg:h-screen lg:overflow-y-scroll p-5 pb-32">
            <p class="text-center text-lg" v-if="sales.isDateSelected">Ventas de la fecha: <span class="font-black">{{ sales.date }}</span></p>

            <p v-else class="text-center text-lg">Seleccione una fecha</p>
            <div class="space-y-5" v-if="sales.salesCollection.length">
                <SalesDetails v-for="sale in sales.salesCollection" :key="sale.id" :sale="sale"/>
                <p class="text-right text-2xl">Total del Día: <span class="font-black text-green-500">{{ formatCurrency(sales.totalSalesOfDay) }}</span></p>
            </div>
            <p v-else-if="sales.noSales" class="text-center text-lg">No hay ventas en este día</p>
        </div>
    </div>
</template>
