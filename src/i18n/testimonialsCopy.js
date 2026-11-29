const sharedMeta = {
  testimonialsKicker: {
    'pt-BR': 'Depoimentos',
    en: 'Testimonials',
    es: 'Opiniones',
    fr: 'Avis',
    de: 'Erfahrungen',
    ja: 'ユーザーの声',
  },
  testimonialsTitle: {
    'pt-BR': 'Mais critério na regra. Menos achismo na entrada.',
    en: 'Clearer rules. Less guesswork at entry.',
    es: 'Reglas más claras. Menos adivinar en la entrada.',
    fr: 'Des règles plus nettes. Moins de hasard à l’entrée.',
    de: 'Klarere Regeln. Weniger Raten beim Einstieg.',
    ja: 'ルールがはっきり。エントリーがぶれない。',
  },
  testimonialsLede: {
    'pt-BR': 'Relatos de quem monta estratégia com IA, valida no simulador ao vivo e só depois pensa em produção — no seu computador, com suas credenciais.',
    en: 'Stories from people who draft rules with AI, validate on the live simulator, then think about production — on their own machine, with their own keys.',
    es: 'Relatos de quien arma la regla con IA, valida en el simulador en vivo y recién ahí mira producción — en su PC, con sus credenciales.',
    fr: 'Témoignages de ceux qui décrivent la règle avec l’IA, valident sur le simulateur live, puis envisagent la prod — sur leur machine, avec leurs clés.',
    de: 'Stimmen von Nutzern, die Regeln mit KI bauen, live im Simulator prüfen und erst dann an Produktion denken — auf dem eigenen Rechner.',
    ja: 'AIでルールを組み、ライブシミュで確認してから本番を考える人たちの声。鍵は自分のマシンに。',
  },
  testimonialsPrev: {
    'pt-BR': 'Depoimento anterior',
    en: 'Previous testimonial',
    es: 'Opinión anterior',
    fr: 'Témoignage précédent',
    de: 'Vorherige Erfahrung',
    ja: '前の声',
  },
  testimonialsNext: {
    'pt-BR': 'Próximo depoimento',
    en: 'Next testimonial',
    es: 'Siguiente opinión',
    fr: 'Témoignage suivant',
    de: 'Nächste Erfahrung',
    ja: '次の声',
  },
  testimonialsDotsAria: {
    'pt-BR': 'Navegar depoimentos',
    en: 'Browse testimonials',
    es: 'Ver más opiniones',
    fr: 'Parcourir les avis',
    de: 'Erfahrungen durchblättern',
    ja: '声を切り替え',
  },
};

/** Ordem = TESTIMONIAL_SLIDES (avatar_2…16). Nome alinhado à foto. */
const people = [
  {
    'pt-BR': { name: 'Daniel K.', quote: 'Descrevi a entrada em uma frase. A IA fechou stop e alvo. Em minutos a regra já rodava no simulador.' },
    en: { name: 'Daniel K.', quote: 'I described the entry in one sentence. AI filled stop and target. Minutes later the rule was running in the simulator.' },
    es: { name: 'Daniel K.', quote: 'La entrada en una frase; la IA cerró stop y objetivo. En minutos la regla corría en el simulador.' },
    fr: { name: 'Daniel K.', quote: 'Entrée en une phrase, l’IA a posé stop et objectif. Quelques minutes plus tard, la règle tournait au simulateur.' },
    de: { name: 'Daniel K.', quote: 'Einstieg in einem Satz beschrieben, KI ergänzte Stop und Ziel. Minuten später lief die Regel im Simulator.' },
    ja: { name: 'Daniel K.', quote: 'エントリーを一文で伝えたらAIが損切りと利確を入れてくれた。数分でシミュで動いていた。' },
  },
  {
    'pt-BR': { name: 'Mariana S.', quote: 'Comparei três médias no mesmo painel. Vi qual segurava quando o livro aperta — coisa que no gráfico sozinha eu demorava horas.' },
    en: { name: 'Mariana S.', quote: 'I compared three MA setups in one panel. I saw which one held when the book got thin — hours of tab-hopping before.' },
    es: { name: 'Mariana S.', quote: 'Comparé tres medias en un solo panel. Vi cuál aguantaba con libro fino — antes perdía horas entre pestañas.' },
    fr: { name: 'Mariana S.', quote: 'Trois moyennes dans un seul panneau : j’ai vu laquelle tient quand le carnet se vide — fini les heures entre onglets.' },
    de: { name: 'Mariana S.', quote: 'Drei MAs im selben Panel verglichen. Klar, welche bei dünnem Buch hält — früher Stunden mit Tabs.' },
    ja: { name: 'Mariana S.', quote: '3つのMAを同じ画面で比較。板が薄いとき耐えるのがどれかすぐわかった。' },
  },
  {
    'pt-BR': { name: 'Lucas P.', quote: 'Paper com candle ao vivo. Não é backtest de arquivo antigo. Para mim isso faz toda a diferença.' },
    en: { name: 'Lucas P.', quote: 'Paper on live candles. Not an old file backtest. That’s the whole difference for me.' },
    es: { name: 'Lucas P.', quote: 'Paper con velas en vivo. No es backtest de archivo viejo. Para mí ahí está la diferencia.' },
    fr: { name: 'Lucas P.', quote: 'Paper sur bougies live. Pas un vieux fichier backtest. Pour moi, c’est ça qui compte.' },
    de: { name: 'Lucas P.', quote: 'Paper mit Live-Kerzen. Kein alter Datei-Backtest. Für mich ist genau das der Unterschied.' },
    ja: { name: 'Lucas P.', quote: 'ライブ足のペーパー。古いファイルのバックテストじゃない。そこが決め手。' },
  },
  {
    'pt-BR': { name: 'Thiago V.', quote: 'API da Binance não passa pelo SpotStrat. Spot sem isso eu nem abro conta.' },
    en: { name: 'Thiago V.', quote: 'My Binance API never goes through SpotStrat. For spot I won’t sign up without that.' },
    es: { name: 'Thiago V.', quote: 'La API de Binance no pasa por SpotStrat. En spot, sin eso no me registro.' },
    fr: { name: 'Thiago V.', quote: 'Ma clé Binance ne passe pas par SpotStrat. En spot, sans ça je ne m’inscris pas.' },
    de: { name: 'Thiago V.', quote: 'Binance-API geht nicht über SpotStrat. Bei Spot ohne das kein Konto.' },
    ja: { name: 'Thiago V.', quote: 'BinanceのAPIはSpotStratを通らない。スポットならそれがないと登録しない。' },
  },
  {
    'pt-BR': { name: 'Bruno F.', quote: 'Rompi máxima com volume — descrevi assim e a regra saiu legível. Não precisei falar “if/else”.' },
    en: { name: 'Bruno F.', quote: 'High break with volume — I said it that way and got a readable rule. No “if/else” lecture.' },
    es: { name: 'Bruno F.', quote: 'Ruptura de máxima con volumen: lo dije así y la regla se entendió. Sin charla de if/else.' },
    fr: { name: 'Bruno F.', quote: 'Cassure du plus haut avec volume — dit comme ça, règle lisible. Pas de cours if/else.' },
    de: { name: 'Bruno F.', quote: 'Ausbruch übers Hoch mit Volumen — so formuliert, Regel sofort verständlich. Kein if/else-Vortrag.' },
    ja: { name: 'Bruno F.', quote: '高値ブレイクで出来高、と言っただけで読めるルールに。if/elseの講義はなし。' },
  },
  {
    'pt-BR': { name: 'Juliana R.', quote: 'Uma semana só no simulador. Quando pedi a versão no meu PC, já sabia o que esperar do resultado.' },
    en: { name: 'Juliana R.', quote: 'A week on the simulator only. When I asked for the PC build, I already knew what to expect.' },
    es: { name: 'Juliana R.', quote: 'Una semana solo en el simulador. Al pedir la versión en mi PC ya sabía qué esperar.' },
    fr: { name: 'Juliana R.', quote: 'Une semaine uniquement au simulateur. En demandant la version PC, je savais déjà à quoi m’attendre.' },
    de: { name: 'Juliana R.', quote: 'Eine Woche nur Simulator. Beim PC-Build wusste ich schon, was mich erwartet.' },
    ja: { name: 'Juliana R.', quote: 'シミュだけ一週間。PC版を頼むとき、もう結果のイメージがあった。' },
  },
  {
    'pt-BR': { name: 'André L.', quote: 'Já paguei “IA” que era template. Aqui o que eu escrevo muda a regra de fato.' },
    en: { name: 'André L.', quote: 'I’ve paid for “AI” that was just templates. Here what I type actually changes the rule.' },
    es: { name: 'André L.', quote: 'Ya pagué “IA” que era plantilla. Aquí lo que escribo sí cambia la regla.' },
    fr: { name: 'André L.', quote: 'Déjà payé une « IA » en template. Ici, ce que j’écris change vraiment la règle.' },
    de: { name: 'André L.', quote: 'Schon „KI“ bezahlt, die nur Vorlagen war. Hier ändert mein Text wirklich die Regel.' },
    ja: { name: 'André L.', quote: 'テンプだけの「AI」には課金した。ここは入力でルールが変わる。' },
  },
  {
    'pt-BR': { name: 'Beatriz N.', quote: 'PnL virtual de várias estratégias num lugar só. Minha rotina de spot ficou organizada.' },
    en: { name: 'Beatriz N.', quote: 'Virtual PnL for several strategies in one place. My spot routine finally feels organized.' },
    es: { name: 'Beatriz N.', quote: 'PnL virtual de varias estrategias en un solo sitio. Mi rutina en spot por fin ordenada.' },
    fr: { name: 'Beatriz N.', quote: 'PnL virtuel de plusieurs stratégies au même endroit. Ma routine spot enfin rangée.' },
    de: { name: 'Beatriz N.', quote: 'Virtuelles PnL mehrerer Strategien an einem Ort. Spot-Routine endlich sortiert.' },
    ja: { name: 'Beatriz N.', quote: '複数戦略の仮想PnLが一か所。スポットの整理がついた。' },
  },
  {
    'pt-BR': { name: 'Diego A.', quote: 'Uso alerta e coloco a ordem na mão. Combina com quem ainda quer controle do clique.' },
    en: { name: 'Diego A.', quote: 'I use alerts and place orders myself. Good if you still want control over the click.' },
    es: { name: 'Diego A.', quote: 'Uso alertas y pongo la orden a mano. Va bien si aún quieres control del clic.' },
    fr: { name: 'Diego A.', quote: 'Alertes et ordre à la main. Parfait si je veux garder la main sur le clic.' },
    de: { name: 'Diego A.', quote: 'Alerts, Order selbst klicken. Passt, wenn ich den Klick behalten will.' },
    ja: { name: 'Diego A.', quote: 'アラートで自分で注文。クリックを握りたい人向け。' },
  },
  {
    'pt-BR': { name: 'Fernanda T.', quote: 'Só Binance spot. Sem menu de futuros, alavancagem e confusão. Entro, testo, saio.' },
    en: { name: 'Fernanda T.', quote: 'Binance spot only. No futures menu or leverage noise. I log in, test, done.' },
    es: { name: 'Fernanda T.', quote: 'Solo Binance spot. Sin futuros ni ruido de apalancamiento. Entro, pruebo, listo.' },
    fr: { name: 'Fernanda T.', quote: 'Binance spot uniquement. Pas de futurs ni de levier partout. Je teste et je sors.' },
    de: { name: 'Fernanda T.', quote: 'Nur Binance Spot. Kein Futures- und Hebel-Chaos. Rein, testen, fertig.' },
    ja: { name: 'Fernanda T.', quote: 'Binanceスポットだけ。先物やレバのごちゃ混ぜなし。入って試して終わり。' },
  },
  {
    'pt-BR': { name: 'Gustavo H.', quote: 'Regra com livro e tape: no simulador vi que morria no lateral. Antes só descobria operando.' },
    en: { name: 'Gustavo H.', quote: 'Book and tape rule — the simulator showed it died in chop. I used to learn that only live.' },
    es: { name: 'Gustavo H.', quote: 'Regla con libro y tape: el simulador mostró que moría en lateral. Antes lo veía operando.' },
    fr: { name: 'Gustavo H.', quote: 'Règle carnet + tape : le simulateur a montré qu’elle cassait en range. Avant, seulement en réel.' },
    de: { name: 'Gustavo H.', quote: 'Buch + Tape: Simulator zeigte, in der Seitwärtsphase tot. Früher erst live gemerkt.' },
    ja: { name: 'Gustavo H.', quote: '板と約定のルール。レンジで死ぬのをシミュで先にわかった。' },
  },
  {
    'pt-BR': { name: 'Amanda C.', quote: 'Modo escuro limpo de madrugada. Parece detalhe, mas quando você afina regra horas seguidas ajuda.' },
    en: { name: 'Amanda C.', quote: 'Clean dark mode after midnight. Small thing, but it helps when you tune rules for hours.' },
    es: { name: 'Amanda C.', quote: 'Modo oscuro limpio de madrugada. Detalle, pero ayuda cuando afinas reglas horas.' },
    fr: { name: 'Amanda C.', quote: 'Dark mode sobre après minuit. Détail, mais utile quand on peaufine des heures.' },
    de: { name: 'Amanda C.', quote: 'Sauberes Dark Mode nachts. Kleinigkeit — hilft beim stundenlangen Feintuning.' },
    ja: { name: 'Amanda C.', quote: '夜のダークモードがすっきり。ルール調整が長いと地味に助かる。' },
  },
  {
    'pt-BR': { name: 'Roberto H.', quote: 'Domingo criei conta, segunda já tinha duas estratégias rodando em paralelo. Ritmo meu.' },
    en: { name: 'Roberto H.', quote: 'Signed up Sunday, Monday two strategies running in parallel. My pace.' },
    es: { name: 'Roberto H.', quote: 'Domingo cuenta, lunes dos estrategias en paralelo. A mi ritmo.' },
    fr: { name: 'Roberto H.', quote: 'Compte le dimanche, lundi deux stratégies en parallèle. Mon rythme.' },
    de: { name: 'Roberto H.', quote: 'Sonntag Konto, Montag zwei Strategien parallel. Mein Tempo.' },
    ja: { name: 'Roberto H.', quote: '日曜登録、月曜に2戦略を並行。自分のペース。' },
  },
  {
    'pt-BR': { name: 'Carla D.', quote: 'Presets para começar e IA quando quero algo meu. Não fico presa em um caminho só.' },
    en: { name: 'Carla D.', quote: 'Presets to start, AI when I want something custom. I’m not stuck on one path.' },
    es: { name: 'Carla D.', quote: 'Presets para arrancar e IA cuando quiero algo mío. No me quedo en un solo camino.' },
    fr: { name: 'Carla D.', quote: 'Presets pour démarrer, IA pour du sur-mesure. Pas coincée sur un seul chemin.' },
    de: { name: 'Carla D.', quote: 'Presets zum Start, KI für Eigenes. Nicht auf einem Weg festgehalten.' },
    ja: { name: 'Carla D.', quote: 'プリセットで始めて、自分用はAI。一択に縛られない。' },
  },
];

function packLocale(localeId) {
  const out = {};
  for (const [key, byLocale] of Object.entries(sharedMeta)) {
    out[key] = byLocale[localeId] ?? byLocale.en;
  }
  people.forEach((person, i) => {
    const row = person[localeId] ?? person.en;
    out[`testimonial${i}Name`] = row.name;
    out[`testimonial${i}Quote`] = row.quote;
  });
  return out;
}

export const testimonialsByLocale = {
  'pt-BR': packLocale('pt-BR'),
  en: packLocale('en'),
  es: packLocale('es'),
  fr: packLocale('fr'),
  de: packLocale('de'),
  ja: packLocale('ja'),
};