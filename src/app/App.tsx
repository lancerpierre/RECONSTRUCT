import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useEffect } from "react";
import mentorPhoto from "../imports/Lancer_Pierre.png";
import logo from "../imports/RECONSTUCT_logo__CLARA_.png";
import claraLogo from "../imports/CLARA_logo_-_white.png";

export default function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 overflow-x-hidden relative">
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 via-yellow-400 to-amber-600 transform origin-left z-50 shadow-lg shadow-amber-500/50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Ambient Grain Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-10 opacity-[0.015]">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />
      </div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute top-8 left-8 z-20"
        >
          <a
            href="https://www.lancerpierre.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900/80 backdrop-blur-md border border-neutral-700 hover:border-amber-500/50 text-neutral-300 hover:text-amber-400 transition-all duration-300 text-sm"
          >
            <span>← Home</span>
          </a>
        </motion.nav>

        <div className="absolute inset-0 w-full h-full">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1770755307755-171235ce44fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2400)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/70 via-neutral-950/80 to-neutral-950" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center space-y-8 z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center pt-32"
          >
            <img
              src={logo}
              alt="RECONSTRUCT"
              className="w-full max-w-2xl h-auto drop-shadow-2xl"
              style={{ filter: "drop-shadow(0 0 60px rgba(255,255,255,0.1))" }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="space-y-2"
          >
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-neutral-400 to-transparent mx-auto" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed bg-gradient-to-r from-amber-200 via-amber-100 to-amber-200 bg-clip-text text-transparent"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
          >
            A 12-Week Private Transformation Intensive for emotionally aware people navigating major life transitions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="pt-8"
          >
            <motion.a
              href="https://buy.stripe.com/eVq6oH4zEdTZ1aigrH7Re04"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-10 py-5 bg-neutral-50 hover:!bg-amber-400 text-neutral-950 transition-all duration-500 shadow-2xl hover:shadow-amber-500/50 text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="font-medium">Begin Your Transformation</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="pt-6"
          >
            <p className="text-sm tracking-widest uppercase bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 bg-clip-text text-transparent">
              Launching July 6, 2026
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.3 }}
            className="pt-20 text-base md:text-lg text-neutral-400 space-y-3 max-w-2xl mx-auto"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="text-neutral-300"
            >
              You've outgrown an old version of yourself.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              className="text-neutral-300"
            >
              But your nervous system, habits, relationships, and identity haven't caught up yet.
            </motion.p>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ opacity }}
            transition={{ duration: 1, delay: 2 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-6 h-10 border-2 border-amber-500/40 rounded-full flex items-start justify-center p-2"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 bg-amber-400 rounded-full"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* The Moment Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0 bg-cover bg-center bg-fixed"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1777985018054-1f76e335d612?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2400)`,
            }}
          />
        </div>
        <div className="relative max-w-4xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 text-lg leading-relaxed text-neutral-300"
          >
            <p>
              So you stay suspended between who you were and who you're becoming.
            </p>
            <p>
              You may look capable on the outside while internally feeling overwhelmed, disconnected, uncertain, emotionally exhausted, or stuck repeating the same patterns.
            </p>
            <p className="text-2xl pt-6 bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent font-medium">
              RECONSTRUCT™ was designed for that exact moment in life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* New Era Transition */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1556000581-3739eb790bfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2400)`,
          }}
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute inset-0 bg-neutral-950/75" />
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative text-center px-6"
        >
          <p className="text-5xl md:text-7xl lg:text-8xl tracking-tight bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 bg-clip-text text-transparent" style={{ textShadow: "0 4px 40px rgba(0,0,0,0.5)" }}>
            A New Era
          </p>
        </motion.div>
      </section>

      {/* What This Is Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-900/50 to-neutral-950" />
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1661124280301-ca0e33ceb438?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2400)`,
            }}
          />
        </div>
        <div className="relative max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl mb-16 bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent"
          >
            What This Is
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8 text-lg leading-relaxed text-neutral-300"
          >
            <p>
              RECONSTRUCT™ is a private transformational mentorship designed to help you identify the deeper pattern underneath your current struggle, rebuild self-trust, emotionally reorganize your life, and create alignment between your inner truth and external reality.
            </p>
            <p className="text-xl bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent font-medium">
              This is not surface-level coaching. And it is not therapy.
            </p>
            <p>
              This is deep, strategic, emotionally intelligent transformation work for people ready to stop circling the same emotional loops.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Is This For You Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1768765170837-c1017ab77058?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2400)`,
            }}
          />
          <div className="absolute inset-0 bg-neutral-950/90" />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-transparent to-neutral-950" />
        </div>
        <div className="relative max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl mb-16 bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent"
          >
            This Is For You If
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {[
              "You are highly self-aware but still stuck.",
              "You are emotionally intelligent but exhausted.",
              "You're navigating divorce, burnout, reinvention, grief, awakening, or identity collapse.",
              "You're tired of performing strength while silently struggling.",
              "You want clarity, direction, emotional stability, and honesty."
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 text-lg text-neutral-300"
              >
                <CheckCircle2 className="w-6 h-6 text-amber-600/60 flex-shrink-0 mt-1" />
                <span>{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* The Process - 4 Phases */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-fixed"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1532602482641-8cede66ede47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2400)`,
            }}
          />
          <div className="absolute inset-0 bg-neutral-950/92" />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-transparent to-neutral-950" />
        </div>
        <div className="relative max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl mb-20 text-center bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent"
          >
            The Process
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                phase: "Phase 1",
                title: "Recognition",
                weeks: "Weeks 1–2",
                description: "We identify the real issue beneath the symptoms and uncover the deeper emotional and psychological patterns shaping your life."
              },
              {
                phase: "Phase 2",
                title: "Deconstruction",
                weeks: "Weeks 3–5",
                description: "We dismantle outdated identities, survival strategies, and conditioning that no longer fit who you are becoming."
              },
              {
                phase: "Phase 3",
                title: "Reorganization",
                weeks: "Weeks 6–8",
                description: "We rebuild emotional stability, nervous system grounding, boundaries, and relational clarity."
              },
              {
                phase: "Phase 4",
                title: "Reconstruction",
                weeks: "Weeks 9–12",
                description: "You begin building a more aligned, honest, emotionally integrated version of your life."
              }
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group p-8 bg-neutral-900/80 backdrop-blur-sm border border-neutral-800 hover:border-neutral-600 transition-all duration-500 space-y-4"
              >
                <div className="text-sm text-neutral-500 group-hover:text-neutral-400 transition-colors">{phase.phase}</div>
                <h3 className="text-3xl bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent">{phase.title}</h3>
                <div className="text-sm text-neutral-400">{phase.weeks}</div>
                <div className="h-px w-12 bg-neutral-700 group-hover:w-20 group-hover:bg-neutral-500 transition-all duration-500" />
                <p className="text-neutral-300 leading-relaxed">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider with powerful imagery */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1776544717878-36385659694f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2400)`,
          }}
          initial={{ scale: 1.05 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute inset-0 bg-neutral-950/60" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative text-center px-6 max-w-4xl"
        >
          <p className="text-4xl md:text-5xl lg:text-6xl leading-tight bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent" style={{ textShadow: "0 4px 40px rgba(0,0,0,0.7)" }}>
            Transform the pattern.<br />Not just the symptoms.
          </p>
        </motion.div>
      </section>

      {/* What You Receive */}
      <section className="py-32 px-6 bg-neutral-950">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl mb-16 bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent"
          >
            What You Receive
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {[
              "Weekly 90-minute private sessions",
              "Voice and text support between sessions",
              "Personalized reflection and integration exercises",
              "Transformation roadmap and strategic clarity tools",
              "Private resource library tailored to your process"
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 text-lg text-neutral-300"
              >
                <div className="w-2 h-2 bg-amber-500 rounded-full mt-3 flex-shrink-0" />
                <span>{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mentor Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900" />
        <div className="relative max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent">Your Guide Through This Transformation</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-amber-500 to-yellow-500 mb-8" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-6"
              >
                <p className="text-xl bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 bg-clip-text text-transparent font-semibold">
                  Lancer Pierre
                </p>
                <p className="text-lg text-neutral-300 leading-relaxed">
                  Lancer Pierre is a transformational advisor, strategist, and Navy veteran known for helping people navigate identity shifts, emotional collapse, reinvention, and high-pressure transitions with clarity and precision.
                </p>
                <p className="text-lg text-neutral-300 leading-relaxed">
                  His work blends psychological insight, emotional intelligence, and grounded strategic guidance to help people rebuild their lives from the inside out.
                </p>
                <p className="text-lg text-neutral-300 leading-relaxed">
                  Rather than motivation or surface-level coaching, Lancer's approach is centered on deep clarity, emotional integration, and aligned transformation.
                </p>
              </motion.div>
            </div>
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden rounded-sm group"
              >
                <motion.img
                  src={mentorPhoto}
                  alt="Lancer Pierre"
                  className="w-full transition-transform duration-700"
                  whileHover={{ scale: 1.05 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/30 to-transparent" />
                <div className="absolute inset-0 border border-neutral-800/20 rounded-sm" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Metamorphosis Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1760669383728-761ee747507b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2400)`,
          }}
          initial={{ scale: 1.1, opacity: 0.8 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/85 via-neutral-950/75 to-neutral-950" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative text-center px-6 max-w-5xl space-y-12"
        >
          <div className="space-y-8">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-4xl md:text-6xl lg:text-7xl leading-tight bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent"
              style={{ textShadow: "0 4px 40px rgba(0,0,0,0.7)" }}
            >
              The chrysalis is not comfortable.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-2xl md:text-4xl text-neutral-400 leading-relaxed"
            >
              But it's where transformation becomes inevitable.
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* Investment Section */}
      <section className="relative py-32 px-6 overflow-hidden" id="apply">
        <div className="absolute inset-0 bg-neutral-950" />
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1763865454149-176e19f1d92a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2400)`,
            }}
          />
        </div>
        <div className="relative max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-20 space-y-6"
          >
            <h2 className="text-5xl md:text-6xl tracking-tight bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent">Investment</h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "8rem" }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto"
            />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group p-10 bg-neutral-900/90 backdrop-blur border-2 border-neutral-50 space-y-6 transition-all duration-500 relative overflow-hidden"
              whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(255,255,255,0.15)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-50/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="text-sm text-neutral-400 mb-2 tracking-wide uppercase">12-Week Private Mentorship</div>
                <h3 className="text-3xl mb-6 font-light tracking-tight bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent">RECONSTRUCT™</h3>
              </div>

              <div className="space-y-3 relative z-10">
                <div className="text-4xl font-light tracking-tight bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">$1,440 USD</div>
                <div className="text-neutral-500 text-sm">or</div>
                <div className="text-2xl font-light bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">3 payments of $480 USD</div>
              </div>

              <p className="text-neutral-300 text-sm leading-relaxed pt-4 relative z-10">
                This is premium, high-touch transformational work designed for people committed to meaningful change.
              </p>

              <motion.a
                href="https://buy.stripe.com/eVq6oH4zEdTZ1aigrH7Re04"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full mt-6 px-8 py-4 bg-neutral-50 hover:!bg-amber-400 text-neutral-950 transition-all duration-300 flex items-center justify-center gap-2 shadow-xl hover:shadow-amber-500/50"
                whileHover={{ scale: 1.02, boxShadow: "0 25px 50px -12px rgba(251,191,36,0.4)" }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="font-medium">Apply for Mentorship</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group p-10 bg-neutral-900/90 backdrop-blur border border-neutral-800 space-y-6 transition-all duration-500 relative overflow-hidden"
              whileHover={{ y: -8, borderColor: "rgb(115, 115, 115)", boxShadow: "0 20px 40px -12px rgba(0,0,0,0.4)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="text-sm text-neutral-400 mb-2 tracking-wide uppercase">Optional Entry Point</div>
                <h3 className="text-3xl mb-6 font-light tracking-tight bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent">The Clarity Session</h3>
              </div>

              <div className="space-y-3 relative z-10">
                <div className="text-4xl font-light tracking-tight bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">$144 USD</div>
                <div className="text-sm text-neutral-500">90-Minute Deep Dive</div>
              </div>

              <p className="text-neutral-300 text-sm leading-relaxed pt-4 relative z-10">
                For people who want immediate insight and direction before committing to deeper work.
              </p>

              <p className="text-xs text-neutral-500 relative z-10">
                If you move into the mentorship within 7 days, the session fee is applied toward the full investment.
              </p>

              <motion.a
                href="https://buy.stripe.com/aFadR9feibLRaKS0sJ7Re05"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full mt-6 px-8 py-4 border border-neutral-600 text-neutral-50 transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden z-20"
                whileHover={{ scale: 1.02, borderColor: "rgb(115, 115, 115)", boxShadow: "0 20px 40px -12px rgba(0,0,0,0.5)" }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 font-medium">Book Clarity Session</span>
                <ArrowRight className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                <motion.div
                  className="absolute inset-0 bg-neutral-800"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Transformation Divider */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1762375212797-d0cecb25a021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2400)`,
          }}
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/60 to-neutral-950/80" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative text-center px-6 max-w-4xl space-y-8"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-3xl md:text-5xl leading-relaxed bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent"
            style={{ textShadow: "0 4px 30px rgba(0,0,0,0.7)" }}
          >
            The gap between who you were and who you're becoming
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl md:text-2xl text-neutral-400"
          >
            This is where the real work happens.
          </motion.p>
        </motion.div>
      </section>

      {/* Results Section */}
      <section className="py-32 px-6 bg-neutral-950">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl mb-16 bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent"
          >
            Results Clients Often Experience
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid md:grid-cols-2 gap-x-12 gap-y-6"
          >
            {[
              "Greater emotional clarity",
              "Stronger self-trust",
              "Healthier boundaries and relationships",
              "Reduced internal chaos and confusion",
              "Renewed purpose and emotional resilience",
              "Freedom from repeating patterns"
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 text-lg text-neutral-300"
              >
                <CheckCircle2 className="w-6 h-6 text-amber-600/60 flex-shrink-0 mt-1" />
                <span>{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final Invitation */}
      <section className="relative py-40 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-fixed"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1566136610992-85446e39fb7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2400)`,
            }}
          />
          <div className="absolute inset-0 bg-neutral-950/85" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <p className="text-3xl md:text-4xl leading-relaxed bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
              You do not need to become someone else.
            </p>
            <p className="text-3xl md:text-4xl leading-relaxed bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent">
              You need to stop abandoning who you already are.
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-neutral-400 pt-8"
          >
            If you are ready to move through this transition consciously — with clarity, honesty, and support — apply for private mentorship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="pt-8"
          >
            <motion.a
              href="https://buy.stripe.com/eVq6oH4zEdTZ1aigrH7Re04"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-12 py-6 bg-neutral-50 hover:!bg-amber-400 text-neutral-950 transition-all duration-500 text-lg shadow-2xl hover:shadow-amber-500/50"
              whileHover={{ scale: 1.08, boxShadow: "0 25px 50px -12px rgba(251,191,36,0.4)" }}
              whileTap={{ scale: 1.02 }}
            >
              <span className="font-medium">Begin Your Transformation</span>
              <ArrowRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-6 border-t border-neutral-800/50">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 to-black" />
        <div className="relative max-w-6xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <motion.a
              href="https://www.lancerpierre.com/"
              className="inline-block text-sm text-neutral-600 hover:text-neutral-400 transition-colors duration-300 relative group"
              whileHover={{ y: -2 }}
            >
              <span className="relative">
                return to LancerPierre.com
                <span className="absolute bottom-0 left-0 w-0 h-px bg-neutral-400 transition-all duration-300 group-hover:w-full" />
              </span>
            </motion.a>
          </motion.div>

          {/* Decorative element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex justify-center pt-6"
          >
            <div className="h-px w-48 bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
          </motion.div>

          {/* CLARA Logo */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-12"
          >
            <a
              href="https://www.onlyclara.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-transform duration-300 hover:scale-105"
            >
              <img
                src={claraLogo}
                alt="CLARA"
                className="h-10 mx-auto opacity-60 hover:opacity-100 transition-opacity duration-300"
              />
            </a>
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="pt-8"
          >
            <p className="text-xs text-neutral-600">© 2026 RECONSTRUCT™. All rights reserved.</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
