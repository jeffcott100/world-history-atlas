// Round 3: badge emblems (one per unit) and guide character
const BADGE_ICONS={
f:`<path d="M30 70 L50 34 L70 70Z" fill="#fff"/><path d="M50 34 L70 70 H56Z" fill="#f3e6d3"/><path d="M38 56H62M34 63H66" stroke="#a78b6d" stroke-width="2"/><circle cx="68" cy="34" r="6" fill="#f0b43c"/>`,
u1:`<path d="M30 46 Q50 34 70 46 L64 46 L64 52 H36 V46Z" fill="#fff"/><path d="M34 60 Q50 50 66 60 L61 60 V66 H39 V60Z" fill="#fff"/><rect x="40" y="52" width="20" height="8" fill="#f3e6d3"/><rect x="42" y="66" width="16" height="8" fill="#f3e6d3"/><rect x="47" y="68" width="6" height="6" fill="#d9776a"/><path d="M50 30V38" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
u2:`<path d="M50 28 V66" stroke="#fff" stroke-width="3"/><path d="M52 30 Q70 46 52 62Z" fill="#fff"/><path d="M48 36 Q36 50 48 62Z" fill="#f3e6d3"/><path d="M32 66 H68 L62 74 H38Z" fill="#fff"/><path d="M26 78 q6 -4 12 0 t12 0 t12 0 t12 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
u3:`<path d="M30 66 L28 40 L40 52 L50 34 L60 52 L72 40 L70 66Z" fill="#f0b43c" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><rect x="30" y="66" width="40" height="7" rx="2" fill="#fff"/><circle cx="50" cy="56" r="4" fill="#fff"/><circle cx="28" cy="40" r="3" fill="#fff"/><circle cx="72" cy="40" r="3" fill="#fff"/><circle cx="50" cy="34" r="3" fill="#fff"/>`,
u4:`<circle cx="50" cy="52" r="22" fill="none" stroke="#fff" stroke-width="3"/><path d="M50 30 L55 52 L50 74 L45 52Z" fill="#fff"/><path d="M50 30 L55 52 H45Z" fill="#e0605a"/><path d="M28 52 L50 48 L72 52 L50 56Z" fill="#f3e6d3"/><circle cx="50" cy="52" r="3" fill="#4f8fb5"/>`,
u5:`<path d="M42 44 H58 L54 58 H46Z" fill="#fff"/><rect x="47" y="58" width="6" height="18" rx="2" fill="#fff"/><path d="M50 22 C60 32 58 38 50 42 C42 38 40 32 50 22Z" fill="#f0b43c"/><path d="M50 30 C54 35 53 38 50 40 C47 38 46 35 50 30Z" fill="#e0605a"/>`,
u6:`<rect x="58" y="28" width="8" height="24" fill="#fff"/><path d="M28 74 V54 L40 46 V54 L52 46 V54 L66 46 V74Z" fill="#fff"/><circle cx="66" cy="22" r="4" fill="#f3e6d3"/><circle cx="72" cy="16" r="3" fill="#f3e6d3" opacity=".8"/><g transform="translate(42 63)"><circle r="6" fill="none" stroke="#8a6fb3" stroke-width="3"/><path d="M0-9V9M-9 0H9M-6-6L6 6M-6 6L6-6" stroke="#8a6fb3" stroke-width="2.5"/><circle r="2.5" fill="#fff"/></g>`,
u7:`<path d="M30 56 Q50 26 70 56Z" fill="#fff"/><path d="M24 58 Q50 50 76 58 Q50 64 24 58Z" fill="#f3e6d3"/><path d="M36 72 C40 66 46 66 50 70 C54 66 60 66 64 72" stroke="#e0605a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="50" cy="73" r="3.5" fill="#e0605a"/>`,
u8:`<circle cx="50" cy="44" r="14" fill="#fff"/><path d="M40 38 q6 2 8 -4 q4 4 10 2 M42 50 q6 -2 10 2" stroke="#3f9a8f" stroke-width="2.5" fill="none"/><rect x="24" y="64" width="16" height="9" rx="4.5" fill="none" stroke="#fff" stroke-width="3.5"/><rect x="60" y="64" width="16" height="9" rx="4.5" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M44 66 l3 3 M56 66 l-3 3 M48 74 l2 -3 l2 3" stroke="#f0b43c" stroke-width="2.5" stroke-linecap="round"/>`
};
const BADGE_NAMES={f:'Cradle of Civilization',u1:'Song Scholar',u2:'Silk & Sea Trader',u3:'Empire Builder',u4:'Ocean Navigator',u5:'Spark of Revolution',u6:'Industrial Pioneer',u7:'Global Conflict Historian',u8:'Independence & Globe'};
function badgeSVG(u,locked,cls){return `<svg class="${cls||'bsvg'}" viewBox="0 0 100 100" role="img" aria-label="${BADGE_NAMES[u.id]} badge${locked?' (locked)':''}">
<circle cx="50" cy="50" r="47" fill="${locked?'#d8d3cb':'#f0b43c'}"/><circle cx="50" cy="50" r="42" fill="${locked?'#bdb7ae':u.color}" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/>
<g ${locked?'filter="url(#bgrey)" opacity=".55"':''}>${BADGE_ICONS[u.id]}</g>
${locked?'<g transform="translate(64 64)"><circle r="13" fill="#fff" stroke="#bdb7ae" stroke-width="2"/><rect x="-6" y="-2" width="12" height="9" rx="2" fill="#7a7484"/><path d="M-3.5 -2 V-5 a3.5 3.5 0 0 1 7 0 V-2" stroke="#7a7484" stroke-width="2" fill="none"/></g>':''}
</svg>`}
const GUIDE_SVG=`<svg viewBox="0 0 60 120" width="44" height="88" aria-hidden="true">
<ellipse cx="30" cy="116" rx="17" ry="3.2" fill="rgba(0,0,0,.18)"/>
<g class="g-l1"><path d="M22 104 L21 114 L27 114.5 Q26 110 25 104Z" fill="#f7b6c8"/><path d="M20.5 114.5 Q24 112 28.5 114.6 L28 116 L21 116Z" fill="#ff6fa3"/><rect x="21" y="114" width="1.2" height="2.6" fill="#d94d86"/></g>
<g class="g-l2"><path d="M33 104 L33.5 114 L39.5 114.5 Q38 110 36 104Z" fill="#f7b6c8"/><path d="M32.5 114.5 Q36 112 40.5 114.6 L40 116 L33 116Z" fill="#ff6fa3"/><rect x="33" y="114" width="1.2" height="2.6" fill="#d94d86"/></g>
<g class="g-gown">
<path d="M23 52 Q12 80 9 106 Q30 112 51 106 Q48 80 37 52Z" fill="#c77dba"/>
<path d="M30 54 Q26 80 22 108 M30 54 Q34 80 39 108 M26 54 Q18 82 15 107 M34 54 Q42 82 45 107" stroke="#a65d9b" stroke-width="1" fill="none" opacity=".7"/>
<path d="M9 106 Q14 102 19 107 Q24 102 30 108 Q36 102 41 107 Q46 102 51 106 Q30 113 9 106Z" fill="#e9b4de"/>
<g fill="#fff" opacity=".85"><circle cx="18" cy="96" r=".9"/><circle cx="30" cy="88" r=".9"/><circle cx="41" cy="97" r=".9"/><circle cx="24" cy="78" r=".8"/><circle cx="36" cy="76" r=".8"/></g>
</g>
<path d="M23 34 Q30 31 37 34 L36 52 Q30 55 24 52Z" fill="#b56aa8"/>
<path d="M22 52 Q30 56 38 52 L38 55 Q30 59 22 55Z" fill="#f0b43c"/>
<ellipse cx="21" cy="36" rx="4.5" ry="3.6" fill="#e9b4de"/><ellipse cx="39" cy="36" rx="4.5" ry="3.6" fill="#e9b4de"/>
<path d="M19 38 Q16 46 20 54" stroke="#fff" stroke-width="4.2" fill="none" stroke-linecap="round"/>
<path d="M41 38 Q45 46 40 54" stroke="#fff" stroke-width="4.2" fill="none" stroke-linecap="round"/>
<g fill="#f8f3ea" stroke="#d9cfc0" stroke-width=".3"><circle cx="17.3" cy="42" r="1"/><circle cx="17.2" cy="45" r="1"/><circle cx="17.7" cy="48" r="1"/><circle cx="42.7" cy="42" r="1"/><circle cx="43" cy="45" r="1"/><circle cx="42.5" cy="48" r="1"/></g>
<circle cx="20.5" cy="55" r="2.6" fill="#fff"/><circle cx="39.6" cy="55" r="2.6" fill="#fff"/>
<rect x="27.5" y="26" width="5" height="6" fill="#f6d2b4"/>
<path d="M26 31 Q30 35.5 34 31" stroke="#f8f3ea" stroke-width="1.6" fill="none" stroke-dasharray=".1 2" stroke-linecap="round"/>
<circle cx="30" cy="34.2" r="1.4" fill="#fff" stroke="#d9cfc0" stroke-width=".3"/>
<path d="M22 22 Q20 30 23 31 L37 31 Q40 30 38 22Z" fill="#6b4630"/>
<ellipse cx="30" cy="20" rx="7.5" ry="8.5" fill="#f6d2b4"/>
<circle cx="27.2" cy="20.5" r="1.2" fill="#2d2a32"/><circle cx="32.8" cy="20.5" r="1.2" fill="#2d2a32"/>
<path d="M26 18.6 L27.6 18.9 M34 18.6 L32.4 18.9" stroke="#2d2a32" stroke-width=".6"/>
<path d="M28 24.3 Q30 25.8 32 24.3" stroke="#d9486a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<circle cx="25.5" cy="23" r="1.6" fill="#f08a7e" opacity=".55"/><circle cx="34.5" cy="23" r="1.6" fill="#f08a7e" opacity=".55"/>
<ellipse cx="30" cy="13" rx="19" ry="3.6" fill="#5a3d6e"/>
<path d="M21 13 Q21 4 30 4 Q39 4 39 13Z" fill="#7a5590"/>
<rect x="21" y="10" width="18" height="2.6" fill="#f08a7e"/>
<circle cx="35" cy="11.3" r="2" fill="#f0b43c"/>
<path class="g-plume" d="M35 10 Q44 -2 56 3 Q50 4 52 7 Q46 6 47 10 Q42 8 41 12 Q38 10 35 11Z" fill="#fff" stroke="#e9b4de" stroke-width=".6"/>
<path d="M36 10.5 Q45 3 55 3.5" stroke="#e9b4de" stroke-width=".6" fill="none"/>
</svg>`;
