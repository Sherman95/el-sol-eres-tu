import { useState, useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Intro from './components/Intro';
import Message from './components/Message';
import Question from './components/Question';
import Buttons from './components/Buttons';
import Result from './components/Result';

// Audio file from public folder
const audioFile = "/Luis Miguel - Tengo Todo Excepto A Ti (Instrumental).mp3";

function App() {
  const [screen, setScreen] = useState(0);
  const audioRef = useRef(new Audio(audioFile));
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;
    // Start from 32 seconds as requested
    audioRef.current.currentTime = 32;

    return () => {
      audioRef.current.pause();
    };
  }, []);

  const startAudio = () => {
    if (!isPlaying) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(e => console.log("Audio play failed:", e));
    }
  };

  const nextScreen = () => {
    startAudio();
    setScreen(prev => prev + 1);
  };

  const handleDecision = (choice) => {
    // You could log the choice if you had a backend, for now just proceed
    console.log("User chose:", choice);
    startAudio(); // Ensure audio plays if it hasn't started
    setScreen(4);
  };

  return (
    <div className="bg-rich-black min-h-[100dvh] text-soft-white overflow-hidden relative font-inter flex flex-col">
      {/* Background ambient light effect matches global theme */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-20 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.2),transparent_70%)]" />

      <AnimatePresence mode="wait">
        {screen === 0 && <Intro key="intro" onContinue={nextScreen} />}
        {screen === 1 && <Message key="message" onContinue={nextScreen} />}
        {screen === 2 && <Question key="question" onContinue={nextScreen} />}
        {screen === 3 && <Buttons key="buttons" onAccept={handleDecision} />}
        {screen === 4 && <Result key="result" />}
      </AnimatePresence>
    </div>
  );
}

export default App;
