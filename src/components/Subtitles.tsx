import React, {useMemo} from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {useLayout, useTimeline} from '../lib/context';
import {C, FONT, LC, outline} from '../theme';

type W = {text: string; startMs: number; endMs: number; scene: number};
type Line = {words: W[]; startMs: number; endMs: number; scene: number};

const clean = (t: string) => t.replace(/[,।:;]+$/u, '');
const BREAK_AFTER = /[,।!?:;]$/u;

/**
 * Balanced line breaking per scene: a scene's words are split into the fewest
 * lines that fit maxChars, with roughly equal lengths (no dangling single
 * word), preferring breaks after punctuation.
 */
const buildLines = (words: W[], maxChars: number): Line[] => {
  const lines: Line[] = [];
  const len = (ws: W[]) => ws.reduce((a, x) => a + x.text.length, 0) + Math.max(0, ws.length - 1);
  const byScene = new Map<number, W[]>();
  words.forEach((w) => byScene.set(w.scene, [...(byScene.get(w.scene) ?? []), w]));
  for (const ws of byScene.values()) {
    const total = len(ws);
    const k = Math.max(1, Math.ceil(total / maxChars));
    const target = total / k;
    let cur: W[] = [];
    ws.forEach((w, i) => {
      cur.push(w);
      const next = ws[i + 1];
      if (!next) return;
      const l = len(cur);
      const remainingLines = k - lines.filter((x) => x.scene === w.scene).length - 1;
      const punct = BREAK_AFTER.test(w.text);
      const wouldOverflow = l + 1 + next.text.length > Math.min(maxChars, target * 1.2);
      if (remainingLines > 0 && ((punct && l >= target * 0.7) || wouldOverflow)) {
        lines.push({words: cur, startMs: cur[0].startMs, endMs: w.endMs, scene: w.scene});
        cur = [];
      }
    });
    if (cur.length) lines.push({words: cur, startMs: cur[0].startMs, endMs: cur[cur.length - 1].endMs, scene: cur[0].scene});
  }
  return lines;
};

/**
 * Word-level animated captions: current line only, spoken word in gold with a
 * slight pop, others white, dark-green stroke. Timed from word boundaries.
 * Per-scene override: data.subtitleY (vertical) / data.subtitleYH (horizontal),
 * or data.subtitles = false to hide.
 */
export const Subtitles: React.FC = () => {
  const tl = useTimeline();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = useLayout();
  const ms = (frame / fps) * 1000;

  const lines = useMemo(() => {
    const all: W[] = [];
    tl.scenes.forEach((s, si) => {
      const off = (s.from / tl.fps) * 1000;
      s.words.forEach((w) => all.push({text: w.text, startMs: w.startMs + off, endMs: w.endMs + off, scene: si}));
    });
    return buildLines(all, L.vertical ? 20 : 34);
  }, [tl, L.vertical]);

  // active line: the one being spoken, or the previous one for up to 500 ms after it ends
  let idx = lines.findIndex((l, i) => ms >= l.startMs - 60 && (ms <= l.endMs || (lines[i + 1] ? ms < lines[i + 1].startMs - 60 && ms < l.endMs + 500 : ms < l.endMs + 500)));
  if (idx < 0) return null;
  const line = lines[idx];
  const scene = tl.scenes[line.scene];
  if (scene.data?.subtitles === false) return null;
  const y = (L.vertical ? scene.data?.subtitleY : scene.data?.subtitleYH) ?? L.subtitleY;
  const lineFrame = Math.round((line.startMs / 1000) * fps);
  const enter = spring({frame: frame - lineFrame + 2, fps, config: {damping: 14, stiffness: 220}});
  const cinema = tl.theme === 'cinema';
  const size = cinema ? (L.vertical ? 62 : 54) : tl.theme === 'ink' || tl.theme === 'paper' || tl.theme === 'vat' ? (L.vertical ? 62 : 54) : L.vertical ? 76 : 64;
  const light = tl.theme === 'light';
  const vat = tl.theme === 'vat' && !scene.data?.dark;
  const dk = (tl.theme === 'paper' || tl.theme === 'vat') && !!scene.data?.dark;
  const paper = tl.theme === 'paper' && !dk;
  const ink = tl.theme === 'ink' || dk;

  return (
    <div
      style={{
        position: 'absolute',
        left: L.vertical ? 60 : 160,
        right: L.vertical ? 130 : 160,
        top: y - size * 0.75,
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: `0 ${size * 0.36}px`,
        transform: `translateY(${(1 - enter) * 24}px)`,
        opacity: enter,
      }}
    >
      {line.words.map((w, i) => {
        const active = ms >= w.startMs - 40 && ms < (line.words[i + 1]?.startMs ?? w.endMs + 300);
        const wf = Math.round((w.startMs / 1000) * fps);
        const popS = active ? 1 + (cinema ? 0.04 : 0.12) * spring({frame: frame - wf, fps, config: {damping: 9, stiffness: 260}}) : 1;
        return (
          <span
            key={i}
            style={{
              fontFamily: ink || paper || vat ? "'Noto Sans Devanagari', 'Inter', sans-serif" : FONT,
              fontSize: size,
              lineHeight: 1.35,
              color: vat ? (active ? '#9A7424' : '#0F2A4A') : paper ? (active ? '#2F8F5B' : /[0-9०-९%]/.test(w.text) ? '#B8892B' : '#15171B') : ink ? (active ? '#F4C95D' : /[0-9०-९%]/.test(w.text) ? '#22C55E' : '#FFFFFF') : cinema ? (active ? '#F3CF7A' : '#FFFFFF') : light ? (active ? LC.emerald : LC.ink) : active ? C.gold : C.white,

              display: 'inline-block',
              transform: `scale(${popS})`,
              fontWeight: cinema || ink || paper || vat ? 700 : 800,
              textShadow: paper || vat ? outline(size * 0.09, '#FFFFFF', '0 6px 18px rgba(20,22,26,0.18)') : ink ? outline(size * 0.07, '#0A0B0E', '0 4px 14px rgba(0,0,0,0.6)') : cinema ? '0 2px 4px rgba(0,0,0,0.9), 0 0 18px rgba(0,0,0,0.75), 0 0 2px rgba(0,0,0,1)' : light ? outline(size * 0.09, '#FFFFFF', '0 6px 18px rgba(19,36,26,0.18)') : outline(size * 0.085, C.stroke, '0 6px 16px rgba(0,0,0,0.55)'),
              margin: active ? `0 ${size * 0.06}px` : 0,
            }}
          >
            {clean(w.text)}
          </span>
        );
      })}
    </div>
  );
};
