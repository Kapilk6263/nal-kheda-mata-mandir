// Shared 3D tactile button styles matching the Astro Experience CTA button

const BASE_3D =
  "transition-[transform,filter,box-shadow] duration-200 hover:-translate-y-0.5 hover:brightness-[1.04] active:translate-y-[3px]";

export const BTN_3D_GREEN = `${BASE_3D} border border-[#15803d]/60 bg-gradient-to-b from-[#2fe06e] via-[#22c55e] to-[#16a34a] text-white shadow-[0_8px_20px_-6px_rgba(22,163,74,0.6),0_4px_0_#15803d,inset_0_1px_0_rgba(255,255,255,0.45)] hover:shadow-[0_12px_24px_-6px_rgba(22,163,74,0.65),0_5px_0_#15803d,inset_0_1px_0_rgba(255,255,255,0.5)] active:shadow-[0_3px_10px_-4px_rgba(22,163,74,0.55),0_1px_0_#15803d]`;

export const BTN_3D_GOLD = `${BASE_3D} border border-[#b57415]/60 bg-gradient-to-b from-[#f8d576] via-[#eab143] to-[#d99527] text-[#3f1f04] shadow-[0_8px_20px_-6px_rgba(196,130,20,0.6),0_4px_0_#b57415,inset_0_1px_0_rgba(255,255,255,0.65)] hover:shadow-[0_12px_24px_-6px_rgba(196,130,20,0.65),0_5px_0_#b57415,inset_0_1px_0_rgba(255,255,255,0.7)] active:shadow-[0_3px_10px_-4px_rgba(196,130,20,0.55),0_1px_0_#b57415]`;

export const BTN_3D_ORANGE = `${BASE_3D} border border-[#9a3412]/60 bg-gradient-to-b from-[#fb923c] via-[#ea580c] to-[#c2410c] text-white shadow-[0_8px_20px_-6px_rgba(194,65,12,0.55),0_4px_0_#9a3412,inset_0_1px_0_rgba(255,255,255,0.4)] hover:shadow-[0_12px_24px_-6px_rgba(194,65,12,0.6),0_5px_0_#9a3412,inset_0_1px_0_rgba(255,255,255,0.45)] active:shadow-[0_3px_10px_-4px_rgba(194,65,12,0.5),0_1px_0_#9a3412]`;

export const BTN_3D_CREAM = `${BASE_3D} border border-[#d6b77b] bg-gradient-to-b from-[#ffffff] via-[#fff9ee] to-[#f6ebd3] text-[#4a2606] shadow-[0_6px_14px_-6px_rgba(146,102,30,0.35),0_3px_0_#c9a66b,inset_0_1px_0_rgba(255,255,255,0.95)] hover:shadow-[0_9px_18px_-6px_rgba(146,102,30,0.4),0_4px_0_#c9a66b,inset_0_1px_0_rgba(255,255,255,1)] active:shadow-[0_2px_6px_-3px_rgba(146,102,30,0.35),0_1px_0_#c9a66b]`;

export const BTN_3D_GLASS = `${BASE_3D} border border-white/35 bg-gradient-to-b from-white/25 via-white/15 to-white/10 text-primary-foreground shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45),0_3px_0_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-sm hover:border-gold/70 hover:text-gold active:shadow-[0_2px_6px_-3px_rgba(0,0,0,0.4),0_1px_0_rgba(0,0,0,0.35)]`;

export const BTN_3D_INSTAGRAM = `${BASE_3D} border border-[#9d174d]/60 bg-gradient-to-b from-[#f58529] via-[#dc2743] to-[#bc1888] text-white shadow-[0_6px_16px_-5px_rgba(220,39,67,0.5),0_3px_0_#8a1253,inset_0_1px_0_rgba(255,255,255,0.4)] hover:shadow-[0_9px_20px_-5px_rgba(220,39,67,0.55),0_4px_0_#8a1253,inset_0_1px_0_rgba(255,255,255,0.45)] active:shadow-[0_2px_8px_-3px_rgba(220,39,67,0.45),0_1px_0_#8a1253]`;

export const BTN_3D_YOUTUBE = `${BASE_3D} border border-[#990000]/60 bg-gradient-to-b from-[#ff3b3b] via-[#ff0000] to-[#cc0000] text-white shadow-[0_6px_16px_-5px_rgba(255,0,0,0.45),0_3px_0_#8f0000,inset_0_1px_0_rgba(255,255,255,0.4)] hover:shadow-[0_9px_20px_-5px_rgba(255,0,0,0.5),0_4px_0_#8f0000,inset_0_1px_0_rgba(255,255,255,0.45)] active:shadow-[0_2px_8px_-3px_rgba(255,0,0,0.4),0_1px_0_#8f0000]`;

export const BTN_3D_RED_SOFT = `${BASE_3D} border border-red-300 bg-gradient-to-b from-[#fff5f5] via-[#fee2e2] to-[#fecaca] text-red-800 shadow-[0_5px_12px_-5px_rgba(220,38,38,0.3),0_3px_0_#e57373,inset_0_1px_0_rgba(255,255,255,0.8)] active:shadow-[0_2px_6px_-3px_rgba(220,38,38,0.3),0_1px_0_#e57373]`;
