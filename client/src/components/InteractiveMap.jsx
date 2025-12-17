import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InteractiveMap() {
  const { t } = useTranslation();
  const [activeRegion, setActiveRegion] = useState(null);
  const [showDistributionTooltip, setShowDistributionTooltip] = useState(false);

  // Show distribution tooltip periodically when fish reaches Poland
  useEffect(() => {
    const interval = setInterval(() => {
      setShowDistributionTooltip(true);
      setTimeout(() => setShowDistributionTooltip(false), 2500);
    }, 10000); // Show every 10s (matches animation cycle)
    
    // Show initially after 9s (when fish first arrives)
    const initialTimeout = setTimeout(() => {
      setShowDistributionTooltip(true);
      setTimeout(() => setShowDistributionTooltip(false), 2500);
    }, 9000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimeout);
    };
  }, []);

  // Simplified but geographically accurate SVG paths
  const canadaPath = "M50,180 L80,140 L120,120 L180,100 L240,95 L280,105 L310,130 L330,110 L360,100 L380,115 L390,145 L380,175 L365,195 L350,210 L340,235 L320,260 L290,280 L260,290 L230,285 L200,275 L170,280 L140,290 L110,285 L80,265 L60,235 L45,205 Z";
  const polandPath = "M720,200 L745,190 L775,185 L805,190 L830,200 L845,220 L850,245 L845,270 L830,290 L805,305 L775,310 L745,305 L720,290 L705,265 L700,240 L705,215 Z";

  // Great Lakes (accurate positioning)
  const lakeSuperior = "M280,225 Q295,215 310,220 Q320,230 315,245 Q300,255 285,250 Q270,240 280,225";
  const lakeMichigan = "M320,245 Q328,235 338,240 Q345,255 340,270 Q330,280 320,275 Q310,265 320,245";
  const lakeHuron = "M340,230 Q355,225 365,235 Q370,250 360,265 Q345,270 340,260 Q335,245 340,230";
  const lakeErie = "M355,275 Q370,270 385,275 Q395,285 385,295 Q370,300 355,295 Q345,285 355,275";
  const lakeOntario = "M385,260 Q398,255 410,260 Q420,270 415,280 Q400,288 385,283 Q375,273 385,260";

  // Mazury region
  const mazuryPath = "M810,205 Q825,198 835,205 Q840,218 830,228 Q815,232 805,225 Q800,212 810,205";

  // Routes
  const routePath = "M420,270 C500,180 600,150 700,240";
  const distributionPath = "M770,255 Q790,235 815,218";

  return (
    <section id="sourcing" className="py-20 bg-slate-50 dark:bg-slate-900" data-testid="section-sourcing">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-slate-800 dark:text-slate-100 mb-4" data-testid="text-sourcing-title">
            {t("sourcing.title")}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto" data-testid="text-sourcing-subtitle">
            {t("sourcing.subtitle")}
          </p>
        </motion.div>

        {/* Map Container */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative bg-gradient-to-br from-slate-100 to-blue-50 dark:from-slate-800 dark:to-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden"
        >
          <div className="relative w-full" style={{ paddingBottom: "50%" }}>
            <svg
              viewBox="0 0 1000 500"
              className="absolute inset-0 w-full h-full"
              aria-label="Interactive map showing fish import routes from Canada to Poland"
            >
              <defs>
                <linearGradient id="lakeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0ea5e9" />
                  <stop offset="100%" stopColor="#0284c7" />
                </linearGradient>
                <linearGradient id="polandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
                <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0ea5e9" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
                <marker id="distArrow" markerWidth="5" markerHeight="4" refX="5" refY="2" orient="auto">
                  <path d="M0,0 L5,2 L0,4 Z" fill="#10b981" />
                </marker>
              </defs>

              {/* Background */}
              <rect width="1000" height="500" className="fill-sky-50 dark:fill-slate-800" />
              
              {/* Atlantic Ocean indication */}
              <ellipse cx="550" cy="280" rx="180" ry="120" fill="#bae6fd" fillOpacity="0.25" className="dark:fill-sky-900 dark:fill-opacity-20" />

              {/* Canada */}
              <g id="canada">
                <path
                  d={canadaPath}
                  fill="#d1d5db"
                  stroke="#9ca3af"
                  strokeWidth="2"
                  className="dark:fill-slate-600 dark:stroke-slate-500"
                />
                <text x="200" y="175" className="fill-slate-500 dark:fill-slate-400 text-sm font-semibold" textAnchor="middle">
                  CANADA
                </text>
              </g>

              {/* Great Lakes with labels */}
              <g 
                id="greatLakes"
                className="cursor-pointer"
                onMouseEnter={() => setActiveRegion('greatLakes')}
                onMouseLeave={() => setActiveRegion(null)}
              >
                {/* Lake Superior */}
                <path d={lakeSuperior} fill="url(#lakeGradient)" opacity="0.9">
                  <animate attributeName="opacity" values="0.85;1;0.85" dur="5s" repeatCount="indefinite" />
                </path>
                <text x="295" y="218" className="fill-sky-800 dark:fill-sky-300 text-[9px] font-medium pointer-events-none" textAnchor="middle">
                  {t("sourcing.labels.superior")}
                </text>
                
                {/* Lake Michigan */}
                <path d={lakeMichigan} fill="url(#lakeGradient)" opacity="0.9">
                  <animate attributeName="opacity" values="0.85;1;0.85" dur="5s" repeatCount="indefinite" begin="1s" />
                </path>
                <text x="330" y="290" className="fill-sky-800 dark:fill-sky-300 text-[9px] font-medium pointer-events-none" textAnchor="middle">
                  {t("sourcing.labels.michigan")}
                </text>
                
                {/* Lake Huron */}
                <path d={lakeHuron} fill="url(#lakeGradient)" opacity="0.9">
                  <animate attributeName="opacity" values="0.85;1;0.85" dur="5s" repeatCount="indefinite" begin="2s" />
                </path>
                <text x="355" y="225" className="fill-sky-800 dark:fill-sky-300 text-[9px] font-medium pointer-events-none" textAnchor="middle">
                  {t("sourcing.labels.huron")}
                </text>
                
                {/* Lake Erie */}
                <path d={lakeErie} fill="url(#lakeGradient)" opacity="0.9">
                  <animate attributeName="opacity" values="0.85;1;0.85" dur="5s" repeatCount="indefinite" begin="3s" />
                </path>
                <text x="370" y="310" className="fill-sky-800 dark:fill-sky-300 text-[9px] font-medium pointer-events-none" textAnchor="middle">
                  {t("sourcing.labels.erie")}
                </text>
                
                {/* Lake Ontario */}
                <path d={lakeOntario} fill="url(#lakeGradient)" opacity="0.9">
                  <animate attributeName="opacity" values="0.85;1;0.85" dur="5s" repeatCount="indefinite" begin="4s" />
                </path>
                <text x="400" y="253" className="fill-sky-800 dark:fill-sky-300 text-[9px] font-medium pointer-events-none" textAnchor="middle">
                  {t("sourcing.labels.ontario")}
                </text>

                {/* Great Lakes label */}
                <text x="350" y="335" className="fill-sky-700 dark:fill-sky-400 text-xs font-semibold pointer-events-none" textAnchor="middle">
                  {t("sourcing.legend.greatLakes")}
                </text>
              </g>

              {/* Poland */}
              <g 
                id="poland"
                className="cursor-pointer"
                onMouseEnter={() => setActiveRegion('poland')}
                onMouseLeave={() => setActiveRegion(null)}
              >
                <path
                  d={polandPath}
                  fill="url(#polandGradient)"
                  stroke="#d97706"
                  strokeWidth="2"
                  opacity="0.95"
                />
                <text x="775" y="255" className="fill-amber-900 text-sm font-bold pointer-events-none" textAnchor="middle">
                  POLSKA
                </text>
              </g>

              {/* Mazury */}
              <g 
                id="mazury"
                className="cursor-pointer"
                onMouseEnter={() => setActiveRegion('mazury')}
                onMouseLeave={() => setActiveRegion(null)}
              >
                <path 
                  d={mazuryPath} 
                  fill="#10b981" 
                  stroke="#059669" 
                  strokeWidth="1.5"
                  opacity="0.9"
                >
                  <animate attributeName="opacity" values="0.85;1;0.85" dur="4s" repeatCount="indefinite" />
                </path>
                <text x="820" y="245" className="fill-emerald-700 dark:fill-emerald-400 text-xs font-semibold pointer-events-none" textAnchor="middle">
                  {t("sourcing.labels.mazury")}
                </text>
              </g>

              {/* Main route - subtle dotted line */}
              <path
                d={routePath}
                fill="none"
                stroke="url(#routeGradient)"
                strokeWidth="2.5"
                strokeDasharray="10 5"
                strokeLinecap="round"
                opacity="0.4"
                className="animate-dash"
              />

              {/* Trailing dots */}
              <circle r="3" fill="#0ea5e9" opacity="0.5">
                <animateMotion dur="10s" repeatCount="indefinite" path={routePath} />
              </circle>
              <circle r="2.5" fill="#06b6d4" opacity="0.4">
                <animateMotion dur="10s" repeatCount="indefinite" begin="3s" path={routePath} />
              </circle>
              <circle r="2" fill="#0891b2" opacity="0.3">
                <animateMotion dur="10s" repeatCount="indefinite" begin="6s" path={routePath} />
              </circle>

              {/* Fish icon - smooth slow animation */}
              <g>
                <animateMotion 
                  dur="10s" 
                  repeatCount="indefinite" 
                  path={routePath}
                  rotate="auto"
                  calcMode="spline"
                  keySplines="0.4 0 0.2 1"
                />
                <path
                  d="M-14,0 C-10,-6 -3,-7 7,-5 L15,0 L7,5 C-3,7 -10,6 -14,0 M7,-3 L10,0 L7,3 M-7,0 Q-5,-2.5 -2,0 Q-5,2.5 -7,0"
                  fill="#0284c7"
                  stroke="#0369a1"
                  strokeWidth="0.8"
                />
                <circle cx="-5" cy="-1.5" r="1.2" fill="#0369a1" />
              </g>

              {/* Distribution route */}
              <path
                d={distributionPath}
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="6 4"
                strokeLinecap="round"
                markerEnd="url(#distArrow)"
                opacity="0.6"
              />
              <circle r="2.5" fill="#10b981" opacity="0.6">
                <animateMotion dur="4s" repeatCount="indefinite" begin="1s" path={distributionPath} />
              </circle>

              {/* Hover Tooltip */}
              {activeRegion && (
                <g className="pointer-events-none">
                  <rect 
                    x={activeRegion === 'greatLakes' ? 250 : activeRegion === 'poland' ? 680 : 720} 
                    y={activeRegion === 'greatLakes' ? 355 : activeRegion === 'poland' ? 320 : 260} 
                    width="220" 
                    height="48" 
                    rx="6" 
                    fill="rgba(15, 23, 42, 0.95)"
                  />
                  <text 
                    x={activeRegion === 'greatLakes' ? 360 : activeRegion === 'poland' ? 790 : 830} 
                    y={activeRegion === 'greatLakes' ? 375 : activeRegion === 'poland' ? 340 : 280} 
                    fill="white" 
                    fontSize="11" 
                    fontWeight="500" 
                    textAnchor="middle"
                  >
                    {activeRegion === 'greatLakes' && "Fish imported from Canada's Great Lakes"}
                    {activeRegion === 'poland' && "Central distribution hub"}
                    {activeRegion === 'mazury' && t("sourcing.legend.mazury")}
                  </text>
                  <text 
                    x={activeRegion === 'greatLakes' ? 360 : activeRegion === 'poland' ? 790 : 830} 
                    y={activeRegion === 'greatLakes' ? 392 : activeRegion === 'poland' ? 357 : 297} 
                    fill="#94a3b8" 
                    fontSize="10" 
                    textAnchor="middle"
                  >
                    {activeRegion === 'greatLakes' && "Ryby importowane z Wielkich Jezior Kanady"}
                    {activeRegion === 'poland' && "Centralne centrum dystrybucji"}
                    {activeRegion === 'mazury' && "Jeziora Mazurskie"}
                  </text>
                </g>
              )}

              {/* Distribution tooltip - appears when fish reaches Poland */}
              {showDistributionTooltip && !activeRegion && (
                <g className="pointer-events-none">
                  <rect x="650" y="280" width="240" height="48" rx="6" fill="rgba(15, 23, 42, 0.95)">
                    <animate attributeName="opacity" values="0;1;1;0" dur="2.5s" />
                  </rect>
                  <text x="770" y="300" fill="white" fontSize="11" fontWeight="500" textAnchor="middle">
                    <animate attributeName="opacity" values="0;1;1;0" dur="2.5s" />
                    Distribution to Masurian Lakes and local farms
                  </text>
                  <text x="770" y="317" fill="#94a3b8" fontSize="10" textAnchor="middle">
                    <animate attributeName="opacity" values="0;1;1;0" dur="2.5s" />
                    Dystrybucja do Mazur i lokalnych hodowli
                  </text>
                </g>
              )}

              {/* Legend */}
              <g className="pointer-events-none">
                <rect x="30" y="400" width="190" height="80" rx="6" fill="white" fillOpacity="0.95" stroke="#e2e8f0" className="dark:fill-slate-800 dark:stroke-slate-700" />
                <circle cx="48" cy="422" r="5" fill="url(#lakeGradient)" />
                <text x="62" y="426" className="fill-slate-600 dark:fill-slate-300 text-xs font-medium">{t("sourcing.legend.greatLakes")}</text>
                <circle cx="48" cy="444" r="5" fill="url(#polandGradient)" />
                <text x="62" y="448" className="fill-slate-600 dark:fill-slate-300 text-xs font-medium">{t("sourcing.legend.poland")}</text>
                <circle cx="48" cy="466" r="5" fill="#10b981" />
                <text x="62" y="470" className="fill-slate-600 dark:fill-slate-300 text-xs font-medium">{t("sourcing.legend.mazury")}</text>
              </g>
            </svg>
          </div>

          {/* Bottom bar with trust signal and CTA */}
          <div className="p-5 flex flex-col gap-4 bg-white/60 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-700">
            {/* Trust signal - centered */}
            <div className="flex items-center justify-center gap-2 text-slate-600 dark:text-slate-400">
              <Shield className="w-4 h-4 text-slate-500" />
              <span className="text-sm font-medium">{t("sourcing.trustSignal")}</span>
            </div>

            {/* CTA Button - centered */}
            <div className="flex justify-center">
              <Button 
                variant="default" 
                size="lg"
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                data-testid="button-sourcing-cta"
              >
                {t("sourcing.cta")}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes dashMove {
          0% { stroke-dashoffset: 30; }
          100% { stroke-dashoffset: 0; }
        }
        .animate-dash {
          animation: dashMove 3s linear infinite;
        }
      `}</style>
    </section>
  );
}
