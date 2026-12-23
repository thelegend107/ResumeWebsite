<script setup>
import AdminHeader from '../../components/AdminHeader.vue';
</script>
<template>
    <AdminHeader></AdminHeader>
    <main tabindex="-1">
        <router-view></router-view>
    </main>
</template>