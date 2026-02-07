import { Hono } from 'hono'
import { renderer } from './renderer'

const app = new Hono()

app.use(renderer)

app.get('/', (c) => {
  return c.render(
    <>
      {/* Navigation */}
      <nav class="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            {/* Logo */}
            <div class="flex items-center">
              <span class="text-xl sm:text-2xl font-bold" style="color: #FF8C42;">🎵 Mélographie</span>
            </div>
            
            {/* Desktop Menu */}
            <div class="hidden md:flex space-x-6">
              <a href="#concept" class="text-gray-700 hover:text-[#FF8C42] transition">Le Concept</a>
              <a href="#pour-qui" class="text-gray-700 hover:text-[#FF8C42] transition">Pour Qui ?</a>
              <a href="#comment" class="text-gray-700 hover:text-[#FF8C42] transition">Comment ?</a>
              <a href="#pourquoi" class="text-gray-700 hover:text-[#FF8C42] transition">Pourquoi ?</a>
              <a href="#animateur" class="text-gray-700 hover:text-[#FF8C42] transition">L'Animateur</a>
              <a href="#contact" class="btn-primary text-white px-6 py-2 rounded-full font-semibold">Contact</a>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              onclick="toggleMobileMenu()" 
              class="md:hidden text-gray-700 hover:text-[#FF8C42] transition p-2"
              aria-label="Menu"
            >
              <i class="fas fa-bars text-2xl"></i>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <div id="mobile-menu" class="mobile-menu">
          <div class="px-4 py-4 space-y-3">
            <a href="#concept" class="block py-2 text-gray-700 hover:text-[#FF8C42] transition border-b border-gray-100">🎨 Le Concept</a>
            <a href="#pour-qui" class="block py-2 text-gray-700 hover:text-[#FF8C42] transition border-b border-gray-100">👥 Pour Qui ?</a>
            <a href="#comment" class="block py-2 text-gray-700 hover:text-[#FF8C42] transition border-b border-gray-100">🔄 Comment ?</a>
            <a href="#pourquoi" class="block py-2 text-gray-700 hover:text-[#FF8C42] transition border-b border-gray-100">💡 Pourquoi ?</a>
            <a href="#animateur" class="block py-2 text-gray-700 hover:text-[#FF8C42] transition border-b border-gray-100">👨‍🎤 L'Animateur</a>
            <a href="#contact" class="block mt-4 text-center btn-primary text-white px-6 py-3 rounded-full font-semibold">📧 Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO Section */}
      <section id="hero" class="relative min-h-screen flex items-center justify-center gradient-orange text-white overflow-hidden">
        {/* Reduced floating emojis for mobile performance */}
        <div class="absolute inset-0 opacity-10 hidden md:block">
          <div class="absolute top-20 left-10 text-6xl float-animation">🎵</div>
          <div class="absolute top-40 right-20 text-5xl float-animation" style="animation-delay: 1s;">🎶</div>
          <div class="absolute bottom-40 left-1/4 text-7xl float-animation" style="animation-delay: 2s;">🎸</div>
        </div>
        
        <div class="max-w-5xl mx-auto px-4 sm:px-6 text-center z-10 fade-in-up">
          <h1 class="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 text-shadow">
            MÉLOGRAPHIE
          </h1>
          <p class="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4 text-shadow">
            Écris ta musique, explore ton monde intérieur
          </p>
          <p class="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 max-w-3xl mx-auto opacity-95">
            Des ateliers de création musicale assistée par IA pour les personnes en situation de handicap psychique dans les GEMs
          </p>
          <p class="text-base sm:text-lg md:text-xl mb-8 sm:mb-12 max-w-2xl mx-auto font-light">
            Transforme ton vécu, tes réflexions, ta vision du monde en musique professionnelle. Entends tes propres pensées et comprends-toi mieux.<br/>
            <span class="font-semibold">L'IA est l'orchestre, toi tu es l'auteur.</span>
          </p>
          <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md sm:max-w-none mx-auto">
            <a href="#concept" class="bg-white text-[#FF8C42] px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-gray-100 transition shadow-lg pulse-on-hover">
              <i class="fas fa-play-circle mr-2"></i>Découvrir le projet
            </a>
            <a href="#contact" class="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white hover:text-[#FF8C42] transition">
              <i class="fas fa-envelope mr-2"></i>Accueillir l'atelier
            </a>
          </div>
        </div>
      </section>

      {/* CONCEPT Section */}
      <section id="concept" class="py-20 bg-white">
        <div class="max-w-6xl mx-auto px-4">
          <h2 class="text-4xl md:text-5xl font-bold text-center mb-16 section-title">
            C'est quoi, Mélographie ?
          </h2>
          
          <div class="text-center mb-12">
            <p class="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Mélographie, c'est un atelier de création musicale où tu exprimes <span class="font-semibold text-[#FF8C42]">ton vécu, ta manière de voir le monde, tes réflexions</span> à travers des chansons personnalisées, avec l'aide de l'intelligence artificielle.<br/><br/>
              <span class="text-lg">Un outil pour <span class="font-semibold">transmettre</span> ce que tu ressens, mais aussi pour <span class="font-semibold">t'entendre toi-même</span> et <span class="font-semibold">te comprendre mieux</span>.</span>
            </p>
          </div>

          <div class="grid md:grid-cols-2 gap-8 mb-12">
            {/* Ce que ce N'EST PAS */}
            <div class="bg-red-50 p-8 rounded-2xl card-hover">
              <h3 class="text-2xl font-bold mb-6 text-red-600">
                <i class="fas fa-times-circle mr-2"></i>Ce que ce N'EST PAS
              </h3>
              <ul class="space-y-4">
                <li class="flex items-start">
                  <span class="text-red-500 mr-3 text-xl">❌</span>
                  <span class="text-gray-700">Un cours de musique (tu n'as pas besoin de savoir chanter ou jouer d'un instrument)</span>
                </li>
                <li class="flex items-start">
                  <span class="text-red-500 mr-3 text-xl">❌</span>
                  <span class="text-gray-700">De la musicothérapie classique (c'est une approche créative et collective)</span>
                </li>
                <li class="flex items-start">
                  <span class="text-red-500 mr-3 text-xl">❌</span>
                  <span class="text-gray-700">De la musique "faite par une IA toute seule" (c'est TOI l'auteur, l'IA est juste l'orchestre)</span>
                </li>
              </ul>
            </div>

            {/* Ce que c'EST */}
            <div class="bg-green-50 p-8 rounded-2xl card-hover">
              <h3 class="text-2xl font-bold mb-6 text-green-600">
                <i class="fas fa-check-circle mr-2"></i>Ce que c'EST
              </h3>
              <ul class="space-y-4">
                <li class="flex items-start">
                  <span class="text-green-500 mr-3 text-xl">✅</span>
                  <span class="text-gray-700">Un espace d'expression libre et bienveillant</span>
                </li>
                <li class="flex items-start">
                  <span class="text-green-500 mr-3 text-xl">✅</span>
                  <span class="text-gray-700">Une communauté qui s'entraide et se comprend</span>
                </li>
                <li class="flex items-start">
                  <span class="text-green-500 mr-3 text-xl">✅</span>
                  <span class="text-gray-700">Des musiques de qualité professionnelle que tu peux garder et partager</span>
                </li>
                <li class="flex items-start">
                  <span class="text-green-500 mr-3 text-xl">✅</span>
                  <span class="text-gray-700">Un processus structuré pour que tu ne sois jamais bloqué face à la page blanche</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* POUR QUI Section */}
      <section id="pour-qui" class="py-20 bg-gray-50 wave-pattern">
        <div class="max-w-6xl mx-auto px-4">
          <h2 class="text-4xl md:text-5xl font-bold text-center mb-16 section-title">
            Pour qui ?
          </h2>

          <div class="grid md:grid-cols-2 gap-8 mb-12">
            <div class="bg-white p-8 rounded-2xl shadow-lg card-hover">
              <div class="text-5xl mb-4">👥</div>
              <h3 class="text-2xl font-bold mb-4 text-[#FF8C42]">Les participants</h3>
              <p class="text-gray-700 mb-4">Les ateliers Mélographie s'adressent à :</p>
              <p class="text-gray-700 mb-4 font-semibold">Adultes accueillis par les GEMs</p>
              <p class="text-gray-600 mb-3 text-sm">Personnes en situation de handicap psychique, résultant de :</p>
              <ul class="space-y-2 text-gray-700">
                <li class="ml-6 text-sm">• Troubles psychiques</li>
                <li class="ml-6 text-sm">• Troubles du spectre autistique (TSA)</li>
                <li class="ml-6 text-sm">• Traumatisme crânien ou lésion cérébrale acquise</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-2xl shadow-lg card-hover">
              <div class="text-5xl mb-4">🏠</div>
              <h3 class="text-2xl font-bold mb-4 text-[#4A90E2]">Qu'est-ce qu'un GEM ?</h3>
              <p class="text-gray-700 mb-4">
                Les <span class="font-semibold">GEMs (Groupes d'Entraide Mutuelle)</span> sont des associations loi 1901 qui accueillent des adultes en situation de handicap psychique.
              </p>
              <p class="text-gray-700 font-semibold mb-2">Leur mission :</p>
              <ul class="space-y-2 text-gray-700">
                <li><i class="fas fa-heart mr-2 text-[#4A90E2]"></i>Lutter contre l'isolement</li>
                <li><i class="fas fa-hands-helping mr-2 text-[#4A90E2]"></i>Favoriser l'entraide mutuelle entre pairs</li>
              </ul>
            </div>
          </div>

          <div class="mt-12 text-center">
            <p class="text-lg text-gray-600 mb-2">
              <i class="fas fa-map-marker-alt mr-2 text-[#FF8C42]"></i>
              <span class="font-semibold">Région PACA</span>
            </p>
            <p class="text-gray-600">Actuellement en déploiement : Toulon, La Ciotat, Marseille...</p>
            <p class="text-sm text-gray-500 mt-2">Avec l'ambition de s'étendre à d'autres régions</p>
          </div>
        </div>
      </section>

      {/* COMMENT Section */}
      <section id="comment" class="py-20 bg-white">
        <div class="max-w-6xl mx-auto px-4">
          <h2 class="text-4xl md:text-5xl font-bold text-center mb-8 section-title">
            Comment ça marche ?
          </h2>
          <p class="text-center text-xl text-gray-600 mb-16">
            La Boucle Orange : De l'écoute à la création collective
          </p>

          <div class="text-center mb-12">
            <p class="text-lg text-gray-700 max-w-3xl mx-auto">
              Chaque atelier dure <span class="font-bold text-[#FF8C42]">3h30</span> et suit un processus en 3 phases.<br/>
              L'idée ? Créer un <span class="font-semibold">cycle vertueux</span> où chaque création inspire les suivantes.
            </p>
          </div>

          {/* LA BOUCLE ORANGE - Flowchart */}
          <div class="max-w-3xl mx-auto mb-16">
            {/* Phase 1 */}
            <div class="bg-gradient-to-br from-orange-100 to-orange-200 p-8 rounded-3xl shadow-xl mb-8">
              <div class="text-center">
                <div class="text-6xl mb-4">🗣️</div>
                <h3 class="text-3xl font-bold mb-2 text-[#FF8C42]">PHASE 1 (~1h)</h3>
                <p class="text-xl font-semibold text-gray-700">ON PARLE • ON ÉCOUTE • ON ÉCRIT</p>
              </div>
              <div class="mt-6 bg-white p-6 rounded-xl">
                <ul class="space-y-3 text-gray-700">
                  <li class="flex items-start">
                    <i class="fas fa-comments text-[#FF8C42] mr-3 mt-1"></i>
                    <div>
                      <span class="font-bold">ON PARLE :</span> Tu partages ton vécu, ta façon de voir le monde, tes réflexions. Tu explores comment tu perçois les choses, ce que tu ressens face au monde qui t'entoure. Brainstorming permanent, entraide collective.
                    </div>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-headphones text-[#4A90E2] mr-3 mt-1"></i>
                    <div>
                      <span class="font-bold">ON ÉCOUTE :</span> Une playlist tourne en arrière-plan : les musiques des sessions précédentes. Ces sons t'inspirent, créent des connexions, évoquent des émotions.
                    </div>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-pen text-green-600 mr-3 mt-1"></i>
                    <div>
                      <span class="font-bold">ON ÉCRIT :</span> Tu notes tes phrases, tu les améliores, tu les partages à haute voix. Règles simples : maximum 14 syllabes par phrase, avec des rimes.
                    </div>
                  </li>
                </ul>
                <div class="mt-4 bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                  <p class="text-sm text-gray-700">
                    <i class="fas fa-lightbulb text-yellow-500 mr-2"></i>
                    <span class="font-semibold">Astuce :</span> Dès que tu as une première version de ton texte, tu passes à la Phase 2 !
                  </p>
                </div>
              </div>
            </div>

            <div class="flowchart-arrow"></div>

            {/* Phase 2 */}
            <div class="bg-gradient-to-br from-blue-100 to-blue-200 p-8 rounded-3xl shadow-xl my-8">
              <div class="text-center">
                <div class="text-6xl mb-4">🤖</div>
                <h3 class="text-3xl font-bold mb-2 text-[#4A90E2]">PHASE 2</h3>
                <p class="text-xl font-semibold text-gray-700">ON PROMPT</p>
                <p class="text-sm text-gray-600 mt-1">(progressif après 1h)</p>
              </div>
              <div class="mt-6 bg-white p-6 rounded-xl">
                <p class="text-gray-700 mb-4">Tu as ton texte ? Viens avec moi (Romain) pour le transformer en musique :</p>
                <ul class="space-y-3 text-gray-700">
                  <li class="flex items-start">
                    <i class="fas fa-cogs text-[#4A90E2] mr-3 mt-1"></i>
                    <div><span class="font-bold">Optimisation :</span> Je transforme ton texte en prompt adapté à Suno (l'IA musicale)</div>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-music text-purple-500 mr-3 mt-1"></i>
                    <div><span class="font-bold">Choix du style :</span> Rock, Rap, Pop, Jazz, Électro... c'est toi qui choisis</div>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-play-circle text-green-500 mr-3 mt-1"></i>
                    <div><span class="font-bold">Génération de test :</span> On écoute les premières versions, on ajuste si besoin</div>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-star text-[#FFD700] mr-3 mt-1"></i>
                    <div><span class="font-bold">Création finale :</span> Je génère 10 versions pour que tu aies le choix</div>
                  </li>
                </ul>
                <div class="mt-4 bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                  <p class="text-sm text-gray-700 font-semibold mb-2">
                    <i class="fas fa-clock text-yellow-600 mr-2"></i>
                    Format court :
                  </p>
                  <p class="text-sm text-gray-700">
                    • <span class="font-bold">1min30 à 2 minutes maximum</span><br/>
                    • Structure : <span class="font-bold">1 couplet + 1 refrain</span><br/>
                    • Objectif : <span class="font-bold">Transmettre une idée, une histoire rapidement, aller à l'essentiel</span><br/>
                    • Tu peux avoir plusieurs musiques sur le même sujet, mais chaque morceau aborde un sujet principal
                  </p>
                </div>
                <div class="mt-4 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                  <p class="text-sm text-gray-700">
                    <i class="fas fa-info-circle text-blue-500 mr-2"></i>
                    <span class="font-semibold">Logistique :</span> J'ai 2 appareils, donc je peux accompagner 2 participants en même temps. Pendant ce temps, les autres continuent à écrire en Phase 1.
                  </p>
                </div>
              </div>
            </div>

            <div class="flowchart-arrow"></div>

            {/* Phase 3 */}
            <div class="bg-gradient-to-br from-purple-100 to-purple-200 p-8 rounded-3xl shadow-xl mt-8">
              <div class="text-center">
                <div class="text-6xl mb-4">✨</div>
                <h3 class="text-3xl font-bold mb-2 text-purple-600">PHASE 3</h3>
                <p class="text-xl font-semibold text-gray-700">TU SÉLECTIONNES</p>
              </div>
              <div class="mt-6 bg-white p-6 rounded-xl">
                <p class="text-gray-700 mb-4">Tu reçois une playlist privée avec tes 10 versions :</p>
                <ul class="space-y-3 text-gray-700">
                  <li class="flex items-start">
                    <i class="fas fa-headphones-alt text-purple-500 mr-3 mt-1"></i>
                    <span>Écoute-les tranquillement</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-hand-pointer text-orange-500 mr-3 mt-1"></i>
                    <span>Choisis celle qui te parle le plus</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check-circle text-green-500 mr-3 mt-1"></i>
                    <span>C'est ta préférée ? Parfait, elle est prête !</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="flowchart-arrow"></div>

            {/* La Boucle est Bouclée */}
            <div class="bg-gradient-to-br from-yellow-100 to-orange-200 p-8 rounded-3xl shadow-xl mt-8 text-center">
              <div class="text-6xl mb-4">🔁</div>
              <h3 class="text-3xl font-bold mb-4 text-[#FF8C42]">LA BOUCLE EST BOUCLÉE</h3>
              <p class="text-lg text-gray-700 mb-4">
                Ta musique rejoint la playlist générale. À la prochaine session, quelqu'un d'autre écrira en l'écoutant.
              </p>
              <div class="bg-white p-6 rounded-xl inline-block">
                <p class="text-xl font-semibold text-gray-800">
                  Ce que tu crées inspire les autres<br/>
                  <span class="text-[#FF8C42]">→</span><br/>
                  Ce qu'ils créent t'inspire
                </p>
              </div>
            </div>

            <div class="flowchart-arrow"></div>

            {/* TU VEUX AMÉLIORER ? (optionnel) */}
            <div class="bg-gradient-to-br from-green-100 to-green-200 p-8 rounded-3xl shadow-xl mt-8">
              <div class="text-center">
                <div class="text-6xl mb-4">🔄</div>
                <h3 class="text-3xl font-bold mb-2 text-green-600">TU VEUX AMÉLIORER ?</h3>
                <p class="text-lg font-semibold text-gray-700">(Optionnel - Boucle rétroactive)</p>
              </div>
              <div class="mt-6 bg-white p-6 rounded-xl">
                <p class="text-gray-700 mb-4">
                  La boucle est bouclée, mais si tu veux affiner ta musique, tu peux :
                </p>
                <ul class="space-y-3 text-gray-700">
                  <li class="flex items-start">
                    <i class="fas fa-edit text-green-500 mr-3 mt-1"></i>
                    <div>
                      <span class="font-bold">Modifier les paroles :</span> Tu as repéré un bug, une phrase qui sonne mal ? On corrige !
                    </div>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-sync-alt text-blue-500 mr-3 mt-1"></i>
                    <div>
                      <span class="font-bold">Changer le style :</span> Tu préfères une autre ambiance musicale ? On relance la génération.
                    </div>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-arrow-left text-purple-500 mr-3 mt-1"></i>
                    <div>
                      <span class="font-bold">Retour à la Phase 2 :</span> On reprend le prompt, on ajuste, et on génère de nouvelles versions.
                    </div>
                  </li>
                </ul>
                <div class="mt-4 bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                  <p class="text-sm text-gray-700">
                    <i class="fas fa-info-circle text-green-600 mr-2"></i>
                    <span class="font-semibold">C'est une boucle rétroactive :</span> Tu peux revenir en arrière autant de fois que tu veux, jusqu'à obtenir LE morceau parfait.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POURQUOI Section */}
      <section id="pourquoi" class="py-20 bg-gray-50">
        <div class="max-w-6xl mx-auto px-4">
          <h2 class="text-4xl md:text-5xl font-bold text-center mb-16 section-title">
            L'esprit Mélographie
          </h2>

          <div class="grid md:grid-cols-2 gap-8 mb-12 max-w-5xl mx-auto">
            {/* On s'entraide */}
            <div class="bg-white p-10 rounded-2xl shadow-lg card-hover text-center">
              <div class="text-6xl mb-4">🧡</div>
              <h3 class="text-2xl font-bold mb-4 text-[#FF8C42]">ON S'ENTRAIDE</h3>
              <p class="text-gray-700 text-sm mb-3">
                <span class="font-semibold">Le pouvoir du collectif :</span> Tes mots inspirent les autres. Les autres t'aident à trouver tes phrases. Personne n'est seul dans sa création.
              </p>
              <div class="text-left text-sm space-y-2 mb-3">
                <p class="text-gray-700"><span class="font-semibold">• Brainstorming permanent :</span> Les idées circulent librement, se connectent, s'enrichissent mutuellement.</p>
                <p class="text-gray-700"><span class="font-semibold">• Bienveillance et respect :</span> Chacun apporte sa pierre, sans jugement. On célèbre chaque avancée.</p>
              </div>
              <p class="text-gray-700 font-semibold">
                Ensemble, on va plus loin.
              </p>
            </div>

            {/* On se comprend */}
            <div class="bg-white p-10 rounded-2xl shadow-lg card-hover text-center">
              <div class="text-6xl mb-4">🔍</div>
              <h3 class="text-2xl font-bold mb-4 text-[#4A90E2]">ON SE COMPREND</h3>
              <h4 class="text-base font-bold text-gray-800 mb-2">Toi et les autres</h4>
              <p class="text-gray-700 text-sm mb-3">
                <span class="font-semibold">Le problème :</span> Parfois, tu as l'impression d'être dans ta bulle, dans ton propre monde. Ta manière de voir les choses est difficile à partager. Ça crée de la solitude.
              </p>
              <p class="text-gray-700 text-sm mb-3">
                <span class="font-semibold text-[#4A90E2]">La solution Mélographie :</span>
              </p>
              <div class="text-left text-sm space-y-2 mb-3">
                <p class="text-gray-700"><span class="font-semibold">1. TU te comprends mieux :</span> En entendant tes propres réflexions mises en musique, tu découvres ta grille de lecture sous un nouveau jour. Ce qui était confus devient clair.</p>
                <p class="text-gray-700"><span class="font-semibold">2. Les autres te comprennent :</span> En extériorisant ton vécu, tu donnes accès aux autres à ta manière de voir le monde.</p>
              </div>
              <p class="text-gray-700 font-semibold">
                Ce qui était invisible devient audible.
              </p>
            </div>
          </div>

          {/* Ce qui rend unique */}
          <div class="bg-gradient-to-br from-orange-50 to-yellow-50 p-10 rounded-3xl shadow-xl">
            <h3 class="text-3xl font-bold mb-8 text-center text-[#FF8C42]">
              <i class="fas fa-gem mr-2"></i>Ce qui rend Mélographie UNIQUE
            </h3>
            <div class="grid md:grid-cols-2 gap-6">
              <div class="flex items-start">
                <div class="bg-[#FF8C42] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                <div class="ml-4">
                  <p class="font-bold text-gray-800 mb-1">Plus jamais de page blanche</p>
                  <p class="text-gray-600 text-sm">Il y a toujours un point de départ (les discussions, la playlist)</p>
                </div>
              </div>
              <div class="flex items-start">
                <div class="bg-[#4A90E2] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                <div class="ml-4">
                  <p class="font-bold text-gray-800 mb-1">L'heuristique de disponibilité</p>
                  <p class="text-gray-600 text-sm">Les musiques évoquent des émotions, créent des connexions automatiques dans ton cerveau, inspirent l'écriture</p>
                </div>
              </div>
              <div class="flex items-start">
                <div class="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                <div class="ml-4">
                  <p class="font-bold text-gray-800 mb-1">Inter-GEMs (bientôt)</p>
                  <p class="text-gray-600 text-sm">Connexion possible avec d'autres ateliers Mélographie via une plateforme en ligne</p>
                </div>
              </div>
              <div class="flex items-start">
                <div class="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                <div class="ml-4">
                  <p class="font-bold text-gray-800 mb-1">Plateforme Rap Genius (en développement)</p>
                  <p class="text-gray-600 text-sm">Tu pourras annoter tes paroles en ligne, expliquer ce que tu as voulu dire, ligne par ligne</p>
                </div>
              </div>
              <div class="flex items-start">
                <div class="bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                <div class="ml-4">
                  <p class="font-bold text-gray-800 mb-1">S'entendre soi-même</p>
                  <p class="text-gray-600 text-sm">Tes pensées deviennent audibles. En écoutant ta musique, tu comprends mieux ta propre façon de voir le monde</p>
                </div>
              </div>
            </div>
          </div>

          {/* L'Impact */}
          <div class="mt-12 text-center bg-white p-10 rounded-3xl shadow-xl">
            <h3 class="text-3xl font-bold mb-6 text-gray-800">🎯 L'IMPACT</h3>
            <div class="space-y-4 max-w-2xl mx-auto">
              <p class="text-xl text-gray-700">
                <i class="fas fa-music text-[#FF8C42] mr-2"></i>
                Des musiques qui racontent <span class="font-bold">NOS</span> histoires et <span class="font-bold">notre vision</span> du monde
              </p>
              <p class="text-xl text-gray-700">
                <i class="fas fa-brain text-purple-600 mr-2"></i>
                Une meilleure compréhension de <span class="font-bold">soi-même</span>
              </p>
              <p class="text-xl text-gray-700">
                <i class="fas fa-users text-[#4A90E2] mr-2"></i>
                Une communauté qui se comprend mieux
              </p>
              <p class="text-xl text-gray-700">
                <i class="fas fa-lightbulb text-yellow-500 mr-2"></i>
                Tes réflexions qui deviennent <span class="font-bold">tangibles</span>
              </p>
            </div>
            <div class="mt-8 inline-block bg-gradient-to-r from-orange-100 to-yellow-100 px-8 py-4 rounded-2xl">
              <p class="text-2xl font-bold text-gray-800">
                MÉLOGRAPHIE =<br/>
                <span class="text-purple-600">Comprendre qui je suis</span> +<br/>
                <span class="text-[#FF8C42]">Énergie créative</span> +
                <span class="text-[#4A90E2]"> Connexion sociale</span> +<br/>
                <span class="text-green-600"> Compréhension mutuelle</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ANIMATEUR Section */}
      <section id="animateur" class="py-20 bg-white">
        <div class="max-w-5xl mx-auto px-4">
          <h2 class="text-4xl md:text-5xl font-bold text-center mb-16 section-title">
            Qui anime les ateliers ?
          </h2>

          <div class="bg-gradient-to-br from-orange-50 to-blue-50 rounded-3xl shadow-2xl overflow-hidden">
            <div class="md:flex">
              <div class="md:w-1/3 bg-gradient-to-br from-[#FF8C42] to-[#FF6B1A] p-8 flex items-center justify-center">
                <div class="text-center">
                  <div class="w-48 h-48 mx-auto bg-white rounded-full flex items-center justify-center text-8xl mb-4">
                    👨‍🎤
                  </div>
                  <h3 class="text-3xl font-bold text-white mb-2">Romain</h3>
                  <p class="text-white text-lg">Créateur & Animateur</p>
                </div>
              </div>
              
              <div class="md:w-2/3 p-8">
                <p class="text-xl text-gray-700 mb-6 leading-relaxed">
                  Je m'appelle Romain, et je suis l'<span class="font-semibold text-[#FF8C42]">initiateur du projet Mélographie</span>.
                </p>

                <h4 class="text-2xl font-bold mb-4 text-[#FF8C42]">
                  <i class="fas fa-route mr-2"></i>Mon parcours
                </h4>
                <ul class="space-y-3 text-gray-700 mb-6">
                  <li class="flex items-start">
                    <i class="fas fa-calendar-alt text-[#FF8C42] mr-3 mt-1"></i>
                    <span>J'ai moi-même vécu une <span class="font-semibold">bouffée délirante le 18 juillet 2019</span>, suivie d'un diagnostic de trouble schizo-affectif</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-eye text-[#4A90E2] mr-3 mt-1"></i>
                    <span>Cette expérience m'a plongé dans un état de <span class="font-semibold">déréalisation intense</span>, où ma perception du monde était radicalement différente de celle des autres</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-music text-purple-500 mr-3 mt-1"></i>
                    <span>J'ai transformé ce vécu en musique : j'ai créé une série de morceaux qui racontent cette période, avec l'aide de l'IA Suno</span>
                  </li>
                </ul>

                <h4 class="text-2xl font-bold mb-4 text-[#4A90E2]">
                  <i class="fas fa-question-circle mr-2"></i>Pourquoi Mélographie ?
                </h4>
                <ul class="space-y-2 text-gray-700 mb-6">
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-500 mr-3 mt-1"></i>
                    <span>Je sais ce que c'est que d'avoir une "grille de lecture" du monde incomprise par les autres</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-500 mr-3 mt-1"></i>
                    <span>Je sais ce que c'est que de chercher les mots pour exprimer l'inexprimable</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-500 mr-3 mt-1"></i>
                    <span>J'ai découvert que la musique, assistée par l'IA, peut créer un pont entre notre monde intérieur et le monde extérieur</span>
                  </li>
                </ul>

                <h4 class="text-2xl font-bold mb-4 text-purple-600">
                  <i class="fas fa-user-tie mr-2"></i>Mon rôle dans l'atelier
                </h4>
                <div class="grid grid-cols-2 gap-3 mb-6">
                  <div class="bg-orange-100 p-3 rounded-lg">
                    <p class="font-semibold text-[#FF8C42]">Facilitateur</p>
                    <p class="text-sm text-gray-600">Je guide le processus</p>
                  </div>
                  <div class="bg-blue-100 p-3 rounded-lg">
                    <p class="font-semibold text-[#4A90E2]">Prompteur</p>
                    <p class="text-sm text-gray-600">Je transforme les textes en prompts</p>
                  </div>
                  <div class="bg-purple-100 p-3 rounded-lg">
                    <p class="font-semibold text-purple-600">"Expander"</p>
                    <p class="text-sm text-gray-600">30 sec → 4 minutes</p>
                  </div>
                  <div class="bg-green-100 p-3 rounded-lg">
                    <p class="font-semibold text-green-600">Pair</p>
                    <p class="text-sm text-gray-600">Pas thérapeute, un pair</p>
                  </div>
                </div>

                <div class="bg-yellow-50 p-6 rounded-xl border-l-4 border-[#FFD700]">
                  <p class="text-lg text-gray-700 font-semibold">
                    <i class="fas fa-bullseye text-[#FFD700] mr-2"></i>Mon objectif :
                  </p>
                  <p class="text-gray-700 mt-2">
                    Permettre à d'autres personnes en situation de handicap psychique de <span class="font-semibold">s'exprimer</span>, d'être <span class="font-semibold">comprises</span>, et de <span class="font-semibold">créer quelque chose de beau ensemble</span>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Statut juridique */}
          <div class="mt-8 bg-gray-100 p-6 rounded-xl">
            <h4 class="text-xl font-bold mb-4 text-gray-800">
              <i class="fas fa-briefcase mr-2 text-[#FF8C42]"></i>Statut juridique
            </h4>
            <div class="grid md:grid-cols-3 gap-4 text-gray-700">
              <div>
                <p class="font-semibold">Auto-entrepreneur</p>
                <p class="text-sm">Prestation de services</p>
              </div>
              <div>
                <p class="font-semibold">Tarif</p>
                <p class="text-sm">200-350€ par atelier</p>
              </div>
              <div>
                <p class="font-semibold">Financement</p>
                <p class="text-sm">Culture & Santé (DRAC + ARS)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES Section (placeholder) */}
      <section id="temoignages" class="py-20 bg-gray-50">
        <div class="max-w-5xl mx-auto px-4 text-center">
          <h2 class="text-4xl md:text-5xl font-bold mb-8 section-title">
            Ce qu'ils en disent
          </h2>
          <div class="bg-white p-12 rounded-3xl shadow-lg">
            <div class="text-6xl mb-6 opacity-50">🎵</div>
            <p class="text-xl text-gray-600 mb-4">
              Les premiers ateliers Mélographie démarrent en 2026.
            </p>
            <p class="text-lg text-gray-500">
              Bientôt, vous pourrez lire ici les témoignages des participants et des responsables de GEMs.
            </p>
          </div>
        </div>
      </section>

      {/* INFORMATIONS PRATIQUES Section */}
      <section id="infos" class="section-spacing bg-white">
        <div class="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 sm:mb-16 section-title scroll-reveal">
            Informations pratiques
          </h2>

          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Durée */}
            <div class="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl shadow-lg card-hover">
              <div class="text-5xl mb-4">⏱️</div>
              <h3 class="text-xl font-bold mb-3 text-[#FF8C42]">DURÉE</h3>
              <ul class="text-gray-700 space-y-2">
                <li><span class="font-semibold">3h30</span> par session</li>
                <li class="text-sm">(pause de 15-20 min incluse)</li>
                <li class="text-sm">Fréquence suggérée : 1 session par semaine ou quinzaine</li>
              </ul>
            </div>

            {/* Participants */}
            <div class="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg card-hover">
              <div class="text-5xl mb-4">👥</div>
              <h3 class="text-xl font-bold mb-3 text-[#4A90E2]">PARTICIPANTS</h3>
              <ul class="text-gray-700 space-y-2">
                <li><span class="font-semibold">8 à 10</span> idéalement</li>
                <li class="text-sm">Minimum : 5 participants</li>
                <li class="text-sm">Maximum : 12 participants</li>
              </ul>
            </div>

            {/* Lieu */}
            <div class="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl shadow-lg card-hover">
              <div class="text-5xl mb-4">📍</div>
              <h3 class="text-xl font-bold mb-3 text-green-600">LIEU</h3>
              <ul class="text-gray-700 space-y-2">
                <li class="text-sm">Dans les locaux du GEM</li>
                <li class="text-sm">Besoin : tables, chaises, prise électrique</li>
                <li class="text-sm">Idéalement : enceinte Bluetooth</li>
              </ul>
            </div>

            {/* Matériel */}
            <div class="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl shadow-lg card-hover">
              <div class="text-5xl mb-4">💻</div>
              <h3 class="text-xl font-bold mb-3 text-purple-600">MATÉRIEL</h3>
              <ul class="text-gray-700 space-y-2">
                <li class="text-sm"><span class="font-semibold">Fourni par l'animateur :</span> 2 ordinateurs, logiciels, abonnements</li>
                <li class="text-sm"><span class="font-semibold">Fourni par le GEM :</span> tables, chaises, connexion internet (souhaitable)</li>
              </ul>
            </div>

            {/* Public */}
            <div class="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-2xl shadow-lg card-hover">
              <div class="text-5xl mb-4">📋</div>
              <h3 class="text-xl font-bold mb-3 text-yellow-600">PUBLIC</h3>
              <ul class="text-gray-700 space-y-2">
                <li class="text-sm">Adultes en situation de handicap psychique (GEMs)</li>
                <li class="text-sm font-semibold">Aucun prérequis musical</li>
                <li class="text-sm">Le processus s'adapte</li>
              </ul>
            </div>

            {/* Tarifs */}
            <div class="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-2xl shadow-lg card-hover">
              <div class="text-5xl mb-4">💰</div>
              <h3 class="text-xl font-bold mb-3 text-pink-600">TARIFS</h3>
              <ul class="text-gray-700 space-y-2">
                <li><span class="font-semibold">Atelier pilote :</span> 200€</li>
                <li><span class="font-semibold">Atelier standard :</span> 250-300€</li>
                <li><span class="font-semibold">Cycle de 4 :</span> 900€</li>
                <li class="text-sm">Financement Culture & Santé : jusqu'à 60%</li>
              </ul>
            </div>
          </div>

          {/* CTA Comment réserver */}
          <div class="mt-12 text-center bg-gradient-to-r from-orange-100 to-yellow-100 p-8 rounded-3xl shadow-xl">
            <h3 class="text-2xl font-bold mb-4 text-gray-800">
              <i class="fas fa-calendar-check mr-2 text-[#FF8C42]"></i>Comment réserver ?
            </h3>
            <p class="text-lg text-gray-700 mb-6">
              Contactez-moi via le formulaire ci-dessous ou par email
            </p>
            <a href="#contact" class="btn-primary text-white px-8 py-4 rounded-full font-bold text-lg inline-block">
              <i class="fas fa-arrow-down mr-2"></i>Accéder au formulaire de contact
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT Section */}
      <section id="contact" class="py-20 bg-gradient-to-br from-orange-50 to-blue-50">
        <div class="max-w-4xl mx-auto px-4">
          <h2 class="text-4xl md:text-5xl font-bold text-center mb-8 section-title">
            Vous êtes un GEM et vous voulez accueillir l'atelier ?
          </h2>
          
          <div class="text-center mb-12">
            <p class="text-xl text-gray-700 mb-6">💌 Contactez-moi pour :</p>
            <div class="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <div class="flex items-start">
                <i class="fas fa-check-circle text-green-500 mr-3 mt-1"></i>
                <span class="text-gray-700 text-left">Organiser une présentation du projet dans votre GEM (gratuite)</span>
              </div>
              <div class="flex items-start">
                <i class="fas fa-check-circle text-green-500 mr-3 mt-1"></i>
                <span class="text-gray-700 text-left">Planifier un atelier pilote (tarif découverte)</span>
              </div>
              <div class="flex items-start">
                <i class="fas fa-check-circle text-green-500 mr-3 mt-1"></i>
                <span class="text-gray-700 text-left">Discuter d'un cycle d'ateliers sur plusieurs semaines</span>
              </div>
              <div class="flex items-start">
                <i class="fas fa-check-circle text-green-500 mr-3 mt-1"></i>
                <span class="text-gray-700 text-left">Monter un dossier de financement Culture & Santé ensemble</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div class="bg-white p-8 md:p-12 rounded-3xl shadow-2xl">
            <form name="contact" method="POST" data-netlify="true" class="space-y-6">
              <input type="hidden" name="form-name" value="contact" />
              
              <div>
                <label class="block text-gray-700 font-semibold mb-2" for="gem-name">
                  <i class="fas fa-home mr-2 text-[#FF8C42]"></i>Nom du GEM *
                </label>
                <input
                  type="text"
                  id="gem-name"
                  name="gem-name"
                  required
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF8C42] focus:outline-none transition"
                  placeholder="Ex: GEM La Ciotat"
                />
              </div>

              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-gray-700 font-semibold mb-2" for="contact-name">
                    <i class="fas fa-user mr-2 text-[#4A90E2]"></i>Nom du contact *
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="contact-name"
                    required
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#4A90E2] focus:outline-none transition"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label class="block text-gray-700 font-semibold mb-2" for="email">
                    <i class="fas fa-envelope mr-2 text-purple-500"></i>Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition"
                    placeholder="votre@email.fr"
                  />
                </div>
              </div>

              <div>
                <label class="block text-gray-700 font-semibold mb-2" for="phone">
                  <i class="fas fa-phone mr-2 text-green-500"></i>Téléphone (optionnel)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none transition"
                  placeholder="06 XX XX XX XX"
                />
              </div>

              <div>
                <label class="block text-gray-700 font-semibold mb-2" for="message">
                  <i class="fas fa-comment mr-2 text-[#FFD700]"></i>Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="6"
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FFD700] focus:outline-none transition"
                  placeholder="Parlez-moi de votre GEM, vos attentes, vos questions..."
                ></textarea>
              </div>

              <div class="text-center">
                <button
                  type="submit"
                  class="btn-primary text-white px-12 py-4 rounded-full font-bold text-lg inline-block"
                >
                  <i class="fas fa-paper-plane mr-2"></i>Envoyer
                </button>
              </div>
            </form>

            <div class="mt-8 pt-8 border-t-2 border-gray-200 text-center">
              <p class="text-gray-600 mb-4">
                <span class="font-semibold">Ou contactez-moi directement :</span>
              </p>
              <p class="text-lg text-[#FF8C42] font-semibold">
                <i class="fas fa-envelope mr-2"></i>
                <a href="mailto:contact@melographie.fr" class="hover:underline">contact@melographie.fr</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer class="bg-gray-900 text-white py-12">
        <div class="max-w-6xl mx-auto px-4">
          <div class="grid md:grid-cols-4 gap-8 mb-8">
            {/* Colonne 1 */}
            <div>
              <h3 class="text-2xl font-bold mb-4" style="color: #FF8C42;">🎵 Mélographie</h3>
              <p class="text-gray-400 text-sm mb-2">Écris ta musique, explore ton monde intérieur</p>
              <p class="text-gray-500 text-xs">© 2026 Mélographie</p>
            </div>

            {/* Colonne 2 */}
            <div>
              <h4 class="font-bold mb-4">Liens utiles</h4>
              <ul class="space-y-2 text-gray-400">
                <li><a href="#hero" class="hover:text-[#FF8C42] transition">Retour en haut</a></li>
                <li><a href="#concept" class="hover:text-[#FF8C42] transition">Le Concept</a></li>
                <li><a href="#comment" class="hover:text-[#FF8C42] transition">Comment ça marche</a></li>
                <li><a href="#contact" class="hover:text-[#FF8C42] transition">Contact</a></li>
              </ul>
            </div>

            {/* Colonne 3 */}
            <div>
              <h4 class="font-bold mb-4">Suivez le projet</h4>
              <p class="text-gray-400 text-sm mb-4">(Bientôt disponible)</p>
              <div class="flex space-x-4">
                <span class="text-gray-600"><i class="fab fa-instagram text-2xl"></i></span>
                <span class="text-gray-600"><i class="fab fa-facebook text-2xl"></i></span>
                <span class="text-gray-600"><i class="fab fa-youtube text-2xl"></i></span>
                <span class="text-gray-600"><i class="fab fa-spotify text-2xl"></i></span>
              </div>
            </div>

            {/* Colonne 4 */}
            <div>
              <h4 class="font-bold mb-4">Partenaires</h4>
              <p class="text-gray-400 text-sm">(À venir)</p>
              <ul class="text-gray-500 text-xs mt-2 space-y-1">
                <li>ARS PACA</li>
                <li>DRAC</li>
                <li>CNIGEM</li>
                <li>GEMs partenaires</li>
              </ul>
            </div>
          </div>

          <div class="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
            <p>Site web créé avec <i class="fas fa-heart text-red-500"></i> par Romain • Déployé avec Cloudflare Pages</p>
          </div>
        </div>
      </footer>
    </>
  )
})

export default app
