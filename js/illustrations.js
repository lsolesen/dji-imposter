// Tegneserie-realistiske (Operation Svovlkridt / ligne claire) scener og portrætter
// Understøtter automatisk egne .jpg-filer i ./images/scenes/ og ./images/portraits/

const SCENE_SVGS = {
  // 0. Ankomst 1944: Den Jyske Idrætsskoles rødstens-hovedbygning fra 1942 med valmtag, balkon, kuglestøder-statuen på plænen og elever med kufferter
  ankomst: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420">
    <defs>
      <linearGradient id="autSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8b9da3"/>
        <stop offset="65%" stop-color="#c6c2b2"/>
        <stop offset="100%" stop-color="#ded6c1"/>
      </linearGradient>
    </defs>
    <rect width="960" height="420" fill="url(#autSky)"/>
    <!-- Nørreskovens mørke trætoppe bag hovedbygningen (som på 1942-fotoet) -->
    <path d="M0,195 Q60,132 135,152 Q205,112 290,136 Q385,106 480,130 Q585,104 685,134 Q785,112 875,148 Q925,136 960,164 L960,265 L0,265 Z" fill="#2d3b2d" stroke="#151613" stroke-width="2.6"/>

    <!-- HOVEDBYGNINGEN FRA 1942 (valmtag, kviste, midterbalkon på søjler og hvide sprossevinduer) -->
    <g stroke="#151613" stroke-linejoin="round">
      <!-- Tag -->
      <polygon points="188,196 248,136 712,136 772,196" fill="#5e4134" stroke-width="3"/>
      <polygon points="376,192 404,142 556,142 584,192" fill="#51372c" stroke-width="2.6"/>
      <!-- 4 tagkviste -->
      <rect x="256" y="158" width="26" height="22" fill="#dfd9c8" stroke-width="2.2"/>
      <rect x="308" y="158" width="26" height="22" fill="#dfd9c8" stroke-width="2.2"/>
      <rect x="626" y="158" width="26" height="22" fill="#dfd9c8" stroke-width="2.2"/>
      <rect x="678" y="158" width="26" height="22" fill="#dfd9c8" stroke-width="2.2"/>
      <!-- Rødstensfacade -->
      <rect x="206" y="196" width="548" height="76" fill="#8b4f3d" stroke-width="2.8"/>
      <!-- Midterloggia / søjler og hvid balkon -->
      <rect x="386" y="196" width="188" height="76" fill="#6f3d2f" stroke-width="2.4"/>
      <rect x="388" y="216" width="184" height="8" fill="#ece6d6" stroke-width="2"/>
      <!-- Hvide havedøre og sprossevinduer -->
      <g fill="#2b383e" stroke="#ece6d6" stroke-width="2.2">
        <rect x="232" y="226" width="24" height="32"/><rect x="278" y="226" width="24" height="32"/><rect x="324" y="226" width="24" height="32"/>
        <rect x="404" y="230" width="24" height="40"/><rect x="450" y="230" width="24" height="40"/><rect x="496" y="230" width="24" height="40"/><rect x="540" y="230" width="24" height="40"/>
        <rect x="612" y="226" width="24" height="32"/><rect x="658" y="226" width="24" height="32"/><rect x="704" y="226" width="24" height="32"/>
      </g>
    </g>

    <!-- Plænen og grusvejen op mod skolen -->
    <path d="M0,268 L960,268 L960,420 L0,420 Z" fill="#5e6d49" stroke="#151613" stroke-width="2.8"/>
    <path d="M435,272 L525,272 L745,420 L215,420 Z" fill="#bfb49b" stroke="#151613" stroke-width="2.6"/>

    <!-- Den hvide atlet-statue på plænen tv. (fra 1942-fotoet) -->
    <g stroke="#151613" stroke-width="2.2" stroke-linejoin="round">
      <rect x="236" y="324" width="38" height="14" fill="#cfc9ba"/>
      <path d="M248,324 L246,294 L236,276 L248,266 L264,268 L272,282 L262,296 L262,324 Z" fill="#eae4d7"/>
      <circle cx="256" cy="256" r="8" fill="#eae4d7"/>
    </g>

    <!-- To nyankomne vinterelever i 1940'er-frakker med kuffert og rygsæk i forgrunden -->
    <g stroke="#151613" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M598,420 L614,254 Q648,240 680,256 L696,420 Z" fill="#3f4638"/>
      <polygon points="634,252 648,288 662,252" fill="#efe9d8"/>
      <circle cx="648" cy="214" r="21" fill="#dba687"/>
      <path d="M626,206 Q648,188 672,204 L624,210 Z" fill="#2c332d"/>
      <!-- Læderkuffert -->
      <rect x="556" y="352" width="58" height="42" rx="4" fill="#6b482e"/>

      <path d="M736,420 L752,262 Q784,248 814,264 L828,420 Z" fill="#4d483b"/>
      <circle cx="782" cy="222" r="20" fill="#d7a283"/>
      <path d="M762,216 Q768,196 794,198 Q806,206 802,220 Q784,208 764,214 Z" fill="#59432f"/>
    </g>
  </svg>`,

  // 1. Hovedbygningen 1944: Ingrid og Svend Aage i stuen, trappe, pejs, petroleumslampe og 2 silhuetter udenfor ruden
  livingroom: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420">
    <defs>
      <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c9ba9b"/>
        <stop offset="100%" stop-color="#9b8b6f"/>
      </linearGradient>
      <radialGradient id="lampGlow" cx="0.54" cy="0.16" r="0.55">
        <stop offset="0%" stop-color="rgba(255,232,168,0.52)"/>
        <stop offset="60%" stop-color="rgba(240,198,118,0.14)"/>
        <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
      </radialGradient>
      <linearGradient id="nightWin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1b2b3d"/>
        <stop offset="68%" stop-color="#35485c"/>
        <stop offset="100%" stop-color="#7a5b52"/>
      </linearGradient>
    </defs>
    <rect width="960" height="420" fill="url(#wallGrad)"/>
    <!-- Trappeopgang til venstre -->
    <polygon points="0,0 215,0 215,325 0,325" fill="#8b7b62" stroke="#161714" stroke-width="2.5"/>
    <path d="M0,255 L175,115 L175,325 L0,325 Z" fill="#6b553e" stroke="#161714" stroke-width="2.5"/>
    <g stroke="#161714" stroke-width="2" fill="#8d7254">
      <rect x="12" y="238" width="52" height="14"/><rect x="44" y="214" width="52" height="14"/>
      <rect x="76" y="190" width="52" height="14"/><rect x="108" y="166" width="52" height="14"/>
    </g>
    <path d="M8,215 Q90,138 182,78" fill="none" stroke="#3c2a1b" stroke-width="7" stroke-linecap="round"/>
    <!-- Bogreol og murstenspejs i baggrunden -->
    <rect x="555" y="76" width="142" height="198" fill="#5e4630" stroke="#161714" stroke-width="3"/>
    <g fill="#3a4c3e" stroke="#161714" stroke-width="1.6">
      <rect x="566" y="92" width="18" height="34" fill="#7d3529"/><rect x="586" y="95" width="15" height="31"/>
      <rect x="603" y="90" width="20" height="36" fill="#8a6f3e"/><rect x="625" y="94" width="16" height="32" fill="#2f3e4e"/>
      <rect x="566" y="140" width="22" height="34" fill="#6e5a3a"/><rect x="590" y="142" width="18" height="32" fill="#7d3529"/>
      <rect x="610" y="138" width="24" height="36" fill="#3c4f3e"/><rect x="636" y="143" width="19" height="31" fill="#8c7248"/>
    </g>
    <rect x="332" y="176" width="196" height="136" fill="#7f4c3a" stroke="#161714" stroke-width="3"/>
    <rect x="322" y="166" width="216" height="14" fill="#59412d" stroke="#161714" stroke-width="2.8"/>
    <path d="M376,312 L376,228 Q430,208 484,228 L484,312 Z" fill="#1e1b18" stroke="#161714" stroke-width="2.8"/>
    <!-- Sprossevindue mod skumringen med to silhuetter udenfor -->
    <rect x="756" y="54" width="168" height="186" fill="url(#nightWin)" stroke="#161714" stroke-width="4"/>
    <path d="M756,195 Q795,172 840,188 Q885,170 924,192 L924,240 L756,240 Z" fill="#16211d"/>
    <!-- To mørke skikkelser med hatte udenfor vinduet -->
    <g fill="#0e1317" stroke="#090c0e" stroke-width="1.5">
      <path d="M784,238 L792,186 Q806,180 818,188 L824,238 Z"/>
      <circle cx="805" cy="171" r="9.5"/>
      <ellipse cx="805" cy="166" rx="15" ry="3.5"/>
      <path d="M862,238 L870,184 Q884,178 896,186 L902,238 Z"/>
      <circle cx="883" cy="169" r="9.5"/>
      <ellipse cx="883" cy="164" rx="15" ry="3.5"/>
    </g>
    <line x1="840" y1="54" x2="840" y2="240" stroke="#dfd7c5" stroke-width="5"/>
    <line x1="756" y1="146" x2="924" y2="146" stroke="#dfd7c5" stroke-width="5"/>
    <!-- Gardiner -->
    <path d="M736,46 L764,46 L758,248 L732,248 Z" fill="#9c8d6e" stroke="#161714" stroke-width="2.5"/>
    <path d="M918,46 L946,46 L950,248 L922,248 Z" fill="#8b7c5e" stroke="#161714" stroke-width="2.5"/>
    <!-- Gulv og bord -->
    <rect x="0" y="312" width="960" height="108" fill="#4f3b2b" stroke="#161714" stroke-width="3"/>
    <polygon points="445,326 920,326 960,420 395,420" fill="#5e432d" stroke="#161714" stroke-width="3"/>
    <!-- Kort og flagermuslygte på bordet -->
    <polygon points="735,342 868,336 892,374 748,382" fill="#dfd5be" stroke="#161714" stroke-width="2"/>
    <g stroke="#161714" stroke-width="2.3" fill="#6b5c3e">
      <rect x="888" y="318" width="36" height="16" rx="3"/>
      <path d="M894,318 Q890,282 906,272 Q922,282 918,318 Z" fill="#f3cf7a"/>
      <rect x="896" y="258" width="20" height="12"/>
    </g>
    <!-- Loftslampe og varmt lys -->
    <line x1="520" y1="0" x2="520" y2="34" stroke="#161714" stroke-width="3.5"/>
    <path d="M474,56 Q520,24 566,56 Z" fill="#c9ab67" stroke="#161714" stroke-width="3"/>
    <rect width="960" height="420" fill="url(#lampGlow)"/>

    <!-- INGRID THOMSEN (tv., mørk dragt, tørklæde, udtryksfuld håndbevægelse) -->
    <g stroke="#151613" stroke-linecap="round" stroke-linejoin="round">
      <!-- Jakke og overkrop -->
      <path d="M96,420 L122,232 Q158,208 214,214 Q254,218 272,246 L342,272 L334,302 L258,292 L268,420 Z" fill="#323830" stroke-width="3.2"/>
      <path d="M122,232 L162,420 L96,420 Z" fill="#232822" stroke-width="2"/>
      <!-- Tørklæde i halsen -->
      <path d="M172,212 Q198,246 222,216 L212,268 L192,268 Z" fill="#9a6b4c" stroke-width="2.4"/>
      <path d="M160,214 L198,274 L234,218" fill="none" stroke="#151613" stroke-width="2.6"/>
      <!-- Udstrakt højre hånd -->
      <path d="M340,272 L386,258 L392,266 L364,276 L398,278 L398,286 L364,286 L392,294 L388,301 L334,298 Z" fill="#dead8e" stroke-width="2.2"/>
      <!-- Hals og ansigt (3/4 mod højre) -->
      <path d="M176,186 L176,222 Q198,232 214,218 L212,188 Z" fill="#cb9576" stroke-width="2.4"/>
      <path d="M164,126 Q164,96 202,96 Q236,98 238,136 Q240,168 224,188 Q206,202 186,194 Q166,184 164,152 Z" fill="#e2b294" stroke-width="2.8"/>
      <!-- Ansigtsskygge -->
      <path d="M166,144 Q178,184 206,194 Q182,194 170,176 Z" fill="#c38b6c" stroke="none"/>
      <!-- Øjne, bryn, næse, mund -->
      <path d="M194,134 Q204,130 212,133" fill="none" stroke-width="2.4"/>
      <path d="M222,135 Q230,132 236,136" fill="none" stroke-width="2.2"/>
      <ellipse cx="204" cy="142" rx="5.5" ry="3.4" fill="#faf6ee" stroke-width="1.6"/>
      <circle cx="205" cy="142" r="2.3" fill="#231f1c"/>
      <ellipse cx="228" cy="143" rx="4.5" ry="3.2" fill="#faf6ee" stroke-width="1.6"/>
      <circle cx="229" cy="143" r="2.1" fill="#231f1c"/>
      <path d="M218,140 L225,160 L215,163" fill="none" stroke-width="2.1"/>
      <path d="M204,174 Q215,170 223,175 Q215,182 204,174 Z" fill="#8f4539" stroke-width="1.8"/>
      <!-- 1940'er bølget mørkebrunt hår -->
      <path d="M162,158 Q142,142 148,112 Q154,80 194,78 Q232,78 242,106 Q230,100 210,104 Q186,108 176,128 Q174,152 162,174 Q146,172 148,152 Z" fill="#35251c" stroke-width="2.8"/>
      <path d="M156,122 Q172,114 182,124 M168,94 Q196,88 218,96" fill="none" stroke="#594133" stroke-width="1.6"/>
    </g>

    <!-- SVEND AAGE THOMSEN (th., olivengrøn vest/jakke, åben skjortekrave, karakteristisk markeret ansigt) -->
    <g stroke="#151613" stroke-linecap="round" stroke-linejoin="round">
      <path d="M492,420 L516,246 Q574,218 656,226 Q712,236 748,296 L788,334 L762,354 L698,324 L692,420 Z" fill="#464b37" stroke-width="3.2"/>
      <!-- Mørk vest/revers -->
      <path d="M554,228 L592,334 L636,228 L662,234 L624,358 L544,358 L532,236 Z" fill="#2f3224" stroke-width="2.4"/>
      <!-- Hvid spids højskole-/sportskrave -->
      <polygon points="568,220 598,278 628,222 616,208 582,208" fill="#efe9d8" stroke-width="2.3"/>
      <polygon points="562,222 586,254 598,238 576,208" fill="#faf6ec" stroke-width="2"/>
      <polygon points="634,222 610,254 598,238 620,208" fill="#faf6ec" stroke-width="2"/>
      <!-- Hånd ved bordkant -->
      <path d="M768,334 L814,344 L808,358 L760,348 Z" fill="#d9a585" stroke-width="2.2"/>
      <!-- Hals og markeret ansigt (vendt let mod Ingrid) -->
      <path d="M580,190 L582,232 L618,232 L620,190 Z" fill="#c38c6d" stroke-width="2.3"/>
      <path d="M564,132 Q564,96 604,96 Q642,98 640,142 Q638,178 616,196 Q594,204 576,190 Q562,174 564,132 Z" fill="#dca788" stroke-width="2.8"/>
      <path d="M606,104 Q636,114 636,156 Q632,184 606,196 Q622,176 620,140 Z" fill="#bb8364" stroke="none"/>
      <!-- Panderynker, bryn, øjne, karakteristisk næse og mund -->
      <path d="M578,120 Q596,117 614,121" fill="none" stroke-width="1.4"/>
      <path d="M572,134 Q583,129 593,133 M605,133 Q617,129 626,134" fill="none" stroke-width="2.6"/>
      <ellipse cx="583" cy="141" rx="5.2" ry="3.1" fill="#faf6ee" stroke-width="1.6"/>
      <circle cx="581" cy="141" r="2.2" fill="#1e1b18"/>
      <ellipse cx="614" cy="141" rx="5.2" ry="3.1" fill="#faf6ee" stroke-width="1.6"/>
      <circle cx="612" cy="141" r="2.2" fill="#1e1b18"/>
      <path d="M596,138 L589,161 L601,164" fill="none" stroke-width="2.3"/>
      <path d="M584,176 Q598,173 611,177" fill="none" stroke-width="2.4"/>
      <path d="M638,142 Q646,144 644,158 Q640,166 636,164" fill="#cf997a" stroke-width="2.2"/>
      <!-- Mørkt tæt bølget hår -->
      <path d="M564,134 Q560,96 586,84 Q618,76 638,96 Q648,114 640,140 Q634,114 614,108 Q590,104 572,118 Z" fill="#28211b" stroke-width="2.8"/>
    </g>
  </svg>`,

  // 2. Den Finske Badstue 1943 & Nørreskoven: Bjælkehytte i sne, damp, lyskegle og 2 mænd ved kloakdepotet
  badstue: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420">
    <defs>
      <linearGradient id="forestSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#111c24"/>
        <stop offset="65%" stop-color="#22353c"/>
        <stop offset="100%" stop-color="#314746"/>
      </linearGradient>
    </defs>
    <rect width="960" height="420" fill="url(#forestSky)"/>
    <!-- Lyskegle over skoven (som i Operation Svovlkridt) -->
    <polygon points="520,0 960,92 960,178 485,0" fill="rgba(218,236,245,0.16)"/>
    <!-- Tætte grantræer i Nørreskoven -->
    <g fill="#15241f" stroke="#0c1310" stroke-width="2">
      <polygon points="75,32 15,288 135,288"/><polygon points="155,58 98,292 212,292"/>
      <polygon points="238,44 182,290 294,290"/><polygon points="725,40 660,295 790,295"/>
      <polygon points="818,24 750,300 886,300"/><polygon points="905,52 842,302 968,302"/>
    </g>
    <!-- Snedækket skovbund og skovvej -->
    <path d="M0,278 Q340,262 960,292 L960,420 L0,420 Z" fill="#aeb9b4" stroke="#151613" stroke-width="2.8"/>
    <path d="M360,282 Q480,335 420,420 L760,420 Q690,330 565,284 Z" fill="#4f5852" stroke="#151613" stroke-width="2.4"/>

    <!-- DEN FINSKE BADSTUE (1943 bjælkehytte med tørvetag, hvid skorsten, veranda og oplyst dobbeltvindue) -->
    <g stroke="#151613" stroke-linejoin="round">
      <rect x="242" y="102" width="26" height="44" fill="#dfd9cb" stroke-width="2.6"/>
      <polygon points="122,172 268,108 418,172" fill="#3a4435" stroke-width="3.2"/>
      <polygon points="116,176 268,112 424,176 416,186 268,124 124,186" fill="#cbbda0" stroke-width="2.4"/>
      <rect x="144" y="174" width="246" height="114" fill="#5e4631" stroke-width="3"/>
      <!-- Vandrette bjælker -->
      <g stroke="#2c2016" stroke-width="1.8">
        <line x1="144" y1="192" x2="390" y2="192"/><line x1="144" y1="210" x2="390" y2="210"/>
        <line x1="144" y1="228" x2="390" y2="228"/><line x1="144" y1="246" x2="390" y2="246"/>
        <line x1="144" y1="264" x2="390" y2="264"/>
      </g>
      <!-- Varmt lys i dobbeltvinduet og dør med damp -->
      <rect x="188" y="198" width="66" height="52" fill="#f0c469" stroke-width="2.8"/>
      <line x1="221" y1="198" x2="221" y2="250" stroke-width="2.8"/>
      <rect x="292" y="194" width="44" height="92" fill="#cfc6b2" stroke-width="2.6"/>
      <!-- Træveranda foran badstuen -->
      <rect x="136" y="276" width="268" height="14" fill="#7a5e42" stroke-width="2.5"/>
      <line x1="158" y1="252" x2="378" y2="252" stroke="#cbbda0" stroke-width="3"/>
    </g>
    <!-- Damp omkring badstuen -->
    <path d="M298,185 Q282,152 308,132 Q334,112 318,82" fill="none" stroke="rgba(235,240,238,0.45)" stroke-width="14" stroke-linecap="round"/>

    <!-- Rensningsanlæggets cementdæksel i skovkanten + to skikkelser i frakker og kasket -->
    <ellipse cx="645" cy="366" rx="68" ry="20" fill="#6d736c" stroke="#151613" stroke-width="3"/>
    <ellipse cx="622" cy="358" rx="46" ry="13" fill="#8c9188" stroke="#151613" stroke-width="2.6"/>
    <!-- Mand tv. i lang frakke og kasket -->
    <g stroke="#151613" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M482,420 L496,216 Q532,202 566,218 L582,420 Z" fill="#5b5748"/>
      <path d="M514,214 L532,262 L548,214" fill="#d8d2c2"/>
      <circle cx="532" cy="174" r="22" fill="#d7a487"/>
      <path d="M506,164 Q532,146 562,162 L568,168 L508,168 Z" fill="#252c32"/>
      <!-- Mand th. i sildebensfrakke -->
      <path d="M718,420 L734,218 Q770,204 804,222 L818,420 Z" fill="#464b3d"/>
      <path d="M734,256 L688,266 L686,282 L736,278" fill="#464b3d"/>
      <circle cx="766" cy="176" r="22" fill="#d4a083"/>
      <path d="M740,166 Q766,148 794,164 L738,170 Z" fill="#292e28"/>
    </g>
  </svg>`,

  // 3. Skydebanen i Bybæk: Høj træskærm på skrænten (som på det historiske foto), trillebør og skovarbejde
  skydebanen: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420">
    <rect width="960" height="420" fill="#2b3829"/>
    <!-- Tæt løv- og nåleskov bag kløften -->
    <path d="M0,145 Q120,75 260,115 Q390,45 540,98 Q710,30 960,85 L960,260 L0,260 Z" fill="#3a4c35" stroke="#151613" stroke-width="2.8"/>
    <!-- Sandet jordskrænt i Bybæk -->
    <path d="M0,175 Q275,148 535,215 L960,108 L960,420 L0,420 Z" fill="#9c8d6e" stroke="#151613" stroke-width="3"/>
    <path d="M0,272 Q350,238 960,338 L960,420 L0,420 Z" fill="#b8a886" stroke="#151613" stroke-width="2.6"/>

    <!-- Den høje tømmer- og plankevæg med skråstivere fra det historiske foto af skydebanen -->
    <g stroke="#151613" stroke-linejoin="round">
      <polygon points="415,58 892,248 892,372 415,182" fill="#6b553d" stroke-width="3"/>
      <!-- Vandrette plankelinjer -->
      <line x1="415" y1="95" x2="892" y2="285" stroke="#36291c" stroke-width="2"/>
      <line x1="415" y1="132" x2="892" y2="322" stroke="#36291c" stroke-width="2"/>
      <!-- Lodrette stolper og skråstivere -->
      <g fill="#4f3d2b" stroke-width="2.6">
        <rect x="446" y="66" width="12" height="148"/>
        <rect x="518" y="95" width="12" height="154"/>
        <rect x="590" y="124" width="12" height="160"/>
        <rect x="662" y="153" width="12" height="166"/>
        <rect x="734" y="182" width="12" height="172"/>
        <rect x="806" y="211" width="12" height="178"/>
      </g>
      <g stroke="#4f3d2b" stroke-width="6" stroke-linecap="round">
        <line x1="398" y1="212" x2="448" y2="148"/>
        <line x1="468" y1="242" x2="520" y2="176"/>
        <line x1="540" y1="272" x2="592" y2="205"/>
        <line x1="612" y1="302" x2="664" y2="234"/>
      </g>
    </g>

    <!-- Trillebør på skråningen -->
    <g stroke="#151613" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="188,334 282,306 266,356 204,362" fill="#5c4632"/>
      <circle cx="294" cy="352" r="18" fill="#2b2e28"/>
      <circle cx="294" cy="352" r="5" fill="#9c8d6e"/>
      <line x1="142" y1="356" x2="206" y2="344" stroke-width="4.5"/>
      <line x1="216" y1="362" x2="208" y2="384" stroke-width="4"/>

      <!-- Elev i arbejdstøj midt på pladsen -->
      <path d="M342,402 L352,298 L394,298 L404,402 L382,402 L374,342 L364,402 Z" fill="#2a2f2b"/>
      <path d="M344,234 Q374,222 402,236 L410,298 L338,298 Z" fill="#dfd7c3"/>
      <circle cx="374" cy="198" r="20" fill="#dca687"/>
      <path d="M354,192 Q362,172 388,176 Q396,184 394,196 Z" fill="#463426"/>

      <!-- Skikkelse med hvid kasket i forgrunden (som på fotoet) -->
      <path d="M548,420 L562,258 Q596,248 624,264 L638,420 Z" fill="#232825"/>
      <circle cx="592" cy="222" r="21" fill="#d7a284"/>
      <ellipse cx="590" cy="206" rx="26" ry="8" fill="#ece6d6"/>
      <path d="M568,210 L614,210 L610,218 L572,218 Z" fill="#181a16"/>
    </g>
  </svg>`,

  // 4. Jomsborg: Murstensstue og Ross Sørensens værelse med det hemmelige sprængstofrum under sengen + razzia-lygter
  jomsborg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420">
    <rect width="960" height="420" fill="#83523f"/>
    <!-- Murstensmønster på Jomsborgs væg -->
    <g stroke="#5c3628" stroke-width="1.4" opacity="0.65">
      <line x1="0" y1="48" x2="620" y2="48"/><line x1="0" y1="84" x2="620" y2="84"/>
      <line x1="0" y1="120" x2="620" y2="120"/><line x1="0" y1="156" x2="620" y2="156"/>
      <line x1="0" y1="192" x2="620" y2="192"/><line x1="0" y1="228" x2="620" y2="228"/>
      <line x1="0" y1="264" x2="620" y2="264"/>
    </g>
    <!-- Skillevæg til Ross Sørensens værelse th. -->
    <rect x="590" y="0" width="370" height="295" fill="#cfc9bc" stroke="#151613" stroke-width="3"/>
    <!-- Nattevindue tv. med tyske lommelygtekegler udefra -->
    <rect x="64" y="58" width="156" height="154" fill="#1b2b3b" stroke="#151613" stroke-width="4"/>
    <polygon points="92,142 365,245 310,315 80,165" fill="rgba(248,238,188,0.25)"/>
    <line x1="142" y1="58" x2="142" y2="212" stroke="#e5dfd0" stroke-width="4.5"/>
    <line x1="64" y1="135" x2="220" y2="135" stroke="#e5dfd0" stroke-width="4.5"/>
    <!-- Mørkt plankegulv -->
    <polygon points="0,292 960,292 960,420 0,420" fill="#3a2b1f" stroke="#151613" stroke-width="3"/>

    <!-- DET HEMMELIGE RUM UNDER GULVET med kasser af TROTYL og våben -->
    <polygon points="345,308 675,308 715,398 308,398" fill="#12110f" stroke="#151613" stroke-width="3.5"/>
    <polygon points="345,308 675,308 655,258 365,258" fill="#5b432d" stroke="#151613" stroke-width="2.8"/>
    <g stroke="#151613" stroke-width="2.4">
      <rect x="378" y="328" width="124" height="52" fill="#8f7246"/>
      <rect x="518" y="328" width="128" height="52" fill="#7d623b"/>
    </g>
    <text x="402" y="360" fill="#181a16" font-family="Courier Prime, monospace" font-weight="700" font-size="19">TROTYL</text>
    <text x="536" y="360" fill="#181a16" font-family="Courier Prime, monospace" font-weight="700" font-size="17">400 KG</text>

    <!-- Ross Sørensens træseng skubbet lidt til side i kammeret -->
    <g stroke="#151613" stroke-width="2.8" stroke-linejoin="round">
      <rect x="652" y="198" width="268" height="106" fill="#6d5035"/>
      <rect x="668" y="178" width="236" height="32" fill="#ece6d6"/>
      <rect x="652" y="156" width="22" height="148" fill="#583f28"/>
      <rect x="898" y="168" width="22" height="136" fill="#583f28"/>
    </g>

    <!-- Holger Dencker ved døren med rolig mine og frakkelommerne tunge af ammunition -->
    <g stroke="#151613" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M188,420 L204,208 Q246,192 284,210 L298,420 Z" fill="#3f4839"/>
      <polygon points="230,206 245,252 260,206" fill="#ece6d8"/>
      <rect x="208" y="294" width="28" height="32" fill="#333b2e"/>
      <rect x="256" y="294" width="28" height="32" fill="#333b2e"/>
      <circle cx="245" cy="164" r="23" fill="#dfa989"/>
      <path d="M222,158 Q228,132 256,136 Q270,142 268,160 Q252,146 226,152 Z" fill="#826848"/>
    </g>
  </svg>`,

  // 5. Tirsbæk-dæmningen & Befrielsen: 7 m jernbanedæmning, gennemløbsrør, slæde med trotylsække og lastbil i skoven
  tirsbaek: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420">
    <defs>
      <linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#131f2b"/>
        <stop offset="65%" stop-color="#293d49"/>
        <stop offset="100%" stop-color="#6e5745"/>
      </linearGradient>
    </defs>
    <rect width="960" height="420" fill="url(#dawnSky)"/>
    <!-- Skovsilhuetter langs Vejle Fjord / Tirsbæk -->
    <g fill="#182620" stroke="#0e1411" stroke-width="1.8">
      <polygon points="60,48 12,168 108,168"/><polygon points="135,62 88,168 182,168"/>
      <polygon points="812,42 758,168 866,168"/><polygon points="895,55 842,168 948,168"/>
    </g>
    <!-- Den 7 meter høje jernbanedæmning med skinner øverst -->
    <polygon points="0,166 960,166 960,368 0,368" fill="#384234" stroke="#151613" stroke-width="3.2"/>
    <line x1="0" y1="160" x2="960" y2="160" stroke="#b5bcc0" stroke-width="6"/>
    <rect x="0" y="364" width="960" height="56" fill="#252c23" stroke="#151613" stroke-width="2.8"/>

    <!-- Det runde cement-gennemløb under dæmningen -->
    <circle cx="545" cy="336" r="76" fill="#0d1011" stroke="#7d837b" stroke-width="12"/>
    <circle cx="545" cy="336" r="64" fill="none" stroke="#151613" stroke-width="3"/>

    <!-- Willy Steffensens lille slæde på hjul med reb og 350 kg trotylsække -->
    <g stroke="#151613" stroke-width="2.6" stroke-linejoin="round">
      <rect x="275" y="336" width="146" height="18" fill="#6f5236"/>
      <circle cx="302" cy="362" r="12" fill="#2c302b"/><circle cx="394" cy="362" r="12" fill="#2c302b"/>
      <ellipse cx="324" cy="320" rx="38" ry="18" fill="#cbbda0"/>
      <ellipse cx="374" cy="322" rx="38" ry="17" fill="#bfb092"/>
      <line x1="421" y1="344" x2="552" y2="344" stroke="#d9c69c" stroke-width="3.2" stroke-dasharray="7 4"/>
    </g>

    <!-- To sabotører i mørke frakker og kasket tv. ved slæden -->
    <g stroke="#151613" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M98,420 L114,234 Q148,220 178,236 L192,420 Z" fill="#3f463b"/>
      <circle cx="146" cy="196" r="20" fill="#d9a586"/>
      <path d="M122,186 Q146,170 172,184 L120,190 Z" fill="#20262b"/>

      <path d="M196,420 L212,248 Q242,236 268,250 L280,420 Z" fill="#4c473a"/>
      <circle cx="240" cy="212" r="19" fill="#d7a384"/>
      <path d="M218,202 Q240,188 264,200 L216,206 Z" fill="#2a2822"/>
    </g>
  </svg>`
};

export function mountSceneGraphic(container, sceneKey, jpgPath) {
  container.innerHTML = '';
  const img = document.createElement('img');
  img.src = jpgPath;
  img.alt = sceneKey;
  img.onerror = () => {
    container.innerHTML = SCENE_SVGS[sceneKey] || SCENE_SVGS.livingroom;
  };
  container.appendChild(img);
}

// Tegneserie-realistisk portrætgenerator baseret på personens udseende på holdbilledet 1944–45
export function buildPortraitSvg(char) {
  const p = char.look || {};
  const isFem = p.gender === 'f';
  const skinBase = p.skin || '#dfa989';
  const skinShade = '#be8566';
  const hairCol = p.hair || '#3b2d22';
  const hairHi = '#6c5642';
  const coatCol = p.coat || '#373e34';
  const collarType = p.collar || 'sweater'; // suit | sweater | turtleneck | sport | dress | scarf
  const hairType = p.hairStyle || 'wavy';   // wavy | part | high | receding | balding | curls | fem_waves | fem_rolls
  const faceType = p.face || 'oval';        // square | lean | oval | round | mature
  const expr = p.expr || 'smile';           // smile | grin | calm | serious
  const turn = p.turn || 0;                 // -4 | 0 | 4 (let 3/4 drejning som på holdbilledet)

  // Hovedform efter ansigtstype på holdbilledet
  let headPath = 'M50,58 Q50,28 80,28 Q110,28 110,58 Q110,90 96,104 Q80,115 64,104 Q50,90 50,58 Z';
  if (faceType === 'square') {
    headPath = 'M49,56 Q49,28 80,28 Q111,28 111,56 Q111,92 101,105 Q80,113 59,105 Q49,92 49,56 Z';
  } else if (faceType === 'lean') {
    headPath = 'M53,56 Q53,27 80,27 Q107,27 107,56 Q106,90 93,106 Q80,116 67,106 Q54,90 53,56 Z';
  } else if (faceType === 'round') {
    headPath = 'M48,60 Q48,30 80,30 Q112,30 112,60 Q112,92 97,105 Q80,114 63,105 Q48,92 48,60 Z';
  }

  // Krave og påklædning som på 1944-45 portrætterne
  let outfitSvg = '';
  if (collarType === 'suit') {
    outfitSvg = `
      <path d="M16,160 L26,118 Q54,106 80,108 Q106,106 134,118 L144,160 Z" fill="${coatCol}" stroke="#151613" stroke-width="2.8"/>
      <polygon points="62,108 80,152 98,108" fill="#f3eee2" stroke="#151613" stroke-width="2"/>
      <polygon points="76,120 84,120 87,154 80,160 73,154" fill="#262320" stroke="#151613" stroke-width="1.8"/>
      <path d="M54,111 L71,148 M106,111 L89,148" fill="none" stroke="#151613" stroke-width="2.2"/>
    `;
  } else if (collarType === 'sport') {
    // Svend Aage Thomsens karakteristiske brede hvide krave over mørk trøje
    outfitSvg = `
      <path d="M16,160 L26,118 Q54,106 80,108 Q106,106 134,118 L144,160 Z" fill="${coatCol}" stroke="#151613" stroke-width="2.8"/>
      <polygon points="50,110 74,136 80,124 64,105" fill="#f7f3e8" stroke="#151613" stroke-width="2.2"/>
      <polygon points="110,110 86,136 80,124 96,105" fill="#f7f3e8" stroke="#151613" stroke-width="2.2"/>
    `;
  } else if (collarType === 'turtleneck') {
    outfitSvg = `
      <path d="M16,160 L26,118 Q54,106 80,108 Q106,106 134,118 L144,160 Z" fill="${coatCol}" stroke="#151613" stroke-width="2.8"/>
      <path d="M62,102 L98,102 L101,120 Q80,126 59,120 Z" fill="#252824" stroke="#151613" stroke-width="2.3"/>
    `;
  } else if (collarType === 'dress' || collarType === 'scarf') {
    outfitSvg = `
      <path d="M18,160 L28,120 Q56,108 80,110 Q104,108 132,120 L142,160 Z" fill="${coatCol}" stroke="#151613" stroke-width="2.8"/>
      <path d="M56,110 Q80,134 104,110 Q96,128 80,132 Q64,128 56,110 Z" fill="${collarType === 'scarf' ? '#b88360' : '#f4efe2'}" stroke="#151613" stroke-width="2"/>
    `;
  } else {
    // Klassisk højskole-sweater med skjorteflip
    outfitSvg = `
      <path d="M16,160 L26,118 Q54,106 80,108 Q106,106 134,118 L144,160 Z" fill="${coatCol}" stroke="#151613" stroke-width="2.8"/>
      <polygon points="63,107 80,130 97,107" fill="#f2ede0" stroke="#151613" stroke-width="2"/>
      <path d="M58,110 L80,136 L102,110" fill="none" stroke="#151613" stroke-width="2.5"/>
    `;
  }

  // Frisure efter 1944-portrættet
  let hairSvg = '';
  if (hairType === 'fem_waves') {
    hairSvg = `
      <path d="M46,78 Q36,64 40,42 Q46,18 80,18 Q114,18 120,42 Q124,64 114,78 Q118,92 106,96 L108,62 Q98,38 80,38 Q62,38 52,62 L54,96 Q42,92 46,78 Z" fill="${hairCol}" stroke="#151613" stroke-width="2.6"/>
      <path d="M48,44 Q66,32 84,34 M92,28 Q108,34 114,48" fill="none" stroke="${hairHi}" stroke-width="1.4"/>
    `;
  } else if (hairType === 'fem_rolls') {
    hairSvg = `
      <path d="M48,68 Q40,46 54,26 Q80,16 106,26 Q120,46 112,68 Q106,42 80,38 Q54,42 48,68 Z" fill="${hairCol}" stroke="#151613" stroke-width="2.6"/>
      <circle cx="56" cy="34" r="9" fill="${hairCol}" stroke="#151613" stroke-width="2.2"/>
      <circle cx="104" cy="34" r="9" fill="${hairCol}" stroke="#151613" stroke-width="2.2"/>
    `;
  } else if (hairType === 'balding') {
    hairSvg = `
      <path d="M48,62 Q46,44 54,36 Q52,50 52,64 Z M112,62 Q114,44 106,36 Q108,50 108,64 Z" fill="${hairCol}" stroke="#151613" stroke-width="2.2"/>
      <path d="M62,38 Q80,35 98,38" fill="none" stroke="#b98263" stroke-width="1.3"/>
    `;
  } else if (hairType === 'receding') {
    hairSvg = `
      <path d="M49,60 Q46,34 64,25 Q80,19 96,25 Q114,34 111,60 Q107,40 94,35 Q80,41 66,35 Q53,40 49,60 Z" fill="${hairCol}" stroke="#151613" stroke-width="2.5"/>
    `;
  } else if (hairType === 'part') {
    hairSvg = `
      <path d="M49,62 Q45,32 66,22 Q86,16 104,26 Q115,36 111,62 Q106,40 90,36 L66,32 Q54,40 49,62 Z" fill="${hairCol}" stroke="#151613" stroke-width="2.6"/>
      <line x1="65" y1="24" x2="68" y2="35" stroke="#cfa082" stroke-width="1.6"/>
    `;
  } else if (hairType === 'curls') {
    hairSvg = `
      <path d="M48,60 Q44,34 58,22 Q72,14 88,16 Q106,20 112,38 Q115,50 111,60 Q104,38 80,36 Q56,38 48,60 Z" fill="${hairCol}" stroke="#151613" stroke-width="2.6"/>
      <path d="M62,25 Q70,20 76,26 M80,23 Q88,18 95,25" fill="none" stroke="${hairHi}" stroke-width="1.5"/>
    `;
  } else {
    // Fyldigt tilbagestrøget 1940'er hår
    hairSvg = `
      <path d="M49,62 Q45,30 66,20 Q84,14 103,24 Q115,34 111,62 Q106,39 84,35 Q60,36 49,62 Z" fill="${hairCol}" stroke="#151613" stroke-width="2.6"/>
      <path d="M60,27 Q80,21 98,28" fill="none" stroke="${hairHi}" stroke-width="1.4"/>
    `;
  }

  // Mund og udtryk
  let mouthSvg = '<path d="M69,92 Q80,97 91,92" fill="none" stroke="#151613" stroke-width="2.3" stroke-linecap="round"/>';
  if (expr === 'grin') {
    mouthSvg = '<path d="M67,90 Q80,99 93,90 Q80,93 67,90 Z" fill="#faf5ea" stroke="#151613" stroke-width="2.1"/>';
  } else if (expr === 'calm' || expr === 'serious') {
    mouthSvg = '<path d="M70,93 Q80,94 90,93" fill="none" stroke="#151613" stroke-width="2.3" stroke-linecap="round"/>';
  }

  const ageLines = (faceType === 'mature' || hairType === 'balding' || hairType === 'receding')
    ? '<path d="M63,79 L59,89 M97,79 L101,89 M67,48 Q80,46 93,48" fill="none" stroke="#9e6a4f" stroke-width="1.2"/>'
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
    <defs>
      <radialGradient id="bg_${char.id}" cx="0.5" cy="0.42" r="0.62">
        <stop offset="0%" stop-color="#e5decb"/>
        <stop offset="75%" stop-color="#bfb69f"/>
        <stop offset="100%" stop-color="#968d78"/>
      </radialGradient>
    </defs>
    <rect width="160" height="160" fill="url(#bg_${char.id})"/>
    <!-- Oval arkiv-glorie i baggrunden som på holdbilledet 1944-45 -->
    <ellipse cx="80" cy="82" rx="64" ry="72" fill="none" stroke="rgba(24,26,22,0.18)" stroke-width="2"/>
    ${outfitSvg}
    <!-- Hals med skygge -->
    <path d="M67,96 L67,116 Q80,123 93,116 L93,96 Z" fill="${skinShade}" stroke="#151613" stroke-width="2.3"/>
    <g transform="translate(${turn}, 0)">
      <!-- Ører -->
      <path d="M50,63 Q43,64 45,76 Q47,82 52,80" fill="${skinShade}" stroke="#151613" stroke-width="2.1"/>
      <path d="M110,63 Q117,64 115,76 Q113,82 108,80" fill="${skinShade}" stroke="#151613" stroke-width="2.1"/>
      <!-- Hoved og kindskygge -->
      <path d="${headPath}" fill="${skinBase}" stroke="#151613" stroke-width="2.7"/>
      <path d="M92,36 Q108,52 107,80 Q103,99 82,111 Q97,98 98,72 Z" fill="${skinShade}" opacity="0.55"/>
      ${ageLines}
      <!-- Bryn og realistiske tegneserieøjne -->
      <path d="M60,59 Q68,55 75,58 M85,58 Q92,55 100,59" fill="none" stroke="#151613" stroke-width="${isFem ? '2.1' : '2.6'}" stroke-linecap="round"/>
      <ellipse cx="68" cy="65" rx="5.6" ry="3.3" fill="#faf6ee" stroke="#151613" stroke-width="1.7"/>
      <circle cx="68.5" cy="65" r="2.3" fill="#1d1a17"/>
      <ellipse cx="92" cy="65" rx="5.6" ry="3.3" fill="#faf6ee" stroke="#151613" stroke-width="1.7"/>
      <circle cx="91.5" cy="65" r="2.3" fill="#1d1a17"/>
      <!-- Næseryg og skygge -->
      <path d="M80,63 L77,80 Q80,83 84,80" fill="none" stroke="#151613" stroke-width="2.1" stroke-linecap="round"/>
      ${mouthSvg}
      <path d="M75,99 Q80,101 85,99" fill="none" stroke="#9e6a4f" stroke-width="1.3"/>
      ${hairSvg}
    </g>
  </svg>`;
}

export function mountPortraitGraphic(container, char) {
  container.innerHTML = '';
  const img = document.createElement('img');
  img.src = `./images/portraits/${char.id}.jpg`;
  img.alt = char.name;
  img.onerror = () => {
    container.innerHTML = buildPortraitSvg(char);
  };
  container.appendChild(img);
}
