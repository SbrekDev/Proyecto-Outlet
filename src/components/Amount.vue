<template>
    <div class="flex justify-between p-1">
        <dt class="font-bold">
            <slot name="label" />
        </dt>
        <dd class="text-gray-800">
            <slot></slot>
        </dd>
    </div>
</template>