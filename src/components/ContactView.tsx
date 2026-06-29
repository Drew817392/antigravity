import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Send, Github, Linkedin, Twitter, CheckCircle2, Sparkles } from 'lucide-react';

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate API delivery delay
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      
      // Reset form fields
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full py-8"
      id="contact-view"
    >
      {/* Dynamic ambient mouse glows can be simulated with absolute containers */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-primary-container/5 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8 select-none">
        
        {/* Left Column: Direct contact & Connect */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
            <h1 className="font-display text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight leading-none uppercase">
              ¿Tienes un proyecto en mente?
            </h1>
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-md leading-relaxed">
              Estoy disponible para consultorías de arquitectura, revisiones de seguridad y colaboraciones técnicas en proyectos innovadores de alta escala.
            </p>
          </div>

          {/* Core Info list */}
          <div className="space-y-6 pt-6">
            <div className="flex items-center gap-4 text-on-surface hover:text-primary-container transition-colors duration-300">
              <span className="w-11 h-11 rounded-lg bg-surface-container border border-outline-variant/30 flex items-center justify-center text-primary-container">
                <Mail className="w-5 h-5" />
              </span>
              <span className="font-body-md text-sm md:text-base font-medium">contact@catalinaguerrero.dev</span>
            </div>

            <div className="flex items-center gap-4 text-on-surface hover:text-primary-container transition-colors duration-300">
              <span className="w-11 h-11 rounded-lg bg-surface-container border border-outline-variant/30 flex items-center justify-center text-primary-container">
                <MapPin className="w-5 h-5" />
              </span>
              <span className="font-body-md text-sm md:text-base font-medium">Madrid, Spain &amp; Remote Worldwide</span>
            </div>
          </div>

          {/* Social connect buttons */}
          <div className="pt-8">
            <h3 className="font-label-md text-xs text-outline tracking-widest uppercase mb-6 font-bold">
              Connect / Networks
            </h3>
            <div className="flex gap-4">
              <a 
                href="#" 
                onClick={(e) => e.preventDefault()}
                className="w-12 h-12 flex items-center justify-center rounded-xl glass-card text-on-surface hover:text-primary-container hover:border-primary-container transition-all shadow-md cursor-pointer"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                onClick={(e) => e.preventDefault()}
                className="w-12 h-12 flex items-center justify-center rounded-xl glass-card text-on-surface hover:text-primary-container hover:border-primary-container transition-all shadow-md cursor-pointer"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                onClick={(e) => e.preventDefault()}
                className="w-12 h-12 flex items-center justify-center rounded-xl glass-card text-on-surface hover:text-primary-container hover:border-primary-container transition-all shadow-md cursor-pointer"
                title="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="glass-card p-6 md:p-10 rounded-xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-primary-container/40 to-transparent"></div>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label className="font-label-md text-xs font-bold uppercase tracking-wider text-on-surface-variant" htmlFor="name">
                    Name
                  </label>
                  <input 
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface text-sm font-body-md focus:outline-none focus:ring-1 focus:ring-primary-container focus:border-primary-container transition-all input-glow"
                    id="name" 
                    placeholder="John Doe" 
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="font-label-md text-xs font-bold uppercase tracking-wider text-on-surface-variant" htmlFor="email">
                    Email
                  </label>
                  <input 
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface text-sm font-body-md focus:outline-none focus:ring-1 focus:ring-primary-container focus:border-primary-container transition-all input-glow"
                    id="email" 
                    placeholder="john@example.com" 
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label className="font-label-md text-xs font-bold uppercase tracking-wider text-on-surface-variant" htmlFor="subject">
                  Subject
                </label>
                <input 
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface text-sm font-body-md focus:outline-none focus:ring-1 focus:ring-primary-container focus:border-primary-container transition-all input-glow"
                  id="subject" 
                  placeholder="Project Inquiry" 
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="font-label-md text-xs font-bold uppercase tracking-wider text-on-surface-variant" htmlFor="message">
                  Message
                </label>
                <textarea 
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface text-sm font-body-md focus:outline-none focus:ring-1 focus:ring-primary-container focus:border-primary-container transition-all input-glow resize-none"
                  id="message" 
                  placeholder="Tell me about your project..." 
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>

              {/* Submit Button */}
              <button 
                disabled={submitting}
                className="w-full bg-primary-container text-on-primary-container hover:text-on-primary font-display text-sm font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,240,255,0.45)] transition-all active:scale-95 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed group cursor-pointer"
                type="submit"
              >
                <span>{submitting ? 'SENDING TELEMETRY...' : 'SEND MESSAGE'}</span>
                <Send className={`w-4 h-4 transition-transform ${submitting ? 'animate-pulse' : 'group-hover:translate-x-1'}`} />
              </button>
            </form>
          </div>
        </div>

      </div>

      {/* Message Success Dialog overlay */}
      <AnimatePresence>
        {success && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSuccess(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-surface-container-high border border-outline-variant/40 rounded-xl p-8 max-w-md w-full relative overflow-hidden text-center shadow-2xl"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary-fixed via-secondary to-transparent"></div>
              
              <div className="w-16 h-16 rounded-full bg-secondary/15 border border-secondary/30 flex items-center justify-center text-secondary mx-auto mb-6 shadow-[0_0_15px_rgba(78,222,163,0.1)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h3 className="font-display text-2xl font-extrabold text-on-surface mb-2">
                ¡Mensaje Recibido!
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                Gracias por ponerte en contacto. Tu mensaje de consulta ha sido simulado y despachado con éxito. Catalina se pondrá en contacto pronto.
              </p>

              <button 
                onClick={() => setSuccess(false)}
                className="w-full bg-secondary text-on-secondary font-label-md text-xs font-bold py-3.5 rounded-lg active:scale-95 transition-all shadow-md hover:shadow-secondary/20 cursor-pointer"
              >
                Entendido
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
