'use client'

import { SplineScene } from "@/components/ui/spline"
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import HeroScrollVideo from "@/components/ui/scroll-animated-video"
import { HeroGeometric } from "@/components/ui/shape-landing-hero"
import { FullScreenScrollFX } from "@/components/ui/full-screen-scroll-fx"
import LiquidEther from "@/components/LiquidEther"
import { motion } from "framer-motion"



export default function Home() {
  return (
    <main className="bg-neutral-950">
      {/* First Slide - Hero with Spline */}
      {/* First Slide - Hero with Spline */}
<section className="w-full min-h-[100svh]">
  <Card className="w-full min-h-[100svh] bg-black/[0.96] relative overflow-hidden border-0 rounded-none">
    <Spotlight
      className="-top-40 left-0 md:left-60 md:-top-20"
      fill="white"
    />

    {/* Desktop: split layout | Mobile: overlay layout */}
    <div className="relative min-h-[100svh]">
      {/* Robot as background ONLY on mobile */}
      <div className="absolute inset-0 md:hidden">
        <SplineScene
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="w-full h-full"
        />
        {/* readability overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/70 via-black/40 to-black/85" />
      </div>

      {/* Mobile text overlay */}
      <div className="relative z-10 md:hidden flex min-h-[100svh] flex-col justify-center px-6 py-16 pointer-events-none">
        <h1 className="text-[clamp(52px,14vw,92px)] font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
          RIVOX
        </h1>
        <p className="mt-4 text-base sm:text-lg text-neutral-200 max-w-lg">
          AI-Powered Crowd Behavior Analysis System
        </p>
        <p className="mt-2 text-sm sm:text-base text-neutral-300 max-w-lg">
          Fight Detection &bull; Fire Detection &bull; Weapons Detection
        </p>
      </div>

      {/* Desktop split layout */}
      <div className="hidden md:flex h-[100svh]">
        {/* Left content */}
        <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
          <h1 className="text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
            RIVOX
          </h1>
          <p className="mt-4 text-xl text-neutral-300 max-w-lg">
            AI-Powered Crowd Behavior Analysis System
          </p>
          <p className="mt-2 text-base text-neutral-400">
            Fight Detection &bull; Fire Detection &bull; Weapons Detection
          </p>
        </div>

        {/* Right content */}
        <div className="flex-1 relative">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  </Card>
</section>


      {/* Second Slide - Introduction */}
      <HeroGeometric
        
        title1="Introduction"
        description="Public crowds can quickly turn unsafe due to fights or panic, and manual CCTV monitoring is inefficient. A real-time, scalable AI system with fast alerts and mobile integration is essential to accurately detect violent behavior early, minimize false alarms, and prevent escalation."
      />

      {/* Third Slide - Fight Detection */}
      <HeroScrollVideo
        title="Fight Detection"
        subtitle="Real-Time System"
        meta="Module 01"
        credits={
          <>
            <p>2 Stage Hybrid AI</p>
            <p>Pipeline</p>
          </>
        }
        media="/videos/fight.mp4"
        overlay={{
          caption: "RIVOX • FIGHT DETECTION",
          heading: "Real-Time Fight Detection System",
          paragraphs: [
            "Hybrid AI approach for detecting violent behavior in live video feeds. Stage-1: Fast motion & optical-flow analysis. Stage-2: Deep learning verification (fight_model.h5).",
            "Reduces false alarms while maintaining low latency. Live CCTV/webcam input with evidence recording. A two-stage hybrid AI pipeline balancing speed and accuracy."
          ],
        }}
      />

      {/* Fourth Slide - Fire Detection */}
      <HeroScrollVideo
        title="Fire Detection"
        subtitle="Planned Module"
        meta="Module 02"
        credits={
          <>
            <p>Early Warning</p>
            <p>System</p>
          </>
        }
        media="/videos/fire.mp4"
        overlay={{
          caption: "RIVOX • FIRE DETECTION",
          heading: "Automated Fire Detection Module",
          paragraphs: [
            "Early fire and smoke detection for improved public safety. Detects fire & smoke from live video with real-time alerts and visual evidence capture.",
            "Integrates with existing backend pipeline. Scalable extension for faster emergency response."
          ],
        }}
      />

      {/* Fifth Slide - Weapons Detection */}
      <HeroScrollVideo
        title="Weapons Detection"
        subtitle="Planned Module"
        meta="Module 03"
        credits={
          <>
            <p>Proactive</p>
            <p>Threat Detection</p>
          </>
        }
        media="/videos/weapons.mp4"
        
        overlay={{
          caption: "RIVOX • WEAPONS DETECTION",
          heading: "Weapons Detection System",
          paragraphs: [
            "Proactive identification of visible threats using computer vision. Detects weapons in surveillance footage with real-time alerts for suspicious activity.",
            "Supports security monitoring in sensitive areas. Proactive threat detection for smarter surveillance."
          ],
        }}
      />

      {/* Sixth Slide - Full Screen Scroll FX */}
      <FullScreenScrollFX
        sections={[
          {
            leftLabel: "Introduction",
            title: "Introduction",
            description: "Public crowds can quickly turn unsafe due to fights or panic, and manual CCTV monitoring is inefficient. A real-time, scalable AI system with fast alerts and mobile integration is essential to accurately detect violent behavior early, minimize false alarms, and prevent escalation.",
            background: "https://images.pexels.com/photos/939807/pexels-photo-939807.jpeg",
          },
          {
            
            leftLabel: "Objective",
            title: "Objective",
            description: "To design and implement a real-time AI-based fight detection system using live video input.\n To develop a two-stage detection pipeline that improves reliability and minimizes false positives. \n To enhance public safety in crowded environments such as campuses, events, and public spaces (SDG 11 – Sustainable Cities and Communities). \nTo reduce physical harm and injuries through early detection and timely intervention (SDG 3 – Good Health and Well-being). \n To support peaceful and secure environments by enabling faster response from authorities (SDG 16 – Peace, Justice and Strong Institutions).",
            
            background: "https://images.pexels.com/photos/3289156/pexels-photo-3289156.jpeg",
          },
          {
            
            leftLabel: "Purpose",
            title: "Purpose",
            description: "The purpose of this system is to assist security personnel, authorities, and institutional administrators in effectively monitoring public places such as campuses, malls, transport stations, and large events. By automating the detection of violent behavior, the system reduces reliance on continuous manual CCTV monitoring and overcomes human limitations such as fatigue and delayed response. It enables early identification of fights before situations escalate into serious violence, thereby helping prevent physical harm and maintain order during large gatherings. Additionally, the system provides actionable alerts along with recorded video evidence, allowing faster and more informed decision-making by authorities, event organizers, and security teams to ensure public safety and effective crowd control.",
            background: "https://images.pexels.com/photos/9817/pexels-photo-9817.jpeg",
          },
          {
            
            leftLabel: "Scope",
            title: "Scope",
            description: "The scope of this project involves the development of an AI-based Crowd Control and Fight Detection System using computer vision and deep learning techniques. The system focuses on identifying violent or abnormal crowd behavior, specifically physical fights, from live video feeds in real time. It includes visualization of detected events to support continuous monitoring and post-incident review. Additionally, the system generates alerts and notifications upon fight detection, enabling timely response and intervention by authorities. The project emphasizes real-time performance, reliability, and practical deployment in public and crowded environments.",
            background: "https://images.pexels.com/photos/163790/at-night-under-a-lantern-guy-night-city-163790.jpeg",
          },
        ]}
        header={<div>OVERVIEW</div>}
        
        showProgress
        durations={{ change: 0.7, snap: 800 }}
      />
      {/* Seventh - Technology Stack (LiquidEther) */}
<section className="relative min-h-screen w-full overflow-hidden bg-neutral-950">
  {/* Background FX */}
  <div className="absolute inset-0">
    <LiquidEther
      colors={['#562ecf', '#FF9FFC', '#B19EEF']}
      mouseForce={20}
      cursorSize={75}
      isViscous
      viscous={50}
      iterationsViscous={32}
      iterationsPoisson={32}
      resolution={0.5}
      isBounce={false}
      autoDemo
      autoSpeed={2.5}
      autoIntensity={2.2}
      takeoverDuration={0.25}
      autoResumeDelay={3000}
      autoRampDuration={0.6}
    />
    {/* dark overlay so text is readable */}
    <div className="absolute inset-0 bg-black/55" />
  </div>

  {/* Content */}
  <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
    <h2 className="text-[clamp(40px,5vw,80px)] font-bold tracking-tight text-white">
      Technology Stack
    </h2>

    <div className="mt-10 grid gap-8 md:grid-cols-3 text-neutral-200">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h3 className="text-xl font-semibold text-white">Frontend</h3>
        <ul className="mt-4 space-y-2 text-base leading-relaxed">
          <li>• Flutter (Dart) – mobile UI with accessibility support</li>
          <li>• Android build tools + Gradle – APK build/deploy</li>
        </ul>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h3 className="text-xl font-semibold text-white">Backend (AI Processing)</h3>
        <ul className="mt-4 space-y-2 text-base leading-relaxed">
          <li>• Python 3.11</li>
          <li>• OpenCV – video capture, frame processing, clip saving</li>
          <li>• MobileNetV2 + Bi-LSTM</li>
          <li>• NumPy / PyTorch (via Ultralytics) – model inference + tensor ops</li>
        </ul>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h3 className="text-xl font-semibold text-white">Cloud / DB / Notifications</h3>
        <ul className="mt-4 space-y-2 text-base leading-relaxed">
          <li>• Firebase Authentication – Google sign-in + secure login</li>
          <li>• Flask API – incident logs + metadata (timestamp, confidence, cameraId)</li>
          <li>• Firebase Cloud Messaging (FCM) – push notifications for confirmed incidents</li>
        </ul>
      </div>
    </div>
  </div>
</section>
{/* SDG Achievement Assessment (Animated Table) */}
<section className="relative min-h-screen w-full overflow-hidden bg-neutral-950">
  {/* Background FX */}
  <div className="absolute inset-0">
    <LiquidEther
      colors={["#3b82f6", "#22c55e", "#a855f7"]}
      mouseForce={20}
      cursorSize={75}
      isViscous
      viscous={50}
      resolution={0.5}
      autoDemo
      autoSpeed={2.6}
      autoIntensity={2.0}
      takeoverDuration={0.25}
      autoResumeDelay={3000}
      autoRampDuration={0.6}
    />
    <div className="absolute inset-0 bg-black/65" />
  </div>

  {/* Content */}
  <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16 text-neutral-200">
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h2 className="text-[clamp(40px,5vw,80px)] font-bold tracking-tight text-white">
        SDG Achievement Assessment
      </h2>
      <p className="mt-4 max-w-4xl text-lg leading-relaxed text-neutral-300">
        Planned measurable indicators to evaluate performance, social impact, accessibility,
        and sustainable deployment aligned with SDG 11, SDG 16, and supporting SDG 9.
      </p>

      {/* SDG chips */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          "SDG 11 • Sustainable Cities & Communities",
          "SDG 16 • Peace, Justice & Strong Institutions",
          "SDG 9 • Industry, Innovation & Infrastructure",
        ].map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-200 backdrop-blur"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>

    {/* Table */}
    <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 backdrop-blur">
      {/* Table header */}
      <div className="grid grid-cols-12 gap-3 border-b border-white/10 px-5 py-4 text-sm font-semibold text-white">
        <div className="col-span-3">SDG / Target</div>
        <div className="col-span-4">Indicator</div>
        <div className="col-span-3">Metric</div>
        <div className="col-span-2">Method</div>
      </div>

      {/* Animated rows */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08 } },
        }}
      >
        {[
          {
            sdg: "SDG 11.7",
            indicator: "Safe public spaces",
            metric: "Early incidents detected",
            method: "Detected vs reported",
          },
          {
            sdg: "SDG 11.3",
            indicator: "Smart infrastructure",
            metric: "System response time",
            method: "Detection → alert/log",
          },
          {
            sdg: "SDG 16.1",
            indicator: "Reduction of violence",
            metric: "Fight detection accuracy (%)",
            method: "Test video datasets",
          },
          {
            sdg: "SDG 16.6",
            indicator: "Effective institutions",
            metric: "Incident evidence availability",
            method: "% incidents with clips",
          },
          {
            sdg: "SDG 9.4",
            indicator: "Sustainable infrastructure",
            metric: "Resource efficiency (CPU)",
            method: "2-stage vs single-stage",
          },
          {
            sdg: "Accessibility",
            indicator: "Cross-SDG",
            metric: "Usability score",
            method: "User feedback on UI",
          },
        ].map((row, idx) => (
          <motion.div
            key={row.sdg}
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className={[
              "grid grid-cols-12 gap-3 px-5 py-4",
              "border-b border-white/10 last:border-b-0",
              "hover:bg-white/5 transition-colors",
            ].join(" ")}
          >
            <div className="col-span-3">
              <div className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-white/60" />
                <span className="font-semibold text-white">{row.sdg}</span>
              </div>
              <div className="mt-1 text-xs text-neutral-400">Planned metric</div>
            </div>

            <div className="col-span-4 text-neutral-200">{row.indicator}</div>
            <div className="col-span-3 text-neutral-200">{row.metric}</div>
            <div className="col-span-2 text-neutral-300">{row.method}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>

    {/* Bottom summary */}
    <motion.div
      className="mt-8 grid gap-4 md:grid-cols-3"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: "easeOut", delay: 0.05 }}
    >
      {[
        {
          title: "Performance Metrics",
          items: ["Accuracy", "False alarms", "Response time", "Uptime"],
        },
        {
          title: "Social Impact Metrics",
          items: ["Less manual monitoring", "Early detection", "Video evidence"],
        },
        {
          title: "Accessibility Metrics",
          items: ["Mobile-friendly UI", "Minimal training", "Readable navigation"],
        },
      ].map((card) => (
        <div
          key={card.title}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
        >
          <div className="text-lg font-semibold text-white">{card.title}</div>
          <ul className="mt-3 space-y-1 text-neutral-300">
            {card.items.map((it) => (
              <li key={it}>• {it}</li>
            ))}
          </ul>
        </div>
      ))}
    </motion.div>
  </div>
</section>

{/* Conclusion & Future Scope */}
<section className="relative min-h-screen w-full overflow-hidden bg-neutral-950">
  {/* Background FX */}
  <div className="absolute inset-0">
    <LiquidEther
      colors={["#22c55e", "#3b82f6", "#a855f7"]}
      mouseForce={20}
      cursorSize={75}
      isViscous
      viscous={50}
      resolution={0.5}
      autoDemo
      autoSpeed={2.4}
      autoIntensity={1.8}
    />
    <div className="absolute inset-0 bg-black/65" />
  </div>

  {/* Content */}
  <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16 text-neutral-200">
    <h2 className="text-[clamp(40px,5vw,80px)] font-bold text-white">
      Conclusion & Future Scope
    </h2>

    <p className="mt-6 max-w-4xl text-lg leading-relaxed text-neutral-300">
      The project’s contribution to Sustainable Development Goals is evaluated using
      performance, social impact, and accessibility metrics such as detection accuracy,
      response time, incident documentation, and usability—demonstrating its effectiveness
      in enhancing public safety and sustainable urban infrastructure.
    </p>

    <div className="mt-10 grid gap-8 md:grid-cols-2">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h3 className="text-xl font-semibold text-white">Current Achievements</h3>
        <ul className="mt-4 space-y-2">
          <li>• Real-time fight detection from live video</li>
          <li>• Evidence recording and incident history</li>
          <li>• Feature-complete mobile application</li>
          <li>• Configurable detection thresholds</li>
          <li>• Alignment with SDG 11 & SDG 16</li>
        </ul>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h3 className="text-xl font-semibold text-white">Next Phase Plans</h3>
        <ul className="mt-4 space-y-2">
          <li>• Improve accuracy with larger datasets</li>
          <li>• Firebase-based auth & notifications</li>
          <li>• Real-time push/SMS alerts</li>
          <li>• Enhanced accessibility & UI</li>
          <li>• Extensive testing & evaluation</li>
        </ul>
      </div>
    </div>

    <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
      <h3 className="text-xl font-semibold text-white">
        Commitment to Responsible & Sustainable Engineering
      </h3>
      <ul className="mt-4 space-y-2 max-w-4xl">
        <li>• Resource-efficient two-stage AI pipeline</li>
        <li>• Privacy-first design storing only confirmed incidents</li>
        <li>• Inclusive, accessible mobile interfaces</li>
        <li>• Ethical AI focus on prevention and assistance</li>
      </ul>
    </div>
  </div>
</section>

    </main>
  )
}
