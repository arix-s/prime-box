export type AppLanguage = 'ar' | 'en' | 'es';
export type AppTheme = 'dark-cinema' | 'midnight-blue' | 'emerald-obsidian' | 'deep-purple' | 'pure-black';

export interface Translations {
  appName: string;
  home: string;
  movies: string;
  series: string;
  matches: string;
  search: string;
  favorites: string;
  settings: string;
  watchNow: string;
  details: string;
  episodes: string;
  seasons: string;
  season: string;
  episode: string;
  servers: string;
  liveNow: string;
  finished: string;
  vs: string;
  championships: string;
  commentary: string;
  channel: string;
  searchPlaceholder: string;
  allGenres: string;
  allYears: string;
  quality: string;
  rating: string;
  year: string;
  genres: string;
  overview: string;
  addToFavorites: string;
  removeFromFavorites: string;
  clearHistory: string;
  clearHistoryConfirm: string;
  historyCleared: string;
  language: string;
  selectLanguage: string;
  appearance: string;
  selectTheme: string;
  videoSettings: string;
  defaultQuality: string;
  autoPlayNext: string;
  autoPlayNextDesc: string;
  hlsBoost: string;
  hlsBoostDesc: string;
  autoSkipIntro: string;
  autoSkipIntroDesc: string;
  lowPowerMode: string;
  lowPowerModeDesc: string;
  smartTvMode: string;
  smartTvModeDesc: string;
  dataManagement: string;
  watchHistory: string;
  savedFavorites: string;
  aboutApp: string;
  appVersion: string;
  telegramChannel: string;
  streamingSpeed: string;
  supportedDevices: string;
  settingsSaved: string;
  downloadApp: string;
  joinTelegram: string;
  fastServers: string;
  arabic: string;
  english: string;
  spanish: string;
  themeCinemaRed: string;
  themeMidnightBlue: string;
  themeEmeraldObsidian: string;
  themeDeepPurple: string;
  themePureBlack: string;
  watchLive: string;
  viewMore: string;
  downloads: string;
  upcoming: string;
  loading: string;
  retry: string;
  previous: string;
  next: string;
  back: string;
  backToDetails: string;
  backToPrev: string;
  close: string;
  all: string;
  trendingSearches: string;
  searchResults: string;
  noResultsFound: string;
  noResultsDesc: string;
  clearSearch: string;
  myLibraryAndHistory: string;
  myLibrarySubtitle: string;
  emptyFavoritesTitle: string;
  emptyFavoritesDesc: string;
  emptyHistoryTitle: string;
  emptyHistoryDesc: string;
  minute: string;
  movie: string;
  tvSeries: string;
  playDemo: string;
  playing: string;
  nextEpisode: string;
  prevEpisode: string;
  chooseEpisode: string;
  footerDesc: string;
  footerTelegram: string;
  footerRights: string;
  footerCompatibility: string;
  searchAll: string;
  smartTvActive: string;
  navigate: string;
  select: string;
  exitTvMode: string;
  connectionAlert: string;
  movieBannerSubtitle: string;
  seriesBannerSubtitle: string;
  matchesBannerSubtitle: string;
  refreshScores: string;
  allMatches: string;
  sort: string;
  latest: string;
  director: string;
  country: string;
  cast: string;
  inFavorites: string;
  addToList: string;
  watchEpisodes: string;
  skip: string;
  loadingStream: string;
  serverAlert: string;
  playbackSpeed: string;
  tbd: string;
  closePlayerAndReturn: string;
  noEpisodesAvailable: string;
  unexpectedError: string;
  errorSubtitle: string;
  completedEpisode: string;
  inProgressEpisode: string;
  unwatchedEpisode: string;
  continueWatching: string;
  top10Trending: string;
  trendingNow: string;
  allCategories: string;
  downloadAppCompact: string;
  hideBanner: string;
  episodesCompleted: string;
}

export const translations: Record<AppLanguage, Translations> = {
  ar: {
    appName: 'برايم بوكس',
    home: 'الرئيسية',
    movies: 'الأفلام',
    series: 'المسلسلات',
    matches: 'مباريات اليوم',
    search: 'البحث',
    favorites: 'المفضلة',
    settings: 'الإعدادات',
    watchNow: 'مشاهدة الآن',
    details: 'تفاصيل',
    episodes: 'الحلقات',
    seasons: 'المواسم',
    season: 'الموسم',
    episode: 'الحلقة',
    servers: 'سيرفرات المشاهدة',
    liveNow: 'مباشر الآن',
    finished: 'انتهت المباراة',
    vs: 'VS',
    championships: 'البطولات والمباريات',
    commentary: 'تعليق',
    channel: 'القناة',
    searchPlaceholder: 'ابحث عن اسم فيلم أو مسلسل أو بطولة...',
    allGenres: 'جميع التصنيفات',
    allYears: 'جميع السنوات',
    quality: 'الجودة',
    rating: 'التقييم',
    year: 'السنة',
    genres: 'النوع',
    overview: 'القصة والأحداث',
    addToFavorites: 'إضافة للمفضلة',
    removeFromFavorites: 'إزالة من المفضلة',
    clearHistory: 'مسح سجل المشاهدة',
    clearHistoryConfirm: 'هل أنت متأكد من مسح سجل المشاهدة؟',
    historyCleared: 'تم مسح سجل المشاهدة بالكامل',
    language: 'اللغة',
    selectLanguage: 'اختر لغة التطبيق',
    appearance: 'المظهر والثيم',
    selectTheme: 'اختر الطابع اللوني',
    videoSettings: 'مشغل الفيديو والجودة',
    defaultQuality: 'جودة التشغيل التلقائية المفضلة',
    autoPlayNext: 'التشغيل التلقائي للحلقات',
    autoPlayNextDesc: 'الانتقال للحلقة التالية فور انتهاء الحلقة الحالية',
    hlsBoost: 'تسريع تدفق الفيديو HLS',
    hlsBoostDesc: 'تحسين ثبات البث وتقليل التقطيع على الهواتف',
    autoSkipIntro: 'تخطي مقدمات الحلقات تلقائياً',
    autoSkipIntroDesc: 'تخطي 85 ثانية من البداية عند تشغيل الحلقات',
    lowPowerMode: 'وضع توفير الطاقة والسرعة القصوى',
    lowPowerModeDesc: 'تعطيل التأثيرات الزجاجية البصرية لتسريع الهواتف الضعيفة',
    smartTvMode: 'وضع الشاشات الذكية (Smart TV)',
    smartTvModeDesc: 'تفعيل التنقل بالأسهم ومؤشر التحكم بالريموت',
    dataManagement: 'إدارة البيانات والمشاهدة',
    watchHistory: 'سجل المشاهدة',
    savedFavorites: 'المفضلة المحفوظة',
    aboutApp: 'حول برايم بوكس (PrimeBox)',
    appVersion: 'إصدار التطبيق',
    telegramChannel: 'قناة التلجرام الرسمية',
    streamingSpeed: 'سيرفرات البث',
    supportedDevices: 'الأجهزة المدعومة',
    settingsSaved: 'تم حفظ التغييرات وتطبيقها بنجاح',
    downloadApp: 'تطبيق PrimeBox متاح الآن لأجهزة الأندرويد والشاشات الذكية',
    joinTelegram: 'انضم لقناة التلجرام',
    fastServers: 'سيرفرات فائقة السرعة',
    arabic: 'العربية',
    english: 'English',
    spanish: 'Español',
    themeCinemaRed: 'سينما أحمر (الافتراضي)',
    themeMidnightBlue: 'أزرق ليلي (Midnight Blue)',
    themeEmeraldObsidian: 'زمردي أوبسيديان (Emerald)',
    themeDeepPurple: 'بنفسجي عميق (Deep Purple)',
    themePureBlack: 'أسود داكن خالص (AMOLED Black)',
    watchLive: 'مشاهدة البث المباشر',
    viewMore: 'عرض المزيد',
    downloads: 'التحميلات وروابط التنزيل',
    upcoming: 'المباريات القادمة',
    loading: 'جاري التحميل...',
    retry: 'إعادة المحاولة',
    previous: 'السابق',
    next: 'التالي',
    back: 'رجوع',
    backToDetails: 'الرجوع للتفاصيل',
    backToPrev: 'الرجوع للصفحة السابقة',
    close: 'إغلاق',
    all: 'الكل',
    trendingSearches: 'عمليات البحث الشائعة:',
    searchResults: 'نتائج البحث',
    noResultsFound: 'لم نعثر على نتائج مطابقة',
    noResultsDesc: 'لم نتمكن من العثور على أي محتوى يطابق خيارات البحث الحالية.',
    clearSearch: 'مسح البحث',
    myLibraryAndHistory: 'مكتبتي وسجل المشاهدة',
    myLibrarySubtitle: 'قائمتك المفضلة وسجل متابعة المشاهدة المحفوظ على جهازك',
    emptyFavoritesTitle: 'قائمة المفضلة فارغة حالياً',
    emptyFavoritesDesc: 'أضف الأفلام والمسلسلات المفضلة لتتمكن من الوصول إليها بسرعة وسهولة في أي وقت.',
    emptyHistoryTitle: 'سجل المشاهدة فارغ',
    emptyHistoryDesc: 'عندما تبدأ في مشاهدة أي فيلم أو حلقة مسلسل سيتم حفظ تقدمك تلقائياً هنا.',
    minute: 'دقيقة',
    movie: 'فيلم سينمائي',
    tvSeries: 'مسلسل تلفزيوني',
    playDemo: 'تشغيل البث',
    playing: 'جاري التشغيل',
    nextEpisode: 'الحلقة التالية',
    prevEpisode: 'الحلقة السابقة',
    chooseEpisode: 'اختر حلقة للبدء في تشغيلها مباشرة',
    footerDesc: 'منصة برايم بوكس الترفيهية الفاخرة لمشاهدة أحدث الأفلام، المسلسلات، وبث المباريات المباشرة بأعلى جودة وسيرفرات فائقة السرعة.',
    footerTelegram: 'قناة التليجرام: t.me/airx4',
    footerRights: 'جميع الحقوق محفوظة.',
    footerCompatibility: 'متوافق بالكامل مع الهواتف، الأجهزة اللوحية، وشاشات التلفاز الذكية Smart TV',
    searchAll: 'البحث الشامل',
    smartTvActive: 'وضع التلفاز الذكي والريموت نشط',
    navigate: 'للتنقل',
    select: 'للاختيار',
    exitTvMode: 'إلغاء وضع التلفاز',
    connectionAlert: 'تنبيه في الاتصال',
    movieBannerSubtitle: 'أقوى مكتبة سينمائية مترجمة ومدبلجة بجودة 1080p عالية الدقة',
    seriesBannerSubtitle: 'مواسم وحلقات كاملة مترجمة ومدبلجة بسيرفرات فائقة السرعة',
    matchesBannerSubtitle: 'جدول مباريات اليوم، نتائج مباشرة، وبث عالي الدقة دون تقطيع',
    refreshScores: 'تحديث النتائج',
    allMatches: 'جميع المباريات',
    sort: 'الترتيب:',
    latest: 'الأحدث',
    director: 'المخرج:',
    country: 'بلد الإنتاج:',
    cast: 'طاقم التمثيل:',
    inFavorites: 'في قائمة المتابعة',
    addToList: 'إضافة للقائمة',
    watchEpisodes: 'مشاهدة الحلقات',
    skip: 'تخطي',
    loadingStream: 'جاري تجهيز وبث الفيديو...',
    serverAlert: 'تنبيه في السيرفر',
    playbackSpeed: 'سرعة التشغيل',
    tbd: 'غير محدد',
    closePlayerAndReturn: 'إغلاق المشغل والعودة لتفاصيل المباراة',
    noEpisodesAvailable: 'لم تتوفر حلقات لهذا المسلسل حالياً.',
    unexpectedError: 'حدث خطأ غير متوقع في العرض',
    errorSubtitle: 'تمت استعادة الواجهة بنجاح، يمكنك النقر للمحاولة مجدداً أو التنقل بين الأقسام.',
    completedEpisode: 'مكتملة',
    inProgressEpisode: 'قيد المشاهدة',
    unwatchedEpisode: 'غير مشاهدة',
    continueWatching: 'متابعة المشاهدة',
    top10Trending: 'الأعلى مشاهدة اليوم',
    trendingNow: 'شائع الآن',
    allCategories: 'جميع الأقسام والتصنيفات',
    downloadAppCompact: 'تطبيق برايم بوكس متوفر الآن على أندرويد وشاشات التلفاز الذكية',
    hideBanner: 'إخفاء',
    episodesCompleted: 'حلقات مكتملة',
  },
  en: {
    appName: 'PrimeBox',
    home: 'Home',
    movies: 'Movies',
    series: 'Series',
    matches: 'Live Matches',
    search: 'Search',
    favorites: 'Favorites',
    settings: 'Settings',
    watchNow: 'Watch Now',
    details: 'Details',
    episodes: 'Episodes',
    seasons: 'Seasons',
    season: 'Season',
    episode: 'Episode',
    servers: 'Streaming Servers',
    liveNow: 'Live Now',
    finished: 'Full Time',
    vs: 'VS',
    championships: 'Tournaments & Matches',
    commentary: 'Commentary',
    channel: 'Channel',
    searchPlaceholder: 'Search movies, TV shows, or sports matches...',
    allGenres: 'All Categories',
    allYears: 'All Years',
    quality: 'Quality',
    rating: 'Rating',
    year: 'Year',
    genres: 'Genres',
    overview: 'Overview',
    addToFavorites: 'Add to Favorites',
    removeFromFavorites: 'Remove from Favorites',
    clearHistory: 'Clear History',
    clearHistoryConfirm: 'Are you sure you want to clear watch history?',
    historyCleared: 'Watch history cleared successfully',
    language: 'Language',
    selectLanguage: 'Select App Language',
    appearance: 'Appearance & Theme',
    selectTheme: 'Select Color Theme',
    videoSettings: 'Video Player & Quality',
    defaultQuality: 'Default Preferred Quality',
    autoPlayNext: 'Auto-Play Next Episode',
    autoPlayNextDesc: 'Automatically jump to the next episode when current ends',
    hlsBoost: 'HLS Stream Hardware Boost',
    hlsBoostDesc: 'Enhances buffering speed and reduces stutter on mobile',
    autoSkipIntro: 'Auto-Skip Episode Intros',
    autoSkipIntroDesc: 'Automatically skip opening 85 seconds for episodes',
    lowPowerMode: 'Power Saver & Performance Mode',
    lowPowerModeDesc: 'Disables heavy blurs & glow for maximum speed on older devices',
    smartTvMode: 'Smart TV & D-Pad Mode',
    smartTvModeDesc: 'Enables spatial arrow-key remote navigation',
    dataManagement: 'Data & History Management',
    watchHistory: 'Watch History',
    savedFavorites: 'Saved Favorites',
    aboutApp: 'About PrimeBox',
    appVersion: 'App Version',
    telegramChannel: 'Official Telegram Channel',
    streamingSpeed: 'Stream Delivery',
    supportedDevices: 'Supported Devices',
    settingsSaved: 'Settings saved and applied successfully',
    downloadApp: 'PrimeBox app is available for Android and Smart TVs',
    joinTelegram: 'Join Telegram Channel',
    fastServers: 'Ultra Fast Cloud Servers',
    arabic: 'العربية',
    english: 'English',
    spanish: 'Español',
    themeCinemaRed: 'Cinema Red (Default)',
    themeMidnightBlue: 'Midnight Blue',
    themeEmeraldObsidian: 'Emerald Obsidian',
    themeDeepPurple: 'Deep Purple',
    themePureBlack: 'Pure AMOLED Black',
    watchLive: 'Watch Live Stream',
    viewMore: 'View More',
    downloads: 'Downloads & Direct Links',
    upcoming: 'Upcoming Matches',
    loading: 'Loading...',
    retry: 'Retry',
    previous: 'Previous',
    next: 'Next',
    back: 'Back',
    backToDetails: 'Back to Details',
    backToPrev: 'Back to Previous Page',
    close: 'Close',
    all: 'All',
    trendingSearches: 'Trending Searches:',
    searchResults: 'Search Results',
    noResultsFound: 'No results found',
    noResultsDesc: 'We could not find any content matching your search criteria.',
    clearSearch: 'Clear search',
    myLibraryAndHistory: 'My Library & History',
    myLibrarySubtitle: 'Your saved favorites and local watch progress',
    emptyFavoritesTitle: 'Your favorites list is currently empty',
    emptyFavoritesDesc: 'Add your favorite movies and shows to access them quickly anytime.',
    emptyHistoryTitle: 'No watch history',
    emptyHistoryDesc: 'When you start streaming any movie or episode, your progress will be saved here automatically.',
    minute: 'min',
    movie: 'Movie',
    tvSeries: 'TV Series',
    playDemo: 'Start Stream',
    playing: 'Playing',
    nextEpisode: 'Next Episode',
    prevEpisode: 'Prev Episode',
    chooseEpisode: 'Choose an episode to stream directly',
    footerDesc: 'PrimeBox premium entertainment platform for streaming the latest movies, TV series, and live sports matches with high quality and ultra-fast servers.',
    footerTelegram: 'Telegram Channel: t.me/airx4',
    footerRights: 'All rights reserved.',
    footerCompatibility: 'Fully compatible with mobile, tablet, and Smart TV screens',
    searchAll: 'Search',
    smartTvActive: 'Smart TV & Remote Mode Active',
    navigate: 'Navigate',
    select: 'Select',
    exitTvMode: 'Exit TV Mode',
    connectionAlert: 'Connection Alert',
    movieBannerSubtitle: 'Premium movie catalog with multi-servers and Full HD 1080p streaming',
    seriesBannerSubtitle: 'Complete seasons and episodes with HD fast playback and translations',
    matchesBannerSubtitle: 'Today’s live football matches, high-speed multi-quality streams',
    refreshScores: 'Refresh Scores',
    allMatches: 'All Matches',
    sort: 'Sort:',
    latest: 'Latest',
    director: 'Director:',
    country: 'Country:',
    cast: 'Cast:',
    inFavorites: 'In Favorites',
    addToList: 'Add to List',
    watchEpisodes: 'Watch Episodes',
    skip: 'Skip',
    loadingStream: 'Loading video stream...',
    serverAlert: 'Server Stream Alert',
    playbackSpeed: 'Playback Speed',
    tbd: 'TBD',
    closePlayerAndReturn: 'Close player and return to match details',
    noEpisodesAvailable: 'No episodes available for this series currently.',
    unexpectedError: 'An unexpected rendering error occurred',
    errorSubtitle: 'The interface was recovered successfully. Click retry or navigate between sections.',
    completedEpisode: 'Completed',
    inProgressEpisode: 'Watching',
    unwatchedEpisode: 'Unwatched',
    continueWatching: 'Continue Watching',
    top10Trending: 'Top 10 Trending Today',
    trendingNow: 'Trending Now',
    allCategories: 'All Categories & Sections',
    downloadAppCompact: 'PrimeBox App is now available on Android & Smart TVs',
    hideBanner: 'Dismiss',
    episodesCompleted: 'episodes completed',
  },
  es: {
    appName: 'PrimeBox',
    home: 'Inicio',
    movies: 'Películas',
    series: 'Series',
    matches: 'Partidos en Vivo',
    search: 'Buscar',
    favorites: 'Favoritos',
    settings: 'Ajustes',
    watchNow: 'Ver Ahora',
    details: 'Detalles',
    episodes: 'Episodios',
    seasons: 'Temporadas',
    season: 'Temporada',
    episode: 'Episodio',
    servers: 'Servidores de Transmisión',
    liveNow: 'En Vivo Ahora',
    finished: 'Finalizado',
    vs: 'VS',
    championships: 'Campeonatos y Partidos',
    commentary: 'Narración',
    channel: 'Canal',
    searchPlaceholder: 'Buscar películas, series o partidos de fútbol...',
    allGenres: 'Todas las Categorías',
    allYears: 'Todos los Años',
    quality: 'Calidad',
    rating: 'Calificación',
    year: 'Año',
    genres: 'Géneros',
    overview: 'Sinopsis',
    addToFavorites: 'Añadir a Favoritos',
    removeFromFavorites: 'Eliminar de Favoritos',
    clearHistory: 'Borrar Historial',
    clearHistoryConfirm: '¿Estás seguro de borrar el historial de visualización?',
    historyCleared: 'Historial de visualización borrado correctamente',
    language: 'Idioma',
    selectLanguage: 'Seleccionar Idioma de la Aplicación',
    appearance: 'Aspecto y Tema',
    selectTheme: 'Seleccionar Tema de Color',
    videoSettings: 'Reproductor de Video y Calidad',
    defaultQuality: 'Calidad de Reproducción Predeterminada',
    autoPlayNext: 'Reproducción Automática del Siguiente',
    autoPlayNextDesc: 'Pasa automáticamente al siguiente episodio',
    hlsBoost: 'Aceleración de Transmisión HLS',
    hlsBoostDesc: 'Optimiza la carga y reduce cortes en dispositivos móviles',
    autoSkipIntro: 'Saltar Introducciones Automáticamente',
    autoSkipIntroDesc: 'Salta 85 segundos de intro en series',
    lowPowerMode: 'Modo Ahorro de Energía y Rendimiento',
    lowPowerModeDesc: 'Desactiva efectos visuales pesados para máxima fluidez',
    smartTvMode: 'Modo Smart TV y Control Remoto',
    smartTvModeDesc: 'Activa la navegación con flechas para televisores',
    dataManagement: 'Gestión de Datos e Historial',
    watchHistory: 'Historial de Visualización',
    savedFavorites: 'Favoritos Guardados',
    aboutApp: 'Acerca de PrimeBox',
    appVersion: 'Versión de la Aplicación',
    telegramChannel: 'Canal Oficial de Telegram',
    streamingSpeed: 'Servidores de Transmisión',
    supportedDevices: 'Dispositivos Compatibles',
    settingsSaved: 'Ajustes guardados y aplicados correctamente',
    downloadApp: 'La app PrimeBox ya está disponible para Android y Smart TV',
    joinTelegram: 'Unirse al Canal de Telegram',
    fastServers: 'Servidores Ultrarrápidos',
    arabic: 'العربية',
    english: 'English',
    spanish: 'Español',
    themeCinemaRed: 'Rojo Cine (Predeterminado)',
    themeMidnightBlue: 'Azul Medianoche (Midnight)',
    themeEmeraldObsidian: 'Esmeralda Obsidiana (Emerald)',
    themeDeepPurple: 'Púrpura Profundo (Deep Purple)',
    themePureBlack: 'Negro Puro (AMOLED Black)',
    watchLive: 'Ver Transmisión en Vivo',
    viewMore: 'Ver Más',
    downloads: 'Descargas y Enlaces Directos',
    upcoming: 'Próximos Partidos',
    loading: 'Cargando...',
    retry: 'Reintentar',
    previous: 'Anterior',
    next: 'Siguiente',
    back: 'Volver',
    backToDetails: 'Volver a Detalles',
    backToPrev: 'Volver a la Página Anterior',
    close: 'Cerrar',
    all: 'Todos',
    trendingSearches: 'Búsquedas Populares:',
    searchResults: 'Resultados de Búsqueda',
    noResultsFound: 'No se encontraron resultados',
    noResultsDesc: 'No pudimos encontrar contenido que coincida con tu búsqueda.',
    clearSearch: 'Borrar búsqueda',
    myLibraryAndHistory: 'Mi Biblioteca e Historial',
    myLibrarySubtitle: 'Tus contenidos favoritos e historial guardado',
    emptyFavoritesTitle: 'Tu lista de favoritos está vacía',
    emptyFavoritesDesc: 'Añade tus películas y series favoritas para acceder a ellas rápidamente.',
    emptyHistoryTitle: 'Historial de visualización vacío',
    emptyHistoryDesc: 'Cuando comiences a ver cualquier película o episodio, tu progreso se guardará aquí.',
    minute: 'min',
    movie: 'Película',
    tvSeries: 'Serie de TV',
    playDemo: 'Iniciar Transmisión',
    playing: 'Reproduciendo',
    nextEpisode: 'Siguiente Episodio',
    prevEpisode: 'Episodio Anterior',
    chooseEpisode: 'Elige un episodio para reproducir directamente',
    footerDesc: 'Plataforma de entretenimiento PrimeBox para ver las últimas películas, series y partidos en vivo con alta calidad y servidores ultrarrápidos.',
    footerTelegram: 'Canal de Telegram: t.me/airx4',
    footerRights: 'Todos los derechos reservados.',
    footerCompatibility: 'Totalmente compatible con móviles, tablets y pantallas Smart TV',
    searchAll: 'Búsqueda',
    smartTvActive: 'Modo Smart TV y Control Remoto Activo',
    navigate: 'Navegar',
    select: 'Seleccionar',
    exitTvMode: 'Salir de Modo TV',
    connectionAlert: 'Alerta de Conexión',
    movieBannerSubtitle: 'Catálogo de películas de estreno con transmisión en Full HD 1080p',
    seriesBannerSubtitle: 'Temporadas y episodios completos con reproducción rápida en HD',
    matchesBannerSubtitle: 'Partidos de fútbol en vivo de hoy, transmisiones fluidas y de alta calidad',
    refreshScores: 'Actualizar Resultados',
    allMatches: 'Todos los Partidos',
    sort: 'Ordenar:',
    latest: 'Novedades',
    director: 'Director:',
    country: 'País de producción:',
    cast: 'Reparto:',
    inFavorites: 'En Favoritos',
    addToList: 'Añadir a la Lista',
    watchEpisodes: 'Ver Episodios',
    skip: 'Saltar',
    loadingStream: 'Cargando transmisión de video...',
    serverAlert: 'Alerta en el Servidor',
    playbackSpeed: 'Velocidad de Reproducción',
    tbd: 'Por definir',
    closePlayerAndReturn: 'Cerrar reproductor y volver a los detalles del partido',
    noEpisodesAvailable: 'No hay episodios disponibles para esta serie actualmente.',
    unexpectedError: 'Se produjo un error inesperado al renderizar',
    errorSubtitle: 'La interfaz se recuperó con éxito. Haz clic en reintentar o navega entre secciones.',
    completedEpisode: 'Completado',
    inProgressEpisode: 'Viendo',
    unwatchedEpisode: 'No visto',
    continueWatching: 'Continuar Viendo',
    top10Trending: 'Top 10 Más Visto Hoy',
    trendingNow: 'Tendencia Ahora',
    allCategories: 'Todas las Categorías',
    downloadAppCompact: 'La app PrimeBox ya está disponible para Android y Smart TV',
    hideBanner: 'Descartar',
    episodesCompleted: 'episodios completados',
  },
};
