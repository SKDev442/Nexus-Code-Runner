//import mrsk from './mrsk.jpg'

export default function About(){

    return(

      <>
       <div className="min-h-screen text-white bg-[radial-gradient(circle_at_center,_#2e0854_0%,_#120224_100%)] font-sans px-6 py-16 md:py-24">
      <div className="max-w-5xl mx-auto space-y-20">
        
        {/* --- SECTION 1: HERO HEADER --- */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
            About SK Productions
          </h1>
          <p className="text-lg md:text-xl text-[#b39ddb] max-w-2xl mx-auto font-light">
            Architecting modern digital experiences that turn skill acquisition into an engaging, interactive journey.
          </p>
        </div>

        {/* --- SECTION 2: THE VISION & TECH --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-wide text-blue-400">
              Our Mission
            </h2>
            <p className="text-[#cbc3e3] leading-relaxed text-base">
              At SK Productions, we believe education and software performance should scale hand-in-hand. We build tools designed to push cognitive boundaries—like the <strong>Mind Flip</strong> using cutting-edge reactive state control to deliver lightning-fast, gamified feedback loops.
            </p>
            <div className="flex flex-wrap gap-3">
              
              <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-xs font-semibold text-blue-300">
                🎮 Gamified Systems
              </span>
              <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-xs font-semibold text-blue-300">
            ✨ Challenging Puzzles
              </span>
            </div>
          </div>
          
          {/* Conceptual Tech Graphics Card */}
          <div className="relative group overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-1">
            <img 
              src={"https://images.stockcake.com/public/6/6/3/6631630c-ddec-48ee-bdab-ed1b2360c313_large/coding-at-night-stockcake.jpg"} 
              alt="Digital Abstract Geometric Vector Waves Design representing SK Productions innovations" 
              className="rounded-xl object-cover w-full h-64"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120224] via-transparent to-transparent"></div>
          </div>
        </div>

        {/* --- SECTION 3: LEADERSHIP FEATURE --- */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 shadow-[0_20px_50px_rgba(46,8,84,0.3)]">
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center relative z-10">
            
            {/* Headshot Image Placeholder */}
            <div className="flex justify-center md:col-span-1">
              <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full p-1 bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 shadow-xl">
                <div className="w-full h-full rounded-full bg-[#2e0854] overflow-hidden flex items-center justify-center">
                  {/* Swap src with real photograph asset later */}
                  <img 
                    src={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsseGJg_ehhLOcmHBwTw4rX2rvzrNH-7UF4R97ibnDFimNC4pYb7cNxK-Q&s=10'} 
                    alt="Syed Kamran Zaidi Executive Headshot Portrait" 
                    className="w-75 h-60 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Profile Bio */}
            <div className="md:col-span-2 space-y-4 text-center md:text-left">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest font-semibold text-pink-400">
                  Leadership Spotlight
                </span>
                <h3 className="text-3xl font-extrabold tracking-wide">
                  Syed Kamran Zaidi
                </h3>
                <p className="text-[#b39ddb] text-sm font-medium">
                  Head of Organization, SK Productions
                </p>
              </div>
              
              <hr className="border-white/10 w-24 mx-auto md:mx-0" />
              
              <p className="text-[#cbc3e3] leading-relaxed text-sm md:text-base">
                Syed Kamran Zaidi steers the technical execution and organizational philosophy across SK Productions. With an uncompromising focus on UI harmony, operational logic, and functional responsiveness, he drives the development teams to architect elegant tools that strip complexity away from user environments.
              </p>
              
              <div className="pt-2">
                <blockquote className="border-l-2 border-purple-500 pl-4 italic text-xs md:text-sm text-purple-300">
                  "Software shouldn't merely function—it must captivate and adapt to the cognitive momentum of the user."
                </blockquote>
              </div>
            </div>

          </div>
        </div>

        {/* --- SECTION 4: STATS OR TRUST BADGES --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { value: "100%", label: "Responsive Layouts" },
            { value: "0ms", label: "Delay Updates" },
            { value: "Tailwind", label: "Utility Engine" },
            { value: "React", label: "State Modular" }
          ].map((stat, i) => (
            <div key={i} className="p-4 bg-white/[0.02] border border-white/5 rounded-xl">
              <div className="text-xl md:text-2xl font-black text-blue-400">{stat.value}</div>
              <div className="text-xs text-[#b39ddb] mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </div>


<section class="w-full pb-16  pt-16  border-t border-white/10 px-4 sm:px-6 overflow-x-hidden bg-[radial-gradient(circle_at_center,_#2e0854_0%,_#120224_100%)]">
  
  <div class="text-center space-y-3 mb-12">
    <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-wider text-white uppercase">
      Get In Touch
    </h2>
    <p class="text-[#b39ddb] text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
      Have questions, feedback, or development inquiries? Connect with the engineering and design ecosystem behind <span class="text-blue-400 font-semibold">SK Productions</span>.
    </p>
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 w-full">
    
    <a 
      href="https://instagram.com/your_username" 
      target="_blank" 
      rel="noopener noreferrer"
      class="group flex flex-col items-center justify-center p-8 bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/[0.07] hover:border-purple-500/50 hover:shadow-[0_15px_35px_rgba(167,85,247,0.15)]"
    >
      <div class="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center bg-purple-500/10 text-purple-400 rounded-2xl mb-5 shadow-inner group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-300">
        <svg class="w-10 h-10 sm:w-12 sm:h-12 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      </div>
      <h3 class="text-xl sm:text-2xl font-bold text-white tracking-wide mb-2">
        Instagram
      </h3>
      <p class="text-xs sm:text-sm text-[#cbc3e3] text-center mb-2 leading-relaxed px-2 flex-grow">
        Follow our official creative feed. We regularly post UI layout breakdowns, visual sneak peeks of upcoming features, component logs, and development milestones from our design desk.
      </p>
      <span class="text-xs sm:text-sm font-bold text-purple-400 flex items-center gap-1.5 group-hover:underline mt-auto">
        Follow Channel <span class="transform group-hover:translate-x-1 transition-transform duration-200">&rarr;</span>
      </span>
    </a>

    <a 
      href="https://github.com/your_username" 
      target="_blank" 
      rel="noopener noreferrer"
      class="group flex flex-col items-center justify-center p-8 bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/[0.07] hover:border-purple-500/50 hover:shadow-[0_15px_35px_rgba(167,85,247,0.15)]"
    >
      <div class="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center bg-purple-500/10 text-purple-400 rounded-2xl mb-2 shadow-inner group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-300">
        <svg class="w-10 h-10 sm:w-12 sm:h-12 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
        </svg>
      </div>
      <h3 class="text-xl sm:text-2xl font-bold text-white tracking-wide mb-2">
        GitHub
      </h3>
      <p class="text-xs sm:text-sm text-[#cbc3e3] text-center mb-2 leading-relaxed px-2 flex-grow">
        Explore our architecture codebases. We maintain open-source pipelines, robust state-management logic scripts, and game engines so other builders can study our production methodologies.
      </p>
      <span class="text-xs sm:text-sm font-bold text-purple-400 flex items-center gap-1.5 group-hover:underline mt-auto">
        View Source <span class="transform group-hover:translate-x-1 transition-transform duration-200">&rarr;</span>
      </span>
    </a>

    <a 
      href="mailto:contact@skproductions.com" 
      class="group flex flex-col items-center justify-center p-8 bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/[0.07] hover:border-purple-500/50 hover:shadow-[0_15px_35px_rgba(167,85,247,0.15)]"
    >
      <div class="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center bg-purple-500/10 text-purple-400 rounded-2xl mb-2 shadow-inner group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-300">
        <svg class="w-10 h-10 sm:w-12 sm:h-12 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
        </svg>
      </div>
      <h3 class="text-xl sm:text-2xl font-bold text-white tracking-wide mb-2">
        Email Support
      </h3>
      <p class="text-xs sm:text-sm text-[#cbc3e3] text-center mb-2 leading-relaxed px-2 flex-grow">
        Get direct development backing. Drop us a line regarding operational bug logs, app performance issues, feature suggestions, or professional commercial enterprise partnerships with our team.
      </p>
      <span class="text-xs sm:text-sm font-bold text-purple-400 flex items-center gap-1.5 group-hover:underline mt-auto">
        Write Message <span class="transform group-hover:translate-x-1 transition-transform duration-200">&rarr;</span>
      </span>
    </a>

  </div>
</section>

       
   </>
    )
}