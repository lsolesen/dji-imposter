export const SCENE_FILES = {
  ankomst: './images/scenes/ankomst-1944.jpg',
  livingroom: './images/scenes/hovedbygningen-1944.jpg',
  badstue: './images/scenes/finske-badstue-1944.jpg',
  skydebanen: './images/scenes/skydebanen-1944.jpg',
  jomsborg: './images/scenes/jomsborg-hemmeligt-rum.jpg',
  tirsbaek: './images/scenes/tirsbaek-spraengning.jpg'
};

// Hjælpefunktion til at opbygge de 63 historiske personer fra holdbilledet Vinter 1944–45
function person(id, name, activeResistance, look, info) {
  return {
    id,
    name,
    activeResistance,
    look,
    cover1944: info.cover1944,
    introCue: info.introCue,
    real1945: info.real1945
  };
}

function studentEntry(id, name, look, motiveDa, motiveEn, note1945Da, note1945En) {
  return person(id, name, false, look, {
    cover1944: {
      da: 'Elev på vinterholdet 1944–45 på Den Jyske Idrætsskole.',
      en: 'Student in the 1944–45 winter class at Den Jyske Idrætsskole.'
    },
    introCue: {
      da: `Jeg hedder ${name}. ${motiveDa}`,
      en: `My name is ${name}. ${motiveEn}`
    },
    real1945: {
      da: note1945Da || 'Elev på vinterholdet 1944–45 (uden markering som aktiv modstandsmand på holdoversigten). Oplevede højskolevinteren side om side med de skjulte politifolk og sabotører.',
      en: note1945En || '1944–45 winter student (not marked among the active Resistance members on the class roster), living alongside undercover police and saboteurs.'
    }
  });
}

// ALLE 63 VOKSNE PERSONER FRA HOLDBILLEDET 1944–45
// Kun de 11 markerede personer (ekskl. Ross Sørensen) har activeResistance: true!
export const CHARACTERS = [
  // === DE 11 MARKEREDE AKTIVE MODSTANDSFOLK FRA HOLDBILLEDET ===
  person('eigil_aasberg', 'Eigil Aasberg', true,
    { hair: '#6b5339', coat: '#323a42', collar: 'sweater', hairStyle: 'wavy', face: 'oval', expr: 'calm', turn: 3 },
    {
      cover1944: { da: 'Ung elev på vinterholdet, der flittigt skriver dagbog om hverdagen på skolen.', en: 'Young winter student who diligently keeps a diary at the school.' },
      introCue: { da: 'Jeg hedder Eigil Aasberg. Jeg tog på vinterholdet for at komme hjemmefra, dyrke idræt og skrive dagbog om højskolelivet.', en: 'I am Eigil Aasberg. I joined the winter class to do sports, experience fellowship, and keep a diary of our days here.' },
      real1945: { da: 'Aktiv modstandsmand (Undergrunden: 2. kompagni). Hans åbne dagbog over aktionerne lå fremme under tyskernes razzia på Jomsborg 3. maj – men de kunne ikke læse dansk!', en: 'Active Resistance (2nd Company). His open diary describing operations went unnoticed during the German raid on Jomsborg because the soldiers could not read Danish!' }
    }
  ),
  person('holger_dencker', 'Holger Dencker', true,
    { hair: '#7d6546', coat: '#3c4738', collar: 'suit', hairStyle: 'high', face: 'square', expr: 'smile', turn: 3 },
    {
      cover1944: { da: 'Veltrænet elev med rank holdning og sans for kortlæsning og orientering i Nørreskoven.', en: 'Fit student with military bearing and strong skills in orienteering.' },
      introCue: { da: 'Jeg er Holger Dencker. Jeg søgte ind på vinterholdet, fordi terrænsporten og bakkerne her ved Vejle giver landets bedste træning.', en: 'I am Holger Dencker. I enrolled for the winter term because the terrain sports and hills around Vejle offer first-rate training.' },
      real1945: { da: 'Aktiv modstandsmand (Chef for 2. kompagni). Kornet, der ledede våbeninstruktionen på Jomsborg og snakkede tyskerne et øre af på tysk med lommerne fulde af ammunition under razziaen 3. maj.', en: 'Active Resistance (Commander of 2nd Company). Led weapons training at Jomsborg and bluffed raiding German troops in fluent German with pockets full of ammo.' }
    }
  ),
  person('willy_eisfeldt', 'Willy Eisfeldt', true,
    { hair: '#25211d', coat: '#333b42', collar: 'suit', hairStyle: 'receding', face: 'lean', expr: 'serious', turn: 3 },
    {
      cover1944: { da: 'Moden, rolig elev på vinterholdet med særlig interesse for håndbold og idrætsledelse.', en: 'Composed, mature winter student focused on handball and sports leadership.' },
      introCue: { da: 'Mit navn er Willy Eisfeldt. Efter et uroligt efterår trængte jeg til faste rammer, skovluft og god håndboldtræning her på DJI.', en: 'My name is Willy Eisfeldt. After a turbulent autumn, I needed steady routines, forest air, and good handball training here.' },
      real1945: { da: 'Aktiv modstandsmand (Undergrunden: 5. kompagni / Politiet). Overbetjent under jorden, leder for de 9 skjulte politibetjente på skolen og arrangør af det camouflerede "håndboldkursus".', en: 'Active Resistance (5th Company / Underground Police). Police sergeant leading the 9 hidden officers at DJI and running undercover "handball courses".' }
    }
  ),
  person('hugo_eriksen', 'Hugo Eriksen', true,
    { hair: '#2d251f', coat: '#3c3a34', collar: 'sweater', hairStyle: 'receding', face: 'oval', expr: 'calm', turn: 0 },
    {
      cover1944: { da: 'Rolig og opmærksom vinterelev, der hurtigt falder ind i rytmen på gymnastikholdet.', en: 'Calm, observant winter student who blends naturally into gymnastics training.' },
      introCue: { da: 'Jeg hedder Hugo Eriksen. Jeg valgte et vinterophold på Den Jyske Idrætsskole for at holde formen ved lige og lære nye kammerater at kende.', en: 'My name is Hugo Eriksen. I chose a winter stay at DJI to stay in top shape and meet good comrades.' },
      real1945: { da: 'Aktiv modstandsmand (Årsskrift 1945: Politibetjent/soldat under jorden optaget som elev på vinterholdet).', en: 'Active Resistance (1945 Yearbook: Underground policeman/soldier enrolled under cover as a winter student).' }
    }
  ),
  person('hans_hansen', 'Hans Hansen', true,
    { hair: '#4c3a2b', coat: '#3a433b', collar: 'suit', hairStyle: 'part', face: 'oval', expr: 'smile', turn: -2 },
    {
      cover1944: { da: 'Velklædt og venlig vinterelev med stor interesse for atletik og terrænløb.', en: 'Courteous winter student keen on athletics and cross-country running.' },
      introCue: { da: 'Jeg hedder Hans Hansen. Jeg er taget på højskole i Vejle for at få et aktivt vinterhalvår med idræt og foredrag.', en: 'I am Hans Hansen. I came to the school in Vejle for an active winter term of athletics and lectures.' },
      real1945: { da: 'Aktiv modstandsmand (Årsskrift 1945: Politibetjent/soldat under jorden indkvarteret som elev på skolen).', en: 'Active Resistance (1945 Yearbook: Underground policeman/soldier quartered as a student at DJI).' }
    }
  ),
  person('charles_lange', 'Charles A. Lange', true,
    { hair: '#332920', coat: '#344238', collar: 'sweater', hairStyle: 'wavy', face: 'lean', expr: 'smile', turn: 0 },
    {
      cover1944: { da: 'Veltrænet vinterelev med sikker balance på gymnastikgulvet og godt humør.', en: 'Athletic winter student with sharp poise on the gymnastics floor.' },
      introCue: { da: 'Mit navn er Charles Lange. Jeg valgte vinterholdet på DJI for at dygtiggøre mig som gymnastikleder sammen med jævnaldrende.', en: 'My name is Charles Lange. I joined the winter class at DJI to train as a gymnastics leader alongside peers.' },
      real1945: { da: 'Aktiv modstandsmand (Undergrunden: 5. kompagni på vinterholdet 1944–45).', en: 'Active Resistance (5th Company member in the 1944–45 winter class).' }
    }
  ),
  person('august_larsen', 'August Larsen', true,
    { hair: '#4a3828', coat: '#363d34', collar: 'sweater', hairStyle: 'wavy', face: 'round', expr: 'grin', turn: 0 },
    {
      cover1944: { da: 'Smilende og stærk vinterelev, der altid tager fat ved praktisk arbejde på skolen.', en: 'Cheerful, sturdy winter student always ready to lend a hand on campus.' },
      introCue: { da: 'Jeg hedder August Larsen. Jeg tog på Den Jyske Idrætsskole for at bruge vinteren på god gymnastik og kammeratskab.', en: 'My name is August Larsen. I came to DJI to spend the winter on solid gymnastics and camaraderie.' },
      real1945: { da: 'Aktiv modstandsmand (Undergrunden: 5. kompagni på vinterholdet 1944–45).', en: 'Active Resistance (5th Company member in the 1944–45 winter class).' }
    }
  ),
  person('ole_lind', 'Ole Lind (Hans Peter Jensen)', true,
    { hair: '#5b4430', coat: '#463a30', collar: 'sweater', hairStyle: 'receding', face: 'oval', expr: 'grin', turn: 0 },
    {
      cover1944: { da: 'Skrivende elev sydfra under navnet Ole Lind – interesseret i foredrag og samfundsforhold.', en: 'Student from Southern Jutland going by Ole Lind, keen on lectures and writing.' },
      introCue: { da: 'Jeg kaldes Ole Lind. Jeg trængte til luftforandring sydfra og valgte et vinterophold med foredrag og idræt her i Vejle.', en: 'I go by Ole Lind. I needed a change of air from down south and chose a winter stay here in Vejle.' },
      real1945: { da: 'Aktiv modstandsmand (Undergrunden: 2. kompagni). Dæknavn for den eftersøgte sønderjyske sabotør og journalist Hans Peter Jensen, som blev sekretær for bylederen i Vejle.', en: 'Active Resistance (2nd Company). Alias for wanted saboteur and journalist Hans Peter Jensen, who became secretary to Vejle’s resistance leader.' }
    }
  ),
  person('thormod_petersen', 'Thormod Petersen', true,
    { hair: '#463425', coat: '#3e4738', collar: 'sweater', hairStyle: 'wavy', face: 'square', expr: 'grin', turn: 0 },
    {
      cover1944: { da: 'Engageret elev på vinterholdet med stor interesse for gymnastik, sang og praktisk højskolearbejde.', en: 'Dedicated winter student passionate about gymnastics, song, and practical school work.' },
      introCue: { da: 'Jeg hedder Thormod Petersen. Jeg valgte at tage på DJI her til vinter for at uddanne mig inden for idrætten og stå sammen med dansk ungdom.', en: 'My name is Thormod Petersen. I chose DJI this winter to train in athletics and stand together with Danish youth.' },
      real1945: { da: 'Aktiv modstandsmand (Undergrunden: 2. kompagni) og forfatter til øjenvidneberetningen i Årsskrift 1945 om hele det illegale arbejde på DJI.', en: 'Active Resistance (2nd Company) and author of the 1945 Yearbook chronicle documenting DJI’s covert wartime history.' }
    }
  ),
  person('eli_soerensen', 'Eli Sørensen', true,
    { hair: '#564331', coat: '#4a4d44', collar: 'sweater', hairStyle: 'balding', face: 'oval', expr: 'calm', turn: 0 },
    {
      cover1944: { da: 'Moden og sindig vinterelev med stærk fysik og roligt overblik på banen.', en: 'Mature, level-headed winter student with strong stamina on the field.' },
      introCue: { da: 'Jeg hedder Eli Sørensen. Jeg søgte ind på vinterholdet her ved Nørreskoven for at holde kroppen i gang i rolige omgivelser.', en: 'My name is Eli Sørensen. I enrolled at Nørreskoven to stay fit and active in peaceful surroundings.' },
      real1945: { da: 'Aktiv modstandsmand (Årsskrift 1945: Politibetjent/soldat under jorden indskrevet som elev på vinterholdet).', en: 'Active Resistance (1945 Yearbook: Underground policeman/soldier enrolled under cover on the winter team).' }
    }
  ),
  person('anders_vestergaard', 'Anders Vestergaard', true,
    { hair: '#523d2b', coat: '#30362f', collar: 'sweater', hairStyle: 'curls', face: 'oval', expr: 'grin', turn: 0 },
    {
      cover1944: { da: 'Ung, livlig elev på vinterholdet med krøllet pandehår og mod på alt fra løb til skihop.', en: 'Lively young winter student eager for running, gymnastics, and ski jumping.' },
      introCue: { da: 'Jeg hedder Anders Vestergaard. Jeg valgte Den Jyske Idrætsskole for at få en vinter med fuld fart på idrætten og højskolesangen.', en: 'My name is Anders Vestergaard. I chose DJI for an energetic winter of athletics and folk high school singing.' },
      real1945: { da: 'Aktiv modstandsmand (nævnt via Thormod Petersens beretning / Årsskrift 1945 blandt skolens aktive folk).', en: 'Active Resistance (identified via Thormod Petersen’s 1945 Yearbook chronicle among the active school group).' }
    }
  ),

  // === DE 52 ØVRIGE VOKSNE PÅ HOLDBILLEDET (IKKE MARKERET SOM AKTIVE MODSTANDSFOLK, INKL. ROSS SØRENSEN) ===
  person('ross_soerensen', 'Johs. Ross Sørensen', false,
    { hair: '#3b3026', coat: '#3b3932', collar: 'turtleneck', hairStyle: 'part', face: 'square', expr: 'calm', turn: 0 },
    {
      cover1944: { da: 'Pligtopfyldende elev indkvarteret på eget værelse ovre i Jomsborg.', en: 'Dependable winter student quartered in a room over in Jomsborg.' },
      introCue: { da: 'Jeg hedder Johs. Ross Sørensen. Jeg er taget på højskole for at passe min gymnastik i fred og ro – og har fået et fint værelse på Jomsborg.', en: 'I am Johs. Ross Sørensen. I came here to focus peacefully on gymnastics—and got a quiet room over in Jomsborg.' },
      real1945: { da: 'IKKE aktiv modstandsmand! Som Thormod Petersen skriver, sov Ross Sørensen hele vinteren trygt i sin seng på Jomsborg uden at ane, at sprængstofrummet lå lige under hans gulv!', en: 'NOT active Resistance! Slept soundly all winter in Jomsborg without ever knowing the secret explosives vault lay right under his bed!' }
    }
  ),
  person('svend_aage_thomsen', 'Svend Aage Thomsen', false,
    { hair: '#27201a', coat: '#33312a', collar: 'sport', hairStyle: 'wavy', face: 'square', expr: 'serious', turn: 4 },
    {
      cover1944: { da: 'Forstander på Den Jyske Idrætsskole. Leder morgensang, idræt og foredrag.', en: 'Principal of Den Jyske Idrætsskole leading morning song, sports, and lectures.' },
      introCue: { da: 'Jeg er Svend Aage Thomsen. Som forstander har jeg samlet vinterholdet for at styrke dansk ungdom gennem idræt og folkelig oplysning.', en: 'I am Svend Aage Thomsen. As principal, I gathered this winter class to strengthen Danish youth through sport and fellowship.' },
      real1945: { da: 'Stod som forstander formelt uden for selve modstandsgruppen (ingen markering på elevbilledet), men var mellemmand for betjentene, indrettede det hemmelige rum og filmede sabotagen med skjult kamera.', en: 'Formally outside the student Resistance cell due to his position as Principal, while quietly sheltering officers and filming sabotage.' }
    }
  ),
  person('ingrid_thomsen', 'Ingrid Thomsen', false,
    { gender: 'f', hair: '#36261d', coat: '#2d373d', collar: 'scarf', hairStyle: 'fem_waves', face: 'oval', expr: 'smile', turn: -2 },
    {
      cover1944: { da: 'Forstanderfrue i Hovedbygningen med ansvar for husholdning, rationering og gæster.', en: 'Hostess in the Main Building overseeing household life and wartime rations.' },
      introCue: { da: 'Jeg er Ingrid Thomsen. Jeg sørger for, at Hovedbygningen fungerer som et trygt hjem for hele vinterholdet trods rationering og mørklægning.', en: 'I am Ingrid Thomsen. I make sure the Main Building feels like a safe home for the winter class despite blackout and rationing.' },
      real1945: { da: 'Forstanderfrue på skolen (ikke markeret som aktiv modstandskæmper på elevoversigten), der holdt sammen på hverdagen midt i urolige tider.', en: 'Hostess at DJI who maintained everyday calm in the Main Building throughout the wartime winter.' }
    }
  ),
  person('jens_ejlert_hagelsoe', 'Jens Ejlert Hagelsø', false,
    { hair: '#4a3d31', coat: '#2e3136', collar: 'suit', hairStyle: 'balding', face: 'oval', expr: 'grin', turn: 0 },
    {
      cover1944: { da: 'Medforstander og højskolelærer på Den Jyske Idrætsskole.', en: 'Co-principal and folk high school teacher at DJI.' },
      introCue: { da: 'Jeg er medforstander Jens Ejlert Hagelsø. Jeg er her for at holde foredrag og lede den boglige og folkelige undervisning for vinterholdet.', en: 'I am co-principal Jens Ejlert Hagelsø, here to lead lectures and folk high school teaching for the winter class.' },
      real1945: { da: 'Medforstander på skolen (uden markering som aktiv modstandsmand på holdoversigten) – holdt velkomsttale og undervisning på vinterholdet.', en: 'Co-principal at DJI responsible for lectures and regular school instruction during the 1944–45 winter term.' }
    }
  ),
  person('augusta_hagelsoe', 'Augusta Hagelsø', false,
    { gender: 'f', hair: '#3b2b22', coat: '#3a343b', collar: 'dress', hairStyle: 'fem_waves', face: 'oval', expr: 'smile', turn: 2 },
    {
      cover1944: { da: 'Tilknyttet højskolens daglige liv og værtskab sammen med medforstander Hagelsø.', en: 'Part of the school’s daily household and community alongside co-principal Hagelsø.' },
      introCue: { da: 'Jeg hedder Augusta Hagelsø. Jeg glæder mig til en vinter med fællessang, foredrag og højskoleliv her i Nørreskoven.', en: 'I am Augusta Hagelsø. I look forward to a winter of communal singing, lectures, and school fellowship.' },
      real1945: { da: 'En del af skolens faste stab på holdbilledet 1944–45 (ikke markeret som aktiv i modstandsgruppen).', en: 'Member of the school household on the 1944–45 class board (not part of the active Resistance cell).' }
    }
  ),
  person('viggo_soendergaard', 'Viggo Søndergaard', false,
    { hair: '#7c7365', coat: '#8a8272', collar: 'suit', hairStyle: 'balding', face: 'mature', expr: 'serious', turn: 0 },
    {
      cover1944: { da: 'Erfaren underviser på højskolen med fast blik og lyst jakkesæt.', en: 'Experienced teacher at the school in a light tweed suit.' },
      introCue: { da: 'Jeg hedder Viggo Søndergaard. Jeg underviser her på skolen, fordi ungdommen har brug for faste kundskaber og ordentlighed.', en: 'My name is Viggo Søndergaard. I teach here because young people need solid knowledge and steady guidance.' },
      real1945: { da: 'Lærer på holdbilledet 1944–45 (uden markering som aktiv modstandsmand).', en: 'Teacher pictured on the 1944–45 winter board (not marked among active Resistance members).' }
    }
  ),
  person('sven_lundgreen', 'Sven Lundgreen', false,
    { hair: '#827766', coat: '#6e6859', collar: 'suit', hairStyle: 'receding', face: 'mature', expr: 'serious', turn: 2 },
    {
      cover1944: { da: 'Moden idræts- og højskolemand på vinterholdet 1944–45.', en: 'Mature athletics and folk high school figure on the 1944–45 board.' },
      introCue: { da: 'Mit navn er Sven Lundgreen. Jeg er her på skolen for at arbejde seriøst med idrættens discipliner gennem vinteren.', en: 'My name is Sven Lundgreen. I am here to work seriously with athletic training throughout the winter.' },
      real1945: { da: 'Portrætteret på holdbilledet 1944–45 (uden markering som aktiv modstandsmand).', en: 'Pictured on the 1944–45 winter board (not marked among active Resistance members).' }
    }
  ),
  person('elmo_pedersen', 'Elmo Pedersen', false,
    { hair: '#2a221c', coat: '#2b2d30', collar: 'suit', hairStyle: 'part', face: 'square', expr: 'calm', turn: -2 },
    {
      cover1944: { da: 'Velklædt og myndig skikkelse på vinterholdets midterrække.', en: 'Well-dressed, composed figure on the middle row of the winter board.' },
      introCue: { da: 'Jeg hedder Elmo Pedersen. Jeg har valgt Den Jyske Idrætsskole for det stærke faglige og idrætslige miljø i Vejle.', en: 'My name is Elmo Pedersen. I chose DJI for its strong educational and athletic environment in Vejle.' },
      real1945: { da: 'Portrætteret på holdbilledet 1944–45 (uden markering som aktiv modstandsmand).', en: 'Pictured on the 1944–45 class photo (not marked among active Resistance members).' }
    }
  ),
  person('knud_thomassen', 'Knud Thomassen', false,
    { hair: '#4d3c2d', coat: '#3c3832', collar: 'suit', hairStyle: 'receding', face: 'oval', expr: 'grin', turn: 2 },
    {
      cover1944: { da: 'Engageret højskolemand på nederste række med lunt smil og slips.', en: 'Warm, smiling folk high school figure on the bottom row.' },
      introCue: { da: 'Jeg hedder Knud Thomassen. Jeg er her på Den Jyske, fordi sangen, foredragene og idrætten løfter ungdommen.', en: 'My name is Knud Thomassen. I am here at DJI because song, lectures, and sport uplift young people.' },
      real1945: { da: 'Skrev senere levende om skolens første 25 år – står uden aktiv modstandsmarkering på elevbilledet 1944–45.', en: 'Later chronicled DJI’s first 25 years—not marked as an active Resistance member on the 1944–45 roster.' }
    }
  ),
  person('ditte_dam_soendergaard', 'Ditte Dam Søndergaard', false,
    { gender: 'f', hair: '#2f241d', coat: '#2e3236', collar: 'dress', hairStyle: 'fem_rolls', face: 'oval', expr: 'smile', turn: -2 },
    {
      cover1944: { da: 'Ansat ved skolens husholdning og daglige drift i vinteren 1944–45.', en: 'Member of the school’s household and kitchen staff in 1944–45.' },
      introCue: { da: 'Jeg hedder Ditte Dam Søndergaard. Jeg hjælper til i huset, så alle eleverne får varm mad efter timerne i skoven og gymnastiksalen.', en: 'I am Ditte Dam Søndergaard. I help run the household so everyone gets warm meals after training.' },
      real1945: { da: 'Del af skolens personale på holdbilledet 1944–45 (uden markering som aktiv i modstandsgruppen).', en: 'Part of the school staff on the 1944–45 photo (not marked in the Resistance group).' }
    }
  ),
  person('ingeborg_jensen', 'Ingeborg Jensen', false,
    { gender: 'f', hair: '#4c3828', coat: '#363a34', collar: 'dress', hairStyle: 'fem_waves', face: 'round', expr: 'grin', turn: 0 },
    {
      cover1944: { da: 'Smilende medarbejder i skolens husholdning på nederste række af holdbilledet.', en: 'Smiling household staff member on the bottom row of the class board.' },
      introCue: { da: 'Jeg hedder Ingeborg Jensen. Jeg er her på skolen for at tage del i arbejdet i køkkenet og det gode højskolefællesskab.', en: 'My name is Ingeborg Jensen. I work in the kitchen and enjoy the lively folk high school spirit.' },
      real1945: { da: 'Medarbejder på holdbilledet 1944–45 (uden markering som aktiv i modstandsgruppen).', en: 'Household staff member on the 1944–45 board (not marked in the Resistance cell).' }
    }
  ),
  person('nanna_christensen', 'Nanna Christensen', false,
    { gender: 'f', hair: '#35281f', coat: '#3c3532', collar: 'dress', hairStyle: 'fem_waves', face: 'round', expr: 'smile', turn: -2 },
    {
      cover1944: { da: 'Ung medarbejder i husholdningen på Den Jyske Idrætsskole.', en: 'Young household assistant at Den Jyske Idrætsskole.' },
      introCue: { da: 'Jeg hedder Nanna Christensen. Jeg valgte at arbejde på idrætsskolen her til vinter, fordi her er liv, sang og unge mennesker.', en: 'I am Nanna Christensen. I chose to work at the sports school this winter for its song and youthful energy.' },
      real1945: { da: 'Medarbejder på holdbilledet 1944–45 (uden markering som aktiv i modstandsgruppen).', en: 'Staff member on the 1944–45 photo (not marked in the Resistance group).' }
    }
  ),
  person('anna_kristensen', 'Anna Kristensen', false,
    { gender: 'f', hair: '#2c221b', coat: '#323836', collar: 'dress', hairStyle: 'fem_rolls', face: 'round', expr: 'grin', turn: -2 },
    {
      cover1944: { da: 'Ung husholdningsmedarbejder nederst til højre på holdbilledet 1944–45.', en: 'Young household staff member pictured bottom right on the 1944–45 board.' },
      introCue: { da: 'Jeg hedder Anna Kristensen. Jeg er kommet til DJI for at hjælpe i husholdningen og opleve en rigtig højskolevinter.', en: 'My name is Anna Kristensen. I came to DJI to help in the household and experience a folk high school winter.' },
      real1945: { da: 'Medarbejder på holdbilledet 1944–45 (uden markering som aktiv i modstandsgruppen).', en: 'Staff member on the 1944–45 board (not marked in the Resistance cell).' }
    }
  ),

  // Øvrige 39 vinterelever fra række 1, 2, 4, 5 og 6 på holdbilledet 1944–45
  studentEntry('jacob_skaarup_andersen', 'Jacob Skaarup Andersen',
    { hair: '#2c241d', coat: '#33383e', collar: 'suit', hairStyle: 'part', face: 'lean', expr: 'smile', turn: -3 },
    'Jeg valgte vinterholdet for at dygtiggøre mig i gymnastik og komme ud blandt gode kammerater.',
    'I joined the winter class to sharpen my gymnastics and spend the winter among good comrades.'
  ),
  studentEntry('erhard_boegholt', 'Erhard Boegholt',
    { hair: '#4a3828', coat: '#3c4236', collar: 'sweater', hairStyle: 'high', face: 'square', expr: 'grin', turn: 0 },
    'Jeg tog på Den Jyske Idrætsskole for at få uddannelse som delingsfører hjemme i foreningen.',
    'I came to DJI to train as a gymnastics team leader for my local club.'
  ),
  studentEntry('anders_christensen', 'Anders Christensen',
    { hair: '#6e583e', coat: '#363b34', collar: 'turtleneck', hairStyle: 'wavy', face: 'oval', expr: 'calm', turn: 3 },
    'Jeg valgte skolen i Vejle for at bruge vintermånederne på idræt frem for at gå hjemme.',
    'I chose the school in Vejle to spend the winter months on sport and outdoor training.'
  ),
  studentEntry('jens_henrik_schultz', 'Jens Henrik Schultz',
    { hair: '#2d251e', coat: '#2f343a', collar: 'sweater', hairStyle: 'part', face: 'lean', expr: 'serious', turn: 4 },
    'Jeg søgte ind på vinterholdet for at træne atletik og høre højskolens foredrag.',
    'I enrolled in the winter class to train athletics and attend the school’s lectures.'
  ),
  studentEntry('joergen_clausen', 'Jørgen Clausen',
    { hair: '#2f2720', coat: '#282c28', collar: 'turtleneck', hairStyle: 'part', face: 'square', expr: 'serious', turn: 0 },
    'Jeg er taget på DJI for at komme i stærk fysisk form gennem hele vinteren.',
    'I came to DJI to build peak physical conditioning over the winter.'
  ),
  studentEntry('aage_espersen', 'Aage Espersen',
    { hair: '#3c3024', coat: '#2b2e2a', collar: 'turtleneck', hairStyle: 'part', face: 'lean', expr: 'calm', turn: -4 },
    'Jeg valgte højskolen i Nørreskoven for terrænløbet og det stærke sammenhold.',
    'I chose the school in Nørreskoven for cross-country running and camaraderie.'
  ),
  studentEntry('egon_lehne_hansen', 'Egon Lehne Hansen',
    { hair: '#4e3b2a', coat: '#343a32', collar: 'sweater', hairStyle: 'receding', face: 'lean', expr: 'grin', turn: 2 },
    'Jeg er startet her til vinter for at lære moderne idrætsledelse og gymnastik.',
    'I started this winter to learn modern sports instruction and gymnastics.'
  ),
  studentEntry('kaj_hansen', 'Kaj Hansen',
    { hair: '#29221c', coat: '#35383c', collar: 'sweater', hairStyle: 'part', face: 'lean', expr: 'serious', turn: 2 },
    'Jeg tog på vinterholdet i Vejle for at få et solidt højskoleophold med idræt hver dag.',
    'I joined the winter term in Vejle for daily athletics and folk high school learning.'
  ),
  studentEntry('thomas_hansen', 'Thomas Hansen',
    { hair: '#7a6245', coat: '#2f332e', collar: 'turtleneck', hairStyle: 'part', face: 'oval', expr: 'calm', turn: 2 },
    'Jeg valgte DJI, fordi skolen har ry for landets nyeste idrætsanlæg og dygtige lærere.',
    'I chose DJI for its modern sports facilities and dedicated instructors.'
  ),
  studentEntry('martin_jacobsen', 'Martin Ø. Jacobsen',
    { hair: '#2f261e', coat: '#313630', collar: 'turtleneck', hairStyle: 'wavy', face: 'round', expr: 'calm', turn: 0 },
    'Jeg er kommet på vinterholdet for at dyrke redskabsgymnastik og boldspil.',
    'I joined the winter class to focus on apparatus gymnastics and team sports.'
  ),
  studentEntry('niels_jensen', 'Niels Jensen',
    { hair: '#2c231c', coat: '#383d34', collar: 'sweater', hairStyle: 'curls', face: 'round', expr: 'grin', turn: 0 },
    'Jeg tog herop til Nørreskoven for at få en vinter fyldt med liv, sang og sved på panden.',
    'I came up to Nørreskoven for a winter full of song, fellowship, and hard training.'
  ),
  studentEntry('markus_lund_johansen', 'Markus Lund Johansen',
    { hair: '#322820', coat: '#2b2f2c', collar: 'turtleneck', hairStyle: 'part', face: 'oval', expr: 'calm', turn: 2 },
    'Jeg søgte på idrætsskolen for at prøve kræfter med både vinteridræt og foredrag.',
    'I applied to the sports school to experience both winter athletics and lectures.'
  ),
  studentEntry('evald_knudsen', 'Evald Knudsen',
    { hair: '#382c22', coat: '#2e332d', collar: 'turtleneck', hairStyle: 'receding', face: 'oval', expr: 'grin', turn: 0 },
    'Jeg valgte DJI for kammeratskabet og for at komme hjem som bedre gymnastikinstruktør.',
    'I chose DJI for the camaraderie and to return home a stronger gymnastics instructor.'
  ),
  studentEntry('niels_matzen_knudsen', 'Niels Matzen Knudsen',
    { hair: '#4e3c2b', coat: '#383c40', collar: 'suit', hairStyle: 'wavy', face: 'square', expr: 'grin', turn: 0 },
    'Jeg tog på vinterholdet for at forene højskoleforedrag med daglig træning på banen.',
    'I joined the winter class to combine folk high school lectures with daily track work.'
  ),
  studentEntry('henning_larsen', 'Henning Larsen',
    { hair: '#463526', coat: '#36393e', collar: 'suit', hairStyle: 'receding', face: 'lean', expr: 'grin', turn: 2 },
    'Jeg valgte et vinterophold i Vejle for at få ny inspiration til foreningsarbejdet derhjemme.',
    'I chose a winter stay in Vejle to bring fresh inspiration back to my local club.'
  ),
  studentEntry('kaj_larsen', 'Kaj Larsen',
    { hair: '#786146', coat: '#323730', collar: 'turtleneck', hairStyle: 'part', face: 'oval', expr: 'smile', turn: 0 },
    'Jeg er taget på højskole her i efteråret for at træne sammen med unge fra hele landet.',
    'I came to the school this autumn to train alongside young men from across Denmark.'
  ),
  studentEntry('poul_larsen', 'Poul Larsen',
    { hair: '#6e573d', coat: '#3a3f36', collar: 'sweater', hairStyle: 'wavy', face: 'oval', expr: 'calm', turn: 0 },
    'Jeg valgte DJI på grund af naturen i Nørreskoven og den stærke idrætsånd.',
    'I chose DJI for the forest terrain of Nørreskoven and its athletic spirit.'
  ),
  studentEntry('soeren_lassen', 'Søren Lassen',
    { hair: '#483626', coat: '#333931', collar: 'sweater', hairStyle: 'wavy', face: 'square', expr: 'grin', turn: 0 },
    'Jeg tog på vinterholdet for at få fuldt udbytte af både gymnastiksalen og skovløbene.',
    'I joined the winter class to make the most of both the gym hall and forest runs.'
  ),
  studentEntry('boerge_moeller', 'Børge Møller',
    { hair: '#2e251e', coat: '#32363a', collar: 'turtleneck', hairStyle: 'part', face: 'lean', expr: 'smile', turn: 2 },
    'Jeg søgte ind på Den Jyske Idrætsskole for at dygtiggøre mig i håndbold og gymnastik.',
    'I enrolled at DJI to sharpen my skills in handball and gymnastics.'
  ),
  studentEntry('arthur_norup', 'Arthur Norup',
    { hair: '#765e43', coat: '#383e35', collar: 'sweater', hairStyle: 'curls', face: 'oval', expr: 'smile', turn: 0 },
    'Jeg valgte skolen i Vejle, fordi flere gamle elever talte varmt om sammenholdet her.',
    'I chose the school in Vejle after hearing former students praise the fellowship here.'
  ),
  studentEntry('j_dyhr_nielsen', 'J. Dyhr Nielsen',
    { hair: '#322922', coat: '#34373c', collar: 'suit', hairStyle: 'part', face: 'mature', expr: 'smile', turn: 2 },
    'Jeg er kommet på vinterholdet for at fordybe mig i idrættens pædagogik og ledelse.',
    'I joined the winter term to study sports pedagogy and leadership.'
  ),
  studentEntry('karsten_nielsen', 'Karsten Nielsen',
    { hair: '#4d3b2b', coat: '#2e332e', collar: 'turtleneck', hairStyle: 'wavy', face: 'square', expr: 'calm', turn: 2 },
    'Jeg tog på højskole her ved skoven for at bruge vinteren fornuftigt på sund idræt.',
    'I came to the school by the woods to spend the winter constructively on athletics.'
  ),
  studentEntry('anker_noergaard', 'Anker Nørgaard',
    { hair: '#2a211b', coat: '#353a33', collar: 'turtleneck', hairStyle: 'curls', face: 'round', expr: 'grin', turn: 2 },
    'Jeg valgte vinterholdet på DJI for fællessangen, foredragene og gymnastikken.',
    'I chose the winter class at DJI for communal singing, lectures, and gymnastics.'
  ),
  studentEntry('hakon_olesen', 'Hakon Olesen',
    { hair: '#3c2e22', coat: '#383c36', collar: 'sweater', hairStyle: 'wavy', face: 'square', expr: 'calm', turn: 0 },
    'Jeg søgte herover til Vejle for at træne på løbebanen og lære nyt til gymnastikken derhjemme.',
    'I came to Vejle to train on the cinder track and bring new ideas back to my local gym.'
  ),
  studentEntry('niels_aage_pedersen', 'Niels Aage Pedersen',
    { hair: '#2c241d', coat: '#2b2e2c', collar: 'turtleneck', hairStyle: 'part', face: 'lean', expr: 'serious', turn: -2 },
    'Jeg valgte et vinterophold på DJI for at få fast træning hver eneste dag.',
    'I chose a winter stay at DJI for disciplined daily training.'
  ),
  studentEntry('arild_baek_pedersen', 'Arild Bæk Pedersen',
    { hair: '#56422f', coat: '#343b33', collar: 'sweater', hairStyle: 'wavy', face: 'oval', expr: 'grin', turn: 0 },
    'Jeg er startet på skolen for at opleve højskolelivet og prøve vinteridræt i bakkerne.',
    'I started at the school to experience folk high school life and winter sports in the hills.'
  ),
  studentEntry('frank_petersen', 'Frank Petersen',
    { hair: '#30261e', coat: '#2d312c', collar: 'turtleneck', hairStyle: 'wavy', face: 'oval', expr: 'grin', turn: 0 },
    'Jeg valgte Den Jyske Idrætsskole for det friske friluftsliv og kammeratskabet på værelserne.',
    'I chose DJI for the outdoor training and great camaraderie in the dorms.'
  ),
  studentEntry('hans_chr_rasmussen', 'Hans Chr. Rasmussen',
    { hair: '#382c21', coat: '#36393f', collar: 'suit', hairStyle: 'part', face: 'lean', expr: 'calm', turn: 0 },
    'Jeg tog på vinterholdet for at dygtiggøre mig både bogligt og på gymnastikgulvet.',
    'I joined the winter class to grow both through lectures and on the gymnastics floor.'
  ),
  studentEntry('kaj_borre_rasmussen', 'Kaj Borre Rasmussen',
    { hair: '#786043', coat: '#36463f', collar: 'turtleneck', hairStyle: 'receding', face: 'oval', expr: 'grin', turn: 3 },
    'Jeg valgte DJI denne vinter for at komme i topform på løbebanen, skihopbakken og i badstuen.',
    'I chose DJI this winter to get in peak shape on the track, ski jump, and sauna.'
  ),
  studentEntry('poul_rasmussen', 'Poul Rasmussen',
    { hair: '#33281f', coat: '#464940', collar: 'sweater', hairStyle: 'part', face: 'oval', expr: 'grin', turn: 0 },
    'Jeg søgte ind på vinterholdet for at uddanne mig til delingsfører og møde jævnaldrende.',
    'I enrolled in the winter class to qualify as a team leader and meet peers.'
  ),
  studentEntry('kristian_rosgaard', 'Kristian Rosgaard',
    { hair: '#4e3b29', coat: '#383d36', collar: 'sweater', hairStyle: 'wavy', face: 'lean', expr: 'grin', turn: 3 },
    'Jeg valgte højskolen i Vejle for terrænsporten i Nørreskoven og det stærke fællesskab.',
    'I chose the school in Vejle for terrain sports in Nørreskoven and fellowship.'
  ),
  studentEntry('johan_krogh_soerensen', 'Johan Krogh Sørensen',
    { hair: '#2c231b', coat: '#32363a', collar: 'sweater', hairStyle: 'part', face: 'square', expr: 'serious', turn: 0 },
    'Jeg tog på vinterholdet for at få en grundig uddannelse i gymnastik og atletik.',
    'I joined the winter class for thorough instruction in gymnastics and athletics.'
  ),
  studentEntry('karl_soerensen', 'Karl Sørensen',
    { hair: '#523f2d', coat: '#3d4238', collar: 'sweater', hairStyle: 'receding', face: 'oval', expr: 'grin', turn: 0 },
    'Jeg valgte Den Jyske Idrætsskole for at holde humøret og formen oppe gennem vinteren.',
    'I chose DJI to keep spirits and fitness high all through the winter.'
  ),
  studentEntry('nis_torp', 'Nis Torp',
    { hair: '#6e573e', coat: '#323831', collar: 'turtleneck', hairStyle: 'wavy', face: 'oval', expr: 'smile', turn: 3 },
    'Jeg er kommet sydfra til Vejle for at få et rigtigt højskoleophold med masser af idræt.',
    'I came up to Vejle for a genuine folk high school stay packed with athletics.'
  ),
  studentEntry('marius_thomsen', 'Marius Thomsen',
    { hair: '#2d241d', coat: '#2c302b', collar: 'turtleneck', hairStyle: 'part', face: 'lean', expr: 'calm', turn: 3 },
    'Jeg valgte vinterholdet på DJI for træningen i hallen og løbeturene i skovbakkerne.',
    'I chose the winter term at DJI for indoor gymnastics and runs in the wooded hills.'
  ),
  studentEntry('aage_hansen_voigt', 'Aage Hansen Voigt',
    { hair: '#4a3828', coat: '#3a4036', collar: 'sweater', hairStyle: 'high', face: 'lean', expr: 'grin', turn: 2 },
    'Jeg tog på idrætsskolen for at prøve kræfter med alle discipliner fra atletik til boldspil.',
    'I came to the sports school to test myself across athletics and team games.'
  ),
  studentEntry('svend_aa_zoffmann', 'Svend Aa. Zoffmann',
    { hair: '#755d42', coat: '#494c42', collar: 'sweater', hairStyle: 'part', face: 'lean', expr: 'calm', turn: 2 },
    'Jeg valgte vinterholdet her i 1944 for at dygtiggøre mig inden for idræt og ungdomsarbejde.',
    'I chose the 1944 winter class to develop my skills in sport and youth leadership.'
  ),
  studentEntry('kaj_nielsen', 'Kaj Nielsen',
    { hair: '#2b231c', coat: '#32363b', collar: 'sweater', hairStyle: 'wavy', face: 'lean', expr: 'calm', turn: 2 },
    'Jeg søgte ind på Den Jyske Idrætsskole for at bruge vinteren på god træning og foredrag.',
    'I enrolled at DJI to spend the winter on solid training and lectures.'
  ),
  studentEntry('jens_johnsen', 'Jens Johnsen',
    { hair: '#2e251e', coat: '#343638', collar: 'suit', hairStyle: 'part', face: 'square', expr: 'serious', turn: 2 },
    'Jeg valgte højskolen i Vejle for de faste rammer, idrætten og det gode sammenhold.',
    'I chose the school in Vejle for its steady routines, athletics, and fellowship.'
  )
];

export const ROUNDS = [
  {
    scene: 'ankomst',
    place: { da: '1. Ankomst', en: '1. Arrival' },
    date: { da: 'NOVEMBER 1944 • VINTERHOLDET MØDER IND', en: 'NOVEMBER 1944 • CLASS ARRIVAL' },
    title: { da: 'Runde 1: Ankomst — Hvem er du, og hvorfor valgte du DJI?', en: 'Round 1: Arrival — Who are you, and why did you choose DJI?' },
    quote: {
      da: 'Efterårsblæsten suser gennem Nørreskoven, mens vinterholdet 1944/45 bærer kufferter og rygsække op ad grusvejen mod Den Jyske Idrætsskole. Ingen ved endnu, hvad vinteren vil bringe – eller hvem på holdet der bærer på en hemmelighed.',
      en: 'Autumn wind sweeps through Nørreskoven as the 1944/45 winter class carries suitcases up the gravel drive to Den Jyske Idrætsskole. Nobody knows yet what the winter holds—or who among them carries a secret.'
    },
    lore: {
      da: 'Historisk spor: Da vinterholdet mødte ind i efteråret 1944, var både politibetjente under jorden og eftersøgte sabotører indskrevet som helt almindelige højskoleelever.',
      en: 'Historical note: When the winter class arrived in autumn 1944, underground policemen and wanted saboteurs were enrolled right alongside regular students.'
    },
    question: {
      da: 'Ren præsentationsrunde rundt om bordet: Fortæl hvad du hedder, hvem du er på skolen, og hvorfor du har valgt at tage på Den Jyske Idrætsskole her i efteråret 1944.',
      en: 'Pure introduction round around the table: Share your name, your role at the school, and why you chose to come to Den Jyske Idrætsskole this autumn of 1944.'
    },
    sub: {
      da: 'Tag jer god tid til at lande i jeres karakterer – de egentlige sted- og alibispørgsmål begynder i Runde 2!',
      en: 'Take a moment to settle into your historical characters—the location alibi rounds begin in Round 2!'
    },
    alibis: [
      {
        da: 'PRÆSENTATIONSRUNDE (INGEN ALIBI-TEST ENDNU): Brug dit forslag til præsentation lige ovenfor med ro i maven – og lyt godt efter de andres navne og historier rundt om bordet!',
        en: 'INTRODUCTION ROUND (NO ALIBI TEST YET): Use your suggested introduction right above—and listen closely to everyone else’s names and reasons for coming here!'
      }
    ],
    imposter: {
      da: 'PRÆSENTATIONSRUNDE (HOLD FACADEN ROLIG): Præsentér dig naturligt som din historiske person ud fra forslaget lige ovenfor. I Runde 2–5 starter alibispørgsmålene fra skolens steder!',
      en: 'INTRODUCTION ROUND (KEEP COOL COVER): Introduce yourself naturally using your character cue right above. Location alibi checks begin in Rounds 2–5!'
    }
  },
  {
    scene: 'livingroom',
    place: { da: '2. Hovedbygningen', en: '2. Main Building' },
    date: { da: 'NOVEMBER 1944 • VELKOMSTAFTEN', en: 'NOVEMBER 1944 • WELCOME EVENING' },
    title: { da: 'Runde 2: Hovedbygningen — Velkomst & "Frem i takt"', en: 'Round 2: Main Building — Welcome & "Frem i takt"' },
    quote: {
      da: 'Alle er nu samlet inde i Hovedbygningens stue til fællessangen "Frem i takt". Men på gangen er en tabt dagbog netop blevet samlet op, og uden for ruderne anes to mørke skikkelser i skumringen...',
      en: 'Everyone gathers inside the Main Building living room to sing "Frem i takt". Yet a misplaced diary was just found in the hall, and two dark silhouettes linger outside the window...'
    },
    lore: {
      da: 'Historisk spor: Med Svend Aage Thomsen som mellemmand blev de skjulte politibetjente på skolen sat i forbindelse med hinanden under overbetjent Willy Eisfeldts ledelse.',
      en: 'Historical note: Acting as intermediary, Principal Svend Aage Thomsen quietly connected the hidden policemen under Sergeant Willy Eisfeldt.'
    },
    question: {
      da: 'Vi var alle samlet i stuen i Hovedbygningen til "Frem i takt" i aftes – hvilken lille episode afbrød pludselig velkomsten derinde?',
      en: 'We all gathered in the Main Building living room for "Frem i takt" last night—what small incident suddenly interrupted the welcome?'
    },
    sub: {
      da: 'Nævn kun en lille flig af hændelsen i stuen, så modstandsfolkene ikke kan gætte alt gratis.',
      en: 'Drop only a subtle detail from the living room so Resistance members cannot coast through.'
    },
    alibis: [
      {
        da: 'DU VAR I HOVEDBYGNINGEN: Midt i 2. vers af "Frem i takt" sprang en klaverstreng med et smæld, og kanden med erstatningskaffe væltede på dugen!',
        en: 'YOU WERE IN THE MAIN BUILDING: Mid-way through verse 2 of "Frem i takt", a piano string snapped loudly and ersatz coffee spilled on the cloth!'
      },
      {
        da: 'DU VAR I HOVEDBYGNINGEN: Sikringen røg midt under velkomsttalen, så der måtte hentes to flagrende staldlygter ind på klaveret!',
        en: 'YOU WERE IN THE MAIN BUILDING: A fuse blew during the welcome talk, so two flickering barn lanterns had to be placed on the piano!'
      }
    ],
    imposter: {
      da: 'DU VAR UDE VED SKOVBRYNET: Du stod ude i mørket bag vinduet for at modtage besked fra kureren i Vejle, så du missede episoden under sangen inde i stuen! Lyt til de andres stikord og tal med.',
      en: 'YOU STEPPED OUTSIDE: You were out in the dusk meeting a courier from Vejle and missed what interrupted the song inside! Pick up hints from others and blend in.'
    }
  },
  {
    scene: 'badstue',
    place: { da: '3. Badstuen', en: '3. Sauna' },
    date: { da: 'JANUAR 1945 • VINTER I NØRRESKOVEN', en: 'JANUARY 1945 • WINTER IN NØRRESKOVEN' },
    title: { da: 'Runde 3: Den Finske Badstue & Skihopbakken', en: 'Round 3: The Finnish Sauna & Ski Jump' },
    quote: {
      da: 'Sneen dækker løbebanen og skihopbakken. Efter træningen samles holdet i dampen i Den Finske Badstue fra 1943 – uvidende om, at det tørre kloakrensningsanlæg længere inde i skoven bruges som hoveddepot.',
      en: 'Snow covers the track and ski jump. After practice, students crowd into the 1943 Finnish Sauna—unaware that the dry sewage plant in the woods hides heavy explosives.'
    },
    lore: {
      da: 'Historisk spor: Skovrider Ebbe Løfting fik lov til at bruge de ubrugte, tørre cementrør i rensningsanlægget ved skolen til 400 kg trotyl.',
      en: 'Historical note: Forester Ebbe Løfting arranged to store 400 kg of TNT inside the school’s dry, unfinished sewage pipes.'
    },
    question: {
      da: 'Vi gik alle over i Den Finske Badstue efter turen på skihopbakken – hvad skabte pludselig postyr derinde i varmen?',
      en: 'We all went to the Finnish Sauna after the ski jump—what caused a sudden commotion inside the steam room?'
    },
    sub: {
      da: 'Spørg ind til detaljerne hos dem, der svarer for svævende.',
      en: 'Press anyone who speaks too vaguely about heat and birch twigs.'
    },
    alibis: [
      {
        da: 'DU VAR I DEN FINSKE BADSTUE: Nogen smed våde grankogler på ovnen, så tyk røg drev alle hostende ud i sneen i bare træsko!',
        en: 'YOU WERE IN THE FINNISH SAUNA: Someone tossed wet pinecones onto the stove, sending everyone coughing out into the snow in clogs!'
      },
      {
        da: 'DU VAR I DEN FINSKE BADSTUE: Den øverste træbænk gav efter i beslaget, og vandspanden røg med et ordentligt brag hen over bræddegulvet!',
        en: 'YOU WERE IN THE FINNISH SAUNA: The top wooden bench gave way on one side and sent the water bucket crashing across the floor!'
      }
    ],
    imposter: {
      da: 'DU VAR VED RENSNINGSANLÆGGET: Mens de andre gik i badstuen, hejste du sække med sprængstof ned gennem dækslet i Nørreskoven sammen med skovriderens folk! Lyt til stikordene og bløf.',
      en: 'YOU WERE AT THE SEWAGE PLANT: While the class steamed in the sauna, you lowered sacks of explosives into the dry concrete shaft in Nørreskoven! Bluff from others’ hints.'
    }
  },
  {
    scene: 'skydebanen',
    place: { da: '4. Skydebanen', en: '4. Shooting Range' },
    date: { da: 'MARTS 1945 • ARBEJDSDAG I KLØFTEN', en: 'MARCH 1945 • WORKDAY IN THE RAVINE' },
    title: { da: 'Runde 4: Skydebanen i Bybæk & Nørremarksgården', en: 'Round 4: The Shooting Range & Nørremarksgården' },
    quote: {
      da: 'Nede ved Skydebanen arbejdes der med trillebøre, stolper og jordskranter. Men i skjul bruges banen til træning for 2. kompagni, og på Nørremarksgården gemmes engelske våben dybt under halmen i laden.',
      en: 'Down at the Shooting Range, students haul wheelbarrows and timber baffles. Secretly, 2nd Company trains here while air-dropped British weapons lie under the straw at Nørremarksgården.'
    },
    lore: {
      da: 'Historisk spor: Under halmdyngen på Nørremarksgården lå udrustning til et helt kompagni, mens kameraet skjult i gråt papir ("Flæskestegen") dokumenterede modstandsarbejdet.',
      en: 'Historical note: Weapons for a full company lay buried in the barn straw at Nørremarksgården, while a paper-wrapped camera secretly documented operations.'
    },
    question: {
      da: 'Vi stod med skovle og trillebøre ved træskærmen på Skydebanen i eftermiddags – hvad fik pludselig hele holdet til at standse arbejdet?',
      en: 'We were working with shovels and wheelbarrows by the wooden baffle wall at the Shooting Range—what suddenly made everyone stop working?'
    },
    sub: {
      da: 'Læg mærke til, hvem der ved præcis hvad der skete ved skovarbejdet, og hvem der taler udenom.',
      en: 'Watch who actually knows what happened on the slope and who hedges their answer.'
    },
    alibis: [
      {
        da: 'DU VAR VED SKYDEBANEN: En tung trillebør med vådt ler rev sig løs på skråningen og smadrede lige ind i det nederste bræddefag med et brag!',
        en: 'YOU WERE AT THE SHOOTING RANGE: A heavy wheelbarrow full of wet clay broke loose down the slope and smashed into the lower timber frame!'
      },
      {
        da: 'DU VAR VED SKYDEBANEN: Vi gravede pludselig ind i et gammelt rævebo i skrænten, så to forskrækkede ræveunger for ud mellem støvlerne på os!',
        en: 'YOU WERE AT THE SHOOTING RANGE: Shoveling into the bank uncovered a fox den, sending two startled young foxes darting between our boots!'
      }
    ],
    imposter: {
      da: 'DU VAR PÅ NØRREMARKSGÅRDEN: Du var slet ikke med ved trillebørene på Skydebanen – du gemte nedkastede våben dybt i halmen ude i laden før Gestapos razzia! Fang de andres stikord hurtigt.',
      en: 'YOU WERE AT NØRREMARKSGÅRDEN: You missed the wheelbarrow work at the Shooting Range while burying air-dropped weapons deep in the barn straw! Improvise smoothly.'
    }
  },
  {
    scene: 'jomsborg',
    place: { da: '5. Jomsborg', en: '5. Jomsborg' },
    date: { da: '3. MAJ 1945 • AFTEN PÅ JOMSBORG', en: 'MAY 3, 1945 • EVENING AT JOMSBORG' },
    title: { da: 'Runde 5: Jomsborg — Hemmeligt Rum & Razzia', en: 'Round 5: Jomsborg — Secret Vault & Raid' },
    quote: {
      da: 'På Jomsborg er der blevet holdt "håndboldkursus" i regnvejr, og under Ross Sørensens seng skjuler gulvbrædderne store mængder sprængstof. Kl. 21.40 omringer 10 tyske soldater pludselig bygningen!',
      en: 'At Jomsborg, a rainy-day "handball course" covered underground briefings, and beneath Ross Sørensen’s bed lies a hidden explosives vault. At 9:40 PM, ten German soldiers surround the building!'
    },
    lore: {
      da: 'Historisk spor: På Jomsborg stod Dencker tilbage med lommerne fulde af ammunition og talte tyskerne et øre af på tysk, mens Aasbergs dagbog lå fremme på dansk uden at blive forstået.',
      en: 'Historical note: Dencker stood in Jomsborg with pockets full of ammo chatting up the raiders in German, while Aasberg’s open Danish diary went unnoticed.'
    },
    question: {
      da: 'Hvad sad vi øvrige elever og lavede inde i samlingsstuen på Jomsborg i aften, lige da der blev råbt tysk ude på gårdspladsen?',
      en: 'What were the regular students doing inside the Jomsborg common room tonight right when German shouts rang out in the yard?'
    },
    sub: {
      da: 'Sidste runde på ruten rundt på skolen – bagefter peger I på hvem i gruppen, der hører til modstandsbevægelsen!',
      en: 'Final stop on the school route—next, your group votes on who belongs to the Resistance!'
    },
    alibis: [
      {
        da: 'DU VAR I STUEN PÅ JOMSBORG: Vi rensede våde håndbolde med læderfedt ved langbordet, da lommelygterne pludselig skar ind gennem ruderne!',
        en: 'YOU WERE IN JOMSBORG: We were rubbing leather grease into wet handballs at the long table when flashlight beams sliced through the windows!'
      },
      {
        da: 'DU VAR I STUEN PÅ JOMSBORG: Vi sad og lappede cykelslanger i en balje vand på gulvet, og nogen væltede vandbaljen i forskrækkelsen!',
        en: 'YOU WERE IN JOMSBORG: We were testing patched inner tubes in a tub of water on the floor, and someone kicked the tub over in fright!'
      }
    ],
    imposter: {
      da: 'DU VAR UDE PÅ HORSENSVEJEN: Du var rykket bevæbnet ud kl. 21.30 mod Horsensvejen for at standse en tysk våbenbil og blev først advaret, da Dencker listede forbi tre tyske vagtposter! Hold masken én sidste gang.',
      en: 'YOU WERE OUT ON HORSENSVEJEN: You marched out armed at 9:30 PM toward Horsensvejen to intercept a German weapons truck until Dencker slipped past three sentries to warn you! Deliver your final bluff.'
    }
  }
];

export const I18N = {
  da: {
    qrPoster: 'QR-forside',
    heroKicker: 'VEJLE • DEN JYSKE IDRÆTSSKOLE • 1944–1945',
    heroTitle: 'HVEM ER MED?',
    posterSub: 'Socialt deduktionsspil for 3–12 spillere • Alle 63 personer fra holdbilledet 1944–45',
    posterDesc: 'Scan QR-koden for at åbne spillet direkte i opsætningen på telefonen – eller tryk start her på skærmen.',
    posterStart: 'START SPILLET →',
    localWarn: 'Du kører på localhost. Brug Network-IP fra Vite (npm run dev), så mobiler kan scanne koden.',
    setupKicker: 'OPSÆTNING • VINTERHOLDET 1944–45',
    setupTitle: 'Sådan spiller I i gruppen',
    setupIntro: 'Det er efteråret 1944 på Den Jyske Idrætsskole. Alle 63 voksne fra vinterholdets holdbillede indgår – og ingen ser på fællesskærmen, hvilken person eller rolle de andre får.',
    deviceLabel: 'HVORDAN VIL I SE JERES HEMMELIGE MAPPER?',
    multiTitle: 'Hver sin telefon (QR-overførsel)',
    multiDesc: 'Én skærm styrer runderne, og hver spiller scanner sin egen forseglede mappe over på mobilen.',
    singleTitle: 'Send én telefon rundt',
    singleDesc: 'Hele gruppen deler én telefon, som låser mappen mellem hver spiller.',
    playersLbl: 'ANTAL SPILLERE (3–12)',
    impostersLbl: 'AKTIVE MODSTANDSFOLK',
    roleModeLbl: 'ROLLEFORDELING',
    roleModeHist: 'Historisk korrekt (Standard)',
    roleModeRand: 'Tilfældig på tværs af alle 63',
    roleModeHistExplain: 'Historisk korrekt (Standard): Kun de 11 markerede aktive modstandsfolk fra holdbilledet 1944–45 (ekskl. Ross Sørensen) tildeles modstandsrollen. De øvrige spillere tildeles blandt skolens 52 øvrige elever og ansatte.',
    roleModeRandExplain: 'Tilfældig fordeling: Enhver af de 63 personer fra holdbilledet kan trækkes som enten aktiv modstandsmand eller almindelig højskoleelev/ansat.',
    codeLbl: 'FELTKODE',
    namesLbl: 'SPILLERNES EGNE FORNAVNE (VALGFRIT)',
    namesHint: 'Gør det nemt at se, hvem der er Spiller #1, #2 osv.',
    rulesBtn: '❓ Sådan fungerer spillet',
    dealBtn: 'FORSEGL MAPPER & FORDEL ROLLER →',
    distKicker: 'HEMMELIG ROLLEFORDELING',
    distTitle: 'Overfør forseglede mapper',
    distMultiDesc: 'Ingen navne eller roller vises her! Lad hver spiller scanne sin egen forseglede mappe til sin egen telefon.',
    distSingleDesc: 'Ingen navne eller roller vises her! Send telefonen rundt, så hver spiller åbner og låser sin egen mappe.',
    beginBtn: 'ALLE HAR FÅET MAPPE → START RUNDE 1',
    backSetup: '← Tilbage til opsætning',
    scanBtn: '📱 QR til mobil',
    openHereBtn: '👁️ Åbn på denne skærm',
    boardKicker: 'IGANGVÆRENDE EFTERFORSKNING • FELTKODE:',
    toEnvelopes: '✉️ Mapper / QR',
    toVote: '🗳️ Gå til afstemning',
    calloutTitle: 'SÅDAN GØR I NU:',
    calloutMulti: 'Tjek hver især nuværende runde på jeres egen telefon – og tag så ordet på skift omkring bordet!',
    calloutSingle: 'Send telefonen hurtigt rundt så alle tjekker nuværende runde i deres mappe – og tal så sammen!',
    qKicker: 'BORDETS SPØRGSMÅL',
    prevRound: '← Forrige runde',
    nextRound: 'Næste runde →',
    goVoteBtn: 'Gå til afstemning →',
    seatsSideTitle: 'Spillere ved bordet',
    seatsSideHint: 'Roller og karakterer holdes skjult indtil afstemningen.',
    handBack: '← Tilbage',
    sealedTitle: 'Forseglet 1944-mappe',
    sealedHint: 'Sørg for, at ingen andre kigger på din skærm, før du bryder seglet.',
    openSeal: '👁️ Åbn min hemmelige mappe',
    lockSeal: '🙈 Skjul mappe igen',
    idKicker: 'DIN HISTORISKE PERSON FRA HOLDBILLEDET 1944–45',
    roleStudentTitle: 'DU ER IKKE AKTIV MODSTANDSMAND',
    roleStudentSub: 'Du passer din hverdag på højskolen. Brug din viden fra skolens steder til at finde ud af, hvem der var ude på illegalt arbejde!',
    roleResTitle: 'DU ER AKTIV MODSTANDSMAND!',
    roleResSub: 'Du tilhører skolens illegale gruppe! Lyt til de andres stikord fra skolen og bløf dig troværdigt igennem uden at blive afsløret.',
    introLabel: 'FORSLAG TIL PRÆSENTATION I RUNDE 1:',
    roundPickLbl: 'VÆLG AKTUEL RUNDE (FØLG SPILLEBORDET):',
    briefLabel: 'DIN HEMMELIGE OPTEGNELSE TIL DENNE RUNDE:',
    notesLbl: 'Mine private noter (localStorage)',
    voteKicker: 'AFGØRELSEN • FORÅRET 1945',
    voteTitle: 'Hvem i gruppen er aktive modstandsfolk?',
    voteDesc: 'Klik på den eller de spillere ved bordet, som gruppen mener tilhører modstandsbevægelsen.',
    backBoard: '← Tilbage til runderne',
    revealBtn: 'AFSLØR SANDHEDEN (MAJ 1945) →',
    debriefKicker: '4.–5. MAJ 1945 • BEFRIELSEN PÅ DEN JYSKE IDRÆTSSKOLE',
    winGroup: 'Skarpt set! Gruppen fandt alle de aktive modstandsfolk!',
    winRes: 'Modstandsgruppen holdt dækket og undgik afsløring!',
    histTitle: 'Holdbilledet 1944–45 og modstandskampen på DJI',
    histBody: 'På vinterholdets holdbillede fra 1944–45 var netop en sluttet kreds af elever – herunder skjulte politibetjente under Willy Eisfeldt og folk fra 2. og 5. kompagni som Holger Dencker, Ole Lind og Thormod Petersen – aktivt involveret i modstandskampen, mens kammerater som Johs. Ross Sørensen sov uvidende oven på sprængstoffet på Jomsborg.',
    newGame: 'Spil igen med ny feltkode →',
    toPoster: 'Til QR-forside',
    qrModalKicker: 'HEMMELIG OVERFØRSEL TIL MOBIL',
    qrModalDesc: 'Scan koden med spillerens egen telefon. Hverken person eller rolle afsløres her på skærmen!',
    copyLink: '📋 Kopiér direkte link (f.eks. til Teams)',
    copied: 'Link kopieret til udklipsholder!',
    rulesTitle: 'Sådan fungerer HVEM ER MED? (3–12 spillere)',
    rulesHtml: `<p><strong>1. Historisk rollefordeling som standard:</strong> Alle 63 voksne fra holdbilledet 1944–45 er med. Som standard tildeles modstandsrollen kun til de 11 markerede aktive modstandsfolk (ekskl. Ross Sørensen), mens resten af gruppen får roller blandt de 52 øvrige på holdbilledet.</p>
    <p><strong>2. 5 runder – præsentation + 4 historiske steder:</strong> I <em>Runde 1 (Ankomst)</em> præsenterer alle sig i karakter og fortæller, hvorfor de valgte DJI i 1944. Derefter følger 4 alibirunder gennem <em>2. Hovedbygningen</em>, <em>3. Den Finske Badstue</em>, <em>4. Skydebanen</em> og <em>5. Jomsborg</em>.</p>
    <p><strong>3. Sådan afsløres modstandsfolkene:</strong> I runde 2–5 har de almindelige højskolefolk oplevet en konkret episode sammen på skolen, mens modstandsfolkene var ude ved skovbrynet, rensningsanlægget, Nørremarksgården eller Horsensvejen og må lytte sig ind og bløffe!</p>`
  },
  en: {
    qrPoster: 'QR Poster',
    heroKicker: 'VEJLE • DEN JYSKE IDRÆTSSKOLE • 1944–1945',
    heroTitle: 'WHO IS IN?',
    posterSub: 'Social deduction game for 3–12 players • All 63 figures from the 1944–45 class photo',
    posterDesc: 'Scan the QR code to jump straight into game setup on your phone—or press start right here.',
    posterStart: 'START GAME →',
    localWarn: 'Running on localhost. Open Vite’s Network IP (npm run dev) so phones can scan the QR code.',
    setupKicker: 'SETUP • WINTER CLASS 1944–45',
    setupTitle: 'How is your group playing?',
    setupIntro: 'It is autumn 1944 at Den Jyske Idrætsskole. All 63 adults from the 1944–45 winter class photo are included—and neither characters nor roles are ever shown on the shared screen.',
    deviceLabel: 'HOW WILL PLAYERS VIEW THEIR SECRET DOSSIERS?',
    multiTitle: 'Separate phones (QR transfer)',
    multiDesc: 'One screen runs the rounds while each player scans their sealed dossier onto their own phone.',
    singleTitle: 'Pass one phone around',
    singleDesc: 'Your group shares a single phone that locks the dossier between players.',
    playersLbl: 'PLAYERS (3–12)',
    impostersLbl: 'ACTIVE RESISTANCE',
    roleModeLbl: 'ROLE ASSIGNMENT',
    roleModeHist: 'Historically accurate (Default)',
    roleModeRand: 'Random across all 63 people',
    roleModeHistExplain: 'Historically accurate (Default): Only the 11 marked active Resistance members from the 1944–45 class photo (excl. Ross Sørensen) are dealt Resistance roles. Remaining players receive characters among the other 52 students and staff.',
    roleModeRandExplain: 'Random mode: Any of the 63 historical individuals on the class photo may be randomly dealt as either active Resistance or regular student/staff.',
    codeLbl: 'FIELD CODE',
    namesLbl: 'PLAYER FIRST NAMES (OPTIONAL)',
    namesHint: 'Helps everyone tell Player #1, #2, etc. apart.',
    rulesBtn: '❓ How to play',
    dealBtn: 'SEAL DOSSIERS & DEAL ROLES →',
    distKicker: 'SEALED ROLE DISTRIBUTION',
    distTitle: 'Transfer sealed dossiers',
    distMultiDesc: 'No character names or roles are shown here! Have each player scan their own sealed dossier.',
    distSingleDesc: 'No character names or roles are shown here! Pass the phone so each player opens and re-locks their dossier.',
    beginBtn: 'ALL DOSSIERS READY → START ROUND 1',
    backSetup: '← Back to setup',
    scanBtn: '📱 QR for phone',
    openHereBtn: '👁️ Open on this screen',
    boardKicker: 'ACTIVE INVESTIGATION • FIELD CODE:',
    toEnvelopes: '✉️ Dossiers / QR',
    toVote: '🗳️ Go to vote',
    calloutTitle: 'WHAT TO DO NOW:',
    calloutMulti: 'Check the current round on your own phone—then take turns answering around the table!',
    calloutSingle: 'Pass the phone briefly so everyone checks the current round—then discuss around the table!',
    qKicker: 'TABLE QUESTION',
    prevRound: '← Previous round',
    nextRound: 'Next round →',
    goVoteBtn: 'Go to vote →',
    seatsSideTitle: 'Players at the table',
    seatsSideHint: 'Characters and roles stay hidden until the final reveal.',
    handBack: '← Back',
    sealedTitle: 'Sealed 1944 Dossier',
    sealedHint: 'Make sure nobody else is looking at your screen before breaking the seal.',
    openSeal: '👁️ Open my secret dossier',
    lockSeal: '🙈 Hide dossier again',
    idKicker: 'YOUR HISTORICAL PERSON FROM THE 1944–45 PHOTO',
    roleStudentTitle: 'YOU ARE NOT ACTIVE RESISTANCE',
    roleStudentSub: 'You follow regular school life. Use shared campus details to uncover who was out on covert missions!',
    roleResTitle: 'YOU ARE ACTIVE RESISTANCE!',
    roleResSub: 'You belong to the school’s underground network! Pick up others’ indoor cues and bluff convincingly.',
    introLabel: 'SUGGESTED ROUND 1 INTRODUCTION:',
    roundPickLbl: 'SELECT CURRENT ROUND (MATCH THE TABLE):',
    briefLabel: 'YOUR SECRET NOTE FOR THIS ROUND:',
    notesLbl: 'My private notes (localStorage)',
    voteKicker: 'THE VERDICT • SPRING 1945',
    voteTitle: 'Who in the group is active Resistance?',
    voteDesc: 'Select the player(s) your group suspects were out on covert Resistance missions.',
    backBoard: '← Back to rounds',
    revealBtn: 'REVEAL THE TRUTH (MAY 1945) →',
    debriefKicker: 'MAY 4–5, 1945 • LIBERATION AT DJI',
    winGroup: 'Sharp deduction! The group identified every active Resistance member!',
    winRes: 'The Resistance kept their cover intact and avoided detection!',
    histTitle: 'The 1944–45 Class Photo & the Resistance at DJI',
    histBody: 'Within the 1944–45 winter class, a tight circle—including undercover policemen under Willy Eisfeldt and 2nd/5th Company fighters like Holger Dencker, Ole Lind, and Thormod Petersen—carried out intelligence and sabotage, while classmates like Johs. Ross Sørensen slept unknowingly right above the Jomsborg explosives vault.',
    newGame: 'Play again with new field code →',
    toPoster: 'Back to QR poster',
    qrModalKicker: 'SECRET TRANSFER TO PHONE',
    qrModalDesc: 'Scan with the player’s own phone. Neither person nor role is shown on this screen!',
    copyLink: '📋 Copy direct link (e.g. for Teams)',
    copied: 'Link copied to clipboard!',
    rulesTitle: 'How WHO IS IN? works (3–12 players)',
    rulesHtml: `<p><strong>1. Historical role assignment by default:</strong> All 63 adults from the 1944–45 class photo are included. By default, only the 11 marked active Resistance figures (excluding Ross Sørensen) are assigned Resistance roles, while other players receive characters from the remaining 52 students and staff.</p>
    <p><strong>2. 5 rounds — introduction + 4 historical stops:</strong> <em>Round 1 (Arrival)</em> is a pure in-character introduction round. Rounds 2–5 move through <em>2. Main Building</em>, <em>3. Finnish Sauna</em>, <em>4. Shooting Range</em>, and <em>5. Jomsborg</em>.</p>
    <p><strong>3. Catching the bluff:</strong> In Rounds 2–5, regular students share an indoor campus memory each round while active Resistance members were out on covert missions and must improvise!</p>`
  }
};
