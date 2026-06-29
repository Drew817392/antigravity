import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Key, LogIn, AlertCircle, Sparkles, HelpCircle } from 'lucide-react';

interface SecureGateProps {
  onUnlock: () => void;
}

export default function SecureGate({ onUnlock }: SecureGateProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Accept "catalina", "prompt", "cyber", or "admin" as valid passphrases (case insensitive)
    const normalized = password.trim().toLowerCase();
    if (normalized === 'catalina' || normalized === 'prompt' || normalized === 'cyber' || normalized === 'admin') {
      onUnlock();
    } else {
      setError(true);
      // reset error after 3 seconds
      setTimeout(() => setError(false), 3000);
    }
  };

  const handleQuickBypass = (word: string) => {
    setPassword(word);
    setError(false);
    // instant transition with a tiny delay so they can see the typed word
    setTimeout(() => {
      onUnlock();
    }, 250);
  };

  return (
    <div id="secure-gate-container" className="relative bg-background text-on-background min-h-screen flex flex-col justify-center items-center overflow-hidden font-sans">
      {/* Background Glow Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-primary-container/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-secondary/5 blur-[100px] rounded-full"></div>
      </div>

      {/* Main Content Container */}
      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md px-5 md:px-0"
      >
        {/* Branding Header */}
        <header className="text-center mb-12">
          <h1 className="font-display text-3xl md:text-4xl text-primary-fixed-dim tracking-widest mb-3 uppercase font-bold text-glow">
            Catalina Guerrero Prompto
          </h1>
          <div className="flex items-center justify-center gap-2 text-on-surface-variant">
            <Lock className="w-5 h-5 text-primary-container animate-pulse" />
            <span className="font-label-md text-sm uppercase tracking-[0.2em] opacity-80">
              Secure Access Gate
            </span>
          </div>
        </header>

        {/* Access Form Card */}
        <div className="bg-surface-container/40 backdrop-blur-xl border border-outline-variant/30 rounded-xl p-8 shadow-2xl relative overflow-hidden">
          {/* Subtle top border glow */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary-container/50 to-transparent"></div>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            <div className="relative group">
              <label 
                htmlFor="secret-word"
                className={`font-label-md text-sm absolute left-3 bg-surface-container/95 px-1 transition-all pointer-events-none ${
                  isFocused || password 
                    ? '-top-2.5 text-primary-container font-semibold scale-90' 
                    : 'top-4 text-on-surface-variant/70'
                }`}
              >
                Palabra Secreta
              </label>
              
              <div className="relative flex items-center">
                <Key className={`absolute left-4 w-5 h-5 transition-colors ${isFocused ? 'text-primary-container' : 'text-on-surface-variant/50'}`} />
                <input 
                  id="secret-word"
                  name="secret-word"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  className="w-full bg-surface-dim/50 border border-outline-variant/50 rounded-lg py-4 pl-12 pr-4 text-on-surface font-code text-sm focus:outline-none focus:ring-1 focus:ring-primary-container focus:border-primary-container input-glow transition-all duration-300"
                  placeholder={isFocused ? 'Ingrese su palabra secreta' : ''}
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2 text-error text-xs font-medium bg-error/10 border border-error/20 p-3 rounded-lg"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Palabra secreta incorrecta. Intente de nuevo o use la pista.</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              type="submit"
              className="w-full bg-primary-container text-on-primary font-label-md font-bold py-4 rounded-lg flex items-center justify-center gap-2 glow-effect transition-all duration-300 transform active:scale-95 cursor-pointer shadow-lg hover:shadow-primary-container/20"
            >
              <LogIn className="w-5 h-5" />
              Verificar Acceso
            </button>
          </form>

          {/* Prompt/Cyber helper card */}
          <div className="mt-8 pt-6 border-t border-outline-variant/20 flex flex-col gap-2">
            <button 
              type="button"
              onClick={() => setShowHint(!showHint)}
              className="flex items-center gap-2 text-xs text-primary-fixed-dim/70 hover:text-primary-container transition-colors self-start font-medium cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              <span>¿No conoces la palabra secreta? Ver pista</span>
            </button>
            
            <AnimatePresence>
              {showHint && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-surface-container-high/60 border border-outline-variant/30 rounded-lg p-3 text-xs text-on-surface-variant/90 flex flex-col gap-2 mt-2">
                    <p>
                      Para simular la autorización y continuar con la revisión del portafolio, puedes ingresar la palabra clave <strong>catalina</strong>, <strong>prompt</strong>, o <strong>cyber</strong>.
                    </p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      <button 
                        type="button"
                        onClick={() => handleQuickBypass('catalina')}
                        className="bg-primary-container/15 hover:bg-primary-container/30 border border-primary-container/40 text-primary-fixed-dim px-3 py-1 rounded text-2xs font-semibold cursor-pointer transition-colors flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3 text-primary-container" />
                        Usar "catalina" y Entrar
                      </button>
                      <button 
                        type="button"
                        onClick={() => handleQuickBypass('prompt')}
                        className="bg-secondary/15 hover:bg-secondary/30 border border-secondary/40 text-secondary px-3 py-1 rounded text-2xs font-semibold cursor-pointer transition-colors flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3 text-secondary" />
                        Usar "prompt" y Entrar
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer Note */}
        <footer className="mt-8 text-center text-on-surface-variant/50 font-code text-xs opacity-60">
          <p>Access restricted to authorized personnel only.</p>
        </footer>
      </motion.main>
    </div>
  );
}
