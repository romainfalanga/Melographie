import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html lang="fr">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Mélographie - Écris ta musique, explore ton monde intérieur</title>
        <meta name="description" content="Ateliers de création musicale assistée par IA pour les personnes en situation de handicap psychique dans les GEMs. Transforme ton vécu, tes réflexions, ta vision du monde en musique. Comprends-toi mieux en entendant tes propres pensées." />
        
        {/* Tailwind CSS */}
        <script src="https://cdn.tailwindcss.com"></script>
        <script>{`
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'orange-primary': '#FF8C42',
                  'blue-secondary': '#4A90E2',
                  'gold-accent': '#FFD700',
                }
              }
            }
          }
        `}</script>
        
        {/* Font Awesome Icons */}
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet" />
        
        {/* Custom styles - Mobile First & Optimized */}
        <style>{`
          :root {
            --orange-primary: #FF8C42;
            --blue-secondary: #4A90E2;
            --gold-accent: #FFD700;
            --transition-speed: 0.3s;
          }
          
          * {
            scroll-behavior: smooth;
          }
          
          body {
            font-family: 'Open Sans', sans-serif;
            overflow-x: hidden;
          }
          
          h1, h2, h3, h4, h5, h6 {
            font-family: 'Poppins', sans-serif;
          }
          
          /* ===== GRADIENTS ===== */
          .gradient-orange {
            background: linear-gradient(135deg, #FF8C42 0%, #FFB366 100%);
          }
          
          .gradient-blue {
            background: linear-gradient(135deg, #4A90E2 0%, #63A4E9 100%);
          }
          
          /* ===== WAVE PATTERN (SUBTLE) ===== */
          .wave-pattern {
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%23FF8C42' fill-opacity='0.05' d='M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'%3E%3C/path%3E%3C/svg%3E");
            background-size: cover;
            background-position: bottom;
          }
          
          /* ===== BUTTONS ===== */
          .btn-primary {
            background: linear-gradient(135deg, #FF8C42 0%, #FF6B1A 100%);
            transition: all var(--transition-speed) ease;
            box-shadow: 0 4px 15px rgba(255, 140, 66, 0.3);
          }
          
          .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(255, 140, 66, 0.4);
          }
          
          .btn-primary:active {
            transform: translateY(0);
          }
          
          /* ===== SECTION TITLES (CENTERED & RESPONSIVE) ===== */
          .section-title {
            position: relative;
            display: block;
            width: 100%;
            text-align: center;
            padding-bottom: 1rem;
          }
          
          .section-title::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 60px;
            height: 4px;
            background: linear-gradient(90deg, #FF8C42, #FFD700);
            border-radius: 2px;
          }
          
          /* Mobile: Smaller underline */
          @media (max-width: 640px) {
            .section-title::after {
              width: 40px;
              height: 3px;
            }
          }
          
          /* ===== CARDS (SUBTLE HOVER) ===== */
          .card-hover {
            transition: all var(--transition-speed) ease;
            will-change: transform;
          }
          
          .card-hover:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
          }
          
          /* Mobile: No hover effect */
          @media (hover: none) {
            .card-hover:hover {
              transform: none;
              box-shadow: none;
            }
          }
          
          /* ===== FLOWCHART ARROW ===== */
          .flowchart-arrow {
            width: 0;
            height: 0;
            border-left: 12px solid transparent;
            border-right: 12px solid transparent;
            border-top: 16px solid #FF8C42;
            margin: 1.5rem auto;
          }
          
          @media (min-width: 768px) {
            .flowchart-arrow {
              border-left: 15px solid transparent;
              border-right: 15px solid transparent;
              border-top: 20px solid #FF8C42;
              margin: 2rem auto;
            }
          }
          
          /* ===== ANIMATIONS (LIGHTWEIGHT) ===== */
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          
          @keyframes float {
            0%, 100% { 
              transform: translateY(0px) rotate(0deg);
            }
            50% { 
              transform: translateY(-15px) rotate(3deg);
            }
          }
          
          .fade-in-up {
            animation: fadeInUp 0.6s ease-out;
          }
          
          .fade-in {
            animation: fadeIn 0.6s ease-out;
          }
          
          .float-animation {
            animation: float 5s ease-in-out infinite;
          }
          
          /* Reduced motion for accessibility */
          @media (prefers-reduced-motion: reduce) {
            *,
            *::before,
            *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
            }
          }
          
          /* ===== TEXT EFFECTS ===== */
          .text-shadow {
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.15);
          }
          
          .text-shadow-light {
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
          }
          
          /* ===== MOBILE MENU ===== */
          .mobile-menu {
            display: none;
            position: fixed;
            top: 64px;
            left: 0;
            right: 0;
            background: white;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 40;
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.3s ease-out;
          }
          
          .mobile-menu.active {
            display: block;
            max-height: 400px;
          }
          
          /* ===== SCROLL ANIMATIONS ===== */
          .scroll-reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
          }
          
          .scroll-reveal.revealed {
            opacity: 1;
            transform: translateY(0);
          }
          
          /* ===== RESPONSIVE SPACING ===== */
          .section-spacing {
            padding-top: 3rem;
            padding-bottom: 3rem;
          }
          
          @media (min-width: 768px) {
            .section-spacing {
              padding-top: 5rem;
              padding-bottom: 5rem;
            }
          }
          
          /* ===== IMPROVED FOCUS STATES ===== */
          a:focus,
          button:focus {
            outline: 2px solid #FF8C42;
            outline-offset: 2px;
          }
          
          /* ===== SUBTLE PULSE FOR CTAs ===== */
          @keyframes pulse-subtle {
            0%, 100% {
              box-shadow: 0 4px 15px rgba(255, 140, 66, 0.3);
            }
            50% {
              box-shadow: 0 4px 20px rgba(255, 140, 66, 0.5);
            }
          }
          
          .pulse-on-hover:hover {
            animation: pulse-subtle 2s ease-in-out infinite;
          }
        `}</style>
      </head>
      <body class="antialiased">
        {children}
        
        {/* Lightweight scroll reveal script */}
        <script>{`
          // Mobile menu toggle
          function toggleMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('active');
          }
          
          // Smooth scroll for anchor links
          document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
              e.preventDefault();
              const target = document.querySelector(this.getAttribute('href'));
              if (target) {
                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobile-menu');
                if (mobileMenu) {
                  mobileMenu.classList.remove('active');
                }
                
                // Scroll to target
                const navHeight = 64; // Height of fixed nav
                const targetPosition = target.offsetTop - navHeight;
                window.scrollTo({ 
                  top: targetPosition, 
                  behavior: 'smooth' 
                });
              }
            });
          });
          
          // Lightweight scroll reveal (replaces AOS)
          const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
          };
          
          const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
              }
            });
          }, observerOptions);
          
          // Observe all scroll-reveal elements
          document.addEventListener('DOMContentLoaded', () => {
            document.querySelectorAll('.scroll-reveal').forEach(el => {
              observer.observe(el);
            });
          });
        `}</script>
      </body>
    </html>
  )
})
