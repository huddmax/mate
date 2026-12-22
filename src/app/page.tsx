"use client";

import Image from "next/image";
import { useState } from "react";
import Confetti from "react-confetti";

function drawConfetti(this: { shape: number }, ctx: CanvasRenderingContext2D) {
  if (this.shape === 0) {
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-21, -4, -7, -15, 0, -6);
    ctx.bezierCurveTo(7, -15, 21, -4, 0, 10);
    ctx.fill();
  } else if (this.shape === 1) {
    ctx.fillRect(-7, -7, 14, 14);
  } else {
    ctx.fillRect(-4, -13, 8, 26);
  }
}

function Message() {
  return (
    <div className="message space-y-5 text-balance">
      <p><strong>Hudson loves you very much.</strong>
        Thank you for taking such good care of our family.</p>
      <p lang="pt-BR"><strong>Hudson te ama muito.</strong>
        Obrigado por cuidar tão bem da nossa família.</p>
      <p lang="ja"><strong>ハドソンはカホのことを心から愛しています。</strong>
        いつも家族を大切にしてくれてありがとう。</p>
    </div>
  );
}

function FloatingHearts() {
  return (
    <div aria-hidden className="hearts pointer-events-none fixed inset-0 overflow-hidden">
      {Array.from({ length: 15 }, (_, i) => (
        <span key={i} style={{
          left: (i * 47) % 100 + "%",
          animationDelay: -i * 0.42 + "s",
          fontSize: 12 + (i % 4) * 5,
        }}>♥</span>
      ))}
    </div>
  );
}

export default function Home() {
  const [step, setStep] = useState(1);

  const [showConfetti, setShowConfetti] = useState(false);

  function advance() {
    if (step === 2 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShowConfetti(true);
    }
    setStep(step + 1);
  }

  return (
    <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden px-4 py-6 text-center">
      {step === 3 && <FloatingHearts />}
      {showConfetti && (
        <Confetti
          aria-hidden
          className="confetti motion-reduce:hidden"
          style={{ position: "fixed", width: "100%", height: "100%", zIndex: 1, pointerEvents: "none" }}
          colors={["#dc365d", "#ff95ab", "#eab458", "#ba98ed", "#ff7569"]}
          numberOfPieces={400}
          drawShape={drawConfetti}
          tweenDuration={2500}
          initialVelocityY={{ min: 1, max: 5 }}
          gravity={0.16}
          onAnimationEnd={() => setShowConfetti(false)}
          recycle={false}
          onConfettiComplete={() => setShowConfetti(false)}
        />
      )}
      <section aria-live="polite" className="card relative w-full max-w-[570px] rounded-[32px] border border-white px-4 sm:px-10">
        <div key={step} className="reveal">
          <Image src="/letter.svg" alt="" width={260} height={174} priority
            className={step === 3 ? "mx-auto mb-3 w-32" : "mx-auto mb-5 w-[min(66vw,260px)]"} />
          {step === 3 ? <Message /> : step === 1 ? (
            <>
              <h1>Is your name <em>Kaho?</em></h1>
              <p className="mt-3">If you are Kaho, tap Continue.</p>
            </>
          ) : (
            <h1 className="text-balance">Are you ready to receive a <em>special message?</em></h1>
          )}
        </div>
        {step < 3 && (
          <button onClick={advance} className="mt-8 inline-flex h-14 w-full max-w-60 cursor-pointer items-center justify-center gap-3 rounded-full font-semibold text-white motion-safe:transition hover:brightness-105 active:scale-95">
            {step === 1 ? "Continue" : "I’m ready"}
            <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 10h14m-6-6 6 6-6 6"/>
            </svg>
          </button>
        )}
        <div aria-hidden className="mt-8 flex items-center justify-center gap-2.5">
          {[1,2,3].map(n => n === step ?
            <svg key={n} width="16" height="16" viewBox="0 0 32 32" fill="#e65372"><path d="M16 30C-13 11 7-5 16 7C25-5 45 11 16 30"/></svg> :
            <span key={n} className="size-2 rounded-full bg-[#f3c8cc]" />)}
        </div>
      </section>
    </main>
  );
}
