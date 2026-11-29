const sharedMeta = {
  testimonialsKicker: {
    'pt-BR': 'Quem já usa',
    en: 'From early users',
    es: 'Quienes ya probaron',
    fr: 'Retours d’utilisateurs',
    de: 'Stimmen aus der Community',
    ja: '利用者の声',
  },
  testimonialsTitle: {
    'pt-BR': 'Quem testou no simulador antes de colocar dinheiro',
    en: 'People who tested in the simulator before risking capital',
    es: 'Quienes probaron en el simulador antes de arriesgar capital',
    fr: 'Ceux qui ont testé au simulateur avant de risquer du capital',
    de: 'Wer erst im Simulator testete, bevor echtes Geld flog',
    ja: '本番の前にシミュレーターで試した人たち',
  },
  testimonialsLede: {
    'pt-BR': 'Conta própria, regras em linguagem simples e paper trading com dados ao vivo — sem pressão para operar de verdade no primeiro dia.',
    en: 'Plain-language rules, your own account, and paper trading on live data — no pressure to go live on day one.',
    es: 'Reglas en lenguaje claro, cuenta propia y paper trading con datos en vivo — sin presión de operar en real el primer día.',
    fr: 'Règles en langage clair, compte à vous et paper trading sur données live — pas d’obligation d’aller en réel dès le premier jour.',
    de: 'Regeln in klarer Sprache, eigenes Konto und Paper Trading mit Live-Daten — kein Zwang, am ersten Tag live zu gehen.',
    ja: '平易な言葉のルール、自分のアカウント、ライブデータのペーパートレード。初日から実運用する必要はありません。',
  },
  testimonialsPrev: {
    'pt-BR': 'Depoimentos anteriores',
    en: 'Previous testimonials',
    es: 'Comentarios anteriores',
    fr: 'Témoignages précédents',
    de: 'Vorherige Stimmen',
    ja: '前の声',
  },
  testimonialsNext: {
    'pt-BR': 'Próximos depoimentos',
    en: 'Next testimonials',
    es: 'Siguientes comentarios',
    fr: 'Témoignages suivants',
    de: 'Nächste Stimmen',
    ja: '次の声',
  },
  testimonialsDotsAria: {
    'pt-BR': 'Navegar depoimentos',
    en: 'Browse testimonials',
    es: 'Navegar comentarios',
    fr: 'Parcourir les témoignages',
    de: 'Testimonials durchblättern',
    ja: '声を切り替え',
  },
};

const people = [
  {
    'pt-BR': {
      name: 'Mariana K.',
      quote: 'Expliquei a regra em português e a IA fechou stop e alvo. Em poucos minutos já estava rodando no simulador — sem planilha.',
    },
    en: {
      name: 'Mariana K.',
      quote: 'I described the rule in plain English and the AI filled in stop and target. Within minutes it was running in the simulator — no spreadsheet.',
    },
    es: {
      name: 'Mariana K.',
      quote: 'Describí la regla en castellano y la IA cerró stop y objetivo. En minutos ya corría en el simulador — sin hoja de cálculo.',
    },
    fr: {
      name: 'Mariana K.',
      quote: 'J’ai décrit la règle en français et l’IA a fixé stop et objectif. En quelques minutes ça tournait au simulateur — sans tableur.',
    },
    de: {
      name: 'Mariana K.',
      quote: 'Ich habe die Regel in normalem Deutsch beschrieben, die KI hat Stop und Ziel ergänzt. Minuten später lief es im Simulator — ohne Tabelle.',
    },
    ja: {
      name: 'Mariana K.',
      quote: 'ルールを日本語で書いたらAIが損切りと利確を埋めてくれた。数分でシミュレーターで動いていた。表計算は不要。',
    },
  },
  {
    'pt-BR': {
      name: 'Lucas P.',
      quote: 'Testei três jeitos de cruzamento de média no mesmo dia. No paper dá para ver qual aguenta livro apertado sem chorar.',
    },
    en: {
      name: 'Lucas P.',
      quote: 'I tried three EMA-cross variants the same day. On paper you see which one survives a thin book without falling apart.',
    },
    es: {
      name: 'Lucas P.',
      quote: 'Probé tres cruces de medias el mismo día. En paper ves cuál aguanta un libro fino sin desmoronarse.',
    },
    fr: {
      name: 'Lucas P.',
      quote: 'J’ai testé trois croisements de moyennes le même jour. En paper, on voit lequel tient quand le carnet est fin.',
    },
    de: {
      name: 'Lucas P.',
      quote: 'Drei EMA-Kreuze am selben Tag getestet. Im Paper sieht man, welches bei dünnem Buch noch hält.',
    },
    ja: {
      name: 'Lucas P.',
      quote: '同じ日にEMAクロスを3パターン試した。ペーパーなら板が薄くても耐えるかすぐわかる。',
    },
  },
  {
    'pt-BR': {
      name: 'Camila R.',
      quote: 'Vim do gráfico manual. Comparar estratégias lado a lado no mesmo painel economizou horas que eu gastava em abas.',
    },
    en: {
      name: 'Camila R.',
      quote: 'I came from manual charting. Comparing strategies side by side in one panel saved hours I used to lose across tabs.',
    },
    es: {
      name: 'Camila R.',
      quote: 'Venía del gráfico a mano. Comparar estrategias en un solo panel me ahorró horas de saltar entre pestañas.',
    },
    fr: {
      name: 'Camila R.',
      quote: 'Je venais du chart manuel. Comparer les stratégies côte à côte dans un seul panneau m’a fait gagner des heures.',
    },
    de: {
      name: 'Camila R.',
      quote: 'Früher nur manuell am Chart. Strategien nebeneinander in einem Panel spart mir stundenlang Tab-Hopping.',
    },
    ja: {
      name: 'Camila R.',
      quote: '手動チャート派だった。同じ画面で戦略を並べて比べられて、タブを開きっぱなしにしなくて済む。',
    },
  },
  {
    'pt-BR': {
      name: 'Thiago V.',
      quote: 'O que me prendeu foi candle ao vivo no simulador. Não é backtest de arquivo velho fingindo ser mercado.',
    },
    en: {
      name: 'Thiago V.',
      quote: 'What hooked me was live candles in the simulator. It’s not some stale file backtest pretending to be the market.',
    },
    es: {
      name: 'Thiago V.',
      quote: 'Lo que me enganchó fue la vela en vivo en el simulador. No es un backtest de archivo viejo haciéndose pasar por mercado.',
    },
    fr: {
      name: 'Thiago V.',
      quote: 'Ce qui m’a accroché : des bougies live au simulateur. Pas un vieux backtest de fichier qui fait semblant.',
    },
    de: {
      name: 'Thiago V.',
      quote: 'Live-Kerzen im Simulator haben mich überzeugt. Kein alter Datei-Backtest, der so tut als wäre es der Markt.',
    },
    ja: {
      name: 'Thiago V.',
      quote: 'シミュレーターのライブ足が決め手。古いファイルのバックテストじゃない。',
    },
  },
  {
    'pt-BR': {
      name: 'Bruno F.',
      quote: 'Minha API key não passa pelo servidor deles. Pra spot isso é básico, mas pouca ferramenta garante de verdade.',
    },
    en: {
      name: 'Bruno F.',
      quote: 'My API key never touches their servers. For spot that should be baseline — few tools actually mean it.',
    },
    es: {
      name: 'Bruno F.',
      quote: 'Mi API no pasa por sus servidores. En spot debería ser lo mínimo; pocas herramientas lo cumplen de verdad.',
    },
    fr: {
      name: 'Bruno F.',
      quote: 'Ma clé API ne transite pas chez eux. En spot c’est le minimum — peu d’outils l’assurent vraiment.',
    },
    de: {
      name: 'Bruno F.',
      quote: 'Mein API-Key geht nicht über ihre Server. Beim Spot sollte das Standard sein — wenige Tools meinen es ernst.',
    },
    ja: {
      name: 'Bruno F.',
      quote: 'APIキーは彼らのサーバーを通らない。スポットなら当たり前のはずだが、本当にそう言えるツールは少ない。',
    },
  },
  {
    'pt-BR': {
      name: 'Juliana S.',
      quote: 'Não sou dev. Falei “compra quando romper a máxima com volume” e saiu uma regra que eu entendi na primeira leitura.',
    },
    en: {
      name: 'Juliana S.',
      quote: 'I’m not a developer. I said “buy on a high break with volume” and got a rule I understood on the first read.',
    },
    es: {
      name: 'Juliana S.',
      quote: 'No soy dev. Dije «compra al romper máxima con volumen» y salió una regla que entendí a la primera.',
    },
    fr: {
      name: 'Juliana S.',
      quote: 'Pas développeuse. J’ai dit « achète sur cassure du plus haut avec volume » et la règle était claire du premier coup.',
    },
    de: {
      name: 'Juliana S.',
      quote: 'Keine Entwicklerin. „Kauf beim Ausbruch über das Hoch mit Volumen“ — Regel beim ersten Lesen verstanden.',
    },
    ja: {
      name: 'Juliana S.',
      quote: 'エンジニアではない。「高値ブレイクで出来高が付いたら買い」と言ったら、一回読んで理解できたルールになった。',
    },
  },
  {
    'pt-BR': {
      name: 'André L.',
      quote: 'Fiquei uma semana só no paper antes de pedir a versão na minha máquina. Zero pressa de colocar dinheiro.',
    },
    en: {
      name: 'André L.',
      quote: 'A full week on paper before I asked for the on-machine version. Zero rush to put real money in.',
    },
    es: {
      name: 'André L.',
      quote: 'Una semana entera en paper antes de pedir la versión en mi máquina. Cero prisa por poner dinero real.',
    },
    fr: {
      name: 'André L.',
      quote: 'Une semaine entière en paper avant la version sur ma machine. Aucune urgence de miser du vrai argent.',
    },
    de: {
      name: 'André L.',
      quote: 'Eine Woche nur Paper, bevor ich die Version auf meinem Rechner wollte. Kein Druck, echtes Geld zu riskieren.',
    },
    ja: {
      name: 'André L.',
      quote: '自分のPC版を頼む前に、一週間ペーパーだけ。焦って実弾に入らなくていい。',
    },
  },
  {
    'pt-BR': {
      name: 'Patricia N.',
      quote: 'Já paguei plataforma que vendia “IA” e vinha template fixo. Aqui o texto que eu mando muda a lógica de verdade.',
    },
    en: {
      name: 'Patricia N.',
      quote: 'I’ve paid for “AI” that shipped fixed templates. Here what I type actually changes the logic.',
    },
    es: {
      name: 'Patricia N.',
      quote: 'Ya pagué “IA” que era plantilla fija. Aquí lo que escribo sí cambia la lógica.',
    },
    fr: {
      name: 'Patricia N.',
      quote: 'J’ai payé de l’« IA » en template figé. Ici ce que j’écris modifie vraiment la logique.',
    },
    de: {
      name: 'Patricia N.',
      quote: 'Schon „KI“ mit festen Vorlagen bezahlt. Hier ändert mein Text wirklich die Logik.',
    },
    ja: {
      name: 'Patricia N.',
      quote: '「AI」と言いながらテンプレだけのサービスには課金したことがある。ここは入力でロジックが変わる。',
    },
  },
  {
    'pt-BR': {
      name: 'Diego A.',
      quote: 'Ver PnL virtual de várias estratégias no mesmo lugar é o que faltava na minha rotina de spot.',
    },
    en: {
      name: 'Diego A.',
      quote: 'Virtual PnL for several strategies in one place — that was missing from my spot routine.',
    },
    es: {
      name: 'Diego A.',
      quote: 'Ver PnL virtual de varias estrategias en un solo sitio era lo que me faltaba en spot.',
    },
    fr: {
      name: 'Diego A.',
      quote: 'Le PnL virtuel de plusieurs stratégies au même endroit — il manquait à ma routine spot.',
    },
    de: {
      name: 'Diego A.',
      quote: 'Virtuelles PnL mehrerer Strategien an einem Ort — das hat in meiner Spot-Routine gefehlt.',
    },
    ja: {
      name: 'Diego A.',
      quote: '複数戦略の仮想PnLを一か所で見られる。スポット運用にこれが足りなかった。',
    },
  },
  {
    'pt-BR': {
      name: 'Fernanda T.',
      quote: 'Uso alerta em vez de robô full automático. Combina com quem ainda quer clicar na ordem.',
    },
    en: {
      name: 'Fernanda T.',
      quote: 'I use alerts instead of a fully automatic bot. Fits if you still want to click the order yourself.',
    },
    es: {
      name: 'Fernanda T.',
      quote: 'Uso alertas en vez de bot 100% automático. Va bien si aún quieres poner la orden tú.',
    },
    fr: {
      name: 'Fernanda T.',
      quote: 'J’utilise les alertes plutôt qu’un bot 100 % auto. Parfait si je veux encore valider l’ordre moi-même.',
    },
    de: {
      name: 'Fernanda T.',
      quote: 'Ich nutze Alerts statt Vollautomatik. Passt, wenn ich die Order selbst klicken will.',
    },
    ja: {
      name: 'Fernanda T.',
      quote: '完全自動よりアラート派。自分で注文を出したい人向け。',
    },
  },
  {
    'pt-BR': {
      name: 'Gustavo H.',
      quote: 'O foco em Binance spot deixa o fluxo menos confuso que plataforma que mistura futuros com tudo.',
    },
    en: {
      name: 'Gustavo H.',
      quote: 'A Binance spot focus keeps the flow clearer than platforms that mix futures with everything else.',
    },
    es: {
      name: 'Gustavo H.',
      quote: 'El foco en Binance spot hace el flujo más claro que plataformas que mezclan futuros con todo.',
    },
    fr: {
      name: 'Gustavo H.',
      quote: 'Le focus Binance spot rend le parcours plus clair que les plateformes fourre-tout futurs/spot.',
    },
    de: {
      name: 'Gustavo H.',
      quote: 'Fokus auf Binance Spot — klarer als All-in-one mit Futures und dem ganzen Rest.',
    },
    ja: {
      name: 'Gustavo H.',
      quote: 'Binanceスポットに絞っているので、先物までごちゃ混ぜのプラットフォームより迷わない。',
    },
  },
  {
    'pt-BR': {
      name: 'Amanda C.',
      quote: 'Interface limpa no modo escuro à noite ajuda quando você fica horas só refinando regra.',
    },
    en: {
      name: 'Amanda C.',
      quote: 'A clean dark UI at night helps when you spend hours just tuning a rule.',
    },
    es: {
      name: 'Amanda C.',
      quote: 'Interfaz limpia en oscuro de noche ayuda cuando pasas horas afinando una regla.',
    },
    fr: {
      name: 'Amanda C.',
      quote: 'Une interface sombre et sobre le soir, quand on passe des heures à peaufiner une règle.',
    },
    de: {
      name: 'Amanda C.',
      quote: 'Sauberes Dark UI abends — hilft, wenn man stundenlang an einer Regel feilt.',
    },
    ja: {
      name: 'Amanda C.',
      quote: '夜はダークモードでルール調整に没頭しても目が楽。',
    },
  },
  {
    'pt-BR': {
      name: 'Roberto H.',
      quote: 'Montei regra com livro e tape agressivo. No simulador vi que minha ideia quebrava em lateral — antes eu só descobria no prejuízo.',
    },
    en: {
      name: 'Roberto H.',
      quote: 'I built a rule with book and aggressive tape. The simulator showed it broke in chop — I used to learn that only when losing.',
    },
    es: {
      name: 'Roberto H.',
      quote: 'Armé una regla con libro y tape agresivo. El simulador mostró que moría en lateral — antes solo lo veía en pérdidas.',
    },
    fr: {
      name: 'Roberto H.',
      quote: 'Règle avec carnet et tape agressif. Le simulateur a montré qu’elle cassait en range — avant je le voyais en perte.',
    },
    de: {
      name: 'Roberto H.',
      quote: 'Regel mit Buch und aggressivem Tape. Der Simulator zeigte: in der Seitwärtsphase kaputt — früher erst im Verlust.',
    },
    ja: {
      name: 'Roberto H.',
      quote: '板とアグレッシブな約定でルールを作った。レンジで崩れるのをシミュで先にわかった。以前は損してから気づいていた。',
    },
  },
  {
    'pt-BR': {
      name: 'Carla D.',
      quote: 'Criei conta num domingo à tarde e na segunda já tinha três ideias rodando em paralelo. Ritmo que eu controlava.',
    },
    en: {
      name: 'Carla D.',
      quote: 'I signed up Sunday afternoon and by Monday had three ideas running in parallel. A pace I could control.',
    },
    es: {
      name: 'Carla D.',
      quote: 'Abrí cuenta un domingo por la tarde y el lunes ya tenía tres ideas en paralelo. Ritmo bajo mi control.',
    },
    fr: {
      name: 'Carla D.',
      quote: 'Compte créé un dimanche après-midi, lundi trois idées en parallèle. Un rythme que je maîtrisais.',
    },
    de: {
      name: 'Carla D.',
      quote: 'Sonntagnachmittag Konto, montags drei Ideen parallel. Tempo, das ich selbst bestimme.',
    },
    ja: {
      name: 'Carla D.',
      quote: '日曜の午後に登録、月曜には3つのアイデアを並行運用。自分のペースで進められた。',
    },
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