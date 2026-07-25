import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, MessageCircle, X, Coffee, Music, Compass } from 'lucide-react';
import { AttachmentRadarInfographic } from './InfographicVisualizers';
import AnimatedHighlightTag from './AnimatedHighlightTag';

export default function MatchModal({ matchedProfile, userProfile, onClose, onStartChat }) {
  useEffect(() => {
    if (matchedProfile) {
      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  }, [matchedProfile]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && matchedProfile) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [matchedProfile, onClose]);

  if (!matchedProfile) return null;

  const icebreakers = [
    { icon: Coffee, text: `Hey ${matchedProfile.name}! Coffee or matcha for our first date? ☕` },
    { icon: Music, text: `I saw you like ${matchedProfile.interests?.[0] || 'music'}! What's on your playlist? 🎶` },
    { icon: Compass, text: `Loved your answer to '${matchedProfile.prompts?.[0]?.question || 'Together we could'}'!` }
  ];

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="match-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-fadeIn text-left"
    >
      <div className="relative w-full max-w-3xl rounded-[40px] overflow-hidden border border-slate-100 bg-white text-slate-900 shadow-2xl p-6 sm:p-10 space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close match dialog"
          className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-all active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E74F9C]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-8 relative z-10">
          
          {/* Left Column: Hero Vector Artwork */}
          <div className="w-56 sm:w-72 h-56 sm:h-72 flex-shrink-0">
            <img
              src="/illustrations/funny_couple_jump.png"
              alt="Joyful Couple Celebration Match Illustration"
              className="w-full h-full object-contain filter drop-shadow-md select-none transform hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Right Column: Match Info */}
          <div className="space-y-4 flex-1 text-left">
            <AnimatedHighlightTag text="IT'S A SOUL MATCH!" icon={<Sparkles className="w-4 h-4" aria-hidden="true" />} accent="rose" />

            <h2 id="match-modal-title" className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              You & {matchedProfile.name} <br />
              <span className="font-serif italic font-normal text-[#c01868]">Connected!</span>
            </h2>
            
            <p className="text-slate-800 text-base font-semibold leading-relaxed">
              Your psychological compatibility match is <span className="text-[#c01868] font-extrabold text-xl">{matchedProfile.compatibilityScore || 95}%</span>.
            </p>
          </div>

        </div>

        {/* Overlapping Dual Avatars */}
        <div className="flex items-center justify-center relative z-10 my-4">
          <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-[#E74F9C] shadow-2xl overflow-hidden -mr-4 transform -rotate-6">
            <img
              src={userProfile?.photos?.[0] || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"}
              alt="Your profile picture"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-30 w-11 h-11 rounded-full bg-[#E74F9C] border-2 border-white flex items-center justify-center text-white shadow-xl animate-bounce">
            <Heart className="w-5 h-5 fill-white" aria-hidden="true" />
          </div>

          <div className="relative z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-[#0d9488] shadow-2xl overflow-hidden -ml-4 transform rotate-6">
            <img
              src={matchedProfile.photos[0]}
              alt={`${matchedProfile.name}'s profile picture`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* CONCEPTUAL INFOGRAPHIC COMPATIBILITY GAUGE */}
        <AttachmentRadarInfographic score={matchedProfile.compatibilityScore || 95} />

        {/* Icebreaker Prompts */}
        <div className="space-y-2 relative z-10">
          <p className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Send Instant Icebreaker:</p>
          <div className="space-y-2">
            {icebreakers.map((item, idx) => (
              <button
                key={idx}
                onClick={() => onStartChat(matchedProfile, item.text)}
                aria-label={`Send icebreaker message: ${item.text}`}
                className="w-full flex items-center gap-3 p-3.5 rounded-2xl bg-slate-900 hover:bg-[#c01868] text-xs sm:text-sm text-white font-extrabold transition-all duration-200 group text-left shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E74F9C]"
              >
                <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-white group-hover:scale-110 transition-transform flex-shrink-0">
                  <item.icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="flex-1 line-clamp-1">{item.text}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2 relative z-10">
          <button
            onClick={() => onStartChat(matchedProfile)}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#E74F9C] to-purple-600 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-[#E74F9C]/30 hover:scale-105 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E74F9C]"
          >
            <MessageCircle className="w-4.5 h-4.5" aria-hidden="true" />
            <span>Open Direct Chat</span>
          </button>

          <button
            onClick={onClose}
            className="py-3.5 px-6 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 hover:text-slate-950 font-extrabold text-xs sm:text-sm transition-all active:scale-95 border border-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            Keep Exploring
          </button>
        </div>

      </div>
    </div>
  );
}
