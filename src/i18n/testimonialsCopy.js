const sharedMeta = {
  testimonialsKicker: {
    'pt-BR': 'Depoimentos',
    en: 'What people say',
    es: 'Qué dicen',
    fr: 'Ils en parlent',
    de: 'Stimmen',
    ja: '利用者の声',
  },
  testimonialsTitle: {
    'pt-BR': 'Quem testa primeiro, arrisca menos. Veja o que estão dizendo.',
    en: 'People who test first risk less. Here’s what they’re saying.',
    es: 'Quien prueba primero, arriesga menos. Mira lo que están diciendo.',
    fr: 'Qui teste d’abord risque moins. Voici ce qu’ils en disent.',
    de: 'Wer zuerst testet, riskiert weniger. Das sagen sie.',
    ja: '先に試す人が、リスクを減らす。いまの声。',
  },
  testimonialsLede: {
    'pt-BR': 'Gente como você que parou de decidir no achismo — e começou a testar antes de arriscar.',
    en: 'People like you who stopped guessing — and started testing before risking.',
    es: 'Gente como tú que dejó de decidir a ojo — y empezó a probar antes de arriesgar.',
    fr: 'Des gens comme vous qui ont arrêté le hasard — et testent avant de risquer.',
    de: 'Leute wie du, die nicht mehr raten — und erst testen, bevor sie riskieren.',
    ja: '勘で決めるのをやめて、賭ける前に試すようになった人たち。',
  },
  testimonialsProof: {
    'pt-BR':
      'Lançamos em 10 de novembro · mais de {{accounts}} contas · mais de {{strategies}} estratégias no simulador',
    en:
      'Launched November 10 · over {{accounts}} accounts · over {{strategies}} strategies in the simulator',
    es:
      'Lanzamos el 10 de noviembre · más de {{accounts}} cuentas · más de {{strategies}} estrategias en el simulador',
    fr:
      'Lancement le 10 novembre · plus de {{accounts}} comptes · plus de {{strategies}} stratégies au simulateur',
    de:
      'Start am 10. November · über {{accounts}} Konten · über {{strategies}} Strategien im Simulator',
    ja: '11月10日公開 · {{accounts}}以上アカウント · シミュで{{strategies}}以上の戦略',
  },
  testimonialsProofFallback: {
    'pt-BR':
      'Lançamos em 10 de novembro · mais de {{accounts}} contas · mais de {{strategies}} estratégias no simulador',
    en:
      'Launched November 10 · over {{accounts}} accounts · over {{strategies}} strategies in the simulator',
    es:
      'Lanzamos el 10 de noviembre · más de {{accounts}} cuentas · más de {{strategies}} estrategias en el simulador',
    fr:
      'Lancement le 10 novembre · plus de {{accounts}} comptes · plus de {{strategies}} stratégies au simulateur',
    de:
      'Start am 10. November · über {{accounts}} Konten · über {{strategies}} Strategien im Simulator',
    ja: '11月10日公開 · {{accounts}}以上アカウント · シミュで{{strategies}}以上の戦略',
  },
  testimonialsCta: {
    'pt-BR': 'Quer testar sem arriscar também?',
    en: 'Want to test without risking too?',
    es: '¿Quieres probar sin arriesgar también?',
    fr: 'Vous aussi, tester sans risquer ?',
    de: 'Du auch erst ohne Risiko testen?',
    ja: 'あなたもリスクなく試しますか？',
  },
  testimonialsCtaBtn: {
    'pt-BR': 'Criar conta',
    en: 'Create account',
    es: 'Crear cuenta',
    fr: 'Créer un compte',
    de: 'Konto anlegen',
    ja: '口座を作る',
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

const people = [
  {
    'pt-BR': {
      name: 'Rafael M.',
      context: '34 anos · não sabia programar · há 3 meses',
      quote: 'Eu não sabia programar. Escrevi do jeito que falo: “compra quando cair e voltar a subir”. Em poucos minutos a IA virou isso numa regra com stop e alvo — e eu já testava no simulador, sem arriscar um centavo. Foi a primeira vez que entendi o que estava fazendo.',
    },
    en: {
      name: 'Rafael M.',
      context: '34 · non-coder · joined 3 months ago',
      quote: 'I can’t code. I wrote it how I talk: “buy when it dips and bounces back.” In minutes the AI turned that into a rule with stop and target — and I was already testing in the simulator without risking a cent. First time I actually understood what I was doing.',
    },
    es: {
      name: 'Rafael M.',
      context: '34 años · no programaba · hace 3 meses',
      quote: 'No sabía programar. Lo escribí como hablo: “compra cuando caiga y vuelva a subir”. En minutos la IA lo volvió regla con stop y objetivo — y ya probaba en el simulador sin arriesgar un centavo. Primera vez que entendí lo que hacía.',
    },
    fr: {
      name: 'Rafael M.',
      context: '34 ans · pas développeur · depuis 3 mois',
      quote: 'Je ne sais pas coder. J’ai écrit comme je parle : « achète quand ça repique et remonte ». En quelques minutes l’IA a fait une règle avec stop et objectif — je testais déjà au simulateur sans risquer un centime. Première fois que je comprenais vraiment.',
    },
    de: {
      name: 'Rafael M.',
      context: '34 · kein Programmierer · seit 3 Monaten',
      quote: 'Ich kann nicht programmieren. Habe es so geschrieben wie ich rede: „Kauf wenn es fällt und zurückkommt.“ Minuten später hatte die KI Stop und Ziel drin — ich testete im Simulator ohne einen Cent zu riskieren. Erstes Mal, dass ich verstand, was ich tue.',
    },
    ja: {
      name: 'Rafael M.',
      context: '34歳・非エンジニア・3か月前から',
      quote: 'プログラミングはできない。話し言葉で「下がって戻ったら買い」と書いた。数分でAIが損切りと利確付きのルールにしてくれて、すぐシミュで試せた。一円も使わない。初めて自分が何をしているかわかった。',
    },
  },
  {
    'pt-BR': {
      name: 'Camila R.',
      context: '41 anos · trader há 2 anos',
      quote: 'Antes eu passava horas no gráfico e decidia no achismo. Aqui comparei três ideias no mesmo lugar numa tarde — mais do que em meses de tentativa e erro. Nos dias ruins já sei qual delas se segura melhor.',
    },
    en: {
      name: 'Camila R.',
      context: '41 · trading for 2 years',
      quote: 'I used to stare at charts for hours and guess. Here I compared three ideas side by side in one afternoon — more than months of trial and error. On bad days I already know which one holds up better.',
    },
    es: {
      name: 'Camila R.',
      context: '41 años · trader desde hace 2 años',
      quote: 'Antes pasaba horas en el gráfico y decidía a ojo. Aquí comparé tres ideas en un solo sitio en una tarde — más que meses de prueba y error. En días malos ya sé cuál aguanta mejor.',
    },
    fr: {
      name: 'Camila R.',
      context: '41 ans · trader depuis 2 ans',
      quote: 'Avant, des heures sur le graphique et du hasard. Ici, trois idées comparées au même endroit en un après-midi — plus qu’en mois d’essais. Les mauvais jours, je sais laquelle tient le mieux.',
    },
    de: {
      name: 'Camila R.',
      context: '41 · seit 2 Jahren am Markt',
      quote: 'Früher stundenlang Chart und raten. Hier drei Ideen an einem Nachmittag nebeneinander — mehr als Monate Versuch und Irrtum. An schlechten Tagen weiß ich, welche besser durchhält.',
    },
    ja: {
      name: 'Camila R.',
      context: '41歳・トレード2年',
      quote: '以前は何時間もチャートを見て勘で決めていた。ここでは午後に3つのアイデアを並べて比べた。何か月分の試行錯誤より多い。荒れた日にどれが耐えるかもうわかる。',
    },
  },
  {
    'pt-BR': {
      name: 'Diego A.',
      context: '28 anos · primeiro robô · tinha medo de arriscar',
      quote: 'Tinha pavor de colocar dinheiro sem saber se a ideia funcionava. O que me convenceu foi testar com o mercado acontecendo de verdade — preço de agora, não planilha velha. Vi a estratégia trabalhar antes de apertar comprar de verdade.',
    },
    en: {
      name: 'Diego A.',
      context: '28 · first bot · scared to risk',
      quote: 'I was afraid to put money in without knowing if the idea worked. What convinced me was testing while the market was actually moving — today’s prices, not an old spreadsheet. I watched the strategy work before I hit real buy.',
    },
    es: {
      name: 'Diego A.',
      context: '28 años · primer bot · miedo a arriesgar',
      quote: 'Me daba miedo poner dinero sin saber si la idea servía. Lo que me convenció fue probar con el mercado en marcha de verdad — precio de ahora, no hoja vieja. Vi la estrategia trabajar antes de comprar en real.',
    },
    fr: {
      name: 'Diego A.',
      context: '28 ans · premier bot · peur de risquer',
      quote: 'J’avais peur de miser sans savoir si l’idée marchait. J’ai été convaincu en testant pendant que le marché bougeait vraiment — prix d’aujourd’hui, pas une vieille feuille. J’ai vu la stratégie tourner avant d’acheter pour de vrai.',
    },
    de: {
      name: 'Diego A.',
      context: '28 · erster Bot · Angst vor Risiko',
      quote: 'Ich hatte Angst, Geld reinzulegen, ohne zu wissen, ob die Idee hält. Überzeugt hat mich: testen, während der Markt wirklich läuft — heutige Preise, keine alte Tabelle. Strategie gesehen, bevor ich echt kaufe.',
    },
    ja: {
      name: 'Diego A.',
      context: '28歳・初めてのボット・リスクが怖かった',
      quote: 'アイデアが使えるかわからず本番が怖かった。今の値動きで試せることが決め手。古い表じゃない。本当に買う前に戦略が動くのを見られた。',
    },
  },
  {
    'pt-BR': {
      name: 'Thiago V.',
      context: '37 anos · já perdeu com exchange genérica',
      quote: 'Já tomei prejuízo por confiar em qualquer ferramenta. Aqui minha chave da Binance fica só no meu computador — ninguém no meio. Isso me deu coragem de pelo menos testar sem medo de vazar login.',
    },
    en: {
      name: 'Thiago V.',
      context: '37 · burned on generic tools',
      quote: 'I’d lost money trusting random platforms. Here my Binance keys stay on my computer only — nobody in the middle. That gave me courage to at least test without fearing a leaked login.',
    },
    es: {
      name: 'Thiago V.',
      context: '37 años · quemado con herramientas genéricas',
      quote: 'Ya perdí plata confiando en cualquier cosa. Aquí mi clave de Binance solo en mi PC — nadie en el medio. Eso me dio valor para probar sin miedo a que filtraran el acceso.',
    },
    fr: {
      name: 'Thiago V.',
      context: '37 ans · déçu par des outils génériques',
      quote: 'J’ai déjà perdu en faisant confiance à n’importe quoi. Ici ma clé Binance reste sur mon PC — personne entre les deux. Ça m’a permis de tester sans peur de fuite de login.',
    },
    de: {
      name: 'Thiago V.',
      context: '37 · schlechte Erfahrung woanders',
      quote: 'Schon Geld verloren, weil ich jedem Tool vertraut habe. Hier bleibt mein Binance-Key nur auf meinem Rechner — niemand dazwischen. So konnte ich testen ohne Angst vor geleakten Zugangsdaten.',
    },
    ja: {
      name: 'Thiago V.',
      context: '37歳・他サービスで損した経験',
      quote: 'なんでも信じて損したことがある。ここではBinanceの鍵は自分のPCだけ。中間に誰もいない。ログイン流出の怖さなく試せた。',
    },
  },
  {
    'pt-BR': {
      name: 'Bruno F.',
      context: '32 anos · iniciante em automação',
      quote: 'Pedi algo simples — “compra quando romper a máxima”. Não precisei aprender linguagem de robô. A IA explicou a regra em português claro e em 20 minutos eu tinha a primeira versão rodando no teste.',
    },
    en: {
      name: 'Bruno F.',
      context: '32 · automation newbie',
      quote: 'I asked for something simple — “buy when it breaks the high.” No robot language to learn. The AI explained the rule in plain words and in 20 minutes I had a first version running in the test.',
    },
    es: {
      name: 'Bruno F.',
      context: '32 años · nuevo en automatización',
      quote: 'Pedí algo simple — “compra al romper máxima”. Sin aprender lenguaje de bot. La IA explicó la regla claro y en 20 minutos tenía la primera versión en prueba.',
    },
    fr: {
      name: 'Bruno F.',
      context: '32 ans · débutant en automatisation',
      quote: 'J’ai demandé simple — « achète quand ça casse le plus haut ». Pas de langage de robot. L’IA a expliqué clair et en 20 minutes j’avais une première version en test.',
    },
    de: {
      name: 'Bruno F.',
      context: '32 · neu bei Automation',
      quote: 'Etwas Einfaches — „Kauf beim Ausbruch über das Hoch.“ Keine Bot-Sprache. KI erklärte es klar, in 20 Minuten lief die erste Version im Test.',
    },
    ja: {
      name: 'Bruno F.',
      context: '32歳・自動化は初めて',
      quote: '「高値を抜けたら買い」とだけ言った。ボット用の言語は要らなかった。AIがわかりやすく説明して、20分で最初の版をテストできた。',
    },
  },
  {
    'pt-BR': {
      name: 'Juliana S.',
      context: '45 anos · mãe e trader de fim de semana',
      quote: 'Só tenho tempo sábado. Passei uma semana inteira no simulador antes de pedir o programa no meu PC. Quando fui pra frente, já tinha visto 40 operações de mentira — sem susto na segunda-feira.',
    },
    en: {
      name: 'Juliana S.',
      context: '45 · weekend trader',
      quote: 'I only have time on Saturdays. I spent a full week on the simulator before asking for the app on my PC. When I moved forward, I’d already seen 40 pretend trades — no Monday panic.',
    },
    es: {
      name: 'Juliana S.',
      context: '45 años · trader de fin de semana',
      quote: 'Solo tengo tiempo el sábado. Una semana entera en el simulador antes del programa en mi PC. Cuando avancé, ya había visto 40 operaciones de mentira — sin susto el lunes.',
    },
    fr: {
      name: 'Juliana S.',
      context: '45 ans · trader le week-end',
      quote: 'Je n’ai du temps que le samedi. Une semaine au simulateur avant l’appli sur mon PC. En avançant, j’avais déjà vu 40 opérations fictives — pas de panique le lundi.',
    },
    de: {
      name: 'Juliana S.',
      context: '45 · nur am Wochenende Zeit',
      quote: 'Nur samstags Zeit. Eine Woche Simulator, bevor ich die App auf den PC wollte. Danach 40 Spiel-Trades gesehen — kein Montags-Schock.',
    },
    ja: {
      name: 'Juliana S.',
      context: '45歳・週末だけトレード',
      quote: '時間があるのは土曜だけ。PC版を頼む前にシミュで一週間。進む時点で仮想の約定を40回見ていた。月曜の焦りがない。',
    },
  },
  {
    'pt-BR': {
      name: 'André L.',
      context: '39 anos · já pagou “IA” que era armadilha',
      quote: 'Já paguei ferramenta que prometia inteligência artificial e vinha tudo igual pra todo mundo. Aqui o que eu escrevo muda o resultado de verdade. Testei 6 variações da mesma ideia em dois dias.',
    },
    en: {
      name: 'André L.',
      context: '39 · burned on fake “AI” tools',
      quote: 'I’d paid for “AI” that gave everyone the same thing. Here what I write actually changes the outcome. I tested 6 twists on one idea in two days.',
    },
    es: {
      name: 'André L.',
      context: '39 años · quemado con “IA” falsa',
      quote: 'Ya pagué “IA” que daba lo mismo a todos. Aquí lo que escribo sí cambia el resultado. Probé 6 variaciones de una idea en dos días.',
    },
    fr: {
      name: 'André L.',
      context: '39 ans · déçu par une fausse « IA »',
      quote: 'J’ai payé une « IA » identique pour tout le monde. Ici, ce que j’écris change vraiment le résultat. Six variantes d’une idée en deux jours.',
    },
    de: {
      name: 'André L.',
      context: '39 · enttäuscht von Fake-KI',
      quote: 'Schon „KI“ bezahlt, die für alle gleich war. Hier ändert mein Text wirklich das Ergebnis. Sechs Varianten einer Idee an zwei Tagen.',
    },
    ja: {
      name: 'André L.',
      context: '39歳・ニセAIに課金した経験',
      quote: 'みんな同じの「AI」にお金を払った。ここは書いた内容で結果が変わる。2日で同じアイデアを6パターン試した。',
    },
  },
  {
    'pt-BR': {
      name: 'Beatriz N.',
      context: '36 anos · ex-analista, voltando ao mercado',
      quote: 'Voltei depois de dois anos parada e estava insegura. Organizei cinco testes paralelos e vi qual me devolvia a confiança mais rápido. Em uma semana saí do “será que ainda sei?” pro “agora sei o que testar”.',
    },
    en: {
      name: 'Beatriz N.',
      context: '36 · analyst, back after a break',
      quote: 'I came back after two years away and felt unsure. I lined up five parallel tests and saw which one gave me confidence fastest. In a week I went from “do I still know this?” to “now I know what to test.”',
    },
    es: {
      name: 'Beatriz N.',
      context: '36 años · volvió tras una pausa',
      quote: 'Volví tras dos años parada, insegura. Puse cinco pruebas en paralelo y vi cuál me devolvió confianza antes. En una semana pasé del “¿sigo sabiendo?” al “ya sé qué probar”.',
    },
    fr: {
      name: 'Beatriz N.',
      context: '36 ans · revenue après une pause',
      quote: 'De retour après deux ans, peu sûre de moi. Cinq tests en parallèle : j’ai vu lequel me redonnait confiance le plus vite. En une semaine : fini le « est-ce que je sais encore ? ».',
    },
    de: {
      name: 'Beatriz N.',
      context: '36 · nach Pause zurück',
      quote: 'Nach zwei Jahren Pause zurück, unsicher. Fünf parallele Tests — welcher gab mir am schnellsten Vertrauen zurück? In einer Woche vom „Kann ich das noch?“ zum „Ich weiß, was ich teste.“',
    },
    ja: {
      name: 'Beatriz N.',
      context: '36歳・2年ぶりに復帰',
      quote: '2年ぶりに戻って不安だった。5つを並行テストし、どれが一番自信を戻してくれたか見た。1週間で「まだできる？」から「何を試すかわかった」へ。',
    },
  },
  {
    'pt-BR': {
      name: 'Marcos T.',
      context: '31 anos · prefere clicar na ordem',
      quote: 'Não quero robô comprando sozinho ainda. Uso o aviso no celular e eu coloco a ordem. Parei de perder operação por estar no trabalho — e ainda me sinto no controle.',
    },
    en: {
      name: 'Marcos T.',
      context: '31 · wants to click the order himself',
      quote: 'I don’t want a bot buying on its own yet. I get the alert on my phone and place the order. I stopped missing trades because I was at work — and I still feel in control.',
    },
    es: {
      name: 'Marcos T.',
      context: '31 años · quiere poner la orden él',
      quote: 'No quiero bot comprando solo todavía. Aviso en el celular y pongo la orden. Dejé de perder operaciones en el trabajo — y sigo al mando.',
    },
    fr: {
      name: 'Marcos T.',
      context: '31 ans · veut valider l’ordre lui-même',
      quote: 'Pas de bot qui achète seul pour l’instant. Alerte sur le téléphone, je passe l’ordre. Fini les trades ratés au bureau — je garde la main.',
    },
    de: {
      name: 'Marcos T.',
      context: '31 · klickt Orders selbst',
      quote: 'Noch kein Bot, der allein kauft. Alert ans Handy, Order von mir. Keine verpassten Trades mehr im Job — trotzdem Kontrolle.',
    },
    ja: {
      name: 'Marcos T.',
      context: '31歳・自分で注文したい',
      quote: 'まだ自動で買ってほしくない。スマホに通知が来て自分で注文。仕事中に取引を逃すのをやめた。操縦感はそのまま。',
    },
  },
  {
    'pt-BR': {
      name: 'Fernanda T.',
      context: '43 anos · só compra em spot',
      quote: 'Ferramenta cheia de futuro e alavancagem me confunde. Aqui é compra e venda simples na Binance. Em 15 dias testei 4 ideias sem abrir coisa que eu nem entendia.',
    },
    en: {
      name: 'Fernanda T.',
      context: '43 · spot only',
      quote: 'Platforms full of futures and leverage confuse me. Here it’s simple buy and sell on Binance. In 15 days I tested 4 ideas without opening things I didn’t understand.',
    },
    es: {
      name: 'Fernanda T.',
      context: '43 años · solo spot',
      quote: 'Plataformas llenas de futuros y apalancamiento me confunden. Aquí es compra y venta simple en Binance. En 15 días probé 4 ideas sin abrir cosas que no entendía.',
    },
    fr: {
      name: 'Fernanda T.',
      context: '43 ans · spot uniquement',
      quote: 'Futurs et levier partout, je me perds. Ici, achat-vente simple sur Binance. En 15 jours, quatre idées testées sans positions incomprises.',
    },
    de: {
      name: 'Fernanda T.',
      context: '43 · nur Spot',
      quote: 'Überall Futures und Hebel — verwirrend. Hier einfach Kauf und Verkauf auf Binance. In 15 Tagen vier Ideen ohne Dinge, die ich nicht verstehe.',
    },
    ja: {
      name: 'Fernanda T.',
      context: '43歳・スポットだけ',
      quote: '先物とレバだらけのサービスは混乱する。ここはBinanceのシンプルな売買。15日で4つ試し、理解できないものは開かなかった。',
    },
  },
  {
    'pt-BR': {
      name: 'Gustavo H.',
      context: '29 anos · aprendeu com YouTube, queria método',
      quote: 'Via vídeo no YouTube mas na hora H travava. Montei três robôs de mentira em uma noite e anotei o que cada um fazia. Pela primeira vez parei de copiar setup e comecei a ter meu próprio filtro.',
    },
    en: {
      name: 'Gustavo H.',
      context: '29 · learned on YouTube, wanted a method',
      quote: 'I watched YouTube but froze when it mattered. I built three pretend bots in one night and wrote down what each did. First time I stopped copying setups and got my own filter.',
    },
    es: {
      name: 'Gustavo H.',
      context: '29 años · aprendió en YouTube',
      quote: 'Veía YouTube pero en el momento me bloqueaba. Tres bots de mentira en una noche y anoté qué hacía cada uno. Primera vez que dejé de copiar setups y tuve mi filtro.',
    },
    fr: {
      name: 'Gustavo H.',
      context: '29 ans · YouTube, cherchait une méthode',
      quote: 'YouTube oui, mais sur le moment je bloquais. Trois bots fictifs en une nuit, noté ce que chacun faisait. Fini de copier des setups — mon propre filtre.',
    },
    de: {
      name: 'Gustavo H.',
      context: '29 · YouTube, wollte Methode',
      quote: 'YouTube reichte nicht — in der Situation erstarrte ich. Drei Test-Bots in einer Nacht, notiert was jeder tat. Erstes Mal eigener Filter statt Setup-Kopie.',
    },
    ja: {
      name: 'Gustavo H.',
      context: '29歳・YouTubeで学んでいた',
      quote: 'YouTubeは見たが本番で固まった。一夜で3つの仮想ボットを作り、それぞれの動きをメモ。セットアップコピーをやめ、自分の基準ができた。',
    },
  },
  {
    'pt-BR': {
      name: 'Amanda C.',
      context: '50 anos · recomeçou depois da pandemia',
      quote: 'Fiquei dois anos longe do mercado e com medo de voltar errando. Testei a mesma ideia em dia bom e dia ruim no simulador — três dias que me pouparam uma semana de ansiedade.',
    },
    en: {
      name: 'Amanda C.',
      context: '50 · back after a long break',
      quote: 'I stayed away for two years and feared coming back wrong. I tested the same idea on good and bad days in the simulator — three days that saved me a week of anxiety.',
    },
    es: {
      name: 'Amanda C.',
      context: '50 años · volvió tras una pausa larga',
      quote: 'Dos años lejos del mercado, con miedo de volver mal. La misma idea en día bueno y malo en el simulador — tres días que me ahorraron una semana de ansiedad.',
    },
    fr: {
      name: 'Amanda C.',
      context: '50 ans · revenue après longue pause',
      quote: 'Deux ans loin du marché, peur de mal revenir. Même idée en journée bonne et mauvaise au simulateur — trois jours qui m’ont évité une semaine d’anxiété.',
    },
    de: {
      name: 'Amanda C.',
      context: '50 · lange Pause',
      quote: 'Zwei Jahre weg, Angst falsch zurückzukommen. Dieselbe Idee an guten und schlechten Tagen im Simulator — drei Tage, die mir eine Woche Sorgen ersparten.',
    },
    ja: {
      name: 'Amanda C.',
      context: '50歳・長いブランクから復帰',
      quote: '2年離れていて、間違って戻るのが怖かった。同じアイデアを好調日と不調日でシミュに。3日で1週間の不安を避けられた。',
    },
  },
  {
    'pt-BR': {
      name: 'Roberto H.',
      context: '52 anos · aposentado, renda extra',
      quote: 'Não posso errar feio na idade. Testei a mesma ideia em cenário bom e ruim no simulador — levou três dias, mas evitou a entrada que me faria perder uma semana de paz.',
    },
    en: {
      name: 'Roberto H.',
      context: '52 · retired, side income',
      quote: 'I can’t afford big mistakes at my age. I ran the same idea in good and bad conditions in the simulator — three days, but it avoided the entry that would’ve cost me a week of peace.',
    },
    es: {
      name: 'Roberto H.',
      context: '52 años · jubilado',
      quote: 'A mi edad no puedo errar feo. La misma idea en día bueno y malo en el simulador — tres días, pero evitó la entrada que me hubiera costado una semana de tranquilidad.',
    },
    fr: {
      name: 'Roberto H.',
      context: '52 ans · retraité',
      quote: 'À mon âge, pas le droit à grosses erreurs. Même idée en journée bonne et mauvaise au simulateur — trois jours qui m’ont évité une entrée qui m’aurait coûté une semaine de sérénité.',
    },
    de: {
      name: 'Roberto H.',
      context: '52 · Rentner',
      quote: 'In meinem Alter keine großen Patzer. Dieselbe Idee an guten und schlechten Tagen im Simulator — drei Tage, aber der Einstieg, der mir eine Woche Ruhe gekostet hätte, fiel weg.',
    },
    ja: {
      name: 'Roberto H.',
      context: '52歳・退職後の副収入',
      quote: 'この年で大きく外せない。同じアイデアを好調日と不調日でシミュにかけた。3日かかったが、一週間の平穏を奪うエントリーは避けられた。',
    },
  },
  {
    'pt-BR': {
      name: 'Carla D.',
      context: '24 anos · universitária · conta no domingo',
      quote: 'Criei conta num domingo à tarde de tédio. Na segunda já tinha duas estratégias de teste rodando enquanto estudava. Zero pressão — só curiosidade de ver se meu palpite aguentava o dia.',
    },
    en: {
      name: 'Carla D.',
      context: '24 · student · signed up on a Sunday',
      quote: 'I made an account one bored Sunday afternoon. By Monday I had two test strategies running while I studied. Zero pressure — just curiosity if my hunch could survive the day.',
    },
    es: {
      name: 'Carla D.',
      context: '24 años · estudiante',
      quote: 'Abrí cuenta un domingo por aburrimiento. El lunes dos estrategias de prueba mientras estudiaba. Cero presión — solo curiosidad si mi corazonada aguantaba el día.',
    },
    fr: {
      name: 'Carla D.',
      context: '24 ans · étudiante',
      quote: 'Compte créé un dimanche par ennui. Lundi, deux stratégies en test pendant les cours. Zéro pression — juste voir si mon intuition tenait la journée.',
    },
    de: {
      name: 'Carla D.',
      context: '24 · Studentin',
      quote: 'Sonntagnachmittag aus Langeweile registriert. Montag zwei Teststrategien neben dem Studium. Null Druck — nur Neugier, ob meine Idee den Tag überlebt.',
    },
    ja: {
      name: 'Carla D.',
      context: '24歳・学生',
      quote: '日曜の退屈で登録。月曜には勉強しながら2つのテスト戦略が動いていた。プレッシャーなし。直感がその日耐えるか見たかっただけ。',
    },
  },
  {
    'pt-BR': {
      name: 'Larissa P.',
      context: '27 anos · primeiro robô · medo de perder o pouco que juntou',
      quote: 'Eu ganhava pouco e tinha pavor de perder o que juntava. Não abri a corretora até ver a regra rodando no simulador por uma semana. Só então criei a conta na Binance — já sabia o que a estratégia fazia, sem ter arriscado um centavo.',
    },
    en: {
      name: 'Larissa P.',
      context: '27 · first bot · scared of losing what she’d saved',
      quote: 'I didn’t earn much and I was terrified of losing what I’d saved. I didn’t open a broker until I’d watched the rule run in the simulator for a week. Only then did I create a Binance account — I already knew what the strategy did, without risking a cent.',
    },
    es: {
      name: 'Larissa P.',
      context: '27 años · primer robot · miedo a perder lo poco que juntó',
      quote: 'Ganaba poco y me daba pánico perder lo que juntaba. No abrí el exchange hasta ver la regla una semana en el simulador. Ahí creé la cuenta en Binance — ya sabía qué hacía la estrategia, sin arriesgar un centavo.',
    },
    fr: {
      name: 'Larissa P.',
      context: '27 ans · premier robot · peur de perdre le peu mis de côté',
      quote: 'Je gagnais peu et j’avais peur de perdre ce que j’avais mis de côté. Je n’ai ouvert de compte courtier qu’après une semaine à voir la règle tourner au simulateur. Ensuite seulement, Binance — je savais déjà ce que faisait la stratégie, sans risquer un centime.',
    },
    de: {
      name: 'Larissa P.',
      context: '27 · erster Bot · Angst, das Wenige zu verlieren',
      quote: 'Ich verdiente wenig und hatte Panik, das Ersparte zu verlieren. Kein Börsenkonto, bis die Regel eine Woche im Simulator gelaufen war. Erst dann Binance — ich wusste schon, was die Strategie tut, ohne einen Cent zu riskieren.',
    },
    ja: {
      name: 'Larissa P.',
      context: '27歳・初めてのボット・貯めた少額を失うのが怖かった',
      quote: '稼ぎは少なく、貯めた分を失うのが怖かった。シミュで1週間ルールが動くのを見てから取引所を開いた。そのあとBinance。1円も賭けず、戦略の動きはもうわかっていた。',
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
    out[`testimonial${i}Context`] = row.context;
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