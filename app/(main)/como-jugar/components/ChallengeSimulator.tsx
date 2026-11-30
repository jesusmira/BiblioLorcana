"use client";

import { useId, useMemo, useState } from "react";
import type { ReactElement } from "react";

export interface SimulatorLabels {
  title: string;
  subtitle: string;
  attacker: string;
  defender: string;
  strength: string;
  willpower: string;
  damage: string;
  challenger: string;
  resist: string;
  survives: string;
  banished: string;
  damageTaken: string;
}

interface FighterStats {
  strength: number;
  willpower: number;
  damage: number;
  challenger: number;
  resist: number;
}

type FighterField = keyof FighterStats;

interface FieldConfig {
  field: FighterField;
  label: string;
  min: number;
}

const MAX_VALUE = 20;

const INITIAL_ATTACKER: FighterStats = {
  strength: 3,
  willpower: 4,
  damage: 0,
  challenger: 0,
  resist: 0,
};

const INITIAL_DEFENDER: FighterStats = {
  strength: 2,
  willpower: 3,
  damage: 0,
  challenger: 0,
  resist: 0,
};

const clamp = (value: number, min: number): number =>
  Number.isFinite(value) ? Math.min(MAX_VALUE, Math.max(min, value)) : min;

interface NumberFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  onChange: (value: number) => void;
}

function NumberField({
  id,
  label,
  value,
  min,
  onChange,
}: NumberFieldProps): ReactElement {
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="text-sm text-[var(--muted)]">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={MAX_VALUE}
        value={value}
        onChange={(event) =>
          onChange(clamp(parseInt(event.target.value, 10), min))
        }
        className="w-20 rounded-lg border border-[var(--stroke)] bg-[var(--surface)] px-3 py-1.5 text-center font-bold text-[var(--ink)] focus:border-[var(--accent)]"
      />
    </div>
  );
}

interface FighterPanelProps {
  idPrefix: string;
  title: string;
  stats: FighterStats;
  fields: readonly FieldConfig[];
  damageTaken: number;
  isBanished: boolean;
  labels: SimulatorLabels;
  onChange: (field: FighterField, value: number) => void;
}

function FighterPanel({
  idPrefix,
  title,
  stats,
  fields,
  damageTaken,
  isBanished,
  labels,
  onChange,
}: FighterPanelProps): ReactElement {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[var(--stroke)] bg-[var(--surface-strong)] p-5">
      <h4 className="text-center font-[var(--font-title)] text-xl text-[var(--accent)]">
        {title}
      </h4>
      {fields.map(({ field, label, min }) => (
        <NumberField
          key={field}
          id={`${idPrefix}-${field}`}
          label={label}
          value={stats[field]}
          min={min}
          onChange={(value) => onChange(field, value)}
        />
      ))}
      <div
        className={`mt-2 rounded-xl px-4 py-3 text-center ${isBanished ? "bg-[var(--alert-surface)] text-[var(--alert-ink)]" : "bg-[var(--surface)] text-[var(--ink)]"}`}
        aria-live="polite"
      >
        <p className="text-xs uppercase tracking-wider opacity-80">
          {labels.damageTaken}: {damageTaken} / {stats.willpower}
        </p>
        <p className="text-lg font-bold">
          {isBanished ? `💀 ${labels.banished}` : `🛡️ ${labels.survives}`}
        </p>
      </div>
    </div>
  );
}

interface ChallengeSimulatorProps {
  labels: SimulatorLabels;
}

export function ChallengeSimulator({
  labels,
}: ChallengeSimulatorProps): ReactElement {
  const idPrefix = useId();
  const [attacker, setAttacker] = useState<FighterStats>(INITIAL_ATTACKER);
  const [defender, setDefender] = useState<FighterStats>(INITIAL_DEFENDER);

  const result = useMemo(() => {
    const toDefender = Math.max(
      0,
      attacker.strength + attacker.challenger - defender.resist,
    );
    const toAttacker = Math.max(0, defender.strength - attacker.resist);
    const attackerTotal = attacker.damage + toAttacker;
    const defenderTotal = defender.damage + toDefender;
    return {
      attackerTotal,
      defenderTotal,
      attackerBanished: attackerTotal >= attacker.willpower,
      defenderBanished: defenderTotal >= defender.willpower,
    };
  }, [attacker, defender]);

  const attackerFields: readonly FieldConfig[] = [
    { field: "strength", label: labels.strength, min: 0 },
    { field: "willpower", label: labels.willpower, min: 1 },
    { field: "damage", label: labels.damage, min: 0 },
    { field: "challenger", label: labels.challenger, min: 0 },
    { field: "resist", label: labels.resist, min: 0 },
  ];

  const defenderFields: readonly FieldConfig[] = [
    { field: "strength", label: labels.strength, min: 0 },
    { field: "willpower", label: labels.willpower, min: 1 },
    { field: "damage", label: labels.damage, min: 0 },
    { field: "resist", label: labels.resist, min: 0 },
  ];

  return (
    <div className="space-y-5 rounded-[24px] border border-[var(--accent)]/30 bg-[var(--surface)] p-6 shadow-[var(--panel-shadow)] max-[600px]:p-4">
      <div className="text-center">
        <h3 className="font-[var(--font-title)] text-2xl">{labels.title}</h3>
        <p className="text-sm text-[var(--muted)]">{labels.subtitle}</p>
      </div>
      <div className="grid items-start gap-4 md:grid-cols-[1fr_auto_1fr]">
        <FighterPanel
          idPrefix={`${idPrefix}-attacker`}
          title={`⚔️ ${labels.attacker}`}
          stats={attacker}
          fields={attackerFields}
          damageTaken={result.attackerTotal}
          isBanished={result.attackerBanished}
          labels={labels}
          onChange={(field, value) =>
            setAttacker((prev) => ({ ...prev, [field]: value }))
          }
        />
        <span
          className="self-center text-center font-[var(--font-title)] text-2xl text-[var(--muted)]"
          aria-hidden="true"
        >
          VS
        </span>
        <FighterPanel
          idPrefix={`${idPrefix}-defender`}
          title={`🛡️ ${labels.defender}`}
          stats={defender}
          fields={defenderFields}
          damageTaken={result.defenderTotal}
          isBanished={result.defenderBanished}
          labels={labels}
          onChange={(field, value) =>
            setDefender((prev) => ({ ...prev, [field]: value }))
          }
        />
      </div>
    </div>
  );
}
