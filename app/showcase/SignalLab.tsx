import { useDeferredValue, useEffect, useRef, useState } from "react";
import type { Locale, SiteCopy } from "./content";

type SignalLabProps = {
  locale: Locale;
  copy: SiteCopy["lab"];
};

type Signal = {
  char: string;
  x: number;
  y: number;
  size: number;
  group: number;
};

function analyze(value: string) {
  const chars = Array.from(value.trim()).filter((char) => char.trim());
  const unique = new Set(chars).size;
  const punctuation = chars.filter((char) => /[^\p{L}\p{N}]/u.test(char)).length;
  const density = chars.length ? Math.min(99, Math.round(36 + unique / chars.length * 58)) : 0;
  const structure = chars.length ? Math.min(99, Math.round(28 + Math.sqrt(chars.length) * 10 + punctuation * 4)) : 0;
  const activity = chars.length ? Math.min(99, Math.round(42 + chars.length * 2.4)) : 0;
  return { chars, values: [density, structure, activity] };
}

export function SignalLab({ locale, copy }: SignalLabProps) {
  const [value, setValue] = useState(locale === "zh" ? "让复杂的协作变得清晰" : "make complex collaboration clear");
  const [mode, setMode] = useState(0);
  const deferredValue = useDeferredValue(value);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { chars, values } = analyze(deferredValue);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let ratio = 1;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const source = chars.length ? chars.slice(0, 42) : ["·"];
    const signals: Signal[] = source.map((char, index) => {
      const code = char.codePointAt(0) ?? 1;
      const angle = index * 2.399 + mode * 0.7;
      const radius = 34 + Math.sqrt(index + 1) * Math.min(width, height) * 0.055;
      return {
        char,
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius * 0.68,
        size: 2 + code % 5,
        group: code % 3,
      };
    });

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height);
      const drift = reducedMotion ? 0 : Math.sin(time * 0.001) * 3;

      context.strokeStyle = "rgba(201, 255, 130, 0.12)";
      context.lineWidth = 0.7;
      for (let index = 0; index < signals.length; index += 1) {
        const signal = signals[index];
        const next = signals[(index + 3 + mode) % signals.length];
        if (!next) continue;
        context.beginPath();
        context.moveTo(signal.x, signal.y + drift * (signal.group - 1));
        context.lineTo(next.x, next.y - drift * (next.group - 1));
        context.stroke();
      }

      signals.forEach((signal, index) => {
        const pulse = reducedMotion ? 0.7 : 0.55 + Math.sin(time * 0.002 + index) * 0.3;
        const y = signal.y + drift * (signal.group - 1);
        context.beginPath();
        context.arc(signal.x, y, signal.size + pulse * 2, 0, Math.PI * 2);
        context.fillStyle = signal.group === mode
          ? `rgba(201, 255, 130, ${0.72 + pulse * 0.2})`
          : `rgba(236, 244, 225, ${0.2 + pulse * 0.2})`;
        context.fill();
        if (index < 16) {
          context.font = "11px ui-monospace, monospace";
          context.fillStyle = "rgba(236, 244, 225, 0.64)";
          context.fillText(signal.char, signal.x + 8, y - 7);
        }
      });

      if (!reducedMotion) frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [chars.join(""), mode]);

  return (
    <div className="signal-lab">
      <div className="lab-controls">
        <label htmlFor={`signal-input-${locale}`}>{copy.inputLabel}</label>
        <div className="signal-input-wrap">
          <textarea
            id={`signal-input-${locale}`}
            value={value}
            onChange={(event) => setValue(event.target.value.slice(0, 80))}
            placeholder={copy.placeholder}
            rows={3}
          />
          <span>{Array.from(value).length.toString().padStart(2, "0")} / 80</span>
        </div>
        <div className="mode-picker" role="group" aria-label={locale === "zh" ? "分析模式" : "Analysis mode"}>
          {copy.modes.map((label, index) => (
            <button type="button" className={mode === index ? "active" : ""} onClick={() => setMode(index)} key={label}>
              <span>0{index + 1}</span>{label}
            </button>
          ))}
        </div>
        <div className="lab-metrics" aria-live="polite">
          {copy.metrics.map((label, index) => (
            <div key={label}>
              <span><i style={{ width: `${values[index]}%` }} /></span>
              <small>{label}</small>
              <strong>{values[index].toString().padStart(2, "0")}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="signal-stage">
        <div className="stage-meta"><span>LIVE / LOCAL</span><span>{chars.length} SIGNALS</span></div>
        <canvas ref={canvasRef} aria-label={locale === "zh" ? "输入文本的实时信号拓扑" : "Live signal topology of the input text"} />
        <div className="signal-pipeline" aria-hidden="true">
          {copy.nodes.map((node, index) => <span key={node}><i>{index + 1}</i>{node}</span>)}
        </div>
      </div>
    </div>
  );
}
