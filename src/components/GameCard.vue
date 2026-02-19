<script setup>
import { computed } from 'vue';

const props = defineProps({
  game: Object
});

const emit = defineEmits(['click']);

const imageUrl = computed(() => {
  return props.game.background_image || 'https://via.placeholder.com/400x225/202020/FFFFFF?text=NO+SIGNAL';
});

// دالة لتلوين السكور بستايل ستيم
const getScoreClass = (score) => {
  if (!score) return 'text-gray-500 border-gray-500';
  return score >= 75 ? 'text-[#66c0f4] border-[#66c0f4]' : score >= 50 ? 'text-yellow-500 border-yellow-500' : 'text-red-500 border-red-500';
};
</script>

<template>
  <div 
    class="group relative bg-[#1b2838] cursor-pointer pixel-box h-full flex flex-col"
    @click="$emit('click', game.id)"
  >
    <div class="aspect-video w-full overflow-hidden border-b-2 border-black relative">
      <img 
        :src="imageUrl" 
        loading="lazy"
        alt="Game Cover" 
        class="w-full h-full object-cover group-hover:contrast-125 transition-all"
      />
      <div class="absolute bottom-0 right-0 bg-black/80 p-1">
        <span class="text-[10px] text-gray-300 pixel-font">
          {{ game.released?.split('-')[0] }}
        </span>
      </div>
    </div>

    <div class="p-3 flex flex-col justify-between flex-grow">
      <h3 class="text-sm text-white truncate w-full mb-2 font-bold group-hover:text-primary transition-colors">
        {{ game.name }}
      </h3>
      
      <div class="flex items-center justify-between mt-auto">
        <span 
          v-if="game.metacritic" 
          :class="`text-[10px] px-1 py-0.5 border font-bold pixel-font ${getScoreClass(game.metacritic)}`"
        >
          {{ game.metacritic }}
        </span>
        
        <span class="text-[10px] text-gray-400 uppercase tracking-wider">
          Reviews: {{ game.ratings_count }}
        </span>
      </div>
    </div>
  </div>
</template>