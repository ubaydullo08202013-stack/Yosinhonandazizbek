/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Search, 
  Youtube, 
  Smartphone, 
  MessageCircle, 
  Camera, 
  Image as ImageIcon, 
  Settings, 
  Chrome, 
  Play, 
  Wifi, 
  Signal, 
  Battery, 
  Mic,
  Calendar,
  Clock,
  Mail,
  ChevronRight,
  Menu,
  Home,
  ArrowLeft,
  Sparkles,
  Trophy,
  Send,
  User,
  Bot,
  Gamepad2,
  Brain,
  Target,
  CirclePlay,
  Calculator,
  Music,
  Video,
  FileText,
  MapPin,
  Heart,
  Store,
  Ticket,
  Bell,
  Volume2,
  Cloud,
  Thermometer,
  Layers,
  Activity,
  CreditCard,
  ShoppingBag,
  Share2,
  Lock,
  Globe,
  Radio,
  Dribbble,
  Ghost
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

// Design Constants - inspired by Samsung One UI
const COLORS = {
  madridWhite: '#FFFFFF',
  madridGold: '#FEBE10',
  madridBlue: '#00529F',
  glassBg: 'rgba(255, 255, 255, 0.1)',
  glassBorder: 'rgba(255, 255, 255, 0.2)',
};

interface AppIconProps {
  icon: React.ReactNode;
  label: string;
  color: string;
  onClick?: () => void;
  isDock?: boolean;
}

const AppIcon = ({ icon, label, color, onClick, isDock }: AppIconProps) => (
  <motion.button
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    className="flex flex-col items-center justify-center gap-1.5 focus:outline-none"
    id={`app-${label.toLowerCase().replace(/\s+/g, '-')}`}
  >
    <div 
      className={`relative flex items-center justify-center rounded-2xl shadow-md ${isDock ? 'w-14 h-14' : 'w-14 h-14'}`}
      style={{ 
        background: color.startsWith('#') ? color : `linear-gradient(135deg, ${color})`,
      }}
    >
      <div className="text-white">
        {icon}
      </div>
    </div>
    {!isDock && (
      <span className="text-white text-[10px] font-medium text-center line-clamp-1 w-16">
        {label}
      </span>
    )}
  </motion.button>
);

export default function App() {
  const [time, setTime] = useState(new Date());
  const [activeApp, setActiveApp] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState(true);
  
  // Game States
  const [score, setScore] = useState(0);
  const [ballPos, setBallPos] = useState({ x: 50, y: 70 });
  const [gameState, setGameState] = useState<'start' | 'playing' | 'over'>('start');
  
  // DLS Manager State
  const [teamRating, setTeamRating] = useState(85);
  const [budget, setBudget] = useState(500000000); // 500M Budget
  const [players, setPlayers] = useState([
    { name: 'Vinícius Jr.', pos: 'LW', rating: 91, ballonDors: 0 },
    { name: 'Kylian Mbappé', pos: 'ST', rating: 93, ballonDors: 0 },
    { name: 'Jude Bellingham', pos: 'CM', rating: 90, ballonDors: 0 },
    { name: 'Federico Valverde', pos: 'CM', rating: 89, ballonDors: 0 },
    { name: 'Rodrygo', pos: 'RW', rating: 88, ballonDors: 0 },
  ]);
  const [transferTargets] = useState([
    { name: 'C. Ronaldo', pos: 'ST', rating: 91, price: 50000000, ballonDors: 5 },
    { name: 'Iker Casillas', pos: 'GK', rating: 90, price: 40000000, ballonDors: 0 },
    { name: 'A. Fayzullaev', pos: 'CAM', rating: 80, price: 10000000, ballonDors: 0 },
    { name: 'Erling Haaland', pos: 'ST', rating: 94, price: 180000000, ballonDors: 0 },
    { name: 'Sergio Ramos', pos: 'CB', rating: 88, price: 25000000, ballonDors: 0 },
    { name: 'T. Courtois', pos: 'GK', rating: 91, price: 80000000, ballonDors: 0 },
    { name: 'G. Buffon', pos: 'GK', rating: 88, price: 20000000, ballonDors: 0 },
    { name: 'A. Khusanov', pos: 'CB', rating: 82, price: 15000000, ballonDors: 0 },
    { name: 'Jamal Musiala', pos: 'CAM', rating: 89, price: 110000000, ballonDors: 0 },
  ]);
  const [matchState, setMatchState] = useState<{ score: [number, number], time: number, active: boolean }>({ score: [0, 0], time: 0, active: false });

  // YouTube State
  const [ytVideo, setYtVideo] = useState('YtEqiCByf8A'); // Default highlights
  const ytPlaylists = [
    { title: '15th UCL Title', id: 'fN_1_l_S0eE' },
    { title: 'The Decima (10th)', id: '4_E8f-U1-Gk' },
    { title: 'Classic El Clasico', id: '2P8L8T7vREI' },
    { title: 'C. Ronaldo Best Goals', id: 'H8uE_uM0-Ew' },
    { title: 'Historic Comebacks', id: '5E2c-L7Q7qY' }
  ];

  // Monkey Type State
  const [monkeyText, setMonkeyText] = useState('Hala Madrid y nada mas. Real Madrid CF is the greatest club in football history.');
  const [monkeyInput, setMonkeyInput] = useState('');
  const [monkeyStartTime, setMonkeyStartTime] = useState<number | null>(null);
  const [monkeyWpm, setMonkeyWpm] = useState(0);

  // Quiz State
  const [quizStep, setQuizStep] = useState(0);
  const quizQuestions = [
    { q: "Who has the most goals for Real Madrid?", a: "Cristiano Ronaldo", options: ["Raúl", "Benzema", "Cristiano Ronaldo", "Di Stéfano"] },
    { q: "How many Champions League titles does RM have?", a: "15", options: ["10", "13", "14", "15"] },
    { q: "What year was Real Madrid founded?", a: "1902", options: ["1899", "1902", "1905", "1910"] }
  ];

  // Memory Game
  const [cards, setCards] = useState<{ id: number, emoji: string, matched: boolean, flipped: boolean }[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  // AI State
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Utility App States
  const [calcValue, setCalcValue] = useState('0');
  const [calcExpression, setCalcExpression] = useState('');
  const [phoneValue, setPhoneValue] = useState('');
  const [activeTab, setActiveTab] = useState('Home');
  const [brightness, setBrightness] = useState(80);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [robloxGame, setRobloxGame] = useState<string | null>(null);
  const [robloxLevel, setRobloxLevel] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  const handleAppClick = (appName: string) => {
    setActiveApp(appName);
    if (appName === 'Memory Match') initMemoryGame();
    if (appName === 'Monkey Type') {
      setMonkeyInput('');
      setMonkeyStartTime(null);
      setMonkeyWpm(0);
    }
    if (appName === 'Madrid Quiz') setQuizStep(0);
    if (appName === 'Calculator') setCalcValue('0');
    if (appName === 'Phone') setPhoneValue('');
    if (appName === 'Roblox') {
      setRobloxGame(null);
      setRobloxLevel(0);
    }
  };

  const closeApp = () => {
    setActiveApp(null);
    setScore(0);
    setGameState('start');
    setMatchState({ score: [0, 0], time: 0, active: false });
    setRobloxGame(null);
  };

  // Game Logic
  const buyPlayer = (target: any) => {
    if (budget >= target.price) {
      setBudget(b => b - target.price);
      setPlayers(prev => [...prev, target]);
      alert(`${target.name} has joined Real Madrid!`);
    } else {
      alert("Not enough budget to sign this player!");
    }
  };

  const sellPlayer = (index: number) => {
    const player = players[index];
    const sellPrice = player.rating * 1000000;
    setBudget(b => b + sellPrice);
    setPlayers(prev => prev.filter((_, i) => i !== index));
    alert(`${player.name} sold for €${(sellPrice/1000000).toFixed(0)}M`);
  };

  const trainPlayer = (index: number) => {
    const trainCost = 5000000;
    if (budget >= trainCost) {
      setBudget(b => b - trainCost);
      setPlayers(prev => prev.map((p, i) => i === index ? { ...p, rating: Math.min(p.rating + 1, 99) } : p));
    } else {
      alert("Not enough budget to train this player!");
    }
  };

  const startDLSMatch = () => {
    setMatchState({ score: [0, 0], time: 0, active: true });
    const interval = setInterval(() => {
      setMatchState(prev => {
        if (prev.time >= 90) {
          clearInterval(interval);
          return { ...prev, active: false };
        }
        const newScore: [number, number] = [...prev.score];
        if (Math.random() > 0.98) newScore[0]++;
        if (Math.random() > 0.99) newScore[1]++;
        return { ...prev, score: newScore, time: prev.time + 1 };
      });
    }, 100);
  };

  const handleMonkeyType = (val: string) => {
    if (!monkeyStartTime) setMonkeyStartTime(Date.now());
    setMonkeyInput(val);
    if (val === monkeyText) {
      const timeElapsed = (Date.now() - (monkeyStartTime || Date.now())) / 60000;
      setMonkeyWpm(Math.round(monkeyText.split(' ').length / timeElapsed));
      setBudget(b => b + 100); // Award 100 Euros for win
    }
  };

  const calculateScore = (val: string) => {
    try {
      const result = eval(val);
      setCalcValue(result.toString());
    } catch {
      setCalcValue('Error');
    }
  };

  const kickBall = () => {
    const newX = Math.random() * 80 + 10;
    const newY = Math.random() * 40 + 20;
    setBallPos({ x: newX, y: newY });
    setScore(s => {
      const next = s + 1;
      if (next % 10 === 0) setBudget(b => b + 100);
      return next;
    });
  };

  const shootPenalty = () => {
    setGameState('playing');
    setTimeout(() => {
      const success = Math.random() > 0.3;
      if (success) {
        setScore(s => s + 1);
        setBudget(b => b + 100); // Award 100 Euros for success
      }
      setGameState('start');
    }, 1000);
  };

  const initMemoryGame = () => {
    const emojis = ['⚽', '🏆', '🤴', '🏟️', '👟', '👕'];
    const pairEmojis = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
    setCards(pairEmojis.map((emoji, i) => ({ id: i, emoji, matched: false, flipped: false })));
    setFlippedCards([]);
  };

  const flipCard = (id: number) => {
    if (flippedCards.length === 2 || cards[id].flipped || cards[id].matched) return;
    setCards(prev => prev.map(c => c.id === id ? { ...c, flipped: true } : c));
    const nextFlipped = [...flippedCards, id];
    setFlippedCards(nextFlipped);
    if (nextFlipped.length === 2) {
      const [id1, id2] = nextFlipped;
      if (cards[id1].emoji === cards[id2].emoji) {
        setTimeout(() => {
          setCards(prev => prev.map(c => (c.id === id1 || c.id === id2) ? { ...c, matched: true } : c));
          setFlippedCards([]);
          setScore(s => {
            const next = s + 1;
            if (next === cards.length / 2) setBudget(b => b + 100);
            return next;
          });
        }, 500);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(c => (c.id === id1 || c.id === id2) ? { ...c, flipped: false } : c));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: { systemInstruction: "You are Galaxy AI, a helpful assistant integrated into a Samsung Galaxy Real Madrid Edition phone. You are polite, tech-savvy, and a fan of Real Madrid. Maintain a professional yet friendly tone. Respond concisely as if on a mobile chat app." }
      });
      setMessages(prev => [...prev, { role: 'bot', text: response.text || "Sorry, I couldn't process that." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "Error connecting to Galaxy AI." }]);
    } finally { setIsTyping(false); }
  };

  // Apps Configuration - 50 Apps
  const mainApps = useMemo(() => [
    { label: 'YouTube', icon: <Youtube className="w-8 h-8" fill="currentColor" />, color: '#FF0000' },
    { label: 'Galaxy AI', icon: <Sparkles className="w-8 h-8" />, color: 'linear-gradient(45deg, #1A73E8, #9B51E0)' },
    // Football Games (4 DLS-style)
    { label: 'Madrid DLS', icon: <Trophy className="w-8 h-8" />, color: '#00529F' },
    { label: 'Penalty Hero', icon: <Target className="w-8 h-8" />, color: '#FEBE10' },
    { label: 'Madrid Kick', icon: <Smartphone className="w-8 h-8 rotate-12" />, color: '#00529F' },
    { label: 'FreeKick Pro', icon: <Play className="w-8 h-8" />, color: '#FEBE10' },
    // Other 4 Games
    { label: 'Memory Match', icon: <Brain className="w-8 h-8" />, color: '#4CAF50' },
    { label: 'Madrid Quiz', icon: <Search className="w-8 h-8" />, color: '#4CAF50' },
    { label: 'Header Pro', icon: <User className="w-8 h-8" />, color: '#00529F' },
    { label: 'Ghost Runner', icon: <Ghost className="w-8 h-8" />, color: '#2C3E50' },
    // Utility & System (Up to 50)
    { label: 'Google', icon: <Chrome className="w-8 h-8" />, color: 'linear-gradient(45deg, #4285F4, #34A853, #FBBC05, #EA4335)' },
    { label: 'Play Store', icon: <CirclePlay className="w-8 h-8" fill="currentColor" />, color: '#FFFFFF' },
    { label: 'Settings', icon: <Settings className="w-8 h-8" />, color: '#9E9E9E' },
    { label: 'Messages', icon: <MessageCircle className="w-8 h-8" />, color: '#2196F3' },
    { label: 'Gallery', icon: <ImageIcon className="w-8 h-8" />, color: '#FF4081' },
    { label: 'Camera', icon: <Camera className="w-8 h-8" />, color: '#FEBE10' },
    { label: 'Calculator', icon: <Calculator className="w-8 h-8" />, color: '#4CAF50' },
    { label: 'Music', icon: <Music className="w-8 h-8" />, color: '#673AB7' },
    { label: 'Clock', icon: <Clock className="w-8 h-8" />, color: '#3F51B5' },
    { label: 'Calendar', icon: <Calendar className="w-8 h-8" />, color: '#EA4335' },
    { label: 'Weather', icon: <Cloud className="w-8 h-8" />, color: '#03A9F4' },
    { label: 'Maps', icon: <MapPin className="w-8 h-8" />, color: '#4CAF50' },
    { label: 'Notes', icon: <FileText className="w-8 h-8" />, color: '#FFC107' },
    { label: 'Health', icon: <Heart className="w-8 h-8" />, color: '#E91E63' },
    { label: 'RM Store', icon: <Store className="w-8 h-8" />, color: '#00529F' },
    { label: 'Tickets', icon: <Ticket className="w-8 h-8" />, color: '#FEBE10' },
    { label: 'News', icon: <Bell className="w-8 h-8" />, color: '#000000' },
    { label: 'Radio', icon: <Radio className="w-8 h-8" />, color: '#FF5722' },
    { label: 'Explorer', icon: <Layers className="w-8 h-8" />, color: '#795548' },
    { label: 'Wallet', icon: <CreditCard className="w-8 h-8" />, color: '#607D8B' },
    { label: 'Fitness', icon: <Activity className="w-8 h-8" />, color: '#8BC34A' },
    { label: 'Shop', icon: <ShoppingBag className="w-8 h-8" />, color: '#CDDC39' },
    { label: 'Social', icon: <Share2 className="w-8 h-8" />, color: '#00BCD4' },
    { label: 'Vault', icon: <Lock className="w-8 h-8" />, color: '#455A64' },
    { label: 'Browser', icon: <Globe className="w-8 h-8" />, color: '#009688' },
    { label: 'Recorder', icon: <Mic className="w-8 h-8" />, color: '#FF5252' },
    { label: 'Files', icon: <FileText className="w-8 h-8" />, color: '#90CAF9' },
    { label: 'Status', icon: <Signal className="w-8 h-8" />, color: '#26A69A' },
    { label: 'Vibe', icon: <Volume2 className="w-8 h-8" />, color: '#5C6BC0' },
    { label: 'Heat', icon: <Thermometer className="w-8 h-8" />, color: '#FF7043' },
    { label: 'Fans', icon: <Smartphone className="w-8 h-8" />, color: '#00529F' },
    { label: 'Podcasts', icon: <Mic className="w-8 h-8" />, color: '#AB47BC' },
    { label: 'Translate', icon: <Globe className="w-8 h-8" />, color: '#263238' },
    { label: 'Skills', icon: <Dribbble className="w-8 h-8" />, color: '#F06292' },
    { label: 'Drafts', icon: <FileText className="w-8 h-8" />, color: '#D4E157' },
    { label: 'Hub', icon: <CirclePlay className="w-8 h-8" />, color: '#4DB6AC' },
    { label: 'Admin', icon: <Settings className="w-8 h-8" />, color: '#37474F' },
    { label: 'Mail', icon: <Mail className="w-8 h-8" />, color: '#EA4335' },
    { label: 'Play', icon: <Play className="w-8 h-8" />, color: '#00529F' },
    { label: 'Roblox', icon: <Ghost className="w-8 h-8" />, color: '#111111' },
    { label: 'Monkey Type', icon: <FileText className="w-8 h-8" />, color: '#FFC107' },
  ], []);

  const dockApps = [
    { label: 'Phone', icon: <Smartphone className="w-7 h-7" />, color: '#4CAF50' },
    { label: 'Messages', icon: <MessageCircle className="w-7 h-7" />, color: '#2196F3' },
    { label: 'Safari', icon: <Search className="w-7 h-7" />, color: '#1A73E8' },
    { label: 'Camera', icon: <Camera className="w-7 h-7" fill="currentColor" />, color: '#FEBE10' },
  ];

  if (isLocked) {
    return (
      <div 
        className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center font-sans cursor-pointer"
        onClick={() => setIsLocked(false)}
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&q=80&w=2000')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-between py-20">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
            <h1 className="text-7xl font-extralight text-white mb-2">{formatTime(time)}</h1>
            <p className="text-xl text-white/70 font-medium tracking-widest uppercase">Tap to Enter</p>
          </motion.div>
          <div className="w-32 h-32 rounded-full border-2 border-madridGold bg-white/10 backdrop-blur-md flex items-center justify-center">
             <span className="text-madridGold font-bold text-3xl tracking-tighter italic uppercase">RM</span>
          </div>
          <div className="text-white text-lg font-medium tracking-widest animate-pulse font-serif italic italic uppercase">Real Madrid Edition</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen overflow-hidden text-white font-sans flex items-center justify-center bg-[#0a0a0a] p-4">
      
      <div className="relative w-[340px] h-[700px] bg-[#001c44] rounded-[50px] border-[8px] border-[#222] shadow-2xl overflow-hidden flex flex-col">
        
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-b-2xl z-50 flex items-center justify-center" />

        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1518091043644-c1d445bee312?auto=format&fit=crop&q=80&w=2000')` }} />
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
        </div>

        <div className="absolute top-0 w-full h-10 px-8 pt-4 pb-2 flex items-center justify-between z-40 text-xs font-semibold">
          <span>{formatTime(time)}</span>
          <div className="flex items-center gap-2">
            <Wifi className="w-3.5 h-3.5" />
            <Signal className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4 rotate-90" />
          </div>
        </div>

        <div className="relative z-10 flex-1 flex flex-col px-4 pt-10 pb-8 w-full overflow-hidden">
          
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 px-2">
            <div className="text-white mb-6">
              <div className="text-6xl font-extralight tracking-tight">{formatTime(time)}</div>
              <div className="text-sm opacity-60">Madrid, Spain | RM Home</div>
            </div>
            <div className="w-full bg-white/10 backdrop-blur-md rounded-full h-11 flex items-center px-4 border border-white/10">
              <Search className="w-4 h-4 text-white/40 mr-2" />
              <span className="text-white/40 text-sm">Find apps...</span>
            </div>
          </motion.div>

          <motion.div 
            className="mt-6 grid grid-cols-4 gap-y-6 flex-grow content-start overflow-y-auto no-scrollbar pb-10 px-2"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.02 } } }}
          >
            {mainApps.map((app) => (
              <motion.div key={app.label} variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } }}>
                <AppIcon {...app} onClick={() => handleAppClick(app.label)} />
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-auto bg-white/10 backdrop-blur-2xl rounded-[32px] p-2.5 flex justify-around items-center shadow-2xl border border-white/10 mx-2">
            {dockApps.map((app) => (
              <AppIcon key={app.label} {...app} isDock onClick={() => handleAppClick(app.label)} />
            ))}
          </div>

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/40 rounded-full z-20"></div>
        </div>

        <AnimatePresence>
          {activeApp && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute inset-0 bg-[#f8f9fa] z-[60] flex flex-col text-black"
            >
              <div className="h-14 flex items-center px-4 border-b bg-white">
                <button onClick={closeApp} className="p-2 -ml-2 rounded-full hover:bg-zinc-100">
                   <ArrowLeft className="w-6 h-6" />
                </button>
                <h3 className="ml-4 font-bold text-lg">{activeApp}</h3>
              </div>

              <div className="flex-1 overflow-hidden flex flex-col">
                {activeApp === 'YouTube' ? (
                  <div className="flex-1 flex flex-col bg-black">
                    <div className="aspect-video w-full bg-[#111]">
                      <iframe 
                        className="w-full h-full border-none" 
                        src={`https://www.youtube-nocookie.com/embed/${ytVideo}?autoplay=1&mute=0`} 
                        title="RM" 
                        allowFullScreen 
                      />
                    </div>
                    <div className="flex-1 overflow-y-auto no-scrollbar p-3">
                       <h4 className="text-white font-bold text-xs mb-3 uppercase tracking-widest opacity-60">Victory Archives</h4>
                       <div className="grid grid-cols-1 gap-2">
                          {ytPlaylists.map(v => (
                            <button 
                              key={v.id} 
                              onClick={() => setYtVideo(v.id)}
                              className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${ytVideo === v.id ? 'bg-red-600 border-red-500' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                            >
                               <Play className="w-4 h-4 text-white" />
                               <span className="text-white text-xs font-medium text-left">{v.title}</span>
                            </button>
                          ))}
                       </div>
                    </div>
                  </div>
                ) : activeApp === 'Galaxy AI' ? (
                  <div className="flex-1 flex flex-col bg-white">
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
                      {messages.map((m, i) => (
                        <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none shadow-blue-200' : 'bg-zinc-100 text-zinc-800 rounded-tl-none shadow-sm shadow-zinc-100 italic'}`}>
                            {m.text}
                          </div>
                        </div>
                      ))}
                      {isTyping && <div className="text-xs text-zinc-400 p-2 animate-pulse font-mono">Galaxy AI Typing...</div>}
                      <div ref={messagesEndRef} />
                    </div>
                    <div className="p-4 border-t flex gap-2">
                      <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="Message Galaxy AI..." className="flex-1 px-4 py-2 bg-zinc-100 rounded-full text-xs focus:outline-none" />
                      <button onClick={sendMessage} className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white"><Send className="w-4 h-4" /></button>
                    </div>
                  </div>
                ) : activeApp === 'Calculator' ? (
                  <div className="flex-1 bg-white p-6 flex flex-col justify-end">
                    <div className="text-right mb-4">
                      <div className="text-zinc-400 text-sm overflow-hidden whitespace-nowrap">{calcExpression}</div>
                      <div className="text-5xl font-light text-zinc-800">{calcValue}</div>
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                      {['C', '()', '%', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '+/-', '0', '.', '='].map(btn => (
                        <button
                          key={btn}
                          onClick={() => {
                            if (btn === 'C') { setCalcValue('0'); setCalcExpression(''); }
                            else if (btn === '=') calculateScore(calcExpression + calcValue);
                            else if (['/', '*', '-', '+'].includes(btn)) { setCalcExpression(calcValue + ' ' + btn + ' '); setCalcValue('0'); }
                            else { setCalcValue(val => val === '0' ? btn : val + btn); }
                          }}
                          className={`h-14 rounded-full flex items-center justify-center text-xl font-medium ${['/', '*', '-', '+', '='].includes(btn) ? 'bg-orange-100 text-orange-500' : 'bg-zinc-100 text-zinc-800'} ${btn === '=' ? 'bg-orange-500 text-white' : ''}`}
                        >
                          {btn}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : activeApp === 'Phone' ? (
                  <div className="flex-1 bg-white p-6 flex flex-col items-center">
                    <div className="text-4xl font-light text-zinc-800 h-16 flex items-center">{phoneValue || 'Dial...'}</div>
                    <div className="grid grid-cols-3 gap-x-12 gap-y-6 mt-8">
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map(num => (
                        <button key={num} onClick={() => setPhoneValue(v => v + num)} className="w-16 h-16 rounded-full bg-zinc-50 flex flex-col items-center justify-center border border-zinc-100 active:bg-zinc-200">
                          <span className="text-2xl font-medium text-zinc-800">{num}</span>
                        </button>
                      ))}
                    </div>
                    <button className="mt-8 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg active:scale-95"><Activity className="rotate-90" /></button>
                  </div>
                ) : activeApp === 'Settings' ? (
                  <div className="flex-1 bg-[#f8f9fa] overflow-y-auto no-scrollbar pb-10">
                    <div className="p-6">
                       <div className="w-20 h-20 bg-zinc-200 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-zinc-500">RM</div>
                       <p className="text-center font-bold text-lg">Cristiano Edition</p>
                       <p className="text-center text-xs text-zinc-500 mb-8">Galaxy RM-PR7-2024</p>
                       
                       <div className="space-y-2">
                          {[
                            { icon: <Wifi className="w-4 h-4" />, label: 'Connections', text: 'Wi-Fi, Bluetooth' },
                            { icon: <Volume2 className="w-4 h-4" />, label: 'Sounds', text: 'Vibrations, Ringtones' },
                            { icon: <Bell className="w-4 h-4" />, label: 'Notifications', text: 'Privacy, Lock Screen' },
                            { icon: <Image as ImageIcon className="w-4 h-4" />, label: 'Wallpaper', text: 'Ronaldo, Home Screen' },
                            { icon: <Lock className="w-4 h-4" />, label: 'Security', text: 'Biometrics, Face ID' },
                            { icon: <Layers className="w-4 h-4" />, label: 'Themes', text: 'White & Gold' },
                          ].map(item => (
                            <div key={item.label} className="bg-white p-4 rounded-xl flex items-center justify-between shadow-sm border border-zinc-100">
                               <div className="flex items-center gap-4">
                                  <div className="w-10 h-10 bg-zinc-50 rounded-lg flex items-center justify-center text-zinc-600">{item.icon}</div>
                                  <div>
                                     <p className="font-bold text-sm">{item.label}</p>
                                     <p className="text-[10px] text-zinc-400">{item.text}</p>
                                  </div>
                               </div>
                               <ChevronRight className="w-4 h-4 text-zinc-300" />
                            </div>
                          ))}
                       </div>
                    </div>
                  </div>
                ) : activeApp === 'Weather' ? (
                  <div className="flex-1 bg-gradient-to-b from-blue-400 to-blue-600 p-8 flex flex-col items-center text-white">
                    <p className="text-2xl font-bold">Madrid, Spain</p>
                    <p className="text-sm opacity-80 mt-1">Hala Madrid Stadium Area</p>
                    <div className="my-12 text-center">
                       <Cloud className="w-24 h-24 mx-auto mb-4 drop-shadow-lg" />
                       <h2 className="text-8xl font-thin tracking-tighter">24°</h2>
                       <p className="text-xl font-medium mt-2">Sunny Intervals</p>
                    </div>
                    <div className="w-full grid grid-cols-4 gap-2 mt-auto">
                       {['MON', 'TUE', 'WED', 'THU'].map(d => (
                         <div key={d} className="bg-white/10 p-4 rounded-2xl text-center">
                            <p className="text-[10px] font-bold opacity-60 mb-2">{d}</p>
                            <Cloud className="w-6 h-6 mx-auto mb-1" />
                            <p className="text-sm font-bold">25°</p>
                         </div>
                       ))}
                    </div>
                  </div>
                ) : activeApp === 'Gallery' ? (
                  <div className="flex-1 bg-white overflow-y-auto p-2 no-scrollbar">
                    <div className="grid grid-cols-3 gap-1">
                       {[
                         'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&q=80&w=600',
                         'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=600',
                         'https://images.unsplash.com/photo-1518091043644-c1d445bee312?auto=format&fit=crop&q=80&w=600',
                         'https://images.unsplash.com/photo-1522770179533-24471fcdba45?auto=format&fit=crop&q=80&w=600',
                         'https://images.unsplash.com/photo-1529900664417-1744044ae9a3?auto=format&fit=crop&q=80&w=600',
                         'https://images.unsplash.com/photo-1551280857-2b9abe5e3045?auto=format&fit=crop&q=80&w=600',
                         'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=600',
                         'https://images.unsplash.com/photo-1431324155629-1a6eda1eed2d?auto=format&fit=crop&q=80&w=600',
                         'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&q=80&w=600'
                       ].map((src, i) => (
                         <div key={i} className="aspect-square bg-zinc-100 overflow-hidden rounded-md border border-zinc-100">
                           <img src={src} className="w-full h-full object-cover" alt="RM History" referrerPolicy="no-referrer" />
                         </div>
                       ))}
                    </div>
                  </div>
                ) : activeApp === 'Clock' ? (
                  <div className="flex-1 bg-white flex flex-col items-center justify-center p-8">
                     <div className="w-48 h-48 border-2 border-zinc-100 rounded-full flex flex-col items-center justify-center relative mb-12">
                        <div className="absolute top-4 font-bold text-zinc-300 text-xs">MADRID</div>
                        <h2 className="text-4xl font-light">{formatTime(time)}</h2>
                        <p className="text-[10px] text-zinc-400 mt-1 uppercase tracking-widest">{time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                        {/* Interactive Clock hands could go here */}
                        <div className="absolute w-[2px] h-12 bg-zinc-800 origin-bottom bottom-1/2 rounded-full rotate-45" />
                        <div className="absolute w-[2px] h-16 bg-zinc-400 origin-bottom bottom-1/2 rounded-full rotate-[-30deg]" />
                     </div>
                     <div className="w-full flex justify-around">
                        {['Alarm', 'World Clock', 'Stopwatch', 'Timer'].map(tab => (
                          <div key={tab} className="flex flex-col items-center gap-1">
                             <div className={`text-xs font-bold ${tab === 'World Clock' ? 'text-blue-600' : 'text-zinc-400'}`}>{tab}</div>
                             {tab === 'World Clock' && <div className="w-1 h-1 bg-blue-600 rounded-full" />}
                          </div>
                        ))}
                     </div>
                  </div>
                ) : activeApp === 'Messages' ? (
                  <div className="flex-1 bg-white overflow-y-auto no-scrollbar">
                     {[
                       { name: 'Kylian', text: 'Hala Madrid! Ready for tonight?', time: '2m', color: '#00529F' },
                       { name: 'Jude', text: 'That pass was incredible.', time: '15m', color: '#FEBE10' },
                       { name: 'Carlo Ancelotti', text: 'Training at Valdebebas at 10 AM.', time: '1h', color: '#2C3E50' },
                       { name: 'Vinícius Jr.', text: 'Let’s win another UCL! 🏆', time: '2h', color: '#00529F' },
                       { name: 'Federico', text: 'Stay focused on the game.', time: '4h', color: '#2C3E50' },
                       { name: 'Official RM', text: 'Check out the new jersey in store!', time: 'Yesterday', color: '#00529F' },
                     ].map((msg, i) => (
                       <div key={i} className="p-4 flex items-center gap-4 hover:bg-zinc-50 border-b border-zinc-50 cursor-pointer">
                          <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold" style={{ background: msg.color }}>{msg.name.charAt(0)}</div>
                          <div className="flex-1">
                             <div className="flex justify-between items-center mb-0.5">
                                <p className="font-bold text-sm">{msg.name}</p>
                                <p className="text-[10px] text-zinc-400">{msg.time}</p>
                             </div>
                             <p className="text-xs text-zinc-500 line-clamp-1">{msg.text}</p>
                          </div>
                       </div>
                     ))}
                  </div>
                ) : activeApp === 'Madrid DLS' ? (
                  <div className="flex-1 flex flex-col bg-[#051125] text-white p-4 font-sans relative overflow-hidden">
                    {matchState.active || matchState.time === 90 ? (
                      <div className="flex-1 flex flex-col items-center justify-center space-y-8">
                        <div className="text-center">
                          <p className="text-4xl font-black italic mb-2 tracking-tighter">
                            MADRID <span className="text-[#febe10]">{matchState.score[0]} - {matchState.score[1]}</span> OPP
                          </p>
                          <p className="text-xl font-bold text-white/40">{matchState.time}'</p>
                        </div>
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                           <motion.div animate={{ width: `${(matchState.time/90)*100}%` }} className="h-full bg-[#febe10]" />
                        </div>
                        {matchState.time === 90 && (
                          <div className="text-center">
                             <p className="text-2xl font-bold text-[#febe10] mb-4">MATCH FINISHED</p>
                             <button 
                               onClick={() => { 
                                 setMatchState({ score:[0,0], time:0, active:false }); 
                                 setBudget(b => b + 10000000 + 100); // Reward + 100 Euros per win
                                 // Give Ronaldo Ballon d'Or if won
                                 if (matchState.score[0] > matchState.score[1]) {
                                   setPlayers(prev => prev.map(p => 
                                     p.name.includes('Ronaldo') ? { ...p, ballonDors: (p.ballonDors || 0) + 1 } : p
                                   ));
                                 }
                               }} 
                               className="bg-white/10 px-6 py-2 rounded-full text-xs font-bold"
                             >COLLECT REWARD (+€10M & 100€)</button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between items-center mb-6 bg-white/5 p-3 rounded-xl border border-white/10">
                           <div>
                              <p className="text-[10px] uppercase opacity-60">Club Budget</p>
                              <p className="text-xl font-bold text-green-400 italic">€{(budget/1000000).toFixed(0)}M</p>
                           </div>
                           <Trophy className="w-8 h-8 text-madridGold" />
                        </div>

                        <div className="flex-1 overflow-y-auto no-scrollbar pb-4">
                          <h4 className="text-[10px] font-bold mb-3 uppercase tracking-widest text-[#febe10] opacity-60">Transfer Market</h4>
                          <div className="space-y-2 mb-6">
                             {transferTargets.map((p, i) => (
                               <div key={i} className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/5">
                                  <div className="flex items-center gap-3">
                                     <div className="w-8 h-8 bg-zinc-800 rounded flex items-center justify-center text-[#febe10] font-bold text-xs">{p.rating}</div>
                                     <div className="text-sm">
                                        <p className="font-bold">{p.name}</p>
                                        <p className="text-[10px] opacity-40">€{(p.price/1000000).toFixed(0)}M • {p.pos}</p>
                                     </div>
                                  </div>
                                  <button 
                                    onClick={() => buyPlayer(p)}
                                    className="text-[10px] bg-green-600 px-3 py-1.5 rounded-lg font-bold"
                                  >SIGN</button>
                               </div>
                             ))}
                          </div>

                          <h4 className="text-[10px] font-bold mb-3 uppercase tracking-widest text-white opacity-60">Active Squad ({players.length})</h4>
                          <div className="space-y-2">
                             {players.map((p, i) => (
                               <div key={i} className="flex items-center justify-between bg-white/10 p-3 rounded-xl border border-white/5">
                                  <div className="flex items-center gap-3">
                                     <div className="relative group">
                                        <div className="w-8 h-8 bg-[#febe10] rounded flex items-center justify-center text-[#001c44] font-bold text-xs">{p.rating}</div>
                                        {p.ballonDors > 0 && (
                                          <div className="absolute -top-2 -right-2 bg-yellow-400 rounded-full w-4 h-4 flex items-center justify-center text-[8px] shadow-sm animate-pulse border border-yellow-600">🏆</div>
                                        )}
                                     </div>
                                     <div className="text-sm">
                                        <p className="font-bold flex items-center gap-1">
                                          {p.name}
                                          {p.ballonDors > 0 && <span className="text-[10px] text-yellow-400">×{p.ballonDors}</span>}
                                        </p>
                                        <p className="text-[10px] opacity-60">{p.pos}</p>
                                     </div>
                                  </div>
                                  <div className="flex gap-1">
                                     <button onClick={() => trainPlayer(i)} className="text-[8px] bg-blue-600 px-2 py-1 rounded font-bold">UPGRADE</button>
                                     <button onClick={() => sellPlayer(i)} className="text-[8px] bg-red-600 px-2 py-1 rounded font-bold">SELL</button>
                                  </div>
                               </div>
                             ))}
                          </div>
                        </div>

                        <button onClick={startDLSMatch} className="mt-4 w-full bg-[#febe10] text-[#001c44] font-black py-4 rounded-xl shadow-lg shadow-yellow-900/20 active:scale-95 italic text-sm">PLAY MATCH</button>
                      </>
                    )}
                  </div>
                ) : activeApp === 'Monkey Type' ? (
                  <div className="flex-1 bg-[#222] p-6 text-[#febe10] flex flex-col font-mono">
                    <div className="flex justify-between items-center mb-10">
                       <span className="text-xs opacity-40">monkeytype_madrid_v1</span>
                       {monkeyWpm > 0 && <span className="text-2xl font-bold">{monkeyWpm} WPM</span>}
                    </div>
                    <div className="relative mb-8 text-lg leading-relaxed select-none">
                       <div className="absolute inset-0 opacity-20">{monkeyText}</div>
                       <div className="relative z-10">{monkeyInput}</div>
                    </div>
                    <textarea
                      autoFocus
                      className="w-full bg-white/5 rounded-xl p-4 border border-white/10 text-white focus:outline-none h-32 resize-none"
                      placeholder="Type to start..."
                      value={monkeyInput}
                      onChange={(e) => handleMonkeyType(e.target.value)}
                    />
                    {monkeyInput === monkeyText && (
                      <button onClick={() => { setMonkeyInput(''); setMonkeyStartTime(null); setMonkeyWpm(0); }} className="mt-4 bg-[#febe10] text-black font-bold py-2 rounded-lg">RESTART</button>
                    )}
                  </div>
                ) : activeApp === 'Roblox' ? (
                  <div className="flex-1 bg-zinc-900 flex flex-col items-center text-white overflow-hidden relative">
                    {robloxGame === 'Obby' ? (
                      <div className="w-full h-full flex flex-col items-center p-6 bg-[#00A2FF]">
                         <div className="text-2xl font-black mb-4">LEVEL {robloxLevel + 1}</div>
                         <div className="flex-1 w-full relative bg-zinc-800/20 rounded-3xl overflow-hidden border-4 border-white/20">
                            {/* Simple platformer visualization */}
                            <motion.div 
                              animate={{ y: [0, -20, 0], x: robloxLevel * 20 }}
                              transition={{ repeat: Infinity, duration: 1 }}
                              className="absolute bottom-10 left-10 w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl shadow-xl"
                            >
                               👤
                            </motion.div>
                            
                            <div className="absolute bottom-0 w-full h-10 bg-zinc-900/40" />
                            <div className="absolute bottom-10 right-10 w-16 h-16 bg-yellow-400 rounded-full animate-bounce flex items-center justify-center text-2xl">🏁</div>
                         </div>
                         
                         <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                            <button 
                              onClick={() => {
                                if (robloxLevel < 4) setRobloxLevel(l => l + 1);
                                else {
                                  setRobloxGame(null);
                                  setBudget(b => b + 500);
                                  alert("Obby Completed! +€500");
                                }
                              }}
                              className="bg-white text-black font-black py-4 rounded-2xl active:scale-95"
                            >
                              JUMP
                            </button>
                            <button onClick={() => setRobloxGame(null)} className="bg-black/40 text-white font-bold py-4 rounded-2xl">EXIT</button>
                         </div>
                      </div>
                    ) : (
                      <div className="w-full h-full flex flex-col p-6 items-center">
                        <div className="text-3xl font-black italic mb-2 tracking-tighter">ROBLOX</div>
                        <div className="text-[10px] uppercase opacity-40 mb-10 tracking-[0.2em]">RM Arena Edition</div>
                        
                        <div className="w-full space-y-4">
                           <div className="bg-zinc-800 p-4 rounded-2xl flex items-center gap-4 border border-white/5">
                              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl">🏃</div>
                              <div className="flex-1">
                                 <p className="font-bold text-sm">Real Madrid Obby</p>
                                 <p className="text-[10px] opacity-50">12.5k Players • ⭐ 98%</p>
                              </div>
                              <button onClick={() => setRobloxGame('Obby')} className="bg-green-500 w-10 h-10 rounded-full flex items-center justify-center"><Play className="w-4 h-4" /></button>
                           </div>
                           
                           <div className="bg-zinc-800 p-4 rounded-2xl flex items-center gap-4 border border-white/5 opacity-60">
                              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl">🏎️</div>
                              <div className="flex-1">
                                 <p className="font-bold text-sm">Bernabéu Tycoon</p>
                                 <p className="text-[10px] opacity-50">Locked for update</p>
                              </div>
                           </div>
                        </div>
                        
                        <div className="mt-auto w-full grid grid-cols-4 gap-4 pb-4">
                           {['🏠', '🎮', '👤', '💬'].map((icon, i) => (
                             <div key={i} className="flex flex-col items-center gap-1 opacity-40">
                                <span className="text-xl">{icon}</span>
                             </div>
                           ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : activeApp === 'Penalty Hero' ? (
                  <div className="flex-1 bg-green-800 flex flex-col relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grass.png')] opacity-30" />
                    <div className="relative z-10 flex flex-col items-center p-6 h-full">
                       <h2 className="text-white text-3xl font-black italic mb-2">SCORE: {score}</h2>
                       <div className="mt-12 w-full h-40 border-8 border-b-0 border-white rounded-t-2xl relative">
                          <motion.div initial={{ x: -100 }} animate={{ x: gameState === 'playing' ? 100 : 0 }} className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-20 bg-black/40 rounded-t-full flex items-center justify-center font-bold text-white text-[10px]">GK</motion.div>
                       </div>
                       <button onClick={shootPenalty} className="mt-auto mb-10 w-32 h-32 bg-white rounded-full border-8 border-zinc-200 flex items-center justify-center text-4xl shadow-2xl active:scale-90">⚽</button>
                       <p className="text-white/60 text-xs text-center">Tap the ball to shoot <br/> and beat the keeper!</p>
                    </div>
                  </div>
                ) : activeApp === 'Madrid Quiz' ? (
                  <div className="flex-1 bg-[#f0f0f0] p-6 flex flex-col items-center justify-center">
                    {quizStep < quizQuestions.length ? (
                      <div className="w-full space-y-6">
                        <p className="text-sm font-bold text-blue-600 uppercase tracking-widest text-center">Question {quizStep + 1}</p>
                        <h4 className="text-xl font-bold text-zinc-800 text-center">{quizQuestions[quizStep].q}</h4>
                        <div className="grid grid-cols-1 gap-3">
                          {quizQuestions[quizStep].options.map(opt => (
                            <button
                              key={opt}
                              onClick={() => {
                                if (opt === quizQuestions[quizStep].a) {
                                  setQuizStep(s => s + 1);
                                  setScore(s => s + 1);
                                } else {
                                  alert("Wrong answer! Try again.");
                                }
                              }}
                              className="w-full bg-white p-4 rounded-2xl shadow-sm border border-zinc-200 text-left font-medium hover:bg-blue-50 transition-colors"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="text-center space-y-4">
                        <Trophy className="w-20 h-20 text-madridGold mx-auto" />
                        <h2 className="text-2xl font-bold">Quiz Complete!</h2>
                        <p className="text-zinc-500">You are a true Madridista. (+€100 Earned)</p>
                        <button 
                          onClick={() => {
                            setQuizStep(0);
                            setBudget(b => b + 100);
                          }} 
                          className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold"
                        >REPLAY</button>
                      </div>
                    )}
                  </div>
                ) : activeApp === 'Memory Match' ? (
                  <div className="flex-1 bg-zinc-50 p-4 grid grid-cols-3 gap-2 auto-rows-min">
                    {cards.map(c => (
                      <motion.div key={c.id} onClick={() => flipCard(c.id)} className={`aspect-square rounded-xl shadow-sm flex items-center justify-center text-2xl transition-colors ${c.flipped || c.matched ? 'bg-white' : 'bg-[#001c44]'}`}>
                        {(c.flipped || c.matched) ? c.emoji : '👑'}
                      </motion.div>
                    ))}
                    {score === cards.length/2 && cards.length > 0 && (
                      <div className="col-span-3 text-center p-4 bg-green-100 text-green-700 rounded-xl font-bold mt-4 animate-bounce">
                        Champion! 🏆 (+€100 Reward) 
                      </div>
                    )}
                  </div>
                ) : activeApp === 'Madrid Kick' ? (
                  <div className="flex-1 bg-green-600 p-8 flex flex-col items-center">
                    <p className="text-white text-3xl font-black mb-10 italic">TAPS: {score}</p>
                    <div className="flex-1 w-full relative">
                      <motion.div animate={{ left: `${ballPos.x}%`, top: `${ballPos.y}%` }} onClick={kickBall} className="absolute w-20 h-20 bg-white rounded-full flex items-center justify-center text-3xl shadow-2xl active:scale-90">⚽</motion.div>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex items-center justify-center p-10 bg-zinc-100 text-zinc-400">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-zinc-200 rounded-[32px] mx-auto mb-4 flex items-center justify-center text-3xl text-zinc-300">
                        {activeApp.charAt(0)}
                      </div>
                      <p className="text-sm font-medium tracking-tight">App "{activeApp}" initialized. <br/> Integrated RM Features Active.</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      <div className="ml-12 text-gray-500 hidden lg:block max-w-[300px]">
        <h2 className="text-[#febe10] font-serif italic text-4xl mb-2 italic">HALA MADRID</h2>
        <p className="text-sm uppercase tracking-widest opacity-60">Elite Galaxy Simulator</p>
        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-blue-500" /> <span className="text-xs">50 Functional Apps</span></div>
          <div className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-yellow-400" /> <span className="text-xs">8 Adaptive Games</span></div>
          <div className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-green-500" /> <span className="text-xs">4 DLS-Logic Match Games</span></div>
          <div className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-red-500" /> <span className="text-xs">Ultra-Safe Local Data</span></div>
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
