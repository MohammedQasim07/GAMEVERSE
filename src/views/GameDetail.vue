<script setup>
import { onMounted, ref, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useGameStore } from '../stores/gameStore';
import { XMarkIcon, PlayIcon, PhotoIcon, PlusIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/vue/24/outline';
import GameCard from '../components/GameCard.vue';

const route = useRoute();
const router = useRouter();
const store = useGameStore();
const showModal = ref(false);
const modalType = ref('screenshots');
const isDescriptionExpanded = ref(false);

const loadData = (id) => {
  store.fetchGameDetails(id);
  showModal.value = false;
  isDescriptionExpanded.value = false;
  window.scrollTo(0, 0);
};

onMounted(() => {
  loadData(route.params.id);
});

watch(() => route.params.id, (newId) => {
  loadData(newId);
});

const openModal = (type) => {
  modalType.value = type;
  showModal.value = true;
};

const goToSuggested = (id) => {
  router.push(`/game/${id}`);
};

const truncatedDescription = computed(() => {
  if (!store.gameDetails?.description_raw) return '';
  if (isDescriptionExpanded.value) return store.gameDetails.description_raw;
  return store.gameDetails.description_raw.slice(0, 300) + '...';
});
</script>

<template>
  <div v-if="store.gameDetails" class="min-h-screen bg-[#171a21] relative font-sans pb-20">
    
    <div class="relative w-full min-h-[85vh] pb-12">
      <img 
        :src="store.gameDetails.background_image" 
        class="absolute inset-0 w-full h-full object-cover opacity-50 fixed-bg" 
        alt="Backdrop"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-[#171a21] via-[#171a21]/60 to-transparent"></div>
      
      <div class="relative z-10 p-6 md:p-12 flex flex-col md:flex-row gap-8 items-end h-full pt-[20vh]">
        <div class="hidden md:block shrink-0">
            <img 
              :src="store.gameDetails.background_image_additional" 
              class="w-72 border-4 border-black shadow-[8px_8px_0_#000] bg-[#1b2838]"
            />
        </div>
        
        <div class="w-full md:w-2/3 space-y-4">
          <h1 class="text-4xl md:text-6xl text-white drop-shadow-md pixel-font leading-none uppercase">
            {{ store.gameDetails.name }}
          </h1>
          
          <div class="flex flex-wrap gap-2 text-xs font-bold tracking-wide mb-6">
            <span class="px-2 py-1 bg-[#1b2838] border border-gray-600 text-[#66c0f4] pixel-font">
                {{ store.gameDetails.released }}
            </span>
            <span v-for="genre in store.gameDetails.genres" :key="genre.id" class="px-2 py-1 bg-black/40 border border-gray-600 text-gray-300 pixel-font">
              {{ genre.name }}
            </span>
          </div>

          <div class="bg-black/40 p-4 border-l-4 border-[#66c0f4] backdrop-blur-sm max-w-3xl">
            <p class="text-[#c7d5e0] text-base md:text-lg leading-relaxed font-sans transition-all duration-300">
              {{ truncatedDescription }}
            </p>
            <button 
              v-if="store.gameDetails.description_raw.length > 300"
              @click="isDescriptionExpanded = !isDescriptionExpanded"
              class="mt-3 flex items-center gap-1 text-[#66c0f4] hover:text-white text-xs font-bold uppercase tracking-widest pixel-font"
            >
              {{ isDescriptionExpanded ? 'Read Less' : 'Read More' }}
              <component :is="isDescriptionExpanded ? ChevronUpIcon : ChevronDownIcon" class="w-4 h-4" />
            </button>
          </div>

          <div class="flex flex-col md:flex-row gap-4 pt-6">
            <button 
              @click="openModal('trailer')"
              :disabled="!store.trailers.length"
              :class="[
                'pixel-box flex justify-center items-center gap-2 px-6 py-3 font-bold transition w-full md:w-auto pixel-font text-sm uppercase',
                store.trailers.length 
                  ? 'bg-[#66c0f4] text-black hover:bg-white cursor-pointer' 
                  : 'bg-gray-700 text-gray-400 cursor-not-allowed opacity-70'
              ]"
            >
              <PlayIcon v-if="store.trailers.length" class="w-5 h-5" /> 
              <span v-else>🚫</span>
              {{ store.trailers.length ? 'Play Trailer' : 'No Trailer' }}
            </button>
            
            <button 
              @click="openModal('screenshots')"
              class="pixel-box flex justify-center items-center gap-2 bg-[#1b2838] text-white border-2 border-gray-600 px-6 py-3 font-bold hover:bg-gray-700 transition w-full md:w-auto pixel-font text-sm uppercase"
            >
              <PhotoIcon class="w-5 h-5" /> Gallery
            </button>
            
            <button 
              @click="store.toggleFavorite(store.gameDetails)"
              :class="[
                'pixel-box flex justify-center items-center gap-2 px-6 py-3 font-bold transition w-full md:w-auto pixel-font text-sm uppercase',
                store.isFavorite(store.gameDetails.id) 
                  ? 'bg-red-600 text-white border-red-800 hover:bg-red-500' 
                  : 'bg-[#4c6b22] text-[#dbfb9a] border-[#4c6b22] hover:bg-[#5c8a24]'
              ]"
            >
              <PlusIcon class="w-5 h-5" /> 
              {{ store.isFavorite(store.gameDetails.id) ? 'Uninstall' : 'Install Game' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="store.suggestedGames.length > 0" class="px-6 md:px-12 mt-12 animate-fade-in">
        <h2 class="text-[#66c0f4] text-xl pixel-font mb-6 inline-block">
            YOU MIGHT ALSO LIKE
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <GameCard 
                v-for="game in store.suggestedGames" 
                :key="game.id" 
                :game="game"
                @click="goToSuggested"
            />
        </div>
    </div>

    <div class="p-6 md:hidden bg-[#1b2838] mt-8">
       <p class="text-[#c7d5e0] leading-relaxed font-sans mb-2">{{ truncatedDescription }}</p>
       <button 
          v-if="store.gameDetails.description_raw.length > 300"
          @click="isDescriptionExpanded = !isDescriptionExpanded"
          class="text-[#66c0f4] text-xs font-bold uppercase pixel-font"
        >
          {{ isDescriptionExpanded ? '[ - ] LESS' : '[ + ] MORE' }}
        </button>
    </div>

    <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm">
      <div class="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-[#1b2838] border-4 border-[#66c0f4] shadow-[10px_10px_0_#000]">
        
        <button 
          @click="showModal = false"
          class="absolute top-0 right-0 z-50 bg-[#66c0f4] text-black p-2 hover:bg-white transition border-b-2 border-l-2 border-black"
        >
          <XMarkIcon class="w-6 h-6" />
        </button>

        <div class="p-4 md:p-8">
          <h2 class="text-2xl text-[#66c0f4] mb-6 pixel-font uppercase border-b-2 border-gray-700 pb-2">{{ modalType }}</h2>
          
          <div v-if="modalType === 'trailer'" class="aspect-video w-full border-2 border-black bg-black">
            <video 
              v-if="store.trailers.length > 0" 
              controls 
              autoplay
              class="w-full h-full"
              :poster="store.trailers[0].preview"
            >
              <source :src="store.trailers[0].data['480']" type="video/mp4">
            </video>
            <div v-else class="flex flex-col items-center justify-center h-full text-gray-500 pixel-font">
              <span class="text-4xl mb-4">☹</span>
              NO SIGNAL DETECTED
            </div>
          </div>

          <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div 
              v-for="shot in store.screenshots" 
              :key="shot.id"
              class="border-2 border-black hover:border-[#66c0f4] transition cursor-pointer group relative"
            >
                <img 
                  :src="shot.image"
                  class="w-full h-full object-cover group-hover:contrast-125"
                />
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
  
  <div v-else class="min-h-screen flex flex-col items-center justify-center bg-[#171a21] gap-4">
    <div class="w-16 h-16 border-4 border-[#66c0f4] border-t-transparent animate-spin"></div>
    <span class="pixel-font text-[#66c0f4] animate-pulse">LOADING ASSETS...</span>
  </div>
</template>