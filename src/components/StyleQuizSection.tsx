import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  RefreshCw, 
  Briefcase, 
  GlassWater, 
  HeartHandshake, 
  SunMedium, 
  Compass, 
  Gem, 
  Flame, 
  Smile,
  Shield,
  Layers
} from 'lucide-react';
import { QuizPreferences, Occasion, StyleCategory, BodyFit, ColorPalette } from '../types';

interface StyleQuizSectionProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitQuiz: (prefs: QuizPreferences) => void;
  isLoading: boolean;
}

export const StyleQuizSection: React.FC<StyleQuizSectionProps> = ({
  isOpen,
  onClose,
  onSubmitQuiz,
  isLoading
}) => {
  const [step, setStep] = useState<number>(1);

  const [occasion, setOccasion] = useState<Occasion>('rooftop-cocktail');
  const [styleCategory, setStyleCategory] = useState<StyleCategory>('quiet-luxury');
  const [bodyFit, setBodyFit] = useState<BodyFit>('athletic');
  const [colorPreference, setColorPreference] = useState<ColorPalette>('earth-tones');
  const [budgetTier, setBudgetTier] = useState<'entry' | 'mid-range' | 'luxury'>('mid-range');
  const [climate, setClimate] = useState<'warm' | 'mild' | 'chilly' | 'freezing'>('mild');
  const [additionalNotes, setAdditionalNotes] = useState<string>('');

  if (!isOpen) return null;

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      onSubmitQuiz({
        occasion,
        styleCategory,
        bodyFit,
        colorPreference,
        budgetTier,
        climate,
        additionalNotes
      });
    }
  };

  const occasionsList: { id: Occasion; label: string; desc: string; icon: any }[] = [
    { id: 'rooftop-cocktail', label: 'Rooftop & Cocktail', desc: 'Sleek, elevated evening wear', icon: GlassWater },
    { id: 'date-night', label: 'Date Night', desc: 'Tactile textures & magnetic fit', icon: HeartHandshake },
    { id: 'business-meeting', label: 'Executive Meeting', desc: 'Polished sharp tailoring', icon: Briefcase },
    { id: 'casual-weekend', label: 'Casual Weekend', desc: 'Effortless refined comfort', icon: Smile },
    { id: 'travel-vacation', label: 'Resort & Travel', desc: 'Breathable linen & lightweight layers', icon: SunMedium },
    { id: 'wedding-guest', label: 'Wedding Guest', desc: 'Distinguished tailored elegance', icon: Gem }
  ];

  const styleAesthetics: { id: StyleCategory; label: string; desc: string }[] = [
    { id: 'quiet-luxury', label: 'Quiet Luxury', desc: 'Unbranded, high-end Italian fabrics, muted tones' },
    { id: 'smart-casual', label: 'Smart Casual', desc: 'Unstructured blazers, chinos, leather loafers' },
    { id: 'minimalist', label: 'Monochrome Minimalist', desc: 'Architectural silhouettes, clean neutral palettes' },
    { id: 'streetwear', label: 'Elevated Streetwear', desc: 'Heavyweight tees, suede overshirts, luxury sneakers' },
    { id: 'resort-wear', label: 'Riviera Resort', desc: 'Norman linen, camp collars, relaxed drape' }
  ];

  const bodyFits: { id: BodyFit; label: string; desc: string }[] = [
    { id: 'athletic', label: 'Athletic / V-Taper', desc: 'Broader shoulders, tapered waist' },
    { id: 'slender', label: 'Slender / Lean', desc: 'Slim proportioned cuts with structural layering' },
    { id: 'broad', label: 'Broad / Solid Build', desc: 'Clean straight drape with comfortable chest width' },
    { id: 'classic', label: 'Classic Standard Fit', desc: 'Timeless traditional menswear proportions' }
  ];

  const colorPalettes: { id: ColorPalette; label: string; hexes: string[]; desc: string }[] = [
    { id: 'earth-tones', label: 'Earth Tones', hexes: ['#8C5A3A', '#555A48', '#C19A6B'], desc: 'Tobacco, Sage, Olive & Sand' },
    { id: 'warm-neutrals', label: 'Warm Neutrals', hexes: ['#D3C5B4', '#FAF8F5', '#3A3D40'], desc: 'Oatmeal, Cream & Charcoal' },
    { id: 'monochrome', label: 'Monochrome Black/White', hexes: ['#18181B', '#F4F4F6', '#27272A'], desc: 'Jet Black, Pure Chalk & Off-White' },
    { id: 'cool-grey-navy', label: 'Cool Navy & Slate', hexes: ['#1B263B', '#4A5568', '#CBD5E1'], desc: 'Midnight Navy, Slate & Ice Grey' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden text-zinc-100 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/60">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-xl text-zinc-100">
                AURA AI Style Profiler
              </h2>
              <span className="text-xs text-zinc-400 font-mono">
                Step {step} of 5 • Personalized Menswear Engine
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-zinc-800 h-1">
          <div 
            className="bg-gradient-to-r from-amber-500 to-amber-300 h-1 transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">

          {/* STEP 1: OCCASION */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-serif font-semibold text-zinc-100">
                  What is the primary occasion or setting?
                </h3>
                <p className="text-xs text-zinc-400">
                  Select where you plan to wear this outfit ensemble.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {occasionsList.map((occ) => {
                  const IconComp = occ.icon;
                  const isSelected = occasion === occ.id;
                  return (
                    <button
                      key={occ.id}
                      onClick={() => setOccasion(occ.id)}
                      className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3 ${
                        isSelected 
                          ? 'border-amber-500 bg-amber-500/10 text-zinc-100 shadow-md shadow-amber-500/10' 
                          : 'border-zinc-800 bg-zinc-950/40 hover:border-zinc-700 text-zinc-300'
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${isSelected ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-800 text-amber-400'}`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{occ.label}</div>
                        <div className="text-xs text-zinc-400 mt-0.5">{occ.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: AESTHETIC & STYLE CATEGORY */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-serif font-semibold text-zinc-100">
                  Choose your preferred sartorial aesthetic
                </h3>
                <p className="text-xs text-zinc-400">
                  What style vibe speaks to your personal identity?
                </p>
              </div>

              <div className="space-y-2.5">
                {styleAesthetics.map((st) => {
                  const isSelected = styleCategory === st.id;
                  return (
                    <button
                      key={st.id}
                      onClick={() => setStyleCategory(st.id)}
                      className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between ${
                        isSelected 
                          ? 'border-amber-500 bg-amber-500/10 text-zinc-100' 
                          : 'border-zinc-800 bg-zinc-950/40 hover:border-zinc-700 text-zinc-300'
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-sm">{st.label}</div>
                        <div className="text-xs text-zinc-400 mt-0.5">{st.desc}</div>
                      </div>
                      {isSelected && <Check className="w-5 h-5 text-amber-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: BODY FIT & SILHOUETTE */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-serif font-semibold text-zinc-100">
                  Select your body silhouette & drape preference
                </h3>
                <p className="text-xs text-zinc-400">
                  Ensures jacket shoulder measurements and trouser taper flatter your build.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {bodyFits.map((fit) => {
                  const isSelected = bodyFit === fit.id;
                  return (
                    <button
                      key={fit.id}
                      onClick={() => setBodyFit(fit.id)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        isSelected 
                          ? 'border-amber-500 bg-amber-500/10 text-zinc-100' 
                          : 'border-zinc-800 bg-zinc-950/40 hover:border-zinc-700 text-zinc-300'
                      }`}
                    >
                      <div className="font-semibold text-sm">{fit.label}</div>
                      <div className="text-xs text-zinc-400 mt-1">{fit.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: COLOR PALETTE & CLIMATE */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-lg font-serif font-semibold text-zinc-100">
                  Color Harmony Preference
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {colorPalettes.map((cp) => {
                    const isSelected = colorPreference === cp.id;
                    return (
                      <button
                        key={cp.id}
                        onClick={() => setColorPreference(cp.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all space-y-2 ${
                          isSelected 
                            ? 'border-amber-500 bg-amber-500/10 text-zinc-100' 
                            : 'border-zinc-800 bg-zinc-950/40 hover:border-zinc-700 text-zinc-300'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          {cp.hexes.map((hex, i) => (
                            <span 
                              key={i} 
                              className="w-4 h-4 rounded-full border border-zinc-700 shadow-sm"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        <div>
                          <div className="font-semibold text-xs">{cp.label}</div>
                          <div className="text-[11px] text-zinc-400">{cp.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-zinc-400 block">
                  Current Weather / Climate
                </label>
                <div className="grid grid-cols-4 gap-2 text-xs">
                  {[
                    { id: 'warm', label: 'Warm (75°F+)' },
                    { id: 'mild', label: 'Mild (60-74°F)' },
                    { id: 'chilly', label: 'Chilly (45-59°F)' },
                    { id: 'freezing', label: 'Cold (<45°F)' }
                  ].map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setClimate(c.id as any)}
                      className={`py-2 px-2 rounded-lg border text-center transition-colors ${
                        climate === c.id 
                          ? 'border-amber-500 bg-amber-500/20 text-amber-300 font-bold' 
                          : 'border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-zinc-100'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: BUDGET & SPECIAL NOTES */}
          {step === 5 && (
            <div className="space-y-5">
              <div className="space-y-3">
                <h3 className="text-lg font-serif font-semibold text-zinc-100">
                  Budget Level & Custom Styling Notes
                </h3>
                
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-zinc-400 block">
                    Investment Tier per Outfit
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'entry', label: 'Essential', price: '$400 - $700' },
                      { id: 'mid-range', label: 'Curated', price: '$700 - $1,400' },
                      { id: 'luxury', label: 'Luxury Tailored', price: '$1,400+' }
                    ].map((b) => (
                      <button
                        key={b.id}
                        onClick={() => setBudgetTier(b.id as any)}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          budgetTier === b.id 
                            ? 'border-amber-500 bg-amber-500/20 text-amber-300 font-bold' 
                            : 'border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-zinc-100'
                        }`}
                      >
                        <div className="text-xs font-bold">{b.label}</div>
                        <div className="text-[10px] text-zinc-400 mt-1">{b.price}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-zinc-400 block">
                  Any specific details for AURA AI? (Optional)
                </label>
                <textarea
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="e.g. I prefer brown leather shoes over sneakers, need a light breathable jacket for an outdoor sunset wine event..."
                  className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs placeholder-zinc-500 focus:outline-none focus:border-amber-500 h-24 resize-none"
                />
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-zinc-800 bg-zinc-950/80 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 hover:text-zinc-100 hover:bg-zinc-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={handleNext}
            disabled={isLoading}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Analyzing Sartorial Match...
              </>
            ) : step < 5 ? (
              <>
                Next Step
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                Generate AI Recommendations
                <Sparkles className="w-4 h-4 fill-zinc-950" />
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
