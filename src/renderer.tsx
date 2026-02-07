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
        
        {/* AOS Animation Library */}
        <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />
        
        {/* Custom styles */}
        <style>{`
          :root {
            --orange-primary: #FF8C42;
            --blue-secondary: #4A90E2;
            --gold-accent: #FFD700;
          }
          
          * {
            scroll-behavior: smooth;
          }
          
          body {
            font-family: 'Open Sans', sans-serif;
          }
          
          h1, h2, h3, h4, h5, h6 {
            font-family: 'Poppins', sans-serif;
          }
          
          .gradient-orange {
            background: linear-gradient(135deg, #FF8C42 0%, #FFB366 100%);
          }
          
          .gradient-blue {
            background: linear-gradient(135deg, #4A90E2 0%, #63A4E9 100%);
          }
          
          .wave-pattern {
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%23FF8C42' fill-opacity='0.1' d='M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'%3E%3C/path%3E%3C/svg%3E");
            background-size: cover;
            background-position: bottom;
          }
          
          .btn-primary {
            background: linear-gradient(135deg, #FF8C42 0%, #FF6B1A 100%);
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(255, 140, 66, 0.3);
          }
          
          .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(255, 140, 66, 0.4);
          }
          
          .section-title {
            position: relative;
            display: inline-block;
          }
          
          .section-title::after {
            content: '';
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 80px;
            height: 4px;
            background: linear-gradient(90deg, #FF8C42, #FFD700);
            border-radius: 2px;
          }
          
          .card-hover {
            transition: all 0.3s ease;
          }
          
          .card-hover:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          }
          
          .flowchart-arrow {
            width: 0;
            height: 0;
            border-left: 15px solid transparent;
            border-right: 15px solid transparent;
            border-top: 20px solid #FF8C42;
            margin: 0 auto;
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          
          .float-animation {
            animation: float 6s ease-in-out infinite;
          }
          
          .text-shadow {
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
          }
        `}</style>
      </head>
      <body class="antialiased">
        {children}
        
        {/* AOS Animation Library */}
        <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
        <script>{`
          AOS.init({
            duration: 800,
            once: true,
            offset: 100
          });
          
          // Smooth scroll for anchor links
          document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
              e.preventDefault();
              const target = document.querySelector(this.getAttribute('href'));
              if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            });
          });
        `}</script>
      </body>
    </html>
  )
})
