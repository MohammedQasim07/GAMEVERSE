<script setup>
import { ref } from 'vue';
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline';
import { useGameStore } from '../stores/gameStore';
import { useRouter } from 'vue-router';

const store = useGameStore();
const router = useRouter();
const searchInput = ref('');

const handleSearch = () => {
  router.push('/');
  store.performSearch(searchInput.value);
};
</script>

<template>
  <div class="relative w-full md:w-64 group">
    <div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
      <MagnifyingGlassIcon class="w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
    </div>
    <input 
      v-model="searchInput"
      @keyup.enter="handleSearch"
      type="text" 
      class="block w-full p-2 pl-10 text-xs md:text-sm text-white bg-[#000000]/30 border-2 border-gray-700 focus:border-primary focus:ring-0 placeholder-gray-500 font-sans transition-all focus:w-full md:focus:w-80 outline-none" 
      placeholder="SEARCH DATABASE..." 
    />
  </div>
</template>