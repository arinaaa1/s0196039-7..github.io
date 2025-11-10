/**
 * АДАПТИВНАЯ ГАЛЕРЕЯ ИЗОБРАЖЕНИЙ - ВЕРСИЯ С ОБЪЯСНЕНИЯМИ
 * 
 * Этот файл демонстрирует самые продвинутые концепции JavaScript:
 * - Touch события и свайп навигация
 * - Адаптивный дизайн через JavaScript
 * - Производительные CSS анимации
 * - Debounced обработчики событий
 * - Lazy loading изображений
 * 
 * Основной файл: gallery.js
 */

// 🚀 ИНИЦИАЛИЗАЦИЯ ПОСЛЕ ЗАГРУЗКИ DOM
document.addEventListener('DOMContentLoaded', function () {
    'use strict';
    
    // 🖼️ КОНФИГУРАЦИЯ ГАЛЕРЕИ
    /**
     * Центральная конфигурация с данными изображений и настройками
     * 
     * 🎯 ПРИНЦИПЫ КОНФИГУРАЦИИ:
     * - Все данные в одном месте
     * - Легко изменить количество изображений
     * - Конфигурируемая адаптивность
     * - Масштабируемая структура
     */
    const galleryConfig = {
        // 📷 МАССИВ ИЗОБРАЖЕНИЙ
        /**
         * Каждое изображение содержит:
         * - src: путь к локальному изображению
         * - title: заголовок для отображения
         * - description: описание для overlay
         */
        images: [
            {
                src: '5228686056964689868.jpg',
                title: 'Изображение 1',
                description: 'Красивое изображение из коллекции'
            },
            {
                src: '5228686056964689869.jpg',
                title: 'Изображение 2',
                description: 'Красивое изображение из коллекции'
            },
            {
                src: '5228686056964689870.jpg',
                title: 'Изображение 3',
                description: 'Красивое изображение из коллекции'
            },
            {
                src: 'Discovering Impressionism - Arts & Collections.jpg',
                title: 'Discovering Impressionism',
                description: 'Исследование импрессионизма в искусстве'
            },
            {
                src: 'SAM_0040.JPG',
                title: 'Фотография SAM_0040',
                description: 'Фотография из коллекции'
            },
            {
                src: 'Альфред Сислей — биография Альфреда Сислея, картины, периоды и суть творчества, портрет живописца_ Роль Альфреда Сислея в развитии импрессионизма и живописи а целом.jpg',
                title: 'Альфред Сислей',
                description: 'Биография и творчество Альфреда Сислея - одного из основателей импрессионизма'
            },
            {
                src: 'Как за 5 минут стать знатоком живописи и научиться отличать Моне от Мане.jpg',
                title: 'Моне и Мане',
                description: 'Как отличить Моне от Мане - краткое руководство по живописи'
            },
            {
                src: 'Клод Моне _Японский мостик_.jpg',
                title: 'Японский мостик',
                description: 'Знаменитая картина Клода Моне "Японский мостик"'
            }
        ],
        
        // 📱 КОНФИГУРАЦИЯ АДАПТИВНОСТИ
        /**
         * Определяет сколько слайдов показывать на разных экранах
         * 
         * 🎯 ТРЕБОВАНИЯ ТЗ:
         * - Desktop: 3 изображения
         * - Tablet: промежуточное значение (2)
         * - Mobile: 1 изображение
         */
        slidesPerView: {
            desktop: 3,    // > 768px
            tablet: 2,     // 481-768px  
            mobile: 1      // ≤ 480px
        }
    };
    
    // 🎯 ПОЛУЧЕНИЕ ССЫЛОК НА DOM ЭЛЕМЕНТЫ
    /**
     * Кэшируем ссылки для производительности
     * Избегаем повторных запросов к DOM
     */
    const sliderContainer = document.getElementById('sliderContainer');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentPageElement = document.getElementById('currentPage');
    const totalPagesElement = document.getElementById('totalPages');
    const pagerDotsContainer = document.getElementById('pagerDots');
    
    // 🏪 СОСТОЯНИЕ СЛАЙДЕРА
    /**
     * Глобальное состояние для отслеживания текущего положения
     * 
     * 🎯 ПЕРЕМЕННЫЕ СОСТОЯНИЯ:
     * - currentSlide: индекс текущего слайда (0-based)
     * - slidesPerView: текущее количество видимых слайдов
     * - totalSlides: общее количество слайдов
     * - maxSlide: максимальный индекс слайда
     * - isAnimating: флаг блокировки во время анимации
     */
    let currentSlide = 0;                                    // текущая позиция
    let slidesPerView = 3;                                   // слайдов на экране
    let totalSlides = galleryConfig.images.length;          // общее количество (8)
    let maxSlide = 0;                                        // максимальная позиция
    let isAnimating = false;                                 // флаг анимации
    
    // 🎬 ИНИЦИАЛИЗАЦИЯ ГАЛЕРЕИ
    /**
     * Главная функция запуска, выполняется один раз при загрузке
     */
    function initGallery() {
        updateSlidesPerView();      // определяем количество слайдов для текущего экрана
        createSlides();             // создаем HTML структуру слайдов
        updatePager();              // обновляем пейджер
        setupEventListeners();      // подключаем обработчики событий
        updateSliderPosition();     // устанавливаем начальную позицию
        setupResizeHandler();       // настраиваем обработчик изменения размера окна
    }
    
    // 📱 ОПРЕДЕЛЕНИЕ КОЛИЧЕСТВА СЛАЙДОВ НА ЭКРАНЕ
    /**
     * Адаптивная логика в зависимости от размера экрана
     * 
     * 🎯 ПРИНЦИП: JavaScript дополняет CSS медиа-запросы
     * - CSS управляет визуалом
     * - JavaScript управляет логикой навигации
     */
    function updateSlidesPerView() {
        // 📏 ПОЛУЧАЕМ ТЕКУЩУЮ ШИРИНУ ОКНА
        const width = window.innerWidth;
        
        // 🎚️ ОПРЕДЕЛЯЕМ КОЛИЧЕСТВО СЛАЙДОВ ПО BREAKPOINTS
        if (width <= 480) {
            // 📱 МОБИЛЬНЫЕ УСТРОЙСТВА: 1 слайд
            slidesPerView = galleryConfig.slidesPerView.mobile;
        } else if (width <= 768) {
            // 📟 ПЛАНШЕТЫ: 2 слайда
            slidesPerView = galleryConfig.slidesPerView.tablet;
        } else {
            // 💻 ДЕСКТОП: 3 слайда
            slidesPerView = galleryConfig.slidesPerView.desktop;
        }
        
        // 🧮 ВЫЧИСЛЯЕМ МАКСИМАЛЬНУЮ ПОЗИЦИЮ
        /**
         * maxSlide = общее количество - видимые слайды
         * Например: 8 слайдов, 3 видимых = максимум 5 позиций (0,1,2,3,4,5)
         * Math.max(0, ...) предотвращает отрицательные значения
         */
        maxSlide = Math.max(0, totalSlides - slidesPerView);
        
        // 🔧 КОРРЕКТИРУЕМ ТЕКУЩИЙ СЛАЙД ЕСЛИ НЕОБХОДИМО
        /**
         * Если после изменения размера экрана текущая позиция стала недоступной,
         * перемещаем к последней доступной позиции
         */
        if (currentSlide > maxSlide) {
            currentSlide = maxSlide;
        }
    }
    
    // 🏗️ СОЗДАНИЕ HTML СТРУКТУРЫ СЛАЙДОВ
    /**
     * Динамически генерируем HTML для всех слайдов
     * 
     * 🎯 ПРЕИМУЩЕСТВА ДИНАМИЧЕСКОЙ ГЕНЕРАЦИИ:
     * - Легко изменить количество слайдов
     * - Автоматическая нумерация
     * - Единообразная структура
     * - Возможность кэширования
     */
    function createSlides() {
        // 🎨 СОЗДАЕМ HTML ДЛЯ КАЖДОГО ИЗОБРАЖЕНИЯ
        /**
         * map() преобразует массив изображений в массив HTML строк
         * join('') объединяет массив в одну строку
         */
        const slidesHTML = galleryConfig.images.map((image, index) => `
            <div class="slide" data-slide="${index}">
                <img src="${image.src}" 
                     alt="${image.title}" 
                     loading="${index < slidesPerView ? 'eager' : 'lazy'}">
                <div class="slide-overlay">
                    <div class="slide-title">${image.title}</div>
                    <div class="slide-description">${image.description}</div>
                </div>
            </div>
        `).join('');
        
        // 🔄 ВСТАВЛЯЕМ HTML В КОНТЕЙНЕР
        sliderContainer.innerHTML = slidesHTML;
        
        // 📏 ОБНОВЛЯЕМ ШИРИНЫ СЛАЙДОВ
        updateSlideWidths();
    }
    
    // 📏 ОБНОВЛЕНИЕ ШИРИНЫ СЛАЙДОВ
    /**
     * Устанавливает правильную ширину слайдов в зависимости от количества видимых
     * 
     * 🎯 ПРИНЦИП: Flexbox с динамическими размерами
     * - 3 слайда = 33.333% каждый
     * - 2 слайда = 50% каждый  
     * - 1 слайд = 100%
     */
    function updateSlideWidths() {
        // Получаем все слайды
        const slides = sliderContainer.querySelectorAll('.slide');
        
        // 🧮 ВЫЧИСЛЯЕМ ШИРИНУ ОДНОГО СЛАЙДА
        const slideWidth = 100 / slidesPerView;
        
        // 🎨 ПРИМЕНЯЕМ ШИРИНУ КО ВСЕМ СЛАЙДАМ
        slides.forEach(slide => {
            slide.style.minWidth = `${slideWidth}%`;
        });
    }
    
    // 🎛️ НАСТРОЙКА ОБРАБОТЧИКОВ СОБЫТИЙ
    /**
     * Подключаем все виды навигации:
     * - Клики по кнопкам
     * - Touch жесты (swipe)
     * - Клавиатура
     */
    function setupEventListeners() {
        // 🖱️ НАВИГАЦИЯ КНОПКАМИ
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
        
        // 👆 TOUCH НАВИГАЦИЯ (SWIPE GESTURES)
        /**
         * Реализуем swipe навигацию для мобильных устройств
         * 
         * 🎯 ЛОГИКА SWIPE:
         * 1. touchstart - запоминаем начальную точку
         * 2. touchend - запоминаем конечную точку  
         * 3. Вычисляем направление и расстояние
         * 4. Если горизонтальный swipe > 50px - навигация
         */
        
        // 📍 ПЕРЕМЕННЫЕ ДЛЯ ОТСЛЕЖИВАНИЯ КАСАНИЙ
        let startX = 0;    // начальная X координата
        let startY = 0;    // начальная Y координата
        let endX = 0;      // конечная X координата
        let endY = 0;      // конечная Y координата
        
        // 🎯 ОБРАБОТЧИК НАЧАЛА КАСАНИЯ
        /**
         * touchstart срабатывает при касании экрана
         * passive: true улучшает производительность скролла
         */
        sliderContainer.addEventListener('touchstart', function(e) {
            // touches[0] - первое касание (поддерживаем только одно касание)
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });
        
        // 🎯 ОБРАБОТЧИК ОКОНЧАНИЯ КАСАНИЯ
        sliderContainer.addEventListener('touchend', function(e) {
            // changedTouches[0] - касание которое закончилось
            endX = e.changedTouches[0].clientX;
            endY = e.changedTouches[0].clientY;
            
            // 🧭 АНАЛИЗИРУЕМ ЖЕСТ
            handleSwipe();
        }, { passive: true });
        
        // 🧭 АНАЛИЗ SWIPE ЖЕСТА
        /**
         * Определяем направление и силу swipe
         */
        function handleSwipe() {
            // 📏 ВЫЧИСЛЯЕМ ДЕЛЬТЫ
            const deltaX = startX - endX;  // горизонтальное смещение
            const deltaY = startY - endY;  // вертикальное смещение
            
            // 🔍 ПРОВЕРЯЕМ УСЛОВИЯ SWIPE:
            // 1. Горизонтальное смещение больше вертикального
            // 2. Смещение больше минимального порога (50px)
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                if (deltaX > 0) {
                    // 👈 SWIPE ВЛЕВО = СЛЕДУЮЩИЙ СЛАЙД
                    nextSlide();
                } else {
                    // 👉 SWIPE ВПРАВО = ПРЕДЫДУЩИЙ СЛАЙД
                    prevSlide();
                }
            }
        }
        
        // ⌨️ КЛАВИАТУРНАЯ НАВИГАЦИЯ
        /**
         * Поддержка стрелок влево/вправо для навигации
         * 
         * 🎯 ACCESSIBILITY: важно для пользователей без мыши/touch
         */
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') {
                prevSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
            }
        });
    }
    
    // 📱 ОБРАБОТЧИК ИЗМЕНЕНИЯ РАЗМЕРА ОКНА
    /**
     * Реагируем на поворот экрана и изменение размера окна
     * 
     * 🎯 DEBOUNCING TECHNIQUE:
     * - Предотвращаем множественное выполнение
     * - Ждем паузу в 150ms перед обработкой
     * - Улучшает производительность
     */
    function setupResizeHandler() {
        let resizeTimeout;  // переменная для debouncing
        
        window.addEventListener('resize', function() {
            // 🧹 ОЧИЩАЕМ ПРЕДЫДУЩИЙ ТАЙМЕР
            clearTimeout(resizeTimeout);
            
            // ⏱️ УСТАНАВЛИВАЕМ НОВЫЙ ТАЙМЕР
            resizeTimeout = setTimeout(function() {
                // 📊 СОХРАНЯЕМ СТАРОЕ ЗНАЧЕНИЕ ДЛЯ СРАВНЕНИЯ
                const oldSlidesPerView = slidesPerView;
                
                // 🔄 ПЕРЕСЧИТЫВАЕМ КОЛИЧЕСТВО СЛАЙДОВ
                updateSlidesPerView();
                
                // 🔍 ЕСЛИ КОЛИЧЕСТВО ИЗМЕНИЛОСЬ - ОБНОВЛЯЕМ UI
                if (oldSlidesPerView !== slidesPerView) {
                    updateSlideWidths();      // новые размеры слайдов
                    updatePager();            // новая пагинация
                    updateSliderPosition();   // новая позиция
                }
            }, 150); // debounce delay
        });
    }
    
    // ⬅️ ПЕРЕХОД К ПРЕДЫДУЩЕМУ СЛАЙДУ
    /**
     * Безопасная навигация назад с проверками
     */
    function prevSlide() {
        // 🚫 БЛОКИРУЕМ ЕСЛИ:
        // - Идет анимация
        // - Уже на первом слайде
        if (isAnimating || currentSlide <= 0) return;
        
        // 🔒 БЛОКИРУЕМ ПОВТОРНЫЕ КЛИКИ
        isAnimating = true;
        
        // 📍 ИЗМЕНЯЕМ ПОЗИЦИЮ
        currentSlide--;
        
        // 🎨 ОБНОВЛЯЕМ UI
        updateSliderPosition();
        updatePager();
        
        // ⏱️ РАЗБЛОКИРУЕМ ПОСЛЕ АНИМАЦИИ
        setTimeout(() => {
            isAnimating = false;
        }, 400); // время соответствует CSS transition
    }
    
    // ➡️ ПЕРЕХОД К СЛЕДУЮЩЕМУ СЛАЙДУ
    /**
     * Безопасная навигация вперед с проверками
     */
    function nextSlide() {
        // 🚫 БЛОКИРУЕМ ЕСЛИ:
        // - Идет анимация  
        // - Уже на последнем слайде
        if (isAnimating || currentSlide >= maxSlide) return;
        
        // 🔒 БЛОКИРУЕМ ПОВТОРНЫЕ КЛИКИ
        isAnimating = true;
        
        // 📍 ИЗМЕНЯЕМ ПОЗИЦИЮ
        currentSlide++;
        
        // 🎨 ОБНОВЛЯЕМ UI
        updateSliderPosition();
        updatePager();
        
        // ⏱️ РАЗБЛОКИРУЕМ ПОСЛЕ АНИМАЦИИ
        setTimeout(() => {
            isAnimating = false;
        }, 400);
    }
    
    // 🎯 ПЕРЕХОД К ОПРЕДЕЛЕННОМУ СЛАЙДУ
    /**
     * Прямая навигация к конкретной позиции (из пейджера)
     * 
     * @param {number} slideIndex - индекс слайда (0-based)
     */
    function goToSlide(slideIndex) {
        // 🚫 БЛОКИРУЕМ ЕСЛИ:
        // - Идет анимация
        // - Индекс не изменился  
        // - Индекс вне допустимых границ
        if (isAnimating || slideIndex === currentSlide || 
            slideIndex < 0 || slideIndex > maxSlide) return;
        
        // 🔒 БЛОКИРУЕМ ПОВТОРНЫЕ КЛИКИ
        isAnimating = true;
        
        // 📍 УСТАНАВЛИВАЕМ НОВУЮ ПОЗИЦИЮ
        currentSlide = slideIndex;
        
        // 🎨 ОБНОВЛЯЕМ UI
        updateSliderPosition();
        updatePager();
        
        // ⏱️ РАЗБЛОКИРУЕМ ПОСЛЕ АНИМАЦИИ
        setTimeout(() => {
            isAnimating = false;
        }, 400);
    }
    
    // 🎨 ОБНОВЛЕНИЕ ПОЗИЦИИ СЛАЙДЕРА
    /**
     * Применяет CSS transform для перемещения слайдера
     * 
     * 🎯 ПОЧЕМУ TRANSFORM ВМЕСТО LEFT/MARGIN:
     * - Использует GPU для ускорения
     * - Не вызывает reflow/repaint
     * - Более плавная анимация
     * - Лучшая производительность
     */
    function updateSliderPosition() {
        // 🧮 ВЫЧИСЛЯЕМ СМЕЩЕНИЕ В ПРОЦЕНТАХ
        /**
         * Формула: -(currentSlide * 100) / slidesPerView
         * 
         * Примеры:
         * - Слайд 0, 3 видимых: 0%
         * - Слайд 1, 3 видимых: -33.333%
         * - Слайд 2, 3 видимых: -66.666%
         * - Слайд 1, 1 видимый: -100%
         */
        const translateX = -(currentSlide * 100) / slidesPerView;
        
        // 🎨 ПРИМЕНЯЕМ TRANSFORM
        sliderContainer.style.transform = `translateX(${translateX}%)`;
        
        // 🎛️ ОБНОВЛЯЕМ СОСТОЯНИЕ КНОПОК НАВИГАЦИИ
        updateNavigationButtons();
    }
    
    // 🎛️ ОБНОВЛЕНИЕ СОСТОЯНИЯ КНОПОК НАВИГАЦИИ
    /**
     * Включает/выключает кнопки в зависимости от позиции
     */
    function updateNavigationButtons() {
        // ⬅️ КНОПКА "НАЗАД"
        prevBtn.disabled = currentSlide <= 0;
        
        // ➡️ КНОПКА "ВПЕРЕД"  
        nextBtn.disabled = currentSlide >= maxSlide;
    }
    
    // 📄 ОБНОВЛЕНИЕ ПЕЙДЖЕРА
    /**
     * Обновляет текстовую информацию и точки навигации
     */
    function updatePager() {
        // 🧮 ВЫЧИСЛЯЕМ КОЛИЧЕСТВО СТРАНИЦ
        const totalPages = maxSlide + 1;    // +1 потому что индексы с 0
        const currentPage = currentSlide + 1; // +1 для отображения (1,2,3...)
        
        // 📝 ОБНОВЛЯЕМ ТЕКСТОВУЮ ИНФОРМАЦИЮ
        currentPageElement.textContent = currentPage;
        totalPagesElement.textContent = totalPages;
        
        // 🔘 ОБНОВЛЯЕМ ТОЧКИ НАВИГАЦИИ
        updatePagerDots(totalPages, currentPage);
    }
    
    // 🔘 ОБНОВЛЕНИЕ ТОЧЕК ПЕЙДЖЕРА
    /**
     * Создает интерактивные точки для быстрой навигации
     * 
     * @param {number} totalPages - общее количество страниц
     * @param {number} currentPage - текущая страница (1-based)
     */
    function updatePagerDots(totalPages, currentPage) {
        // 🧹 ОЧИЩАЕМ КОНТЕЙНЕР
        pagerDotsContainer.innerHTML = '';
        
        // 🔘 СОЗДАЕМ ТОЧКУ ДЛЯ КАЖДОЙ СТРАНИЦЫ
        for (let i = 1; i <= totalPages; i++) {
            // 🏗️ СОЗДАЕМ BUTTON ЭЛЕМЕНТ
            const dot = document.createElement('button');
            
            // 🎨 УСТАНАВЛИВАЕМ CSS КЛАССЫ
            dot.className = `pager-dot ${i === currentPage ? 'active' : ''}`;
            
            // ♿ ДОСТУПНОСТЬ: ARIA LABEL
            dot.setAttribute('aria-label', `Перейти на страницу ${i}`);
            
            // 🖱️ ОБРАБОТЧИК КЛИКА
            dot.addEventListener('click', () => goToSlide(i - 1)); // -1 для 0-based индекса
            
            // ➕ ДОБАВЛЯЕМ В КОНТЕЙНЕР
            pagerDotsContainer.appendChild(dot);
        }
    }
    
    // 🚀 ПРЕДЗАГРУЗКА ИЗОБРАЖЕНИЙ ДЛЯ ПРОИЗВОДИТЕЛЬНОСТИ
    /**
     * Загружаем невидимые изображения в фоне
     * 
     * 🎯 LAZY LOADING STRATEGY:
     * - Первые видимые изображения: loading="eager"
     * - Остальные изображения: loading="lazy" + preload
     */
    function preloadImages() {
        galleryConfig.images.forEach((image, index) => {
            // 🔍 ПРОПУСКАЕМ УЖЕ ВИДИМЫЕ ИЗОБРАЖЕНИЯ
            if (index >= slidesPerView) {
                // 🖼️ СОЗДАЕМ НОВЫЙ IMAGE ОБЪЕКТ
                const img = new Image();
                
                // 📥 ЗАПУСКАЕМ ЗАГРУЗКУ
                img.src = image.src;
                
                // Браузер автоматически загрузит и закэширует изображение
            }
        });
    }
    
    // 🚀 ЗАПУСК ГАЛЕРЕИ
    initGallery();
    
    // ⏱️ ОТЛОЖЕННАЯ ПРЕДЗАГРУЗКА ИЗОБРАЖЕНИЙ
    /**
     * Запускаем предзагрузку через 1 секунду после инициализации
     * Даем время для загрузки и отображения первых изображений
     */
    setTimeout(preloadImages, 1000);
    
    // 🔄 АВТОПРОКРУТКА (ОПЦИОНАЛЬНО)
    /**
     * Раскомментируйте для автоматической прокрутки каждые 5 секунд
     */
    // setInterval(function() {
    //     if (currentSlide >= maxSlide) {
    //         goToSlide(0);  // возвращаемся к началу
    //     } else {
    //         nextSlide();   // следующий слайд
    //     }
    // }, 5000);
    
    // 📚 ДОПОЛНИТЕЛЬНЫЕ КОММЕНТАРИИ ПО АРХИТЕКТУРЕ
    
    /*
     * 🏗️ АРХИТЕКТУРНЫЕ ПРИНЦИПЫ:
     * 
     * 1. ПРОИЗВОДИТЕЛЬНОСТЬ:
     *    - CSS transform вместо manipulating layout properties
     *    - Debounced resize handler
     *    - Lazy loading изображений
     *    - Кэширование DOM ссылок
     * 
     * 2. АДАПТИВНОСТЬ:
     *    - JavaScript + CSS медиа-запросы
     *    - Динамические breakpoints
     *    - Fluid transitions между размерами
     * 
     * 3. ДОСТУПНОСТЬ:
     *    - Клавиатурная навигация
     *    - ARIA labels
     *    - Семантические HTML элементы
     *    - Focus management
     * 
     * 4. ПОЛЬЗОВАТЕЛЬСКИЙ ОПЫТ:
     *    - Touch/Swipe поддержка
     *    - Плавные анимации
     *    - Мгновенная обратная связь
     *    - Предотвращение double-clicks
     * 
     * 5. МАСШТАБИРУЕМОСТЬ:
     *    - Конфигурируемое количество изображений
     *    - Легко изменяемые breakpoints
     *    - Модульная структура кода
     */
    
    /*
     * 🚀 ВОЗМОЖНЫЕ УЛУЧШЕНИЯ:
     * 
     * 1. РАСШИРЕННАЯ НАВИГАЦИЯ:
     *    - Infinite loop (циклическая прокрутка)
     *    - Fade transitions вместо slide
     *    - Zoom functionality
     * 
     * 2. ПРОИЗВОДИТЕЛЬНОСТЬ:
     *    - Virtual scrolling для больших галерей
     *    - WebP images с fallback
     *    - Service Worker для кэширования
     * 
     * 3. ИНТЕРАКТИВНОСТЬ:
     *    - Drag and drop реорганизация
     *    - Fullscreen modal
     *    - Share functionality
     * 
     * 4. АНАЛИТИКА:
     *    - Tracking просмотров слайдов
     *    - Heat mapping взаимодействий
     *    - Performance monitoring
     */
});

/*
 * 📖 ОБРАЗОВАТЕЛЬНЫЕ ЗАМЕТКИ:
 * 
 * ❓ ПОЧЕМУ CSS TRANSFORM БЫСТРЕЕ LEFT/MARGIN?
 * - Transform выполняется на GPU (графическом процессоре)
 * - Не вызывает reflow (пересчет layout)
 * - Не влияет на соседние элементы
 * - Браузер может оптимизировать анимацию
 * 
 * ❓ ЧТО ТАКОЕ PASSIVE EVENT LISTENERS?
 * - Сообщают браузеру, что preventDefault() не будет вызван
 * - Позволяют браузеру оптимизировать scroll performance
 * - Особенно важно для touch событий
 * - Улучшают отзывчивость интерфейса
 * 
 * ❓ ЗАЧЕМ НУЖЕН DEBOUNCING?
 * - Предотвращает множественное выполнение функций
 * - Улучшает производительность при частых событиях
 * - Снижает нагрузку на браузер
 * - Делает интерфейс более отзывчивым
 * 
 * ❓ КАК РАБОТАЕТ TOUCH НАВИГАЦИЯ?
 * - touchstart: запоминаем начальную точку
 * - touchend: запоминаем конечную точку
 * - Вычисляем дельту и направление
 * - Проверяем минимальный порог движения
 * - Различаем горизонтальный/вертикальный swipe
 * 
 * ❓ ПРИНЦИПЫ ADAPTIVE DESIGN В JS?
 * - CSS управляет визуальным представлением
 * - JavaScript управляет логикой и поведением
 * - Единые breakpoints в CSS и JS
 * - Progressive enhancement от мобильных к десктопу
 */