import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

const API_KEY = '857b88f95a664e8bb6133dd9d485230f'; // !!!!!!! تأكد للمرة الألف أن مفتاحك هنا !!!!!!!
const BASE_URL = 'https://api.rawg.io/api';

export const useGameStore = defineStore('game', () => {
  const games = ref([]);
  const gameDetails = ref(null);
  const screenshots = ref([]);
  const trailers = ref([]);
  const suggestedGames = ref([]); 
  const loading = ref(false);
  const error = ref(null);
  const page = ref(1);
  const currentPlatform = ref(1); 
  const searchQuery = ref(''); 
  
  const favorites = ref(JSON.parse(localStorage.getItem('gv_favorites')) || []);
  const heroGame = computed(() => games.value.length > 0 ? games.value[0] : null);

  const fetchGames = async (reset = false) => {
    if (!reset && games.value.length > 0 && page.value === 1) return;
    if (reset) {
      page.value = 1;
      games.value = [];
    }
    
    loading.value = true;
    try {
      let url = `${BASE_URL}/games?key=${API_KEY}&page=${page.value}&page_size=20`;
      if (searchQuery.value.trim() !== '') {
        url += `&search=${encodeURIComponent(searchQuery.value)}&ordering=-popularity`;
      } else {
        url += `&parent_platforms=${currentPlatform.value}&ordering=-added`;
      }

      const res = await fetch(url);
      const data = await res.json();
      
      if (reset) {
        games.value = data.results;
      } else {
        const newGames = data.results.filter(newGame => !games.value.some(g => g.id === newGame.id));
        games.value = [...games.value, ...newGames];
      }
      
      page.value++;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const performSearch = async (query) => {
    searchQuery.value = query;
    await fetchGames(true); 
  };

  const fetchGameDetails = async (id) => {
    loading.value = true;
    gameDetails.value = null;
    screenshots.value = [];
    trailers.value = [];
    suggestedGames.value = []; 

    try {
      // 1. جلب التفاصيل
      const detailsRes = await fetch(`${BASE_URL}/games/${id}?key=${API_KEY}`);
      const detailsData = await detailsRes.json();
      gameDetails.value = detailsData;
      
      // نوقف اللودينج هنا ليظهر المحتوى الأساسي بسرعة
      loading.value = false; 

      // 2. جلب الصور والفيديو
      Promise.all([
        fetch(`${BASE_URL}/games/${id}/screenshots?key=${API_KEY}`).then(r => r.json()),
        fetch(`${BASE_URL}/games/${id}/movies?key=${API_KEY}`).then(r => r.json())
      ]).then(([sData, tData]) => {
        screenshots.value = sData.results;
        trailers.value = tData.results;
      });

      // 3. نظام الاقتراحات المضمون (Genre Based)
      // إذا كان للعبة تصنيف (وهذا أكيد)، سنبحث عن ألعاب بنفس التصنيف
      if (detailsData.genres && detailsData.genres.length > 0) {
        // نأخذ معرف التصنيف الأول (مثلاً ID الخاص بالـ Action)
        const genreId = detailsData.genres[0].id;
        
        // نطلب 10 ألعاب مشهورة من نفس التصنيف
        const genreRes = await fetch(`${BASE_URL}/games?key=${API_KEY}&genres=${genreId}&page_size=10&ordering=-added`);
        const genreData = await genreRes.json();
        
        // نحذف اللعبة الحالية من القائمة ونأخذ أول 5 نتائج
        suggestedGames.value = genreData.results
          .filter(g => g.id !== detailsData.id)
          .slice(0, 5);
      }

    } catch (err) {
      console.error(err);
      error.value = err.message;
      loading.value = false;
    }
  };

  const toggleFavorite = (game) => {
    const index = favorites.value.findIndex(g => g.id === game.id);
    if (index === -1) {
      favorites.value.push(game);
    } else {
      favorites.value.splice(index, 1);
    }
    localStorage.setItem('gv_favorites', JSON.stringify(favorites.value));
  };

  const isFavorite = (id) => favorites.value.some(g => g.id === id);

  const setPlatform = (platformId) => {
    if (currentPlatform.value !== platformId) {
      currentPlatform.value = platformId;
      searchQuery.value = ''; 
      fetchGames(true);
    }
  };

  return {
    games,
    gameDetails,
    screenshots,
    trailers,
    suggestedGames,
    loading,
    favorites,
    currentPlatform,
    searchQuery,
    heroGame,
    fetchGames,
    fetchGameDetails,
    toggleFavorite,
    isFavorite,
    setPlatform,
    performSearch
  };
});