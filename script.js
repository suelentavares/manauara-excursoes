document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. CONTROLE DO HEADER DINÂMICO AO ROLAR (SCROLL)
    // ==========================================
    const header = document.getElementById('mainHeader');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 2. CONTROLE E FUNCIONAMENTO DO CARROSSEL
    // ==========================================
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let currentIndex = 0;

    // Define quantos cards aparecem ao mesmo tempo na tela de acordo com a largura do dispositivo
    function getCardsPerPage() {
        const width = window.innerWidth;
        if (width > 992) return 3; // Desktop
        if (width > 576) return 2; // Tablet
        return 1;                  // Mobile
    }

    // Move fisicamente a esteira (track) do carrossel
    function updateCarouselPosition() {
        const cards = document.querySelectorAll('.travel-card');
        if (cards.length === 0) return;

        const cardsPerPage = getCardsPerPage();
        const maxIndex = cards.length - cardsPerPage;

        // Limita o índice para não rolar para espaços vazios
        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;

        // Mede o tamanho real do card e soma o espaçamento de 20px (gap) do CSS
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = 20; 
        
        const amountToMove = currentIndex * (cardWidth + gap);
        track.style.transform = `translateX(-${amountToMove}px)`;
    }

    // Clique no botão avançar (Seta Direita)
    nextBtn.addEventListener('click', () => {
        const cards = document.querySelectorAll('.travel-card');
        const cardsPerPage = getCardsPerPage();
        const maxIndex = cards.length - cardsPerPage;

        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0; // Volta para o início se chegar ao fim
        }
        updateCarouselPosition();
    });

    // Clique no botão voltar (Seta Esquerda)
    prevBtn.addEventListener('click', () => {
        const cards = document.querySelectorAll('.travel-card');
        const cardsPerPage = getCardsPerPage();
        const maxIndex = cards.length - cardsPerPage;

        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = maxIndex; // Vai para o fim se clicar para voltar estando no início
        }
        updateCarouselPosition();
    });

    // Recalcula o tamanho caso o usuário mude a orientação do celular ou redimensione o navegador
    window.addEventListener('resize', () => {
        updateCarouselPosition();
    });

    // ==========================================
    // 3. MENU HAMBÚRGUER (MOBILE)
    // ==========================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Abre e fecha o menu ao clicar no botão hambúrguer
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fecha o menu automaticamente quando clicar em qualquer link (âncora)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
});