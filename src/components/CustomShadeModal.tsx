import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pipette, X } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import {
  ISO_COLLECTION,
  ISO_CUSTOM_SWATCHES,
  formatINR,
  normalizeHex,
} from '@/data/collection';
import { useCart } from '@/hooks/useCart';
import { LiveLipstickPreview } from './LiveLipstickPreview';

/**
 * Bespoke Custom Shade Studio Modal for 05. THE CUSTOM EDIT (₹3,599).
 * Combines 12 curated swatches, a native colour picker, optional custom naming,
 * and a live photorealistic ISO lipstick bullet preview.
 */
export function CustomShadeModal() {
  const { isCustomModalOpen, closeCustomModal, addCustomItem } = useCart();

  const [selectedHex, setSelectedHex] = useState<string>(
    ISO_COLLECTION.customEdit.defaultHex,
  );
  const [selectedSwatchName, setSelectedSwatchName] = useState<string>('Cherry Wine');
  const [customName, setCustomName] = useState<string>('');

  // Lock body scroll & close on Escape while modal is open
  useEffect(() => {
    if (!isCustomModalOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCustomModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCustomModalOpen, closeCustomModal]);

  const handleSelectSwatch = (name: string, hex: string) => {
    const normalized = normalizeHex(hex) ?? ISO_COLLECTION.customEdit.defaultHex;
    setSelectedHex(normalized);
    setSelectedSwatchName(name);
    setCustomName('');
  };

  const handlePickerChange = (rawHex: string) => {
    const normalized = normalizeHex(rawHex);
    if (!normalized) {
      return;
    }
    setSelectedHex(normalized);
    const matched = ISO_CUSTOM_SWATCHES.find(
      (sw) => sw.hex.toUpperCase() === normalized,
    );
    setSelectedSwatchName(matched ? matched.name : 'Custom Shade');
  };

  const resolvedShadeName = customName.trim() || selectedSwatchName;

  const handleAddCustom = () => {
    addCustomItem(selectedHex, resolvedShadeName, true);
  };

  return (
    <AnimatePresence>
      {isCustomModalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-0 sm:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="custom-shade-title"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={closeCustomModal}
            aria-hidden="true"
            className="absolute inset-0 bg-[#14050A]/75 backdrop-blur-[3px]"
          />

          {/* Modal container */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.985 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="relative z-10 flex max-h-[100svh] w-full max-w-[1040px] flex-col overflow-y-auto border border-iso-gold/30 bg-iso-ivory text-iso-burgundy sm:max-h-[92svh] lg:grid lg:grid-cols-12 lg:overflow-hidden"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeCustomModal}
              aria-label="Close custom shade studio"
              className="absolute top-4 right-4 z-30 inline-flex h-10 w-10 items-center justify-center border border-iso-ivory/25 bg-iso-burgundy/80 text-iso-ivory transition-colors duration-300 hover:border-iso-gold hover:text-iso-gold lg:border-iso-burgundy/15 lg:bg-transparent lg:text-iso-burgundy lg:hover:border-iso-gold lg:hover:text-iso-wine"
            >
              <X className="h-4 w-4" strokeWidth={1.35} />
            </button>

            {/* Left Stage: Live Photorealistic Lipstick Bullet Preview */}
            <div className="relative flex flex-col items-center justify-center bg-iso-burgundy px-8 pt-14 pb-10 text-iso-ivory sm:pt-16 sm:pb-12 lg:col-span-5 lg:min-h-[640px] lg:px-10 lg:py-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(116,45,66,0.52)_0%,rgba(44,16,27,0)_68%)]"
              />

              <span className="relative z-10 mb-6 font-sans text-[0.625rem] tracking-[0.3em] text-iso-gold/90 uppercase">
                Live Bullet Preview
              </span>

              <div className="relative z-10 w-[132px] sm:w-[152px] lg:w-[172px]">
                <LiveLipstickPreview
                  hex={selectedHex}
                  alt={`ISO The Custom Edit lipstick preview in ${resolvedShadeName} (${selectedHex})`}
                />
              </div>

              {/* Active Shade Readout under preview */}
              <div className="relative z-10 mt-8 flex flex-col items-center text-center">
                <span className="font-display text-2xl font-light italic text-iso-ivory sm:text-[1.75rem]">
                  {resolvedShadeName}
                </span>
                <div className="mt-2.5 flex items-center gap-2.5 font-sans text-[0.6875rem] tracking-[0.22em] text-iso-ivory/75 uppercase">
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 border border-iso-ivory/35"
                    style={{ backgroundColor: selectedHex }}
                  />
                  <span className="font-mono">{selectedHex}</span>
                </div>
              </div>
            </div>

            {/* Right Controls: Curated Swatches + Native Picker + Add to Bag */}
            <div className="flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-10 lg:col-span-7 lg:overflow-y-auto lg:px-11 lg:py-11">
              <div>
                <div className="mb-3 flex items-center gap-3 font-sans text-[0.625rem] font-medium tracking-[0.28em] text-iso-wine uppercase">
                  <span aria-hidden="true" className="h-px w-6 bg-iso-gold" />
                  <span>NO. {ISO_COLLECTION.customEdit.index}</span>
                  <span aria-hidden="true" className="text-iso-burgundy/30">
                    /
                  </span>
                  <span>{formatINR(ISO_COLLECTION.customEdit.price)}</span>
                </div>

                <h2
                  id="custom-shade-title"
                  className="font-display text-3xl font-light leading-[1.08] text-iso-burgundy sm:text-4xl"
                >
                  Compose Your <span className="italic text-iso-wine">Shade.</span>
                </h2>

                <p className="mt-3 max-w-[30rem] font-sans text-[0.875rem] font-light leading-[1.72] text-iso-burgundy/72">
                  Select one of twelve curated pigments or choose any exact colour below.
                  Only the bullet shade changes; your lacquered burgundy tube and brushed
                  antique-gold collar remain signature ISO.
                </p>

                {/* Native Colour Picker + Live Hex Display */}
                <div className="mt-7 flex flex-col gap-4 border-t border-iso-burgundy/15 pt-6 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-center gap-4">
                    <label
                      htmlFor="iso-custom-colour-picker"
                      className="group relative flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center border border-iso-burgundy/30 transition-colors hover:border-iso-gold"
                      style={{ backgroundColor: selectedHex }}
                      title="Choose any custom colour"
                    >
                      <input
                        id="iso-custom-colour-picker"
                        type="color"
                        value={selectedHex}
                        onChange={(event) => handlePickerChange(event.target.value)}
                        aria-label="Pick any custom lipstick colour"
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                      />
                      <Pipette
                        className="h-4 w-4 text-iso-ivory drop-shadow-[0_1px_3px_rgba(0,0,0,0.75)]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </label>

                    <div className="flex flex-col gap-0.5">
                      <span className="font-sans text-[0.625rem] font-medium tracking-[0.24em] text-iso-burgundy/55 uppercase">
                        Selected Colour
                      </span>
                      <div className="flex items-center gap-2.5">
                        <span className="font-display text-xl font-normal italic text-iso-burgundy">
                          {resolvedShadeName}
                        </span>
                        <span className="font-mono text-xs tracking-[0.08em] text-iso-wine">
                          {selectedHex}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 sm:w-[13rem]">
                    <label
                      htmlFor="iso-custom-shade-name"
                      className="font-sans text-[0.5625rem] font-medium tracking-[0.24em] text-iso-burgundy/55 uppercase"
                    >
                      Label (Optional)
                    </label>
                    <input
                      id="iso-custom-shade-name"
                      type="text"
                      maxLength={48}
                      value={customName}
                      onChange={(event) => setCustomName(event.target.value)}
                      placeholder={selectedSwatchName}
                      className="w-full border-b border-iso-burgundy/25 bg-transparent pb-1.5 font-sans text-xs text-iso-burgundy placeholder:text-iso-burgundy/40 focus:border-iso-gold focus:outline-none"
                    />
                  </div>
                </div>

                {/* 12 Curated Lipstick Shade Swatches */}
                <div className="mt-7 border-t border-iso-burgundy/15 pt-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-sans text-[0.625rem] font-medium tracking-[0.26em] text-iso-burgundy/65 uppercase">
                      Curated Palette
                    </span>
                    <span className="font-sans text-[0.625rem] tracking-[0.2em] text-iso-gold uppercase">
                      12 Shades
                    </span>
                  </div>

                  <div
                    role="radiogroup"
                    aria-label="Curated custom lipstick shades"
                    className="grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-4"
                  >
                    {ISO_CUSTOM_SWATCHES.map((swatch) => {
                      const isActive =
                        selectedHex.toUpperCase() === swatch.hex.toUpperCase();
                      return (
                        <button
                          key={swatch.name}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          onClick={() => handleSelectSwatch(swatch.name, swatch.hex)}
                          className="group flex flex-col items-start gap-2 text-left"
                        >
                          <span
                            aria-hidden="true"
                            className={`h-8 w-full transition-all duration-300 ${
                              isActive
                                ? 'ring-1 ring-iso-burgundy ring-offset-2 ring-offset-iso-ivory'
                                : 'opacity-90 group-hover:opacity-100'
                            }`}
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span className="flex flex-col">
                            <span
                              className={`font-sans text-[0.6875rem] leading-tight transition-colors ${
                                isActive
                                  ? 'font-medium text-iso-burgundy'
                                  : 'font-light text-iso-burgundy/70 group-hover:text-iso-burgundy'
                              }`}
                            >
                              {swatch.name}
                            </span>
                            <span className="font-mono text-[0.5625rem] text-iso-burgundy/45">
                              {swatch.hex}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="mt-9 flex flex-col gap-3 border-t border-iso-burgundy/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col">
                  <span className="font-sans text-[0.625rem] tracking-[0.22em] text-iso-burgundy/55 uppercase">
                    The Custom Edit
                  </span>
                  <span className="font-display text-2xl font-normal text-iso-burgundy">
                    {formatINR(ISO_COLLECTION.customEdit.price)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleAddCustom}
                  className="inline-flex h-12 items-center justify-center border border-iso-burgundy bg-iso-burgundy px-7 font-sans text-[0.6875rem] font-medium tracking-[0.24em] text-iso-ivory uppercase transition-colors duration-300 hover:border-iso-wine hover:bg-iso-wine focus-visible:outline-iso-gold"
                >
                  Add Custom Shade To Bag
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
