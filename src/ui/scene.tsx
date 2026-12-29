/** Illustration de l'accueil : une maison en coupe, reliée par un même réseau. Purement décorative. */
export const Scene = () => (
  <svg class="scene" viewBox="0 0 520 300" aria-hidden="true">
    <path class="s-back" d="M0 300V120L130 30l150 90 90-46 150 78v148z" />
    <path class="s-house" d="M60 300V128L236 26l176 102v172z" /><path class="s-roof" d="M40 138L236 22l196 116-10 16L236 44 50 154z" />
    <path class="s-room" d="M78 136L236 46l158 90v68H78z" /><path class="s-room low" d="M78 212h316v88H78z" />
    <path class="s-red" d="M176 128v64h100V96h64v40" /><path class="s-red" d="M200 192v56h40" />
    <path class="s-blue" d="M160 128v72h206v-22" /><path class="s-blue" d="M162 200h-32v28" /><path class="s-blue" d="M348 200v76h-52" />
    <g><rect class="s-white" x="140" y="74" width="56" height="60" rx="7" /><path class="s-flame" d="M168 120c-12-12-8-20 0-30 8 10 12 18 0 30z" /><rect class="s-ink" x="158" y="122" width="20" height="6" rx="2" /></g>
    <g><rect class="s-white" x="318" y="134" width="60" height="46" rx="5" /><path class="s-line" d="M330 141v32M342 141v32M354 141v32M366 141v32" /></g>
    <g><path class="s-white" d="M100 232h62c0 20-12 28-31 28s-31-8-31-28z" /><path class="s-line" d="M131 232v-14h14v6" /><path class="s-line" d="M131 260v14c0 14 18 14 18 0" /></g>
    <g><rect class="s-white" x="236" y="230" width="60" height="56" rx="5" /><path class="s-line" d="M248 238v40M260 238v40M272 238v40M284 238v40" /></g>
    <g><rect class="s-white" x="432" y="226" width="78" height="56" rx="7" /><circle class="s-ink" cx="480" cy="254" r="21" /><circle class="s-white" cx="480" cy="254" r="4" /><path class="s-blade" d="M480 254c-3-12 4-17 9-15 1 7-3 12-9 15zM480 254c12 3 14 11 11 15-7-1-11-7-11-15zM480 254c-9 9-17 7-19 3 5-6 12-6 19-3z" /><path class="s-ink" d="M440 282h14v10h-14zM488 282h14v10h-14z" /></g>
    <path class="s-red" d="M434 246h-86" /><path class="s-ground" d="M0 292h520v8H0z" />
  </svg>
);
