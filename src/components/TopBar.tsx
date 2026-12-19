import { Coffee, RotateCcw, Scissors, Sparkles, Stethoscope } from 'lucide-react';
import type { BusinessPreset, ProductVariant } from '../types';

interface TopBarProps {
  presets: BusinessPreset[];
  activePresetId: string | null;
  activeVariant: ProductVariant;
  onSelectVariant: (variant: ProductVariant) => void;
  onSelectPreset: (preset: BusinessPreset) => void;
  onReset: () => void;
}

const presetIcons = {
  cafe: Coffee,
  clinic: Stethoscope,
  salon: Scissors,
};

const VARIANTS: { id: ProductVariant; label: string }[] = [
  { id: 'v1', label: 'V1: Revu Core' },
  { id: 'v2', label: 'V2: Revu Rewards' },
  { id: 'v3', label: 'V3: Revu Concierge' },
];

export function TopBar({
  presets,
  activePresetId,
  activeVariant,
  onSelectVariant,
  onSelectPreset,
  onReset,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm">
              <Sparkles className="h-4 w-4 text-emerald-400" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Revu
            </h1>
            <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              by Nauman Labs
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 sm:pl-10.5">
            Automated Reputation &amp; Customer Recovery Simulation
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* 3-Pill Segmented Variant Switcher */}
          <div
            role="tablist"
            aria-label="Product Tier"
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
          >
            {VARIANTS.map((variant) => {
              const isSelected = activeVariant === variant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectVariant(variant.id)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {variant.label}
                </button>
              );
            })}
          </div>

          <div className="hidden h-5 w-px bg-slate-200 sm:block" />

          {/* Presets */}
          <div className="flex flex-wrap items-center gap-1.5">
            {presets.map((preset) => {
              const Icon = presetIcons[preset.id];
              const isActive = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectPreset(preset)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {preset.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:border-rose-300 hover:bg-rose-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo
          </button>
        </div>
      </div>
    </header>
  );
}
