import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Map, 
  Star, 
  Trophy, 
  ArrowLeft,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Gift,
  Maximize
} from 'lucide-react';
import { missions, finalReviewMission } from './data';
import { Mission, Exercise } from './types';
import * as InitialIcons from 'lucide-react'; // Fallback for icons
import { VisualRenderer } from './VisualRenderer';

type ScreenState = 'HOME' | 'MISSION_SELECT' | 'LESSON' | 'EXERCISE' | 'REWARD';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('HOME');
  const [activeMission, setActiveMission] = useState<Mission | null>(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  
  // Game Progress
  const [stars, setStars] = useState(0);
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);
  
  // Exercise State
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [showClue, setShowClue] = useState<boolean>(false);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const startMission = (mission: Mission) => {
    setActiveMission(mission);
    setCurrentExerciseIndex(0);
    setCurrentScreen('LESSON');
  };

  const startExercises = () => {
    setCurrentScreen('EXERCISE');
    resetExerciseState();
  };

  const resetExerciseState = () => {
    setSelectedOption(null);
    setShowFeedback(false);
    setIsCorrect(false);
    setShowClue(false);
  };

  // Sound Effects Generator (Web Audio API)
  const playSound = (type: 'success' | 'error') => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      const playTone = (freq: number, type: OscillatorType, time: number, dur: number, vol: number = 0.3) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime + time);
        
        gain.gain.setValueAtTime(0, ctx.currentTime + time);
        gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + time + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + time + dur);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + time);
        osc.stop(ctx.currentTime + time + dur + 0.1);
      };

      if (type === 'success') {
        // Cheerful arpeggio
        playTone(523.25, 'sine', 0, 0.2);     // C5
        playTone(659.25, 'sine', 0.1, 0.2);   // E5
        playTone(783.99, 'sine', 0.2, 0.4);   // G5
      } else {
        // Gentle descending bloop
        playTone(300, 'triangle', 0, 0.2, 0.2);
        playTone(250, 'triangle', 0.15, 0.3, 0.2);
      }
    } catch(e) {
      // Ignore audio errors
    }
  };

  const handleOptionSelect = (optionId: string) => {
    if (showFeedback) return;
    
    setSelectedOption(optionId);
    if (!activeMission) return;
    
    const exercise = activeMission.exercises[currentExerciseIndex];
    if (exercise.type === 'MULTIPLE_CHOICE') {
      const correct = optionId === exercise.correctOptionId;
      setIsCorrect(correct);
      setShowFeedback(true);
      
      if (correct) {
        setStars(prev => prev + 1);
        playSound('success');
      } else {
        playSound('error');
      }
    }
  };

  const nextExercise = () => {
    if (!activeMission) return;
    
    if (currentExerciseIndex < activeMission.exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      resetExerciseState();
    } else {
      // Mission Complete!
      if (!completedMissions.includes(activeMission.id)) {
        setCompletedMissions(prev => [...prev, activeMission.id]);
      }
      setCurrentScreen('REWARD');
    }
  };

  const renderHome = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen p-8 text-center relative z-10"
    >
      <div className="absolute top-20 left-10 w-40 h-40 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob"></div>
      <div className="absolute top-20 right-10 w-40 h-40 bg-yellow-300 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-10 left-20 w-40 h-40 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob" style={{ animationDelay: '4s' }}></div>

      <div className="bg-white/90 backdrop-blur-sm rounded-[3rem] p-12 shadow-2xl border-8 border-white max-w-2xl w-full relative overflow-hidden">
        
        <motion.div 
          animate={{ y: [0, -15, 0], rotate: [0, -5, 5, 0] }} 
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="mx-auto w-40 h-40 bg-gradient-to-tr from-blue-300 to-cyan-100 rounded-full flex items-center justify-center mb-6 border-8 border-white shadow-xl relative"
        >
          <span className="text-7xl drop-shadow-md">🦉</span>
          <div className="absolute -bottom-2 -right-2 bg-yellow-400 w-12 h-12 rounded-full border-4 border-white flex items-center justify-center shadow-lg">✨</div>
        </motion.div>
        
        <h1 className="text-4xl md:text-6xl font-black text-slate-800 mb-4 font-sans tracking-tight drop-shadow-sm">
          Mi reto de <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 block mt-2 drop-shadow-sm">Matemáticas</span>
        </h1>
        <p className="text-2xl text-slate-500 font-bold mb-12">¡De 1º de Primaria!</p>
        
        <button 
          onClick={() => setCurrentScreen('MISSION_SELECT')}
          className="group relative inline-flex items-center justify-center px-12 py-6 font-black text-white transition-transform transform hover:-translate-y-2 active:translate-y-2 bg-gradient-to-b from-green-400 to-green-500 rounded-full text-3xl shadow-[0_10px_0_0_rgba(21,128,61,1),0_15px_20px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_0_0_rgba(21,128,61,1),0_20px_25px_rgba(0,0,0,0.2)] active:shadow-[0_0px_0_0_rgba(21,128,61,1),0_0px_0px_rgba(0,0,0,0)] w-full sm:w-auto overflow-hidden"
        >
          <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
          <div className="relative flex items-center">
            <Play className="w-10 h-10 mr-4 fill-current drop-shadow-md" />
            <span className="drop-shadow-md">¡Jugar!</span>
          </div>
        </button>
      </div>
    </motion.div>
  );

  const renderMissionSelect = () => {
    const allMissions = [...missions, finalReviewMission];
    
    return (
      <div className="flex flex-col min-h-screen p-6 max-w-6xl mx-auto w-full relative z-10">
        <div className="flex items-center justify-between mb-8 bg-white/90 backdrop-blur p-4 rounded-[2rem] shadow-lg border-4 border-white">
           <button 
            onClick={() => setCurrentScreen('HOME')}
            className="p-3 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors border-2 border-transparent hover:border-blue-200"
          >
            <ArrowLeft className="w-8 h-8" />
          </button>
          
          <div className="flex items-center space-x-3 bg-gradient-to-b from-yellow-200 to-yellow-400 px-8 py-3 rounded-full border-4 border-white shadow-md">
            <Star className="w-10 h-10 text-yellow-600 fill-yellow-100 drop-shadow-sm" />
            <span className="text-4xl font-black text-yellow-800 drop-shadow-sm">{stars}</span>
          </div>
        </div>

        <motion.div animate={{ y: [-5, 5, -5] }} transition={{ duration: 4, repeat: Infinity }}>
          <h2 className="text-5xl font-black text-center text-blue-900 mb-10 drop-shadow-md">🗺️ Mapa de Misiones</h2>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 p-4">
          {allMissions.map((mission, idx) => {
            const isCompleted = completedMissions.includes(mission.id);
            const isFinal = mission.id === 'repaso';
            
            // Dynamic Icon Component mapping
            const Icon = (InitialIcons as any)[mission.iconName] || InitialIcons.Star;

            // Define borders for a 3D effect based on color string roughly
             let borderColor = 'border-slate-300';
             let shadowColor = 'shadow-slate-300';
             if (mission.color.includes('blue')) { borderColor = 'border-blue-500'; shadowColor = 'shadow-blue-500'; }
             if (mission.color.includes('green')) { borderColor = 'border-green-600'; shadowColor = 'shadow-green-600'; }
             if (mission.color.includes('yellow')) { borderColor = 'border-yellow-500'; shadowColor = 'shadow-yellow-500'; }
             if (mission.color.includes('red')) { borderColor = 'border-red-500'; shadowColor = 'shadow-red-500'; }
             if (mission.color.includes('purple')) { borderColor = 'border-purple-500'; shadowColor = 'shadow-purple-500'; }
             if (mission.color.includes('orange')) { borderColor = 'border-orange-500'; shadowColor = 'shadow-orange-500'; }

            return (
              <motion.button
                key={mission.id}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: idx * 0.1, type: 'spring', bounce: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95, y: 5, boxShadow: '0 0px 0 0 transparent' }}
                onClick={() => startMission(mission)}
                className={`relative flex flex-col items-center justify-center p-6 rounded-[2.5rem] border-4 transition-all
                  ${isFinal ? 'col-span-2 md:col-span-3 lg:col-span-4 bg-gradient-to-r from-pink-400 to-purple-500 border-pink-300 shadow-[0_8px_0_0_rgba(190,24,93,1)]' : `bg-white ${borderColor} shadow-[0_8px_0_0_var(--tw-shadow-color)] ${shadowColor}`}
                  ${isCompleted && !isFinal ? 'opacity-90 grayscale-[20%]' : ''}
                `}
              >
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-inner ${isFinal ? 'bg-white text-pink-500' : mission.color + ' text-white'}`}>
                   <Icon className="w-12 h-12 drop-shadow-md" />
                </div>
                <h3 className={`text-2xl font-black text-center ${isFinal ? 'text-white' : 'text-slate-700'}`}>{mission.title}</h3>
                
                {isCompleted && (
                  <motion.div 
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="absolute -top-4 -right-4 flex space-x-1 bg-white rounded-full p-1 shadow-lg"
                  >
                    <CheckCircle2 className="w-10 h-10 text-green-500 fill-green-100" />
                  </motion.div>
                )}
              </motion.button>
            )
          })}
        </div>
      </div>
    );
  };

  const renderLesson = () => {
    if (!activeMission) return null;
    const Icon = (InitialIcons as any)[activeMission.iconName] || InitialIcons.Star;

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center min-h-screen p-8 text-center w-full max-w-4xl mx-auto relative z-10"
      >
        <div className="bg-white/90 backdrop-blur-sm rounded-[3rem] p-10 shadow-2xl border-8 border-white w-full relative mt-16">
           <div className={`absolute -top-16 left-1/2 transform -translate-x-1/2 w-32 h-32 ${activeMission.color} rounded-full border-8 border-white shadow-xl flex items-center justify-center`}>
              <Icon className="w-16 h-16 text-white drop-shadow-md" />
           </div>

           <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-8 mt-12 drop-shadow-sm">{activeMission.lessonTitle}</h2>
           
           <div className="relative mb-12 flex items-start gap-6 bg-slate-50 p-8 rounded-[2rem] border-4 border-slate-200 text-left">
             <div className="hidden sm:flex shrink-0 w-24 h-24 bg-blue-100 border-4 border-blue-300 rounded-full items-center justify-center text-5xl">
               🦉
             </div>
             
             {/* Speech bubble pointer */}
             <div className="hidden sm:block absolute left-28 top-12 w-6 h-6 bg-slate-50 border-t-4 border-l-4 border-slate-200 transform -translate-x-1/2 -translate-y-1/2 -rotate-45"></div>

             <div className="flex-1">
                <p className="text-2xl md:text-3xl text-slate-700 font-bold leading-relaxed">
                  {activeMission.lessonText}
                </p>
             </div>
           </div>

           <button 
            onClick={startExercises}
            className={`group relative inline-flex items-center justify-center px-12 py-6 font-black text-white transition-transform transform hover:-translate-y-2 active:translate-y-2 ${activeMission.color} rounded-full text-3xl shadow-[0_10px_0_0_rgba(0,0,0,0.2)] hover:shadow-[0_12px_0_0_rgba(0,0,0,0.2)] active:shadow-none w-full sm:w-auto overflow-hidden`}
          >
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-20 bg-gradient-to-b from-transparent via-transparent to-black"></span>
            <span className="relative drop-shadow-md">¡A practicar!</span>
          </button>
        </div>
      </motion.div>
    );
  };

  const renderExercise = () => {
    if (!activeMission) return null;
    const exercise = activeMission.exercises[currentExerciseIndex] as any; // Cast for now
    const totalExercises = activeMission.exercises.length;
    const progress = ((currentExerciseIndex) / totalExercises) * 100;

    return (
      <motion.div 
        key={exercise.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col min-h-screen p-6 max-w-5xl mx-auto w-full"
      >
        {/* Header toolbar */}
        <div className="flex items-center justify-between mb-6">
          <button 
             onClick={() => setCurrentScreen('MISSION_SELECT')}
             className="px-4 py-2 bg-white text-slate-500 font-bold rounded-xl shadow border-2 border-slate-100"
          >
            Salir
          </button>
          
          <div className="flex-1 max-w-xl mx-6">
            <div className="h-4 w-full bg-white rounded-full border-2 border-slate-200 overflow-hidden">
               <motion.div 
                 className="h-full bg-green-400"
                 initial={{ width: `${(currentExerciseIndex / totalExercises) * 100}%` }}
                 animate={{ width: `${progress}%` }}
               />
            </div>
          </div>
          
           <div className="flex items-center space-x-2 bg-yellow-100 px-4 py-2 rounded-xl border-2 border-yellow-300">
            <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
            <span className="text-xl font-bold text-yellow-600">{stars}</span>
          </div>
        </div>

        {/* Main Exercise Area */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="bg-white/90 backdrop-blur-sm p-8 md:p-12 rounded-[3rem] shadow-2xl border-8 border-white w-full mb-8 relative">
            <h3 className="text-3xl md:text-5xl font-black text-slate-800 mb-8 text-center drop-shadow-sm leading-tight">
              {exercise.instruction}
            </h3>

            {exercise.questionVisual && (
              <div className="flex justify-center mb-10 bg-slate-50 p-8 rounded-[2rem] border-4 border-slate-200 shadow-inner">
                <VisualRenderer visual={exercise.questionVisual} />
              </div>
            )}

            {/* Answer Options Grid */}
            <div className={`grid gap-6 md:gap-8 ${exercise.options.length === 2 ? 'grid-cols-2 max-w-3xl mx-auto' : 'grid-cols-1 sm:grid-cols-3'}`}>
              {exercise.options.map((option: any) => {
                const isSelected = selectedOption === option.id;
                const isCorrectOption = exercise.correctOptionId === option.id;
                
                let btnClass = "bg-white border-slate-300 text-slate-700 shadow-[0_8px_0_0_var(--tw-shadow-color)] shadow-slate-300 hover:bg-slate-50";
                
                if (showFeedback) {
                  if (isCorrectOption) {
                    btnClass = "bg-green-100 border-green-500 text-green-900 shadow-[0_8px_0_0_var(--tw-shadow-color)] shadow-green-600 scale-105 z-10";
                  } else if (isSelected && !isCorrect) {
                     btnClass = "bg-red-100 border-red-500 text-red-900 shadow-[0_4px_0_0_var(--tw-shadow-color)] shadow-red-600 opacity-80 translate-y-2";
                  } else {
                     btnClass = "opacity-50 bg-slate-100 border-slate-200 text-slate-400 shadow-[0_2px_0_0_var(--tw-shadow-color)] shadow-slate-200 translate-y-4";
                  }
                }

                return (
                  <button
                    key={option.id}
                    onClick={() => handleOptionSelect(option.id)}
                    disabled={showFeedback && isCorrect}
                    className={`
                      relative flex flex-col items-center justify-center p-8 min-h-[140px] rounded-[2rem] border-4 text-3xl font-black transition-all duration-300
                      ${btnClass}
                      ${!showFeedback ? 'hover:-translate-y-2 active:translate-y-2 hover:shadow-[0_12px_0_0_var(--tw-shadow-color)] active:shadow-none' : ''}
                    `}
                  >
                    {option.visual && (
                      <div className="mb-4 transform scale-125">
                        <VisualRenderer visual={option.visual} />
                      </div>
                    )}
                    {option.label && <span className="text-center w-full">{option.label}</span>}
                    
                    {showFeedback && isCorrectOption && (
                      <motion.div 
                        initial={{ scale: 0, rotate: -180 }} 
                        animate={{ scale: 1, rotate: 0 }} 
                        transition={{ type: "spring", bounce: 0.6 }}
                        className="absolute -top-6 -right-6 bg-white rounded-full shadow-xl border-4 border-green-100 z-10"
                      >
                         <CheckCircle2 className="w-16 h-16 text-green-500 fill-green-100" />
                      </motion.div>
                    )}
                    {showFeedback && isSelected && !isCorrect && (
                       <motion.div 
                        initial={{ scale: 0, rotate: 180 }} 
                        animate={{ scale: 1, rotate: 0 }} 
                        className="absolute -top-6 -right-6 bg-white rounded-full shadow-lg border-4 border-red-100 z-10"
                      >
                         <XCircle className="w-16 h-16 text-red-500 fill-red-100" />
                      </motion.div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Action Area (Clues and Next Button) */}
          <div className="flex flex-col items-center w-full min-h-[140px]">
             {showFeedback ? (
               isCorrect ? (
                 <motion.div initial={{ y: 20, opacity: 0, scale: 0.9 }} animate={{ y: 0, opacity: 1, scale: 1 }} className="flex flex-col items-center">
                   <div className="text-4xl font-black text-green-600 mb-6 flex items-center drop-shadow-sm bg-green-100 px-8 py-3 rounded-full border-4 border-green-200 shadow-inner">
                     <Star className="w-10 h-10 mr-3 text-yellow-500 fill-yellow-400 animate-spin-slow" />
                     ¡Genial! ¡Lo lograste! 🥳
                   </div>
                   <button 
                    onClick={nextExercise}
                    className="px-12 py-5 bg-gradient-to-b from-green-400 to-green-500 rounded-full text-white text-3xl font-black shadow-[0_8px_0_0_rgba(21,128,61,1)] hover:shadow-[0_12px_0_0_rgba(21,128,61,1)] transform transition-all hover:-translate-y-2 active:translate-y-2 active:shadow-none min-w-[250px] overflow-hidden relative"
                   >
                     <span className="absolute inset-0 w-full h-full -mt-1 rounded-full opacity-20 bg-gradient-to-b from-transparent via-transparent to-black"></span>
                     <span className="relative drop-shadow-md">Siguiente ➡️</span>
                   </button>
                 </motion.div>
               ) : (
                 <motion.div initial={{ y: 10, opacity: 0, scale: 0.9 }} animate={{ y: 0, opacity: 1, scale: 1 }} className="flex flex-col items-center">
                    <p className="text-3xl font-bold text-red-500 mb-6 bg-red-50 px-8 py-3 rounded-full border-4 border-red-200 shadow-inner">¡Casi! Inténtalo de nuevo. 🤔</p>
                    <button 
                      onClick={resetExerciseState}
                      className="px-8 py-4 bg-white text-slate-600 rounded-full font-black text-2xl border-4 border-slate-300 shadow-[0_6px_0_0_rgba(203,213,225,1)] hover:shadow-[0_8px_0_0_rgba(203,213,225,1)] hover:bg-slate-50 transition-all hover:-translate-y-1 active:translate-y-2 active:shadow-none"
                    >
                      🔄 Probar otra vez
                    </button>
                 </motion.div>
               )
             ) : (
               <div className="flex flex-col items-center">
                 {!showClue ? (
                    <button 
                      onClick={() => setShowClue(true)}
                      className="flex items-center px-8 py-4 text-2xl font-black text-purple-600 bg-white border-4 border-purple-300 shadow-[0_6px_0_0_rgba(216,180,254,1)] rounded-full hover:bg-purple-50 transition-all hover:-translate-y-1 active:translate-y-2 active:shadow-none"
                    >
                      <HelpCircle className="w-8 h-8 mr-3" />
                      ¿Necesitas una pista?
                    </button>
                 ) : (
                   <motion.div initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="bg-yellow-100 border-4 border-yellow-300 p-6 rounded-3xl text-yellow-900 font-bold text-2xl max-w-2xl text-center shadow-lg relative">
                     <div className="absolute -top-6 -left-6 bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-md border-4 border-yellow-200 text-2xl">💡</div>
                     {exercise.clue}
                   </motion.div>
                 )}
               </div>
             )}
          </div>
        </div>
      </motion.div>
    );
  };

  const renderReward = () => {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center min-h-screen p-8 text-center relative z-10"
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden flex justify-center items-center">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} className="w-[800px] h-[800px] border-[100px] border-yellow-400/20 rounded-full border-dashed absolute"></motion.div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-[3rem] p-12 shadow-2xl border-8 border-white max-w-2xl w-full relative z-10">
           <motion.div 
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }} 
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-48 h-48 mx-auto bg-gradient-to-tr from-yellow-300 to-yellow-100 rounded-full flex items-center justify-center border-8 border-white mb-8 shadow-xl"
           >
             <span className="text-8xl drop-shadow-md">🏆</span>
           </motion.div>

           <h2 className="text-6xl font-black text-slate-800 mb-6 drop-shadow-sm">¡Misión Cumplida!</h2>
           <p className="text-3xl font-bold text-slate-500 mb-12">¡Eres súper inteligente! Has ganado medallas y estrellas. 🌟</p>

           <button 
            onClick={() => setCurrentScreen('MISSION_SELECT')}
            className="group relative inline-flex items-center justify-center px-12 py-6 font-black text-white transition-transform transform hover:-translate-y-2 active:translate-y-2 bg-gradient-to-b from-yellow-400 to-yellow-500 rounded-full text-3xl shadow-[0_10px_0_0_rgb(202,138,4)] hover:shadow-[0_12px_0_0_rgb(202,138,4)] active:shadow-none w-full sm:w-auto overflow-hidden"
          >
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-full opacity-20 bg-gradient-to-b from-transparent via-transparent to-black"></span>
            <span className="relative drop-shadow-md">Volver al Mapa 🗺️</span>
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200 overflow-x-hidden relative">
      {/* Playful background pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#3b82f6 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      
      {/* Global Fullscreen Toggle */}
      <button 
        onClick={toggleFullScreen}
        className="fixed top-4 right-4 z-50 p-3 bg-white/50 backdrop-blur-sm border-2 border-slate-200 text-slate-500 rounded-full hover:bg-white hover:text-blue-500 shadow-sm transition-colors"
        title="Pantalla Completa"
      >
        <Maximize className="w-6 h-6" />
      </button>

      <AnimatePresence mode="wait">
        {currentScreen === 'HOME' && renderHome()}
        {currentScreen === 'MISSION_SELECT' && renderMissionSelect()}
        {currentScreen === 'LESSON' && renderLesson()}
        {currentScreen === 'EXERCISE' && renderExercise()}
        {currentScreen === 'REWARD' && renderReward()}
      </AnimatePresence>
    </div>
  );
}
