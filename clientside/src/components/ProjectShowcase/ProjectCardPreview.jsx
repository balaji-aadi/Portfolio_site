import React, { useEffect, useRef, useState } from "react";
import {
  FiPause,
  FiPlay,
  FiShield,
  FiMapPin,
  FiCheckCircle,
  FiLayers,
  FiClock,
  FiActivity,
  FiFileText,
  FiLock,
  FiTruck,
  FiCreditCard,
  FiSun,
  FiDatabase,
  FiUsers,
  FiCode
} from "react-icons/fi";

const StageShell = ({
  variant = "framed",
  dark = false,
  topLeft,
  topRight,
  children,
  className = ""
}) => {
  const frameClasses =
    variant === "flush"
      ? "w-full h-full flex flex-col justify-between"
      : "w-full h-full rounded-2xl border border-neutral-200 overflow-hidden flex flex-col justify-between";

  const themeClasses = dark
    ? "bg-[#111827] text-white"
    : "bg-neutral-50 text-[#111827]";

  return (
    <div
      className={`relative ${frameClasses} ${themeClasses} ${className}`}
      style={
        !dark
          ? {
              backgroundImage:
                "radial-gradient(rgba(17,24,39,0.08) 1px, transparent 1px)",
              backgroundSize: "16px 16px"
            }
          : undefined
      }
    >
      {/* Top Bar */}
      <div
        className={`flex items-center justify-between px-4 py-3 border-b shrink-0 ${
          dark ? "border-white/10 bg-white/5" : "border-neutral-200/80 bg-white/80 backdrop-blur-sm"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0 text-[11px] font-mono font-semibold truncate">
          {topLeft}
        </div>
        {topRight && <div className="shrink-0">{topRight}</div>}
      </div>

      {/* Stage Body */}
      <div className="relative flex-1 p-4 flex flex-col justify-center">
        {children}
      </div>
    </div>
  );
};

export const ProjectCardPreview = ({
  project,
  interactive = true,
  variant = "framed",
  className = ""
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const isVideo =
    project.media &&
    (project.media.endsWith(".mp4") || project.media.endsWith(".webm"));

  useEffect(() => {
    if (!isVideo || !videoRef.current) return;
    const timer = setTimeout(() => {
      if (!videoRef.current) return;
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        setIsPlaying(true);
      }
    }, 450);
    return () => clearTimeout(timer);
  }, [isVideo, project.media]);
  const mediaUrl = project.media
    ? project.media.startsWith("/")
      ? project.media
      : `/${project.media}`
    : null;
  const posterUrl = project.posterMedia
    ? project.posterMedia.startsWith("/")
      ? project.posterMedia
      : `/${project.posterMedia}`
    : undefined;

  const togglePlay = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const frameClass =
    variant === "flush"
      ? "relative w-full h-full overflow-hidden"
      : "relative w-full h-full rounded-2xl overflow-hidden border border-neutral-200";

  // 1. Real Video Showcase (CRM)
  if (isVideo && mediaUrl) {
    return (
      <div className={`${frameClass} bg-[#111827] ${className}`}>
        <video
          ref={videoRef}
          src={mediaUrl}
          poster={posterUrl}
          preload="metadata"
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/50 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E34234] text-white text-[10px] font-mono font-bold tracking-wider uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Live Video Demo
          </span>
          <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white/90 text-[10px] font-mono border border-white/15">
            Multi-Branch CRM
          </span>
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
          {interactive ? (
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 hover:bg-[#E34234] text-white text-[11px] font-mono backdrop-blur-md border border-white/20 transition-colors cursor-pointer"
              aria-label={isPlaying ? "Pause preview video" : "Play preview video"}
            >
              {isPlaying ? <FiPause size={12} /> : <FiPlay size={12} />}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>
          ) : (
            <span />
          )}
          <span className="text-[10px] font-mono font-semibold text-white/90 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
            Kanban &amp; Quotations
          </span>
        </div>
      </div>
    );
  }

  // 2. Real Screenshot Showcase (ESS Platform)
  if (mediaUrl) {
    return (
      <div className={`${frameClass} bg-neutral-100 ${className}`}>
        <img
          src={mediaUrl}
          alt={project.title}
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/40 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111827]/75 to-transparent" />

        <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 rounded-full bg-[#111827]/85 backdrop-blur-md text-white text-[10px] font-mono font-bold uppercase tracking-wider border border-white/15">
            Production UI
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/90 text-[#111827] text-[10px] font-mono font-bold shadow-sm">
            HRMS Core
          </span>
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[10px] font-mono text-white gap-2">
          <span className="bg-[#111827]/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15 inline-flex items-center gap-1.5 truncate">
            <FiMapPin size={11} className="text-[#E34234] shrink-0" />
            100m Geofence
          </span>
          <span className="bg-[#111827]/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15 shrink-0">
            Payroll Synced
          </span>
        </div>
      </div>
    );
  }

  // 3. Tailored Architectural Stages for NDA Projects
  if (project.id === "e-delivery-ghana") {
    return (
      <StageShell
        variant={variant}
        className={className}
        topLeft={
          <>
            <FiTruck className="text-[#E34234] shrink-0" size={14} />
            <span className="text-[#111827]">Multi-Vendor Dispatch</span>
          </>
        }
        topRight={
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#FFF3F1] text-[#E34234] border border-[#FECDC9]">
            Event-Driven
          </span>
        }
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[11px] font-mono">
            <div className="flex-1 bg-white rounded-xl border border-neutral-200 p-2.5 text-center shadow-sm">
              <div className="text-[#E34234] font-bold">PWA 3G</div>
              <div className="text-[10px] text-neutral-500 mt-0.5">Sub-2s Load</div>
            </div>
            <span className="text-[#E34234] font-bold">→</span>
            <div className="flex-1 bg-white rounded-xl border border-neutral-200 p-2.5 text-center shadow-sm">
              <div className="text-[#111827] font-bold">Redis</div>
              <div className="text-[10px] text-neutral-500 mt-0.5">-70% DB Load</div>
            </div>
            <span className="text-[#E34234] font-bold">→</span>
            <div className="flex-1 bg-white rounded-xl border border-neutral-200 p-2.5 text-center shadow-sm">
              <div className="text-[#111827] font-bold">Hubtel</div>
              <div className="text-[10px] text-neutral-500 mt-0.5">MoMo Pay</div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 px-3.5 py-2.5 flex items-center justify-between text-xs shadow-sm">
            <span className="font-semibold text-[#111827] flex items-center gap-2">
              <FiCreditCard className="text-[#E34234]" size={14} />
              2-Phase Order Settlement
            </span>
            <span className="text-[10px] font-mono font-bold text-[#E34234]">
              Accra • GH
            </span>
          </div>
        </div>
      </StageShell>
    );
  }

  if (project.id === "cash-crop-ghana") {
    return (
      <StageShell
        variant={variant}
        className={className}
        topLeft={
          <>
            <FiSun className="text-[#E34234] shrink-0" size={14} />
            <span className="text-[#111827]">Direct Farm-to-Buyer</span>
          </>
        }
        topRight={
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#111827] text-white">
            QA Verified
          </span>
        }
      >
        <div className="space-y-3">
          <div className="bg-white rounded-xl border border-neutral-200 p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-bold text-[#111827]">
                Harvest Freshness Lifecycle
              </span>
              <span className="font-mono font-bold text-[#E34234]">
                Grade A · 96%
              </span>
            </div>
            <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
              <div className="h-full w-[92%] bg-[#E34234] rounded-full" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="bg-white rounded-xl border border-neutral-200 px-3 py-2.5 flex items-center gap-2">
              <FiCheckCircle className="text-[#E34234] shrink-0" size={14} />
              <span className="font-semibold text-[#111827] truncate">
                Farmer Portal
              </span>
            </div>
            <div className="bg-white rounded-xl border border-neutral-200 px-3 py-2.5 flex items-center gap-2">
              <FiCheckCircle className="text-[#111827] shrink-0" size={14} />
              <span className="font-semibold text-[#111827] truncate">
                Cloudinary CDN
              </span>
            </div>
          </div>
        </div>
      </StageShell>
    );
  }

  if (project.id === "groomer-dubai") {
    return (
      <StageShell
        variant={variant}
        dark
        className={className}
        topLeft={
          <>
            <span className="w-2 h-2 rounded-full bg-[#E34234] animate-pulse" />
            <span className="text-white">Live Van Dispatch Telemetry</span>
          </>
        }
        topRight={
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#E34234] text-white">
            WSS Socket.io
          </span>
        }
      >
        <div className="space-y-3">
          <div className="rounded-xl border border-white/15 bg-white/5 p-3 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase">
                Geospatial Matching
              </div>
              <div className="text-xs sm:text-sm font-bold text-white mt-0.5">
                MongoDB 2dsphere Proximity
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-[#E34234]/20 text-[#E34234] border border-[#E34234]/40">
              Dubai, UAE
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {["Customer", "Groomer", "Admin"].map((role) => (
              <div
                key={role}
                className="rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-center"
              >
                <div className="text-[11px] font-bold text-white">{role}</div>
                <div className="text-[9px] font-mono text-[#E34234] font-bold mt-0.5">
                  ● Synced
                </div>
              </div>
            ))}
          </div>
        </div>
      </StageShell>
    );
  }

  if (project.id === "outbox-gym-dubai") {
    return (
      <StageShell
        variant={variant}
        className={className}
        topLeft={
          <>
            <FiClock className="text-[#E34234] shrink-0" size={14} />
            <span className="text-[#111827]">Conflict-Free Matrix</span>
          </>
        }
        topRight={
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#FFF3F1] text-[#E34234] border border-[#FECDC9]">
            0 Overlaps
          </span>
        }
      >
        <div className="space-y-2.5">
          <div className="bg-white rounded-xl border border-neutral-200 p-3 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#111827]">
                09:00 AM · Strength Session
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#FFF3F1] text-[#E34234]">
                Peak Rate
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-neutral-500">
              <span>13:00 PM · Conditioning</span>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-neutral-100 text-[#111827]">
                Off-Peak
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 px-3.5 py-2 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#111827] flex items-center gap-1.5">
              <FiActivity className="text-[#E34234]" size={13} />
              Chart.js Member Progress
            </span>
            <span className="text-[10px] font-mono text-neutral-500">
              Aggregated
            </span>
          </div>
        </div>
      </StageShell>
    );
  }

  if (project.id === "khayate-tailor-dubai") {
    return (
      <StageShell
        variant={variant}
        className={className}
        topLeft={
          <>
            <FiLayers className="text-[#E34234] shrink-0" size={14} />
            <span className="text-[#111827]">Bespoke Cut Configurator</span>
          </>
        }
        topRight={
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#111827] text-white">
            Framer Motion
          </span>
        }
      >
        <div className="space-y-3">
          <div className="bg-white rounded-xl border border-neutral-200 p-3 shadow-sm">
            <div className="text-[10px] font-mono uppercase text-neutral-400 mb-2">
              Layered Garment Specs
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Italian Wool", "Mandarin Collar", "French Cuff"].map((item) => (
                <span
                  key={item}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#FFF3F1] text-[#111827] border border-[#FECDC9]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 px-3.5 py-2 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#111827] flex items-center gap-1.5">
              <FiLock className="text-[#E34234]" size={12} />
              Measurement Vault v3
            </span>
            <span className="font-mono text-[10px] font-bold text-[#E34234]">
              QR Handover
            </span>
          </div>
        </div>
      </StageShell>
    );
  }

  if (project.id === "quik-invoice") {
    return (
      <StageShell
        variant={variant}
        dark
        className={className}
        topLeft={
          <>
            <FiFileText className="text-[#E34234] shrink-0" size={14} />
            <span className="text-white">MySQL ACID Billing Engine</span>
          </>
        }
        topRight={
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-white border border-white/20">
            SELECT FOR UPDATE
          </span>
        }
      >
        <div className="space-y-2.5">
          <div className="rounded-xl border border-white/15 bg-white/5 overflow-hidden">
            <div className="divide-y divide-white/10 text-[11px]">
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono font-bold text-white shrink-0">
                    INV-2041
                  </span>
                  <span className="font-mono font-semibold text-neutral-300 shrink-0">
                    ₹42,500
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold shrink-0">
                  Paid (Row-Locked)
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono font-bold text-white shrink-0">
                    INV-2042
                  </span>
                  <span className="font-mono font-semibold text-neutral-300 shrink-0">
                    ₹18,200
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-mono font-bold shrink-0">
                  Partial • Verified
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-white/15 bg-white/5 text-[10px] sm:text-[11px] font-mono">
            <span className="text-neutral-300 truncate">
              Integer Paise Math • PDF Engine
            </span>
            <span className="font-bold text-white flex items-center gap-1 shrink-0">
              <FiLock size={11} className="text-[#E34234]" />
              0 Race Conditions
            </span>
          </div>
        </div>
      </StageShell>
    );
  }

  if (project.id === "collab-sync") {
    return (
      <StageShell
        variant={variant}
        dark
        className={className}
        topLeft={
          <>
            <FiUsers className="text-[#E34234] shrink-0" size={14} />
            <span className="text-white">Socket.io Live Workspace</span>
          </>
        }
        topRight={
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            &lt;100ms Sync
          </span>
        }
      >
        <div className="space-y-2.5">
          <div className="rounded-xl border border-white/15 bg-white/5 p-3 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E34234]/20 text-[#FF8A80] border border-[#E34234]/40 text-[10px] font-mono font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E34234] animate-pulse" />
                Aadesh • Editing
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[10px] font-mono font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                Priya • Active
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-lg bg-black/35 border border-white/10 px-2.5 py-2 text-[11px] font-mono">
              <span className="flex items-center gap-1.5 text-neutral-200 truncate">
                <FiCode size={12} className="text-[#E34234] shrink-0" />
                <span className="truncate">syncDocDelta(roomId, ops)</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-white/10 text-emerald-300 text-[10px] font-bold shrink-0">
                Seq v142
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-white/15 bg-white/5 text-[10px] sm:text-[11px] font-mono">
            <span className="text-neutral-300 truncate">
              Debounced MongoDB Snapshots
            </span>
            <span className="font-bold text-white flex items-center gap-1 shrink-0">
              <FiLock size={11} className="text-[#E34234]" />
              JWT Room Auth
            </span>
          </div>
        </div>
      </StageShell>
    );
  }

  // RealEstate ERP & generic fallback
  return (
    <StageShell
      variant={variant}
      dark
      className={className}
      topLeft={
        <>
          <FiDatabase className="text-[#E34234] shrink-0" size={14} />
          <span className="text-white">MySQL Multi-Tenant ERP</span>
        </>
      }
      topRight={
        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-white border border-white/20">
          UAE VAT • 5%
        </span>
      }
    >
      <div className="space-y-2.5">
        <div className="rounded-xl border border-white/15 bg-white/5 overflow-hidden">
          <div className="grid grid-cols-3 bg-white/10 text-neutral-300 text-[10px] font-mono uppercase px-3 py-1.5">
            <span>Unit</span>
            <span>Zone</span>
            <span className="text-right">Status</span>
          </div>
          <div className="divide-y divide-white/10 text-[11px]">
            <div className="grid grid-cols-3 px-3 py-2 items-center">
              <span className="font-mono font-bold text-white">DXB-1042</span>
              <span className="text-neutral-300">Marina</span>
              <span className="text-right font-mono text-[#E34234] font-bold">
                Leased
              </span>
            </div>
            <div className="grid grid-cols-3 px-3 py-2 items-center">
              <span className="font-mono font-bold text-white">DXB-2089</span>
              <span className="text-neutral-300">Downtown</span>
              <span className="text-right font-mono text-neutral-300">
                Reserved
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-white/15 bg-white/5 text-[10px] sm:text-[11px] font-mono">
          <span className="flex items-center gap-1.5 text-neutral-300 truncate">
            <FiFileText size={12} className="text-[#E34234] shrink-0" />
            Idempotent Payment Webhooks
          </span>
          <span className="font-bold text-white flex items-center gap-1 shrink-0">
            <FiShield size={11} className="text-[#E34234]" />
            Audited
          </span>
        </div>
      </div>
    </StageShell>
  );
};

export default ProjectCardPreview;
