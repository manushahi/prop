import { useState, useEffect, useRef } from 'react';
import { Heart, Sparkles, Code, Stethoscope } from 'lucide-react';

function App() {
  const [showProposal, setShowProposal] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [selectedLine, setSelectedLine] = useState('');
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const romanticLines = [
    "You debug my heart errors and compile my love into infinite loops 💕 Will you be my forever valentine, my love?",
    "While I write code, you save lives. Together, we make the perfect program for love 💗 Happy Valentine's Day!",
    "You're the prescription to my happiness, the algorithm to my heart 💖 I love you more than all the code in the world!",
    "Just like you heal patients, you've healed my soul. You're my favorite diagnosis: True Love 💝",
    "I'd refactor my entire codebase just to spend one more moment with you 💕 You're my perfect match!",
    "You're the constant in my variables, the solution to my bugs, and the love of my life 💗",
    "While you save lives with medicine, you've saved my heart with your love 💖 Forever yours!",
    "My love for you has O(1) complexity - constant, unwavering, and eternal 💝",
  ];

  const poems = [
    {
      emoji: "👨‍💻❤️👩‍⚕️",
      text: "A coder and a doctor, two worlds apart,\nYet when we're together, you've captured my heart.\nYou heal with your hands, I code with mine,\nBut together we create something truly divine."
    },
    {
      emoji: "💕✨",
      text: "In every line of code I write,\nIn every star that shines at night,\nIn every heartbeat, every breath I take,\nMy love for you will never break."
    },
    {
      emoji: "💖🌹",
      text: "You wear your white coat with grace,\nI see heaven in your smiling face.\nWhile you save lives day by day,\nYou saved my heart in every way."
    }
  ];

  // useEffect(() => {
  //   if (audioRef.current) {
  //     audioRef.current.play().catch(err => console.log('Audio autoplay prevented:', err));
  //   }

  //   setTimeout(() => setShowProposal(true), 2000);
  // }, []);

//   useEffect(() => {
//   const playAudio = () => {
//     if (audioRef.current) {
//       audioRef.current.play().catch(() => {});
//     }
//     document.removeEventListener("click", playAudio);
//   };

//   document.addEventListener("click", playAudio);

//   setTimeout(() => setShowProposal(true), 2000);

//   return () => {
//     document.removeEventListener("click", playAudio);
//   };
// }, []);
const handleFirstClick = () => {
  if (audioRef.current) audioRef.current.play();
  document.removeEventListener('click', handleFirstClick);
};
document.addEventListener('click', handleFirstClick);


useEffect(() => {
  setTimeout(() => setShowProposal(true), 2000);
 const audio = audioRef.current;
  if (!audio) return;

  // 1. Start muted → allows autoplay
  audio.muted = true;
  audio.play().catch(err => console.log('Autoplay blocked', err));

  // 2. Unmute on first click or scroll
  const unmute = () => {
    audio.muted = false;
    document.removeEventListener('click', unmute);
    document.removeEventListener('scroll', unmute);
  };

  document.addEventListener('click', unmute);
  document.addEventListener('scroll', unmute);

  return () => {
    document.removeEventListener('click', unmute);
    document.removeEventListener('scroll', unmute);
  };

  // return () => {
  //   document.removeEventListener('scroll', handleScroll);
  // };
}, []);



  const handleNoHover = () => {
    const randomX = Math.random() * (window.innerWidth - 200);
    const randomY = Math.random() * (window.innerHeight - 100);
    setNoButtonPosition({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    const randomIndex = Math.floor(Math.random() * romanticLines.length);
    setSelectedLine(romanticLines[randomIndex]);
    setAnswered(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-red-100 overflow-hidden relative">
      <audio ref={audioRef} loop>
        <source src="https://www.bensound.com/bensound-music/bensound-romantic.mp3" type="audio/mpeg" />
      </audio>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="floating-heart absolute text-4xl opacity-70"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          >
            💖
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {!answered ? (
          <div className="text-center animate-fade-in">
            <div className="mb-8 flex justify-center items-center gap-4">
              <Code className="w-12 h-12 text-blue-600 animate-bounce" />
              <Heart className="w-16 h-16 text-red-500 animate-pulse" />
              <Stethoscope className="w-12 h-12 text-pink-600 animate-bounce" />
            </div>

            <h1 className="text-6xl font-bold text-rose-600 mb-4 drop-shadow-lg">
              To My Beautiful Doctor 💕
            </h1>
            <p className="text-2xl text-pink-700 mb-8 italic">
              From Your Nerdy Software Engineer 👨‍💻✨
            </p>

            <div className="max-w-3xl mx-auto mb-12 space-y-8">
              {poems.map((poem, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  <div className="text-5xl mb-4">{poem.emoji}</div>
                  <p className="text-xl text-gray-700 whitespace-pre-line leading-relaxed">
                    {poem.text}
                  </p>
                </div>
              ))}
            </div>

            {showProposal && (
              <div className="animate-scale-in bg-white/90 backdrop-blur rounded-3xl p-12 shadow-2xl max-w-2xl mx-auto border-4 border-rose-300">
                <Sparkles className="w-16 h-16 text-yellow-500 mx-auto mb-6 animate-spin-slow" />
                <h2 className="text-4xl font-bold text-rose-600 mb-8">
                  Chelsi, Will You Be My Valentine? 💝
                </h2>
                <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                  You heal hearts for a living, but you've stolen mine completely.
                  While I debug code, you've debugged my life and made it beautiful.
                  Let's write our love story together, one beautiful chapter at a time. 💕
                </p>

                <div className="flex gap-6 justify-center items-center relative min-h-[100px]">
                  <button
                    onClick={handleYesClick}
                    className="bg-gradient-to-r from-pink-500 to-rose-600 text-white px-16 py-6 rounded-full text-3xl font-bold
                             shadow-xl hover:shadow-2xl hover:scale-110 transform transition-all duration-300
                             border-4 border-pink-300 hover:from-pink-600 hover:to-rose-700 animate-pulse-gentle"
                  >
                    YES! 💖
                  </button>

                  <button
                    ref={noButtonRef}
                    onMouseEnter={handleNoHover}
                    className="bg-gray-300 text-gray-600 px-8 py-3 rounded-full text-lg font-medium
                             shadow-md hover:shadow-lg transform transition-all duration-200"
                    style={{
                      position: noButtonPosition.x === 0 ? 'relative' : 'fixed',
                      left: noButtonPosition.x === 0 ? 'auto' : `${noButtonPosition.x}px`,
                      top: noButtonPosition.x === 0 ? 'auto' : `${noButtonPosition.y}px`,
                    }}
                  >
                    No 😢
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center animate-scale-in">
            <div className="text-8xl mb-8 animate-bounce">
              🎉💕🎊💖✨
            </div>
            <h1 className="text-6xl font-bold text-rose-600 mb-8 drop-shadow-lg">
              Yay! You Said Yes! 💝
            </h1>

            <div className="bg-white/90 backdrop-blur rounded-3xl p-12 shadow-2xl max-w-4xl mx-auto mb-12 border-4 border-rose-300">
              <p className="text-3xl text-gray-800 leading-relaxed mb-8">
                {selectedLine}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300">
                <img
                  src="https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Romantic couple"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-600/50 to-transparent flex items-end justify-center pb-4">
                  <span className="text-4xl">💑</span>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300">
                <img
                  src="https://images.pexels.com/photos/1024967/pexels-photo-1024967.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Love and hearts"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-600/50 to-transparent flex items-end justify-center pb-4">
                  <span className="text-4xl">❤️</span>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300">
                <img
                  src="https://images.pexels.com/photos/1767504/pexels-photo-1767504.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Romantic moments"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-600/50 to-transparent flex items-end justify-center pb-4">
                  <span className="text-4xl">💕</span>
                </div>
              </div>
            </div>

            <div className="mt-12 text-3xl animate-pulse">
              Happy Valentine's Day, Chelsi! 🌹💖✨
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
