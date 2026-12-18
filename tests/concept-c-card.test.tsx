import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { PredictionCardCompact } from "@/components/design/ConceptC/PredictionCardCompact";
import { PredictionCardCompactInteractive } from "@/components/design/ConceptC/PredictionCardCompactInteractive";
import type { ConceptCPrediction } from "@/components/design/ConceptC/PredictionCardCompact";

/**
 * Tests du design proposal Concept C.
 * ⚠️ Les données ci-dessous sont volontairement FICTIVES (équipes,
 * probabilités et cotes inventées) — elles ne représentent aucun pronostic réel.
 */

const baseData: ConceptCPrediction = {
  id: "014",
  league: "Premier League",
  kickoff: "Sam 14.12 · 18:30",
  status: "upcoming",
  home: "Arsenal",
  away: "Chelsea",
  homeLogo: { initials: "ARS", from: "#E0313A", to: "#8C1F27" },
  awayLogo: { initials: "CHE", from: "#2563EB", to: "#1E40AF" },
  markets: [
    { id: "btts", name: "🎯 BTTS", pick: "oui", prob: 68, probOther: 32 },
    { id: "over", name: "🎯 Over 2.5", pick: "oui", prob: 71, probOther: 29 },
  ],
  oddsLabel: "💰 Cotes · Pinnacle",
  oddsUpdatedAt: "MAJ 18:02",
  odds: [
    { label: "BTTS Oui", value: "1.85" },
    { label: "Over 2.5 Oui", value: "2.10", hot: true },
  ],
  chips: ["+1.5 buts", "Corners 9.5"],
  matchUrl: "/match/arsenal-chelsea",
  analysisUrl: "/match/arsenal-chelsea#analyse",
};

describe("PredictionCardCompact (Server Component pur)", () => {
  it("rend la variante upcoming avec data-status, data-match-id et les deux actions en <a>", () => {
    const { container } = render(<PredictionCardCompact data={baseData} />);
    const card = container.querySelector(".cc3-card");
    expect(card).not.toBeNull();
    expect(card!.getAttribute("data-status")).toBe("upcoming");
    expect(card!.getAttribute("data-match-id")).toBe("014");
    const actions = container.querySelectorAll("[data-cc3-action]");
    const byAction = Object.fromEntries(
      Array.from(actions).map((el) => [el.getAttribute("data-cc3-action"), el.tagName])
    );
    expect(byAction).toEqual({ match: "A", analyse: "A", copy: "BUTTON" });
    const matchLink = container.querySelector('a[data-cc3-action="match"]') as HTMLAnchorElement;
    expect(matchLink.getAttribute("href")).toBe("/match/arsenal-chelsea");
  });

  it("n'attache aucun handler inline : aucune props fonction ne traverse la frontière serveur", () => {
    const { container } = render(<PredictionCardCompact data={baseData} />);
    expect(container.innerHTML).not.toContain("onclick");
    expect(container.innerHTML).not.toContain("onClick");
  });

  it("sans URL, l'action est explicitement indisponible (aria-disabled + title, pas d'ancre)", () => {
    const { container } = render(
      <PredictionCardCompact data={{ ...baseData, matchUrl: undefined }} />
    );
    const na = container.querySelector('button[data-cc3-action="match"]') as HTMLButtonElement;
    expect(na).not.toBeNull();
    expect(na.getAttribute("aria-disabled")).toBe("true");
    expect(na.getAttribute("title")).toMatch(/indisponible/i);
    expect(container.querySelector('a[data-cc3-action="match"]')).toBeNull();
  });

  it("variante VIP verrouillée : Débloquer pointe vers unlockUrl", () => {
    const { container } = render(
      <PredictionCardCompact
        data={{
          ...baseData,
          vipLocked: true,
          unlockUrl: "/vip",
          odds: [
            { label: "BTTS Oui", value: "1.85" },
            { label: "Over 2.5", value: "2.10" },
          ],
        }}
      />
    );
    const unlock = container.querySelector('a[data-cc3-action="unlock"]') as HTMLAnchorElement;
    expect(unlock.getAttribute("href")).toBe("/vip");
    expect(container.querySelector(".cc3-vipcover")).not.toBeNull();
    expect(cardStatus(container)).toBe("upcoming");
  });

  it("VIP verrouillé sans unlockUrl → bouton aria-disabled (jamais décoratif silencieux)", () => {
    const { container } = render(
      <PredictionCardCompact data={{ ...baseData, vipLocked: true, unlockUrl: undefined }} />
    );
    const unlock = container.querySelector('button[data-cc3-action="unlock"]') as HTMLButtonElement;
    expect(unlock.getAttribute("aria-disabled")).toBe("true");
    expect(unlock.className).toContain("cc3-btn--na");
  });

  it("liveActions : action sans URL rend un bouton actif (pas d'aria-disabled) quand le client la gère", () => {
    const { container } = render(
      <PredictionCardCompact
        data={{ ...baseData, vipLocked: true, unlockUrl: undefined }}
        liveActions={["unlock"]}
      />
    );
    const unlock = container.querySelector('button[data-cc3-action="unlock"]') as HTMLButtonElement;
    expect(unlock.getAttribute("aria-disabled")).toBeNull();
    expect(unlock.className).not.toContain("cc3-btn--na");
  });

  it("markets vide et sans comparateur → placeholder explicite affiché", () => {
    const { container } = render(<PredictionCardCompact data={{ ...baseData, markets: [] }} />);
    expect(container.querySelector(".cc3-empty")!.textContent).toMatch(/march/i);
  });

  it("match terminé sans score transmis → aucun score fictif n'est rendu", () => {
    const { container } = render(
      <PredictionCardCompact
        data={{
          ...baseData,
          status: "finished",
          homeScore: undefined,
          awayScore: undefined,
          results: [{ name: "🎯 BTTS", ok: true, note: "Gagné · 2-1" }],
          verdict: { label: "BTTS gagné", note: "Résultat vérifié" },
        }}
      />
    );
    expect(container.querySelectorAll(".cc3-score")).toHaveLength(0);
    expect(container.querySelector(".cc3-verdict")).not.toBeNull();
  });

  it("affiche les scores uniquement lorsqu'ils sont explicitement transmis", () => {
    const { container } = render(
      <PredictionCardCompact data={{ ...baseData, status: "finished", homeScore: 2, awayScore: 1 }} />
    );
    expect(Array.from(container.querySelectorAll(".cc3-score")).map(node => node.textContent)).toEqual(["2", "1"]);
  });

  it("inverse le libellé du côté adverse lorsque la sélection est Non", () => {
    const { container } = render(
      <PredictionCardCompact
        data={{
          ...baseData,
          markets: [{ id: "btts", name: "🎯 BTTS", pick: "non", prob: 62, probOther: 38 }],
        }}
      />
    );
    expect(container.querySelector(".cc3-side--on")?.textContent).toContain("Non");
    expect(container.querySelector(".cc3-mkt .cc3-side:last-child")?.textContent).toContain("Oui");
  });

  it("libellés surchargeables (EN) sans toucher au reste", () => {
    const { container } = render(
      <PredictionCardCompact
        data={{ ...baseData, matchUrl: undefined }}
        labels={{ matchSheet: "📋 Match sheet", unavailable: "Action unavailable" }}
      />
    );
    const na = container.querySelector('button[data-cc3-action="match"]') as HTMLButtonElement;
    expect(na.textContent).toContain("Match sheet");
    expect(na.getAttribute("title")).toBe("Action unavailable");
  });

  it("comparateur multi-sources : note + libellé meilleure cote rendus", () => {
    const { container } = render(
      <PredictionCardCompact
        data={{
          ...baseData,
          markets: [],
          odds: undefined,
          oddsSources: [
            { book: "Pinnacle", value: "1.85", best: true },
            { book: "Bet365", value: "1.80" },
          ],
          oddsSourcesNote: "Cotes comparées il y a 12 min",
          oddsBestLabel: "Meilleure cote ⭐",
          oddsBestTiles: [{ label: "BTTS Oui", value: "1.92" }],
        }}
      />
    );
    expect(container.querySelectorAll(".cc3-src")).toHaveLength(2);
    expect(container.querySelector(".cc3-src--best")).not.toBeNull();
    expect(container.querySelector(".cc3-src-note")!.textContent).toContain("12 min");
    const oddslineTexts = Array.from(container.querySelectorAll(".cc3-oddsline")).map((el) =>
      el.textContent
    );
    expect(oddslineTexts.some((t) => t!.includes("Meilleure cote"))).toBe(true);
  });


  it("état sélectionné et échec de copie sont explicites, sans faux « Copié »", () => {
    const { container } = render(
      <PredictionCardCompact
        data={{
          ...baseData,
          markets: [
            { id: "BTTS", name: "⚽ BTTS", ariaName: "BTTS — Les deux équipes marquent", pick: "oui", prob: 68, probOther: 32 },
            { id: "O2.5", name: "⚽ Over 2.5", ariaName: "Over 2.5 buts", pick: "non", prob: 57, probOther: 43 },
          ],
        }}
        selectedMarketId="O2.5"
        copyFailed
        labels={{ copyFailed: "Échec de la copie" }}
      />
    );
    const markets = Array.from(container.querySelectorAll("[data-cc3-market]"));
    expect(markets.map((el) => [el.getAttribute("data-cc3-market"), el.getAttribute("aria-pressed")])).toEqual([
      ["BTTS", "false"],
      ["O2.5", "true"],
    ]);
    const copy = container.querySelector('[data-cc3-action="copy"]')!;
    expect(copy.getAttribute("data-copy-state")).toBe("failed");
    expect(copy.textContent).toContain("Échec de la copie");
    expect(copy.textContent).not.toContain("Copié");
  });

  it("noms très longs : texte complet accessible et title, aucune troncature DOM", () => {
    const home = "Brighton & Hove Albion Football Club";
    const away = "West Bromwich Albion Football Club";
    const { container } = render(<PredictionCardCompact data={{ ...baseData, home, away }} />);
    const names = Array.from(container.querySelectorAll(".cc3-tname"));
    expect(names.map((el) => el.textContent)).toEqual([home, away]);
    expect(names.map((el) => el.getAttribute("title"))).toEqual([home, away]);
  });

  it("variante LIVE : badge live avec minute et scores", () => {
    const { container } = render(
      <PredictionCardCompact
        data={{
          ...baseData,
          status: "live",
          minute: "67'",
          homeScore: 1,
          awayScore: 0,
          odds: undefined,
        }}
      />
    );
    expect(cardStatus(container)).toBe("live");
    expect(container.querySelector(".cc3-badge--live")!.textContent).toContain("67'");
  });
});

describe("PredictionCardCompactInteractive (client)", () => {
  it("délègue onUnlockClick et empêche la navigation par défaut", () => {
    const onUnlockClick = vi.fn();
    const { container } = render(
      <PredictionCardCompactInteractive
        data={{ ...baseData, vipLocked: true, unlockUrl: "/vip" }}
        onUnlockClick={onUnlockClick}
      />
    );
    const unlock = container.querySelector('a[data-cc3-action="unlock"]') as HTMLAnchorElement;
    const event = fireEvent.click(unlock);
    expect(onUnlockClick).toHaveBeenCalledTimes(1);
    expect(event).toBe(false); // defaultPrevented
  });

  it("sans handler, l'ancre garde son comportement natif (pas de preventDefault)", () => {
    const { container } = render(
      <PredictionCardCompactInteractive
        data={{ ...baseData, vipLocked: true, unlockUrl: "/vip" }}
      />
    );
    const unlock = container.querySelector('a[data-cc3-action="unlock"]') as HTMLAnchorElement;
    const event = fireEvent.click(unlock);
    expect(event).toBe(true); // navigation native conservée
  });

  it("action sans URL devient active quand le handler client est fourni", () => {
    const onMatchClick = vi.fn();
    const { container } = render(
      <PredictionCardCompactInteractive
        data={{ ...baseData, matchUrl: undefined }}
        onMatchClick={onMatchClick}
      />
    );
    const wrap = container.querySelector(".cc3-iwrap");
    expect(wrap!.getAttribute("data-cc3-live")).toBe("true");
    const btn = container.querySelector('button[data-cc3-action="match"]') as HTMLButtonElement;
    fireEvent.click(btn);
    expect(onMatchClick).toHaveBeenCalledTimes(1);
  });
});

function cardStatus(container: HTMLElement): string | null {
  return container.querySelector(".cc3-card")!.getAttribute("data-status");
}
