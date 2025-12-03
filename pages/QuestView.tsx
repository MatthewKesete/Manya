
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { soundService } from '../services/soundService';
import { firebaseService } from '../services/firebase';
import { QuestData } from '../types/db';
import { SimulationRegistry } from '../simulations/SimulationRegistry';
import { Button } from '../components/Button';
import { ArrowLeft, BookOpen, Shield, Sword, ChevronRight, CheckCircle, XCircle, BrainCircuit, Heart, AlertCircle, RefreshCcw } from 'lucide-react';

type Act = 'ACT_1_LOADOUT' | 'ACT_2_EXPLORE' | 'ACT_3_LAB' | 'ACT_4_BOSS' | 'SUCCESS';

export const QuestView = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, setUser } = useApp();
  
  // Data
  const [nodeData, setNodeData] = useState<QuestData | null>(null);
  const [loading, setLoading] = useState(true);

  // State Machine
  const [act, setAct] = useState<Act>('ACT_1_LOADOUT');
  
  // Act 2 State
  const [cardIndex, setCardIndex] = useState(0);
  const [canAdvanceCard, setCanAdvanceCard] = useState(false);

  // Act 4 State (Boss Fight)
  const [questionIndex, setQuestionIndex] = useState(0);
  const [bossHealth, setBossHealth] = useState(100);
  const [playerHealth, setPlayerHealth] = useState(3);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showWoundSheet, setShowWoundSheet] = useState(false); // Bottom sheet for wrong answers

  useEffect(() => {
    const init = async () => {
        if (!location.state?.node) {
            navigate('/world-map');
            return;
        }
        const nodeId = location.state.node.id;
        try {
            const data = await firebaseService.getNodeDetails(nodeId);
            if (data) setNodeData(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };
    init();
  }, [location, navigate]);

  // --- ACT HANDLERS ---

  // Act 2 Timer
  useEffect(() => {
    if (act === 'ACT_2_EXPLORE' && nodeData) {
        setCanAdvanceCard(false);
        const duration = nodeData.act2.cards[cardIndex]?.duration || 3;
        const timer = setTimeout(() => setCanAdvanceCard(true), duration * 1000);
        return () => clearTimeout(timer);
    }
  }, [act, cardIndex, nodeData]);

  const handleNextCard = () => {
    if (!nodeData) return;
    if (cardIndex < nodeData.act2.cards.length - 1) {
        setCardIndex(prev => prev + 1);
    } else {
        // Decide next act: If simulation exists, go to Lab, else Boss
        if (nodeData.act3.simulation) {
            setAct('ACT_3_LAB');
        } else {
            setAct('ACT_4_BOSS');
        }
    }
  };

  const handleBossAnswer = (option: string) => {
    if (showFeedback || !nodeData) return;
    setSelectedOption(option);
    setShowFeedback(true);

    const q = nodeData.act4.questions[questionIndex];
    if (option === q.correctAnswer) {
        soundService.playCorrect();
        // Damage Boss
        const damage = 100 / nodeData.act4.questions.length;
        setBossHealth(prev => Math.max(0, prev - damage));
        
        setTimeout(() => {
            if (questionIndex < nodeData.act4.questions.length - 1) {
                setQuestionIndex(prev => prev + 1);
                setSelectedOption(null);
                setShowFeedback(false);
            } else {
                handleVictory();
            }
        }, 1500);
    } else {
        soundService.playIncorrect();
        // Take Damage
        setPlayerHealth(prev => prev - 1);
        setShowWoundSheet(true); // Open Band-Aid Sheet
    }
  };

  const handleHealAndRetry = () => {
      setShowWoundSheet(false);
      // Give a second chance on the same question, or move next?
      // For this game loop, let's move next but penalty applied.
      // If dead, restart.
      if (playerHealth <= 1) { // 1 because we haven't updated state visually yet for the last hit
          // Game Over logic could go here, for now just reset act 4
          alert("You ran out of health! Retreating to camp...");
          setAct('ACT_1_LOADOUT');
          setPlayerHealth(3);
          setBossHealth(100);
          setQuestionIndex(0);
          setSelectedOption(null);
          setShowFeedback(false);
      } else {
          // Continue to next question if available
          if (nodeData && questionIndex < nodeData.act4.questions.length - 1) {
              setQuestionIndex(prev => prev + 1);
              setSelectedOption(null);
              setShowFeedback(false);
          } else {
             // Survived but maybe low score
             handleVictory();
          }
      }
  };

  const handleVictory = () => {
      soundService.playFanfare();
      if (user && nodeData) {
          firebaseService.updateProgress(user.name, nodeData.id, 100);
          setUser({
              ...user,
              stats: { ...user.stats, xp: user.stats.xp + 200, gems: user.stats.gems + 50 }
          });
      }
      setAct('SUCCESS');
  };

  if (loading || !nodeData) return <div className="min-h-screen flex items-center justify-center bg-app-bg"><div className="animate-spin text-4xl">🌀</div></div>;

  // --- RENDERERS ---

  return (
    <div className="min-h-screen bg-app-bg pb-8">
        
        {/* TOP BAR */}
        <div className="bg-white/90 backdrop-blur-md border-b border-gray-100 p-4 fixed top-0 left-0 right-0 z-50 flex justify-between items-center">
            <button onClick={() => navigate('/world-map')} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"><ArrowLeft size={20}/></button>
            <div className="flex flex-col items-center">
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">{act.replace(/_/g, " ")}</span>
                <span className="text-sm font-bold text-gray-800">{nodeData.title}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold border border-purple-200">{questionIndex + 1}</div>
        </div>

        {/* ACT 1: LOADOUT */}
        {act === 'ACT_1_LOADOUT' && (
            <div className="pt-24 px-6 animate-fade-in-up">
                <div className="text-center mb-8">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-[32px] mx-auto mb-4 flex items-center justify-center text-5xl shadow-xl shadow-blue-200">
                        🎒
                    </div>
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">Gear Up!</h1>
                    <p className="text-gray-500 italic">"{nodeData.act1.hook}"</p>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-sm mb-6">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <BookOpen size={18} className="text-purple-500"/> Glossary
                    </h3>
                    <div className="space-y-4">
                        {nodeData.act1.glossary.map(item => (
                            <div key={item.id} className="flex gap-4 items-start pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                                <div className="text-2xl bg-gray-50 w-12 h-12 rounded-2xl flex items-center justify-center">{item.icon || '📌'}</div>
                                <div>
                                    <p className="font-bold text-gray-800">{item.term}</p>
                                    <p className="text-sm text-gray-500 leading-snug">{item.definition}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <Button fullWidth onClick={() => setAct('ACT_2_EXPLORE')} className="shadow-lg shadow-purple-200 py-4">
                    Enter Zone <ChevronRight size={20} />
                </Button>
            </div>
        )}

        {/* ACT 2: EXPLORATION */}
        {act === 'ACT_2_EXPLORE' && (
            <div className="pt-24 px-6 h-[calc(100vh-100px)] flex flex-col justify-between animate-fade-in">
                <div className="flex-1 flex flex-col justify-center">
                    <div className="bg-white rounded-[40px] p-8 shadow-xl border border-gray-100 min-h-[400px] flex flex-col justify-center text-center relative overflow-hidden">
                        {/* Progress Bar */}
                        <div className="absolute top-0 left-0 h-2 bg-purple-500 transition-all duration-[3000ms] ease-linear" style={{ width: canAdvanceCard ? '100%' : '0%' }}></div>
                        
                        <div className="mb-6">
                            <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                {nodeData.act2.cards[cardIndex].type}
                            </span>
                        </div>
                        
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">{nodeData.act2.cards[cardIndex].title}</h2>
                        <p className="text-lg text-gray-600 leading-relaxed font-medium">
                            {nodeData.act2.cards[cardIndex].content}
                        </p>
                    </div>
                </div>

                <div className="py-6">
                    <Button 
                        fullWidth 
                        onClick={handleNextCard} 
                        disabled={!canAdvanceCard}
                        className={`transition-all duration-300 ${canAdvanceCard ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-50'}`}
                    >
                        Next <ChevronRight />
                    </Button>
                </div>
            </div>
        )}

        {/* ACT 3: THE LAB */}
        {act === 'ACT_3_LAB' && (
            <div className="pt-24 px-4 h-screen flex flex-col animate-fade-in">
                <div className="mb-4 text-center">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center justify-center gap-2">
                        <BrainCircuit className="text-pink-500" /> The Lab
                    </h2>
                    <p className="text-xs text-gray-500">Interact to understand.</p>
                </div>

                <div className="flex-1 bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden mb-6 relative">
                    {nodeData.act3.simulation && (
                        <SimulationRegistry simulationId={nodeData.act3.simulation.id} />
                    )}
                </div>

                <div className="pb-8">
                     <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100 mb-4 text-sm text-yellow-800 flex items-start gap-3">
                        <div className="bg-white p-1 rounded-full"><BrainCircuit size={16} /></div>
                        {nodeData.act3.simulation?.instructions}
                     </div>
                     <Button fullWidth onClick={() => setAct('ACT_4_BOSS')} variant="secondary" className="shadow-lg shadow-orange-200">
                        Ready for Boss <Sword size={20} className="ml-2"/>
                     </Button>
                </div>
            </div>
        )}

        {/* ACT 4: BOSS FIGHT */}
        {act === 'ACT_4_BOSS' && (
            <div className="pt-24 px-4 animate-fade-in">
                {/* HUD */}
                <div className="flex justify-between items-end mb-6 px-2">
                    <div className="flex flex-col items-center">
                        <div className="flex gap-1 mb-1">
                            {[1, 2, 3].map(h => (
                                <Heart key={h} size={24} className={`${playerHealth >= h ? 'fill-red-500 text-red-500' : 'text-gray-300'} transition-all`} />
                            ))}
                        </div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase">You</span>
                    </div>
                    <div className="flex flex-col items-center w-1/2">
                        <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden border border-gray-300">
                            <div className="h-full bg-red-600 transition-all duration-500" style={{ width: `${bossHealth}%` }}></div>
                        </div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase mt-1">Boss Health</span>
                    </div>
                </div>

                {/* Question Card */}
                <div className="bg-white rounded-[32px] p-6 shadow-lg border-b-4 border-gray-200 mb-6 min-h-[200px] flex items-center justify-center">
                    <h3 className="text-xl font-bold text-center text-gray-800">
                        {nodeData.act4.questions[questionIndex].text}
                    </h3>
                </div>

                {/* Options */}
                <div className="space-y-3">
                    {nodeData.act4.questions[questionIndex].options.map(opt => {
                         let btnClass = "bg-white border-2 border-gray-100 text-gray-600 hover:bg-gray-50";
                         if (showFeedback) {
                             if (opt === nodeData.act4.questions[questionIndex].correctAnswer) btnClass = "bg-green-100 border-green-500 text-green-800";
                             else if (opt === selectedOption) btnClass = "bg-red-100 border-red-500 text-red-800";
                         } else if (selectedOption === opt) {
                             btnClass = "bg-purple-100 border-purple-500 text-purple-800";
                         }

                         return (
                            <button
                                key={opt}
                                disabled={showFeedback}
                                onClick={() => handleBossAnswer(opt)}
                                className={`w-full py-4 px-6 rounded-2xl font-bold text-left transition-all active:scale-95 shadow-sm ${btnClass}`}
                            >
                                {opt}
                            </button>
                         )
                    })}
                </div>

                {/* WOUND SHEET (Bottom Sheet) */}
                {showWoundSheet && (
                    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 animate-fade-in">
                        <div className="bg-white w-full max-w-md rounded-t-[32px] p-8 animate-slide-up shadow-2xl">
                            <div className="flex justify-center mb-4">
                                <div className="bg-red-100 p-4 rounded-full text-red-500 animate-pulse">
                                    <AlertCircle size={48} />
                                </div>
                            </div>
                            <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">You took damage!</h2>
                            <p className="text-center text-gray-500 mb-6">The correct answer was <span className="font-bold text-gray-800">{nodeData.act4.questions[questionIndex].correctAnswer}</span>.</p>
                            
                            <div className="bg-blue-50 p-4 rounded-2xl border-l-4 border-blue-500 mb-6">
                                <p className="text-sm text-blue-800 leading-relaxed">
                                    <span className="font-bold">Explanation:</span> {nodeData.act4.questions[questionIndex].explanation}
                                </p>
                            </div>

                            <Button fullWidth onClick={handleHealAndRetry} variant="primary" className="py-4">
                                <RefreshCcw size={18} className="mr-2"/> Heal & Continue
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        )}

        {/* SUCCESS */}
        {act === 'SUCCESS' && (
             <div className="pt-32 px-6 text-center animate-fade-in-up">
                 <div className="text-8xl mb-4 animate-bounce">🏆</div>
                 <h1 className="text-4xl font-bold text-gray-800 mb-2">Victory!</h1>
                 <p className="text-gray-500 mb-12">You have conquered the {nodeData.title}.</p>
                 
                 <Button fullWidth onClick={() => navigate('/world-map', { state: { questCompleted: true } })}>
                     Return to Map
                 </Button>
             </div>
        )}

    </div>
  );
};
