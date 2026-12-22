(() => {
  const { createApp, ref, computed, nextTick } = Vue;

const statements = [
  'Iedere keer dat je een Topdesk-melding aanmaakt, komt er iemand van de servicedesk persoonlijk langs om je een kwartier lang zwijgend teleurgesteld aan te kijken.',
  'Iedere keer dat je een IT-probleem hebt, moet je dit tijdens de lunchpauze voor de hele afdeling uitbeelden. Je collega’s mogen alleen "warm" of "koud" roepen.',
  'Iedere keer dat ArcGIS Pro vastloopt, krijg je een telefoontje van Esri waarin iemand je oprecht vraagt hoe het met je relatie gaat.',
  'ArcGIS Pro werkt voortaan perfect, maar iedere keer dat je het programma opent, moet je eerst een medewerker van Esri een kus op het voorhoofd geven.',
  'Bij iedere beslissing staat er een willekeurige provinciecollega achter je die zachtjes "Is dit wel afgestemd?" fluistert.',
  'Iedere beslissing moet je persoonlijk aan de commissaris van de Koning uitleggen met behulp van handpoppen.',
  'Iedere opdrachtgever die zegt "Het is maar een klein vraagje" verschijnt naast je bureau en blijft daar staan totdat je het hebt opgelost.',
  'Iedere keer dat een opdrachtgever iets vraagt, moet je eerst tien minuten zijn hand vasthouden terwijl hij uitlegt waarom het écht belangrijk is.',
  'Iedere keer dat je laptop vastloopt, klinkt er door alle speakers op de afdeling een keihard toiletgeluid.',
  'Iedere keer dat je laptop opnieuw opstart, moet je zelf het Windows-opstartgeluid zingen. Iedereen wacht tot je klaar bent.',
  'Ieder telefoongesprek met de servicedesk moet je beginnen met "Hallo, daar is jullie favoriete probleemgeval weer!"',
  'De servicedesk mag één keer per week onaangekondigd bij jou thuis komen eten.',
  'Iedere keer dat iemand vraagt wat I&A DATA doet, moet je een dansje uitvoeren dat de werkzaamheden van de afdeling uitbeeldt.',
  'Je moet jezelf bij iedere kennismaking voorstellen als "Pieter, de datatovenaar van Gelderland".',
  'Iedere vergadering begint met vijf minuten verplicht oogcontact met de persoon tegenover je. Praten is verboden.',
  'Iedere vergadering eindigt met een groepsknuffel waarbij de organisator bepaalt wanneer iedereen elkaar los mag laten.',
  'Voor iedere aanvraag moet je persoonlijk handtekeningen verzamelen van zeven willekeurige collega’s. Eén daarvan werkt altijd thuis.',
  'Bij iedere goedgekeurde aanvraag moet je op je bureau gaan staan en luidkeels "DANK U, PROVINCIE GELDERLAND!" roepen.',
  'Iedere kaart die je presenteert, bevat automatisch een babyfoto van jezelf in de legenda.',
  'Bij iedere kaartpresentatie moet je de eerste twee minuten doen alsof je de kaart nog nooit hebt gezien.',
  'Iedere Teams-vergadering moet je openen met een persoonlijk verhaal over je jeugd.',
  'Tijdens iedere Teams-vergadering moet je fysiek naast de organisator zitten en zachtjes alles herhalen wat diegene zegt.',
  'Iedere ochtend moet je bij de receptie een sollicitatiegesprek voeren om je werkplek te verdienen.',
  'Je vaste werkplek bevindt zich midden in de hal van het provinciehuis en iedere voorbijganger mag je één persoonlijke vraag stellen.',
  'Iedere opdrachtgever moet wijzigingen persoonlijk komen zingen op de melodie van "Lang zal hij leven".',
  'Iedere opdrachtgever mag één keer per maand een dag met je meelopen en bepalen wanneer je pauze hebt.',
  'Iedere keer dat iemand tijdens de lunch over werk begint, moet de hele tafel opstaan en het Wilhelmus zingen.',
  'Tijdens iedere lunch moet je aan een willekeurige collega uitleggen waarom je nog geen kinderen, een andere auto of een groter huis hebt.',
  'Iedere keer dat je je laptop opent, verschijnt de commissaris van de Koning op je scherm om je een fijne werkdag te wensen. Je moet terugzwaaien.',
  'Bij ieder IT-probleem verschijnt een medewerker van de servicedesk onder je bureau die "Heb je hem al opnieuw opgestart?" blijft fluisteren.',
  'Iedere ochtend moet je een willekeurige collega een compliment geven over een lichaamsdeel dat je zelf mag kiezen.',
  'Iedere collega die je tegenkomt, moet je begroeten alsof jullie elkaar na twintig jaar eindelijk terugzien.',
  'Iedere keer dat je leidinggevende je naam zegt, moet je onmiddellijk opstaan en salueren.',
  'Bij iedere ontmoeting met je leidinggevende moet je een high five geven en "Lekker bezig, chef!" roepen.',
  'Je functioneringsgesprek vindt voortaan plaats in een ballenbak terwijl je leidinggevende je met ballen bekogelt.',
  'Je functioneringsgesprek vindt plaats tijdens een tandemfietstocht van twee uur waarbij je leidinggevende achterop zit en niet meetrapt.',
  'Bij iedere muisklik in ArcGIS Pro verschijnt een Esri-medewerker die vraagt "Have you tried restarting the application?"',
  'Iedere keer dat je ArcGIS Pro opent, moet je verplicht een Esri-webinar van 45 minuten bekijken.',
  'Iedere ochtend moet je telefonisch aan Esri uitleggen waarom je hun software nodig hebt.',
  'Je mag de rest van je carrière alleen nog met ArcMap 10.2 werken.',
  'Iedere kaart die je maakt, krijgt automatisch een provincielogo ter grootte van een kwart van de kaart.',
  'Iedere kaart die je maakt, krijgt automatisch een noordpijl van minimaal 30 centimeter.',
  'Iedere geoprocessingtool slaat het resultaat automatisch op in een map genaamd "Nieuwe map (2)/definitief".',
  'Iedere geoprocessingtool geeft eerst drie foutmeldingen voordat hij zonder aanpassingen werkt.',
  'Iedere vraag aan Esri wordt beantwoord met een link naar een Engelstalige communitydiscussie uit 2014.',
  'Bij iedere vraag aan Esri moet je drie keer bewijzen dat het probleem niet aan jezelf ligt.',
  'Iedere Topdesk-melding vereist het invullen van 38 verplichte velden.',
  'Bij ieder IT-probleem moet je persoonlijk naar de servicedesk lopen en je probleem uitbeelden.',
  'Ieder telefoongesprek met de servicedesk begint met "Heeft u al geprobeerd uw laptop opnieuw op te starten?" Ook als je laptop in brand staat.',
  'Bij iedere servicedeskmelding moet je eerst een tevredenheidsonderzoek van 25 minuten invullen.',
  'Iedere Topdesk-melding krijgt binnen één minuut de status "Opgelost", ongeacht of het probleem is opgelost.',
  'Iedere Topdesk-melding blijft de rest van je carrière op "In behandeling" staan.',
  'Voor iedere rechtermuisklik moet je toestemming vragen aan de servicedesk.',
  'Iedere software-installatie moet eerst worden goedgekeurd door een commissie van zeven personen.',
  'Iedere maandag om 09.00 uur valt de volledige IT-infrastructuur uit.',
  'Alle IT werkt altijd perfect, behalve tijdens presentaties aan opdrachtgevers.',
  'Iedere opdrachtgever verandert zijn wensen iedere vrijdag om 16.55 uur.',
  'Iedere opdrachtomschrijving bestaat uitsluitend uit "Kunnen jullie iets met data?"',
  'Iedere opdrachtgever begint zijn verzoek met "Het is maar een simpel kaartje", waarna je zes databronnen moet koppelen en een nieuw datamodel moet bouwen.',
  'Iedere opdrachtgever noemt zijn verzoek een "complex strategisch datavraagstuk", terwijl hij alleen een Excelbestand wil sorteren.',
  'Iedere opdracht heeft een deadline van gisteren.',
  'Het volledige projectbudget voor iedere opdracht bedraagt € 17,50 en een VVV-bon.',
  'Iedere opdrachtgever mag na oplevering één wijziging doorgeven, waardoor je alles opnieuw moet doen.',
  'Iedere wijziging van een opdrachtgever moet persoonlijk worden goedgekeurd door de provinciesecretaris.',
  'Iedere opdrachtgever beantwoordt je vragen uitsluitend met "Goed punt, laten we hier even over sparren."',
  'Iedere opdrachtgever geeft alleen antwoord tijdens overleggen op vrijdag om 17.00 uur.',
  'Iedere muisklik moet vooraf worden goedgekeurd door de architectuurcommissie.',
  'Alle software wordt geselecteerd door een aanbestedingscommissie die nog nooit een computer heeft gebruikt.',
  'Na iedere vergadering moet je een verslag van minimaal twaalf pagina’s schrijven.',
  'Iedere vergadering duurt verplicht drie uur en eindigt zonder besluit.',
  'Alle provinciale data zijn uitsluitend beschikbaar als PDF met een wachtwoord dat niemand kent.',
  'Alle API-documentatie bestaat uitsluitend uit de tekst "Spreekt voor zich."',
  'Ieder innovatief idee moet eerst langs negen werkgroepen en een stuurgroep.',
  'Iedere innovatie moet volledig worden gerealiseerd in Microsoft Excel 2007.',
  'Iedere maand krijg je een nieuwe laptop en moet je al je software en rechten opnieuw aanvragen via Topdesk.',
  'Je werkt de rest van je carrière op een laptop die bij het opstarten klinkt als een opstijgende Boeing 747.',
  'Ieder verzoek aan I&A DATA begint met "Ik weet niet of ik bij jullie moet zijn..."',
  'Alle verzoeken aan I&A DATA moeten voortaan via Topdesk worden ingediend.',
  'Ieder afdelingsoverleg begint met een demonstratie van een ArcGIS Pro-functionaliteit die niemand ooit gaat gebruiken.',
  'Ieder afdelingsoverleg eindigt met een rondje waarin iedereen zijn favoriete Topdesk-melding van de week bespreekt.',
  'Alle provinciale data worden uitsluitend aangeleverd in Excelbestanden met samengevoegde cellen.',
  'Iedere dataset bevat precies één fout die je pas ontdekt tijdens een presentatie aan de gedeputeerde.',
  'Iedere opdrachtgever denkt voortaan dat I&A DATA uitsluitend bestaat om kaartjes te maken.',
  'Iedere opdrachtgever wil voortaan bij ieder technisch overleg aanwezig zijn.',
  'Iedere opdrachtgever mag voortaan rechtstreeks je agenda vullen.',
  'Voor iedere IT-handeling moet je eerst een Topdesk-melding aanmaken.'
];

  // Add artwork here when it is supplied: illustrations.set('Exacte stellingtekst', './images/bijpassende-illustratie.webp');
  const illustrations = new Map();

  let idCounter = 0;
  const makeCard = (text) => ({ id: `card-${++idCounter}`, text, image: illustrations.get(text) ?? '' });
  const pickOne = (items) => items[Math.floor(Math.random() * items.length)];
  const shuffled = (items) => [...items].sort(() => Math.random() - 0.5);
  const makeHand = (excluded = []) => {
    const pool = statements.filter((statement) => !excluded.includes(statement));
    return shuffled(pool).slice(0, 4).map(makeCard);
  };

  createApp({
    setup() {
      const screen = ref('home');
      const phase = ref('choose');
      const round = ref(0);
      const roundCount = ref(3);
      const mainStatement = ref('');
      const error = ref('');
      const confirmReset = ref(false);
      const drawInProgress = ref(false);
      const playerTurn = ref(0);
      const voteTurn = ref(0);
      const submissions = ref([]);
      const roundVotes = ref([]);
      const setupPlayers = ref([
        { key: 1, name: '' },
        { key: 2, name: '' },
      ]);
      const players = ref([]);

      const currentPlayer = computed(() => phase.value === 'vote' ? players.value[voteTurn.value] : players.value[playerTurn.value]);
      const currentPlayerName = computed(() => currentPlayer.value?.name ?? '');
      const mainStatementImage = computed(() => illustrations.get(mainStatement.value) ?? '');
      const scoreBoard = computed(() => [...players.value].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name)));
      const gameWinners = computed(() => {
        if (!players.value.length) return [];
        const topScore = Math.max(...players.value.map((player) => player.score));
        return players.value.filter((player) => player.score === topScore);
      });
      const roundWinners = computed(() => {
        if (!submissions.value.length) return [];
        const maxVotes = Math.max(...submissions.value.map((submission) => submission.votes));
        return submissions.value.filter((submission) => submission.votes === maxVotes);
      });

      function focusNext(index) {
        if (index === setupPlayers.value.length - 1) return;
        nextTick(() => document.querySelectorAll('.name-field input')[index + 1]?.focus());
      }

      function addSetupPlayer() {
        if (setupPlayers.value.length < 8) {
          setupPlayers.value.push({ key: Date.now(), name: '' });
          nextTick(() => document.querySelectorAll('.name-field input').at(-1)?.focus());
        }
      }

      function removeSetupPlayer(index) {
        setupPlayers.value.splice(index, 1);
      }

      function startGame() {
        error.value = '';
        const names = setupPlayers.value.map((player) => player.name.trim());
        if (names.some((name) => !name)) {
          error.value = 'Vul voor iedere speler een naam in.';
          return;
        }
        if (new Set(names.map((name) => name.toLocaleLowerCase('nl'))).size !== names.length) {
          error.value = 'Iedere speler heeft een eigen naam nodig.';
          return;
        }
        players.value = names.map((name, index) => ({
          id: `player-${index + 1}`,
          name,
          score: 0,
          hand: makeHand(),
        }));
        round.value = 0;
        beginRound();
      }

      function beginRound() {
        round.value += 1;
        const heldCards = players.value.flatMap((player) => player.hand.map((card) => card.text));
        mainStatement.value = pickOne(statements.filter((statement) => !heldCards.includes(statement)));
        submissions.value = [];
        roundVotes.value = [];
        playerTurn.value = 0;
        phase.value = 'choose';
        drawInProgress.value = true;
        screen.value = 'pass';
      }

      function submitCard(card) {
        const player = currentPlayer.value;
        if (!player) return;
        submissions.value.push({
          id: `submission-${player.id}-${round.value}`,
          card,
          ownerId: player.id,
          playerName: player.name,
          votes: 0,
          bonusPoints: 0,
        });
        const heldCards = player.hand.filter((item) => item.id !== card.id);
        const excludedTexts = [...heldCards.map((item) => item.text), mainStatement.value, card.text];
        const replacementText = pickOne(statements.filter((statement) => !excludedTexts.includes(statement)));
        player.hand = [...heldCards, makeCard(replacementText)];
        if (playerTurn.value < players.value.length - 1) {
          playerTurn.value += 1;
          screen.value = 'pass';
          return;
        }
        submissions.value = shuffled(submissions.value);
        phase.value = 'vote';
        voteTurn.value = 0;
        screen.value = 'pass';
      }

      function castVote(submission) {
        const voter = players.value[voteTurn.value];
        if (!voter || voter.id === submission.ownerId) return;
        submission.votes += 1;
        roundVotes.value.push({ voterId: voter.id, submissionId: submission.id });
        if (voteTurn.value < players.value.length - 1) {
          voteTurn.value += 1;
          screen.value = 'pass';
          return;
        }
        scoreRound();
        screen.value = 'results';
      }

      function scoreRound() {
        const maxVotes = Math.max(...submissions.value.map((submission) => submission.votes));
        const popularIds = new Set(submissions.value.filter((submission) => submission.votes === maxVotes).map((submission) => submission.id));
        for (const submission of submissions.value) {
          const owner = players.value.find((player) => player.id === submission.ownerId);
          if (owner) owner.score += submission.votes;
        }
        for (const vote of roundVotes.value) {
          if (!popularIds.has(vote.submissionId)) continue;
          const voter = players.value.find((player) => player.id === vote.voterId);
          const submission = submissions.value.find((item) => item.id === vote.submissionId);
          if (voter && submission) {
            voter.score += 2;
            submission.bonusPoints += 2;
          }
        }
      }

      function continueAfterResults() {
        if (round.value >= roundCount.value) {
          screen.value = 'final';
          return;
        }
        beginRound();
      }

      function replay() {
        const names = players.value.map((player) => player.name);
        players.value = names.map((name, index) => ({ id: `player-${index + 1}`, name, score: 0, hand: makeHand() }));
        round.value = 0;
        beginRound();
      }

      function initials(name) {
        return name.split(/\s+/).slice(0, 2).map((part) => part[0]?.toLocaleUpperCase('nl') ?? '').join('');
      }

      function isWinner(submission) {
        return roundWinners.value.some((winner) => winner.id === submission.id);
      }

      function confirmLeave() {
        confirmReset.value = true;
      }

      function goHome() {
        confirmReset.value = false;
        screen.value = 'home';
        phase.value = 'choose';
        error.value = '';
        round.value = 0;
        players.value = [];
      }

      return {
        screen, phase, round, roundCount, mainStatement, error, confirmReset,
        setupPlayers, players, currentPlayer, currentPlayerName, mainStatementImage, submissions,
        drawInProgress,
        scoreBoard, gameWinners, roundWinners,
        focusNext, addSetupPlayer, removeSetupPlayer, startGame, submitCard,
        castVote, continueAfterResults, replay, initials, isWinner, confirmLeave, goHome,
      };
    },
  }).mount('#app');
})();
