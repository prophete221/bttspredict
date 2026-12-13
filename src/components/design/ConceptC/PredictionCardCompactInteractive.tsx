"use client";

/**
 * ════════════════════════════════════════════════════════════════════════════
 * Concept C — PredictionCardCompactInteractive
 * Enveloppe "use client" UNIQUEMENT responsable de l'interactivité.
 *
 * Architecture (Next.js 16 · React 19 — voir README.md) :
 *   - Le rendu visuel reste PredictionCardCompact (Server Component pur,
 *     aucune props fonction, sérialisable) : le parent serveur ne transmet
 *     QUE des données → zéro erreur "Functions cannot be passed directly to
 *     Client Components".
 *   - Ce wrapper accepte des handlers OPTIONNELS (onMatchClick,
 *     onAnalyseClick, onUnlockClick). Ils doivent être fournis depuis un
 *     composant client ; depuis un Server Component, ne passez aucun handler
 *     (props absentes = sérialisables).
 *   - Un SEUL listener `onClick` sur l'enveloppe délègue vers l'attribut
 *     `data-cc3-action` posé par la carte (match | analyse | unlock).
 *     Le clavier fonctionne nativement : <a> (Enter) et <button>
 *     (Enter/Espace) émettent un événement click.
 *   - Handler fourni → preventDefault + appel (navigation SPA maîtrisée).
 *     Handler absent → le href de l'ancre s'applique normalement, ou
 *     l'action reste explicitement indisponible côté serveur.
 * ════════════════════════════════════════════════════════════════════════════ */

import { useCallback, type MouseEvent } from "react";
import {
  PredictionCardCompact,
  type ConceptCAction,
  type ConceptCLabels,
  type ConceptCPrediction,
} from "./PredictionCardCompact";

export interface PredictionCardCompactInteractiveProps {
  data: ConceptCPrediction;
  /** Override des libellés FR pour EN / AR */
  labels?: Partial<ConceptCLabels>;
  className?: string;
  /** Clic sur « Fiche du match » — handler client (navigation SPA, tracking…) */
  onMatchClick?: (data: ConceptCPrediction, event: MouseEvent) => void;
  /** Clic sur « Analyse » / « Analyse VIP détaillée » */
  onAnalyseClick?: (data: ConceptCPrediction, event: MouseEvent) => void;
  /** Clic sur « Débloquer » (cover VIP) — ex. ouverture d'un paywall modal */
  onUnlockClick?: (data: ConceptCPrediction, event: MouseEvent) => void;
}

type ConceptCInteractiveAction = ConceptCAction;

export function PredictionCardCompactInteractive({
  data,
  labels,
  className,
  onMatchClick,
  onAnalyseClick,
  onUnlockClick,
}: PredictionCardCompactInteractiveProps) {
  const handlers: Partial<
    Record<ConceptCInteractiveAction, (d: ConceptCPrediction, e: MouseEvent) => void>
  > = {
    match: onMatchClick,
    analyse: onAnalyseClick,
    unlock: onUnlockClick,
  };
  /* Liste sérialisable transmise à la carte pure : une action gérée ici sans
     URL rend un bouton réellement actif (pas d'aria-disabled fantôme). */
  const liveActions = (Object.keys(handlers) as ConceptCInteractiveAction[]).filter(
    (a) => handlers[a] != null
  );
  const hasHandlers = liveActions.length > 0;

  const handleClick = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const target = (event.target as HTMLElement).closest("[data-cc3-action]");
      if (!target) return;
      const action = target.getAttribute("data-cc3-action") as ConceptCInteractiveAction | null;
      if (!action) return;
      const handler = handlers[action];
      if (handler) {
        /* Handler client fourni : on prend le contrôle de la navigation. */
        event.preventDefault();
        handler(data, event);
      }
      /* Handler absent : comportement natif (ancre href) ou action
         explicitement indisponible rendue côté serveur. */
    },
    [data, onMatchClick, onAnalyseClick, onUnlockClick]
  );

  return (
    <div
      className="cc3-iwrap"
      onClick={handleClick}
      data-cc3-live={hasHandlers ? "true" : undefined}
    >
      <PredictionCardCompact data={data} labels={labels} liveActions={liveActions} className={className} />
    </div>
  );
}

export default PredictionCardCompactInteractive;
