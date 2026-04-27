"use client";

import React, { useRef, useEffect, useState } from "react";
import { Star, Quote, Users, Settings, FlaskConical, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "N Vijay Kumar",
    role: " Founder, Managing Director",
    quote:
      "N. Vijay Kumar is the Founder and Director. Experience over  over 20 years in the areas of Hydraulics, SPMs and Telescopic Masts.Granted a Patent by Govt. of India for : INTERNAL HYDRAULIC TELESCOPIC MAST.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200",
  },
  {
    name: "C.Praveen Chandra",
    role: "Director (Strategy & Business Development)",
    quote:
      "Post graduate in Metallurgy from IISc, Bengaluru. Worked for Tata Steel, flagship of Tata Group.  Experience of nearly 20 years of strategy and business development. Widely travelled abroad and has exposure to Industries in India and abroad.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200",
  },
  {
    name: "SR Murthy",
    role: "Head-Business Excellence",
    quote:
      "He has over 30 years of Experience in the field of Mechanical Engineering. He is associated with Excel Ardor Pvt. Ltd., since its inception. Over the last 15 years, he has been associated with leading industries in India.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200",
  },
  {
    name: "S.R. Oruganti",
    role: "Head-SCM",
    quote:
      "Graduate in Mechanical Engineering. MBA from XLRI. Nearly 30 years of industry experience",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200",
  },
  {
    name: "Ch Sudheer",
    role: "Design Engineer (Mechanical)",
    quote:
      "Mechanical Engineering Graduate . Having 5 Years of Experience in Designing of Masts & SPMs and Production Management.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
  },
  {
    name: "P Prasad",
    role: "Technical Consultant (Mechanical)",
    quote:
      "Holds Masters in Mechanical engineering. Having experience of 30years in the field of designing , Manufacturing, Planning, Quality and Troubleshooting.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
  },
  {
    name: "N Rajasekhar",
    role: "Engineer (Mechanical)",
    quote:
      "Diploma Graduate. Having 12 Year of Experience in the field of Fitter and Supervising the workshop",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
  },
  {
    name: "Rajesh",
    role: "QA",
    quote:
      "Mechanical Engineering Graduate. Having 3 Years of Experience in Design and QA of Engineering Precision Components, Telescopic Masts .",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
  },
  {
    name: "Sunny",
    role: "Designer",
    quote:
      "Mechanical Engineering Graduate. Having 3 Years of Experience in Designing of Engineering Precision Components.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
  },

];

const machineryList = [
  { id: 1, name: "CNC Lathe", qty: 5 },
  { id: 2, name: "CNC Milling", qty: 2 },
  { id: 3, name: "6 Mtr Honing Machine", qty: 1 },
  { id: 4, name: "3 Mtr Honing Machine", qty: 2 },
  { id: 5, name: "2 Mtr Honing Machine", qty: 1 },
  { id: 6, name: "Mig Welding Machine", qty: 1 },
  { id: 7, name: "Tig Welding Machine", qty: 2 },
  { id: 8, name: "Arc Welding Machine", qty: 2 },
  { id: 9, name: "14 Feet Lathe Machine", qty: 1 },
  { id: 10, name: "10 Feet Lathe Machine", qty: 1 },
  { id: 11, name: "Drilling Machine", qty: 1 },
  { id: 12, name: "Bandsaw Cutting Machine", qty: 3 },
  { id: 13, name: "Bench Grinding Machine", qty: 2 },
  { id: 14, name: "Cutoff wheel machine", qty: 3 },
  { id: 15, name: "8\" Hand Grinding Machine", qty: 3 },
  { id: 16, name: "2\" Hand Grinding Machine", qty: 3 },
  { id: 17, name: "Compressor with accessories", qty: 1 },
  { id: 18, name: "Hydraulic Test Rig 450 BAR", qty: 1 },
  { id: 19, name: "Hydraulic Bending Machine", qty: 1 },
  { id: 20, name: "Thermal Spray Coating Machine", qty: 1 },
  { id: 21, name: "Poly Urea Coating Machine", qty: 1 },
  { id: 22, name: "Gas Cutting Unit", qty: 1 },
  { id: 23, name: "4 Mtr Vertical Honing Machine", qty: 1 },
];

const testEquipmentList = [
  { id: 1, name: "Vernier Caliper", qty: 3 },
  { id: 2, name: "Height Guage", qty: 1 },
  { id: 3, name: "Bore Guage", qty: 4 },
  { id: 4, name: "Micro Meter", qty: 2 },
  { id: 5, name: "Digital Vernier", qty: 3 },
  { id: 6, name: "Surface Table", qty: 1 },
  { id: 7, name: "Hardness Test Machine", qty: 1 },
  { id: 8, name: "Fixtures & Jigs", qty: 2 },
  { id: 9, name: "Hydraulic Test Rig 450 BAR", qty: 1 },
  { id: 10, name: "Electronic Weighing Machine 500 Kgs", qty: 1 },
  { id: 11, name: "Ultrasonic Thickness Guage", qty: 1 },
  { id: 12, name: "Plug and Ring Guages", qty: 20 },
  { id: 13, name: "Radius and Filler Guage", qty: 2 },
  { id: 14, name: "Slip Guges(82set)", qty: 1 },
  { id: 15, name: "Digital Micrometer(0-50mm)", qty: 1 },
  { id: 16, name: " Ball Micrometer(0-25mm)", qty: 1 },
  { id: 17, name: "Blade Micrometer(0-25mm)", qty: 1 },
];


// Tripled so the loop is seamless on all screen sizes
const tripled = [...testimonials, ...testimonials, ...testimonials];

/* ── Individual Card ─────────────────────────────────────── */
function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "320px",
        flexShrink: 0,
        background: hovered ? "rgba(0,0,0,0.03)" : "transparent",
        border: hovered ? "1px solid rgba(0,0,0,0.15)" : "1px solid rgba(0,0,0,0.08)",
        borderRadius: "16px",
        padding: "28px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "20px",
        boxShadow: hovered ? "0 20px 50px rgba(0,0,0,0.1)" : "0 4px 24px rgba(0,0,0,0.05)",
        transform: hovered ? "scale(1.04) translateY(-5px)" : "scale(1) translateY(0)",
        transition: "transform 0.35s cubic-bezier(0.16,1,0.3,1), box-shadow 0.35s ease, border-color 0.35s ease, background 0.35s ease",
        cursor: "default",
        minHeight: "240px",
        userSelect: "none",
      }}
    >
      {/* Stars */}
      <div>

        <div style={{ position: "relative" }}>
          <Quote
            size={22}
            style={{
              position: "absolute",
              top: "-8px",
              left: "-4px",
              color: "rgba(0,0,0,0.08)",
              transform: "rotate(-12deg)",
            }}
          />
          <p
            style={{
              fontSize: "14.5px",
              lineHeight: "1.75",
              color: "#000000",
              fontWeight: 400,
              fontStyle: "italic",
              transition: "color 0.3s ease",
            }}
          >
            &ldquo;{t.quote}&rdquo;
          </p>
        </div>
      </div>

      {/* Profile */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          borderTop: "1px solid rgba(0,0,0,0.08)",
          paddingTop: "18px",
        }}
      >
        <div
          style={{
            width: "46px",
            height: "46px",
            borderRadius: "50%",
            overflow: "hidden",
            border: hovered ? "2px solid #000" : "1px solid rgba(0,0,0,0.1)",
            flexShrink: 0,
            transition: "border 0.3s ease",
          }}
        >
          <img
            loading="lazy"
            src={t.avatar}
            alt={t.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div style={{ overflow: "hidden" }}>
          <p
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "#000000",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {t.name}
          </p>
          <p
            style={{
              fontSize: "11px",
              fontWeight: 600,
              color: "#000000",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              marginTop: "2px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {t.role}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Main Section ────────────────────────────────────────── */
const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isPaused = useRef(false);
  const posX = useRef(0);
  const rafId = useRef<number | null>(null);
  const [activeView, setActiveView] = useState<"machinery" | "tools" | null>(null);

  // Lock scroll when modal is open
  useEffect(() => {
    if (activeView) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [activeView]);



  /* ── rAF scroll loop ── */
  useEffect(() => {
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!track || !section) return;

    let isVisible = true;
    const observer = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
    }, { threshold: 0 });
    observer.observe(section);

    const SPEED = 0.6; // px per frame — silky smooth

    const loop = () => {
      if (!isPaused.current && track && isVisible) {
        posX.current -= SPEED;

        // Reset when we've scrolled exactly one-third (the original set)
        const halfWidth = track.scrollWidth / 3;
        if (Math.abs(posX.current) >= halfWidth) {
          posX.current = 0;
        }

        track.style.transform = `translate3d(${posX.current}px, 0, 0)`; // translate3d is hardware accelerated
      }
      rafId.current = requestAnimationFrame(loop);
    };

    rafId.current = requestAnimationFrame(loop);
    return () => {
      observer.disconnect();
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      style={{ position: "relative", overflow: "hidden", background: "#F2EDE7", padding: "10px 0 40px" }}
    >
      {/* Parallax BG */}


      {/* Header */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 40px 24px",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div className="flex flex-col">
            <span className="text-blue-600 font-bold text-[12px] md:text-[14px] tracking-[0.25em] uppercase mb-8 inline-block">
              Our Leadership
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-black leading-[1.1] mb-4">
              The Minds Behind <br />
              <span className="text-black/30 italic font-light tracking-tighter">The Machinery</span>
            </h2>
            <p className="text-black/60 font-medium text-lg md:text-xl max-w-2xl leading-relaxed">
              Decades of specialized mastery in hydraulics, metallurgy, and strategic operations powering Indian defense.
            </p>
          </div>

          {/* Toggle Buttons */}
          <div className="flex bg-white/50 backdrop-blur-md p-1.5 rounded-2xl border border-black/5 self-start md:self-end mt-12">
            <button
              onClick={() => setActiveView("machinery")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-500 text-[13px] font-bold tracking-wider uppercase ${activeView === "machinery"
                ? "bg-black text-white shadow-lg"
                : "text-black/40 hover:text-black hover:bg-black/5"
                }`}
            >
              <Settings size={16} />
              Machinery
            </button>
            <button
              onClick={() => setActiveView("tools")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-500 text-[13px] font-bold tracking-wider uppercase ${activeView === "tools"
                ? "bg-black text-white shadow-lg"
                : "text-black/40 hover:text-black hover:bg-black/5"
                }`}
            >
              <FlaskConical size={16} />
              Test Tools
            </button>
          </div>
        </motion.div>
      </div>

      {/* Content Area (Leadership Marquee - Always present as background) */}
      <div
        className="relative z-10 mt-12 mb-20 max-w-[1200px] mx-auto px-10"
        onMouseEnter={() => { isPaused.current = true; }}
        onMouseLeave={() => { isPaused.current = false; }}
        style={{ overflow: "hidden", padding: "20px 0" }}
      >
        <div
          ref={trackRef}
          style={{
            display: "flex",
            gap: "18px",
            width: "max-content",
            willChange: "transform",
          }}
        >
          {tripled.map((t, idx) => (
            <TestimonialCard key={idx} t={t} />
          ))}
        </div>
      </div>

      {/* Glassmorphic Table Modal Overlay */}
      <AnimatePresence>
        {activeView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-start justify-center p-4 md:p-12 pt-24 md:pt-32 backdrop-blur-2xl bg-black/40 overflow-y-auto"
            onClick={() => setActiveView(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl max-h-[90vh] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-10 md:p-14 border-b border-black/5 bg-[#F9F8F6]">
                <div>
                  <h3 className="text-3xl font-black tracking-tight text-black">
                    {activeView === "machinery" ? "LIST OF MACHINERY" : "LIST OF TEST EQUIPMENT / TOOLS"}
                  </h3>
                  <p className="text-black/40 text-sm font-bold tracking-widest uppercase mt-2">
                    Excel Ardor Engineering Precision
                  </p>
                </div>
                <button
                  onClick={() => setActiveView(null)}
                  className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl"
                >
                  <X size={24} />
                </button>
              </div>
              {/* Table Content */}
              <div
                className="flex-1 overflow-auto custom-scrollbar"
                data-lenis-prevent
              >
                <table className="w-full text-left border-separate border-spacing-0">
                  <thead className="sticky top-0 z-20 bg-[#F9F8F6] shadow-[0_4px_12px_rgba(0,0,0,0.03)] border-b border-black/5">
                    <tr>
                      <th className="p-8 text-[12px] font-black tracking-[0.2em] uppercase text-black/40 border-b border-black/5 w-32 pl-12">S.No.</th>
                      <th className="p-8 text-[12px] font-black tracking-[0.2em] uppercase text-black/40 border-b border-black/5">Description / Name of Asset</th>
                      <th className="p-8 text-[12px] font-black tracking-[0.2em] uppercase text-black/40 border-b border-black/5 text-right w-40 pr-12">Quantity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {(activeView === "machinery" ? machineryList : testEquipmentList).map((item, idx) => (
                      <tr
                        key={idx}
                        className="group hover:bg-black/[0.02] transition-colors"
                      >
                        <td className="p-8 border-b border-black/5 font-mono text-sm text-black/40 pl-12">{item.id}</td>
                        <td className="p-8 border-b border-black/5 font-bold text-black group-hover:pl-10 transition-all duration-300">{item.name}</td>
                        <td className="p-8 border-b border-black/5 text-right pr-12">
                          <span className="inline-block px-5 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-black tracking-widest uppercase shadow-sm">
                            {item.qty}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Modal Footer */}
              <div className="p-6 bg-[#F9F8F6] border-top border-black/5 flex justify-center">
                <p className="text-[10px] font-bold text-black/20 uppercase tracking-[0.3em]">
                  Precision Powered by Excel Ardor
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Testimonials;