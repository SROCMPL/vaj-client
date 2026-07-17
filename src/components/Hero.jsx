"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Play, Check, AlertCircle, RefreshCw } from "lucide-react";

export default function Hero() {
  const [activeTab, setActiveTab] = useState("deploy"); // deploy, latency, logs
  const [deployStatus, setDeployStatus] = useState("IDLE"); // IDLE, RUNNING, SUCCESS
  const [pingStatus, setPingStatus] = useState("IDLE"); // IDLE, TESTING, DONE
  const [pings, setPings] = useState([]);
  
  const runDeploy = async () => {
    setDeployStatus("RUNNING");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setDeployStatus("SUCCESS");
  };

  const runPingTest = async () => {
    setPingStatus("TESTING");
    setPings([]);
    const nodes = ["aws-ap-south", "gcp-asia-east", "vercel-edge-in", "cloudflare-cdn"];
    for (let node of nodes) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      setPings((prev) => [...prev, { node, ping: Math.floor(Math.random() * 30) + 12 }]);
    }
    setPingStatus("DONE");
  };

  const handleCTA = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      const yOffset = -70;
      const y = contactSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-28 pb-20 px-6 lg:px-8 bg-background overflow-hidden border-b border-border-divider transition-colors duration-350">
      {/* Decorative Radial Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.08),transparent_55%)] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Top Tag */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-card-border bg-card-bg text-[10px] font-bold text-secondary uppercase tracking-widest mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
          VAJ Online Services Pvt Ltd
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight leading-[1.1] text-foreground max-w-4xl mx-auto"
        >
          Engineering Digital Infrastructure <br />
          & <span className="text-gradient-cyber">High-Performance</span> API Pipelines
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-xs sm:text-sm text-text-muted leading-relaxed max-w-2xl mx-auto mt-6 mb-8 text-center sm:text-justify md:text-center"
        >
          VAJ Online Services delivers premium IT consulting and robust cloud engineering. We construct serverless architectures, custom data synchronize modules, and dynamic search indexes designed for high-availability startups.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-14"
        >
          <button
            onClick={handleCTA}
            className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 shadow-md active:scale-97 cursor-pointer"
          >
            Start Infrastructure Build
          </button>
          <a
            href="#services"
            className="w-full sm:w-auto border border-card-border bg-card-bg text-foreground hover:border-secondary/20 px-6 py-3 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 text-center"
          >
            Explore Focus Tiers
          </a>
        </motion.div>

        {/* Centered Interactive Cyber Terminal Console */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 70 }}
          className="w-full max-w-4xl mx-auto rounded-xl bg-zinc-950/95 border border-card-border p-4 shadow-[0_20px_50px_rgba(124,58,237,0.12)] text-left font-mono text-xs overflow-hidden"
        >
          {/* Terminal Title Bar */}
          <div className="flex justify-between items-center pb-3 border-b border-white/[0.04] mb-4">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("deploy")}
                className={`px-3 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  activeTab === "deploy" ? "bg-primary/20 text-primary-light border border-primary/20" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                cluster_deploy.sh
              </button>
              <button
                onClick={() => setActiveTab("latency")}
                className={`px-3 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  activeTab === "latency" ? "bg-primary/20 text-primary-light border border-primary/20" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                latency_ping.py
              </button>
              <button
                onClick={() => setActiveTab("logs")}
                className={`px-3 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  activeTab === "logs" ? "bg-primary/20 text-primary-light border border-primary/20" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                system_startup.log
              </button>
            </div>
            <span className="text-[9px] text-zinc-600 hidden sm:inline uppercase">
              Terminal Shell v1.4
            </span>
          </div>

          {/* Terminal View Content Panel */}
          <div className="min-h-[140px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {activeTab === "deploy" && (
                <motion.div
                  key="deploy"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-2"
                >
                  <p className="text-zinc-500">$ bash cluster_deploy.sh --target=vaj-prod-apac</p>
                  {deployStatus === "IDLE" && (
                    <div className="py-4 text-center">
                      <p className="text-zinc-500 text-[10px]">-- PIPELINE READY TO RUN DEPLOYMENT SCHEMA --</p>
                      <button
                        onClick={runDeploy}
                        className="mt-3 bg-secondary text-black hover:bg-cyan-400 px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer mx-auto transition-all duration-300"
                      >
                        <Play className="w-2.5 h-2.5 fill-current" />
                        Trigger Deploy Pipeline
                      </button>
                    </div>
                  )}

                  {deployStatus === "RUNNING" && (
                    <div className="py-4 flex flex-col items-center justify-center gap-2">
                      <RefreshCw className="w-4 h-4 text-secondary animate-spin" />
                      <p className="text-[10px] text-secondary animate-pulse uppercase tracking-widest">
                        Provisioning pods, mounting volumes, and configuring SSL certs...
                      </p>
                    </div>
                  )}

                  {deployStatus === "SUCCESS" && (
                    <div className="space-y-1.5 text-emerald-400 animate-fadeIn pt-1">
                      <div className="flex items-center gap-1.5 text-emerald-300 font-bold mb-1 text-[10px] uppercase">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        Deployment Success (Status 200 OK)
                      </div>
                      <p className="text-zinc-500">Node Cluster: <span className="text-emerald-400">kubernetes.vaj-apac-1.local</span></p>
                      <p className="text-zinc-500">Public Domain: <span className="text-emerald-400">https://services.vaj.online</span></p>
                      <p className="text-zinc-500">Pods Running: <span className="text-emerald-400">5 active / 0 failed (100% health)</span></p>
                      <button
                        onClick={() => setDeployStatus("IDLE")}
                        className="text-[8px] text-zinc-500 hover:text-white underline uppercase mt-2 tracking-wider"
                      >
                        Reset Deploy Status
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "latency" && (
                <motion.div
                  key="latency"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-2"
                >
                  <p className="text-zinc-500">$ python latency_ping.py --count=4</p>
                  {pingStatus === "IDLE" && (
                    <div className="py-4 text-center">
                      <p className="text-zinc-500 text-[10px]">-- READY TO CALCULATE REGIONAL LATENCY METRICS --</p>
                      <button
                        onClick={runPingTest}
                        className="mt-3 bg-secondary text-black hover:bg-cyan-400 px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer mx-auto transition-all duration-300"
                      >
                        <RefreshCw className="w-2.5 h-2.5" />
                        Run Node Ping Check
                      </button>
                    </div>
                  )}

                  {pingStatus === "TESTING" && (
                    <div className="py-2 space-y-1">
                      <p className="text-zinc-500">Pinging node clusters across global points...</p>
                      {pings.map((p, i) => (
                        <p key={i} className="text-secondary pl-4">
                          ↳ Ping {p.node}... <span className="text-emerald-400">{p.ping}ms</span>
                        </p>
                      ))}
                      <div className="h-1.5 w-16 bg-zinc-800 rounded overflow-hidden mt-3 mx-auto">
                        <div className="h-full bg-secondary animate-[loading_1.5s_infinite]" />
                      </div>
                    </div>
                  )}

                  {pingStatus === "DONE" && (
                    <div className="space-y-1 text-emerald-400 animate-fadeIn">
                      {pings.map((p, i) => (
                        <p key={i} className="pl-4">
                          ↳ Ping {p.node}... <span className="text-emerald-300 font-bold">{p.ping}ms</span>
                        </p>
                      ))}
                      <p className="text-zinc-500 mt-2 font-bold uppercase text-[9px]">
                        ✓ All nodes resolved. Average Edge Latency: <span className="text-emerald-400">18.5ms</span>
                      </p>
                      <button
                        onClick={() => setPingStatus("IDLE")}
                        className="text-[8px] text-zinc-500 hover:text-white underline uppercase mt-2 block tracking-wider"
                      >
                        Run Ping Check Again
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "logs" && (
                <motion.div
                  key="logs"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-1 text-zinc-400 font-mono text-[9px] sm:text-[10px] leading-relaxed max-h-[120px] overflow-y-auto"
                >
                  <p className="text-zinc-600">[2026-07-17T15:26:02.112Z] INFO: Initializing server pods...</p>
                  <p className="text-purple-400">[2026-07-17T15:26:02.185Z] DEPLOY: Fetching docker schema: vaj-prod-server:v1.4.2</p>
                  <p className="text-zinc-600">[2026-07-17T15:26:02.940Z] INFO: DB Connection: Postgres cluster resolved successfully.</p>
                  <p className="text-zinc-600">[2026-07-17T15:26:03.100Z] INFO: Redis cache clusters online at aws-ap-south-redis-01</p>
                  <p className="text-secondary">[2026-07-17T15:26:03.450Z] SYSTEM: Compiling Next.js pages & Turbopack configurations...</p>
                  <p className="text-zinc-600">[2026-07-17T15:26:04.102Z] INFO: Server listening on port: 8080</p>
                  <p className="text-emerald-400 font-bold">[2026-07-17T15:26:04.225Z] SUCCESS: VAJ API cluster status resolved to HEALTHY (200 OK)</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
