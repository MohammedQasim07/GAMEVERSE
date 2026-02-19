<script setup>
import { useGameStore } from '../stores/gameStore';
import GameCard from '../components/GameCard.vue';
import { useRouter } from 'vue-router';
import { HeartIcon } from '@heroicons/vue/24/solid'; // أيقونة لصفحة فارغة

const store = useGameStore();
const router = useRouter();

const goToDetail = (id) => {
  router.push(`/game/${id}`);
};
</script>

<template>
  <div class="min-h-screen pt-24 px-4 md:px-12 pb-10">
    <h1 class="text-3xl font-bold mb-8 flex items-center gap-3">
      <HeartIcon class="w-8 h-8 text-primary" />
      My Library
    </h1>

    <div v-if="store.favorites.length > 0" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
      <GameCard 
        v-for="game in store.favorites" 
        :key="game.id" 
        :game="game"
        @click="goToDetail"
      />
    </div>

    <div v-else class="flex flex-col items-center justify-center h-[50vh] text-center text-gray-400">
      <HeartIcon class="w-20 h-20 mb-4 opacity-20" />
      <h2 class="text-2xl font-bold text-white mb-2">Your library is empty</h2>
      <p class="mb-6">Start adding games to build your collection.</p>
      <button 
        @click="router.push('/')"
        class="bg-primary text-white px-6 py-2 rounded font-bold hover:bg-red-700 transition"
      >
        Explore Games
      </button>
    </div>
  </div>
</template>