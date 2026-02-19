<script setup>
import { onMounted, ref, onUnmounted } from 'vue';
import { useGameStore } from '../stores/gameStore';
import { useRouter } from 'vue-router';
import GameCard from '../components/GameCard.vue';
import { PlayIcon, PlusIcon } from '@heroicons/vue/24/solid';

const store = useGameStore();
const router = useRouter();
const sentinel = ref(null); // Element to trigger infinite scroll

const platforms = [
  { id: 1, name: 'PC' },
  { id: 2, name: 'PlayStation' },
  { id: 3, name: 'Xbox' },
  { id: 7, name: 'Nintendo' }
];

const goToDetail = (id) => {
  router.push(`/game/${id}`);
};

// Intersection Observer for Infinite Scroll logic
let observer;

onMounted(async () => {
  if (store.games.length === 0) {
    await store.fetchGames(true);
  }

  observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !store.loading) {
      store.fetchGames();
    }
  }, { rootMargin: '200px' });

  if (sentinel.value) observer.observe(sentinel.value);
});

onUnmounted(() => {
  if (observer) observer.disconnect();
});
</script>

<template>
  <div class="min-h-screen pb-20">
    
    <div v-if="store.heroGame" class="relative h-[70vh] w-full">
      <div class="absolute inset-0">
        <img 
          :src="store.heroGame.background_image" 
          class="w-full h-full object-cover object-top"
          alt="Hero"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/60 to-transparent"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-[#141414]/90 via-transparent to-transparent"></div>
      </div>

      <div class="absolute bottom-0 left-0 p-6 md:p-12 w-full md:w-1/2 z-10">
        <h1 class="text-4xl md:text-6xl font-black mb-4 leading-tight drop-shadow-lg">
          {{ store.heroGame.name }}
        </h1>
        <div class="flex gap-3 mb-6">
          <button 
            @click="goToDetail(store.heroGame.id)"
            class="flex items-center justify-center gap-2 bg-white text-black px-6 py-2 rounded font-bold hover:bg-gray-200 transition w-full md:w-auto"
          >
            <PlayIcon class="w-6 h-6" /> More Info
          </button>
          <button 
            @click="store.toggleFavorite(store.heroGame)"
            class="flex items-center justify-center gap-2 bg-gray-600/70 text-white px-6 py-2 rounded font-bold hover:bg-gray-600 transition backdrop-blur-md w-full md:w-auto"
          >
            <PlusIcon class="w-6 h-6" /> 
            {{ store.isFavorite(store.heroGame.id) ? 'Saved' : 'My List' }}
          </button>
        </div>
      </div>
    </div>

    <div class="sticky top-16 z-20 bg-[#141414]/95 backdrop-blur py-4 px-6 border-b border-gray-800">
      <div class="flex gap-2 overflow-x-auto scrollbar-hide">
        <button
          v-for="p in platforms"
          :key="p.id"
          @click="store.setPlatform(p.id)"
          :class="[
            'px-5 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors border',
            store.currentPlatform === p.id 
              ? 'bg-primary border-primary text-white' 
              : 'bg-transparent border-gray-600 text-gray-300 hover:border-white'
          ]"
        >
          {{ p.name }}
        </button>
      </div>
    </div>

    <div class="px-4 md:px-12 mt-8">
      <h2 class="text-xl font-bold mb-4">Trending Now</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
        <GameCard 
          v-for="game in store.games" 
          :key="game.id" 
          :game="game"
          @click="goToDetail"
        />
      </div>
      
      <div ref="sentinel" class="h-20 flex justify-center items-center mt-8">
        <div v-if="store.loading" class="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
      </div>
    </div>
  </div>
</template>