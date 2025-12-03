
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { soundService } from '../services/soundService';
import { useCurriculum } from '../hooks/useCurriculum'; // NEW HOOK
import { 
    Lock, Check, Star, ArrowLeft, Home, Cloud, TreePine, Flower,
    BookOpen, Beaker, Globe, Play, Fish, Waves, Building2, Car, Binary, Atom, Feather, Loader2
} from 'lucide-react';

// ... (Keep existing Layout logic like ROW_HEIGHT, PATH_WIDTH, AvatarWalker, etc.)
const ROW_HEIGHT = 140;
const PATH_WIDTH = 100;

const AvatarWalker = ({ startPos, endPos, avatarChar }: { startPos: {x: number, y: number}, endPos: {x: number, y: number}, avatarChar: string }) => {
    const [pos, setPos] = useState(startPos);
    useEffect(() => {
        const timer = setTimeout(() => setPos(endPos), 300);
        return () => clearTimeout(timer);
    }, [endPos]);
    return (
        <div className="absolute z-50 transition-all duration-[2000ms] ease-in-out flex flex-col items-center justify-center" style={{ left: `${pos.x}%`, top: `${pos.y}px`, transform: 'translate(-50%, -80%)' }}>
            <div className="relative">
                <div className="text-5xl animate-bounce drop-shadow-xl filter">{avatarChar}</div>
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-xs font-bold px-2 py-0.5 rounded-full shadow-md whitespace-nowrap text-gray-800 border border-gray-200">You</div>
            </div>
        </div>
    );
};

// Simplified Map Layout Hook for Dynamic Data
const useMapLayout = (nodes: any[], user: any) => {
    // Basic mapping of DB positions to visual X coordinates
    const getXPos = (pos: string) => {
        if (pos === 'left') return 20;
        if (pos === 'right') return 80;
        return 50;
    };
  
    const totalLevels = nodes.length;
    const totalHeight = (totalLevels + 2) * ROW_HEIGHT;
  
    let currentLevelIndex = 0;
    
    // Calculate Status dynamically based on User Progress
    const nodesWithStatus = nodes.map((node, index) => {
        let status = 'locked';
        // In real app, check user.stats.completedNodes
        if (user?.stats.completedNodes?.includes(node.id)) {
            status = 'completed';
        } else {
            // If prev completed or first node
            const prevNodeId = index > 0 ? nodes[index - 1].id : null;
            if (index === 0 || (prevNodeId && user?.stats.completedNodes?.includes(prevNodeId))) {
                status = 'current';
                currentLevelIndex = index;
            }
        }
        // Override with DB status if explicitly set to unlocked in DB for demo
        if (node.status === 'unlocked' && status === 'locked') status = 'current';

        return { ...node, status };
    });
  
    const homeY = totalHeight - ROW_HEIGHT;
    const pathCoordinates = [
        { x: 50, y: homeY }, 
        ...nodesWithStatus.map((node, i) => ({
            x: getXPos(node.position),
            y: totalHeight - ((i + 2) * ROW_HEIGHT)
        }))
    ];
  
    const svgPathString = pathCoordinates.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const avatarTargetIndex = currentLevelIndex + 1;
    const avatarStartIndex = Math.max(0, avatarTargetIndex - 1);
  
    return {
        totalHeight,
        nodesWithStatus,
        svgPathString,
        startCoord: pathCoordinates[avatarStartIndex],
        endCoord: pathCoordinates[avatarTargetIndex],
        homeY
    };
};

// --- GENERIC MAP RENDERER ---
// We can use one component for all worlds now that data is dynamic
const DynamicWorldMap = ({ worldId, onBack, theme }: { worldId: string, onBack: () => void, theme: any }) => {
    const navigate = useNavigate();
    const { user } = useApp();
    const { nodes, loading, error } = useCurriculum(worldId);

    const layout = useMapLayout(nodes, user);

    useEffect(() => {
        if (!loading && layout.endCoord) {
            window.scrollTo({ top: layout.endCoord.y - window.innerHeight / 2, behavior: 'smooth' });
        }
    }, [loading, layout.endCoord]);

    if (loading) return <div className="min-h-screen flex items-center justify-center bg-white"><Loader2 className="animate-spin text-purple-600" size={48}/></div>;
    if (error) return <div className="p-8 text-center"><p className="text-red-500">{error}</p><button onClick={onBack}>Back</button></div>;

    const handleNodeClick = (node: any) => {
        if (node.status === 'locked') return;
        navigate('/quest', { state: { node, activeWorld: worldId } });
    };

    return (
        <div className={`min-h-screen relative overflow-hidden font-sans ${theme.bgColor}`}>
            {/* Dynamic Background Layer */}
            <div className={`fixed inset-0 z-0 ${theme.bgGradient}`}></div>
            <div className="fixed inset-0 z-0 pointer-events-none">{theme.decorations}</div>

            {/* Header */}
            <div className="fixed top-16 left-0 right-0 z-50 px-4 py-2 pointer-events-none">
                <div className="max-w-3xl mx-auto flex items-center justify-between">
                    <button onClick={onBack} className="pointer-events-auto p-3 bg-white/90 rounded-2xl shadow-lg active:scale-95 transition"><ArrowLeft size={24} className="text-gray-700" /></button>
                    <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg flex items-center gap-2 pointer-events-auto">
                        <span className="text-2xl">{theme.icon}</span>
                        <div>
                            <p className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">{worldId} World</p>
                            <p className="text-xs text-gray-500 font-medium">Level {user?.stats.level}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative max-w-md mx-auto" style={{ height: `${layout.totalHeight}px` }}>
                {/* Road */}
                <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" viewBox={`0 0 ${PATH_WIDTH} ${layout.totalHeight}`} preserveAspectRatio="none" style={{ zIndex: 1 }}>
                    <path d={layout.svgPathString} fill="none" stroke={theme.roadColor} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                    <path d={layout.svgPathString} fill="none" stroke={theme.roadHighlight} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" strokeDasharray="15 15" />
                </svg>

                {/* Home Base */}
                <div className="absolute left-1/2 -translate-x-1/2 z-10 flex flex-col items-center" style={{ top: `${layout.homeY}px`, transform: 'translate(-50%, -50%)' }}>
                    <div className={`w-20 h-20 rounded-full border-4 border-white shadow-xl flex items-center justify-center z-20 relative ${theme.baseColor}`}>
                        <Home className="text-white" size={32} />
                    </div>
                    <div className="mt-12 bg-white text-gray-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm border">START</div>
                </div>

                {/* Nodes */}
                {layout.nodesWithStatus.map((node, index) => {
                     const { x, y } = { x: (node.position === 'left' ? 20 : node.position === 'right' ? 80 : 50), y: layout.totalHeight - ((index + 2) * ROW_HEIGHT) };
                     const isLocked = node.status === 'locked';
                     const isCurrent = node.status === 'current';
                     const isCompleted = node.status === 'completed';

                     let nodeClasses = "w-20 h-20 rounded-[24px] flex items-center justify-center border-b-[6px] transition-all duration-200 z-20 relative group active:border-b-0 active:translate-y-[6px] shadow-lg";
                     let icon = <Lock size={24} className="text-gray-400" />;
                     
                     if (isLocked) nodeClasses += " bg-gray-100 border-gray-300";
                     else if (isCompleted) { nodeClasses += ` ${theme.completedColor} border-white`; icon = <Check size={32} className="text-white" strokeWidth={3} />; }
                     else if (isCurrent) { nodeClasses += " bg-white border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.5)] animate-pulse-slow"; icon = <Star size={32} className="text-blue-500 fill-blue-100" />; }
                     else { nodeClasses += " bg-white border-gray-200"; icon = <BookOpen size={24} className="text-gray-600"/>; }

                     return (
                        <div key={node.id} className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 flex flex-col items-center" style={{ left: `${x}%`, top: `${y}px` }} onClick={() => handleNodeClick(node)}>
                            <div className={nodeClasses}>{icon}</div>
                            <div className={`mt-3 px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider text-center max-w-[120px] z-30 ${isCurrent ? 'bg-blue-600 text-white scale-110' : 'bg-white/90 text-gray-600 border border-gray-100'}`}>{node.title}</div>
                        </div>
                     );
                })}
                <AvatarWalker startPos={layout.startCoord} endPos={layout.endCoord} avatarChar={user?.avatar.companion || '🦁'} />
            </div>
        </div>
    );
};

// --- THEME CONFIGS ---
const THEMES = {
    Math: {
        bgColor: 'bg-[#86efac]',
        bgGradient: 'bg-gradient-to-b from-cyan-300 via-green-300 to-green-500',
        roadColor: '#b45309',
        roadHighlight: '#fde047',
        baseColor: 'bg-yellow-400',
        completedColor: 'bg-green-500',
        icon: '📐',
        decorations: (
            <>
                <div className="absolute top-20 left-10 text-white/80 animate-pulse"><Cloud size={64} fill="white"/></div>
                <div className="absolute bottom-10 left-10 text-green-800/20"><TreePine size={120}/></div>
                <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#14532d 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
            </>
        )
    },
    Science: {
        bgColor: 'bg-slate-900',
        bgGradient: 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900 via-slate-900 to-black',
        roadColor: '#4c1d95',
        roadHighlight: '#a78bfa',
        baseColor: 'bg-indigo-600',
        completedColor: 'bg-purple-600',
        icon: '🚀',
        decorations: (
             <>
                <div className="absolute top-1/4 right-20 w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse"></div>
                <div className="absolute top-20 right-1/3 opacity-20 text-purple-300 animate-spin-slow"><Atom size={100}/></div>
             </>
        )
    },
    English: {
        bgColor: 'bg-cyan-200',
        bgGradient: 'bg-gradient-to-b from-sky-300 via-cyan-400 to-blue-600',
        roadColor: '#fcd34d',
        roadHighlight: '#fef3c7',
        baseColor: 'bg-orange-400',
        completedColor: 'bg-cyan-500',
        icon: '📚',
        decorations: <div className="absolute top-40 left-0 opacity-20 text-white animate-pulse"><Waves size={200}/></div>
    },
    Social: {
        bgColor: 'bg-gray-100',
        bgGradient: 'bg-gradient-to-b from-gray-200 to-gray-400',
        roadColor: '#374151',
        roadHighlight: '#fbbf24',
        baseColor: 'bg-gray-800',
        completedColor: 'bg-orange-500',
        icon: '🏙️',
        decorations: <div className="absolute bottom-0 left-0 text-gray-400"><Building2 size={200}/></div>
    }
};

// --- MAIN COMPONENT ---
// Reuses the WorldSelection logic from before, but renders DynamicWorldMap for specific worlds
export const WorldMap = () => {
  const location = useLocation();
  const [activeWorld, setActiveWorld] = useState<string | null>(location.state?.activeWorld || null);

  useEffect(() => {
      if (location.state?.activeWorld) setActiveWorld(location.state.activeWorld);
      else setActiveWorld(null);
      if (location.state?.questCompleted) soundService.playUnlock();
  }, [location]);

  if (activeWorld && THEMES[activeWorld as keyof typeof THEMES]) {
      return <DynamicWorldMap worldId={activeWorld} onBack={() => setActiveWorld(null)} theme={THEMES[activeWorld as keyof typeof THEMES]} />;
  }

  // --- WORLD SELECTION (Keep existing visual, simplified for brevity here) ---
  return (
    <div className="min-h-screen bg-[#F0F4F8] pt-20 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-200/30 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-lg mx-auto relative z-10 text-center">
            <h1 className="text-3xl font-extrabold text-slate-800 mb-2">The ManyaVerse</h1>
            <p className="text-slate-500 font-medium mb-8">Select a world to begin</p>
            <div className="grid grid-cols-2 gap-4">
                 {Object.keys(THEMES).map(world => (
                     <button 
                        key={world}
                        onClick={() => setActiveWorld(world)}
                        className={`p-6 rounded-3xl shadow-lg bg-white hover:scale-105 transition-transform flex flex-col items-center justify-center gap-2 aspect-square`}
                    >
                        <span className="text-4xl">{(THEMES as any)[world].icon}</span>
                        <span className="font-bold text-gray-800">{world}</span>
                    </button>
                 ))}
            </div>
        </div>
    </div>
  );
};
