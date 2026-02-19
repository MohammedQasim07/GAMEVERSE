<script setup>
import { RouterView, RouterLink, useRouter } from 'vue-router';
import SearchBar from './components/SearchBar.vue';
import { ref, onMounted, onUnmounted } from 'vue';
import { useGameStore } from './stores/gameStore'; 
import { HeartIcon } from '@heroicons/vue/24/outline';

const store = useGameStore();
const router = useRouter();
const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

// دالة العودة للرئيسية (النسخة المحسنة)
const resetHome = async () => {
  await router.push('/');
  
  // التحسين: إذا كنا في الرئيسية مسبقاً ولا يوجد بحث، لا تقم بإعادة تحميل البيانات
  if (store.searchQuery === '' && store.games.length > 0) return;

  store.searchQuery = '';
  store.fetchGames(true);
};

onMounted(() => window.addEventListener('scroll', handleScroll));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>

<template>
  <nav 
    :class="[
      'fixed w-full z-50 transition-all duration-300 px-4 md:px-12 py-4 flex items-center justify-between border-b-2',
      isScrolled ? 'bg-[#171a21]/95 border-primary shadow-xl' : 'bg-[#171a21]/80 border-transparent'
    ]"
  >
    <div @click="resetHome" class="flex items-center gap-3 cursor-pointer group">
      <svg width="40" height="40" viewBox="0 0 10 10" class="w-10 h-10 fill-primary group-hover:fill-white transition-colors">
        <path d="M3 2h4v1h-3v4h3v-2h-1v-1h2v4h-5z"/>
      </svg>
      <span class="text-2xl pixel-font text-white tracking-widest hidden md:block group-hover:text-primary transition-colors">
        GAME<span class="text-primary group-hover:text-white">VERSE</span>
      </span>
    </div>

    <div class="flex items-center gap-4">
      <SearchBar />
      
      <RouterLink 
        to="/favorites" 
        class="relative p-2 border-2 border-transparent hover:border-primary hover:bg-[#1b2838] transition-all"
        title="My Library"
      >
        <HeartIcon class="w-6 h-6 text-white" />
        <span v-if="store.favorites.length > 0" class="absolute -top-1 -right-1 bg-primary text-[#171a21] text-[9px] font-bold px-1 py-0.5 pixel-font border border-black">
          {{ store.favorites.length }}
        </span>
      </RouterLink>
    </div>
  </nav>

  <RouterView />
</template>