/* ═══════════════════════════════════════════════════════════
   NĚMČINA · 1. TŘÍDA · ZAUBERBUCH STARTER
   Slovní zásoba + fráze · pro neztoužící žáky (audio + obrázek)
═══════════════════════════════════════════════════════════ */

const LEKCE = [

  /* ─────────────────────────────────────────────
     1. HALLO! — POZDRAVY
  ───────────────────────────────────────────── */
  {
    id: 'pozdravy',
    title: 'Hallo!',
    titleCs: 'Pozdravy',
    icon: '👋',
    color: 'pink',
    desc: 'První slova — jak se pozdravit a rozloučit',
    items: [
      {de: 'Hallo!', cs: 'Ahoj!', icon: '👋'},
      {de: 'Tschüss!', cs: 'Čau!', icon: '👋'},
      {de: 'Guten Morgen', cs: 'Dobré ráno', icon: '🌅'},
      {de: 'Guten Tag', cs: 'Dobrý den', icon: '☀️'},
      {de: 'Gute Nacht', cs: 'Dobrou noc', icon: '🌙'},
      {de: 'Ja', cs: 'Ano', icon: '✅'},
      {de: 'Nein', cs: 'Ne', icon: '❌'},
      {de: 'Danke', cs: 'Děkuji', icon: '🙏'},
      {de: 'Bitte', cs: 'Prosím', icon: '🤲'},
      {de: 'Wie heißt du?', cs: 'Jak se jmenuješ?', icon: '❓'},
      {de: 'Ich heiße…', cs: 'Jmenuji se…', icon: '👶'}
    ]
  },

  /* ─────────────────────────────────────────────
     2. ZAHLEN — ČÍSLA 1-10
  ───────────────────────────────────────────── */
  {
    id: 'cisla',
    title: 'Zahlen',
    titleCs: 'Čísla 1-10',
    icon: '🔢',
    color: 'blue',
    desc: 'Naučíme se počítat do deseti',
    items: [
      {de: 'eins', cs: 'jedna', icon: '1️⃣'},
      {de: 'zwei', cs: 'dva', icon: '2️⃣'},
      {de: 'drei', cs: 'tři', icon: '3️⃣'},
      {de: 'vier', cs: 'čtyři', icon: '4️⃣'},
      {de: 'fünf', cs: 'pět', icon: '5️⃣'},
      {de: 'sechs', cs: 'šest', icon: '6️⃣'},
      {de: 'sieben', cs: 'sedm', icon: '7️⃣'},
      {de: 'acht', cs: 'osm', icon: '8️⃣'},
      {de: 'neun', cs: 'devět', icon: '9️⃣'},
      {de: 'zehn', cs: 'deset', icon: '🔟'}
    ]
  },

  /* ─────────────────────────────────────────────
     3. FARBEN — BARVY
  ───────────────────────────────────────────── */
  {
    id: 'barvy',
    title: 'Farben',
    titleCs: 'Barvy',
    icon: '🎨',
    color: 'rainbow',
    desc: 'Hlavní barvy duhy',
    items: [
      {de: 'rot', cs: 'červená', icon: '🔴'},
      {de: 'gelb', cs: 'žlutá', icon: '🟡'},
      {de: 'blau', cs: 'modrá', icon: '🔵'},
      {de: 'grün', cs: 'zelená', icon: '🟢'},
      {de: 'orange', cs: 'oranžová', icon: '🟠'},
      {de: 'lila', cs: 'fialová', icon: '🟣'},
      {de: 'rosa', cs: 'růžová', icon: '🌸'},
      {de: 'braun', cs: 'hnědá', icon: '🟤'},
      {de: 'schwarz', cs: 'černá', icon: '⚫'},
      {de: 'weiß', cs: 'bílá', icon: '⚪'}
    ]
  },

  /* ─────────────────────────────────────────────
     4. FAMILIE — RODINA
  ───────────────────────────────────────────── */
  {
    id: 'rodina',
    title: 'Familie',
    titleCs: 'Rodina',
    icon: '👨‍👩‍👧‍👦',
    color: 'orange',
    desc: 'Členové rodiny',
    items: [
      {de: 'die Mutter', cs: 'matka', icon: '👩'},
      {de: 'der Vater', cs: 'otec', icon: '👨'},
      {de: 'die Schwester', cs: 'sestra', icon: '👧'},
      {de: 'der Bruder', cs: 'bratr', icon: '👦'},
      {de: 'die Oma', cs: 'babička', icon: '👵'},
      {de: 'der Opa', cs: 'dědeček', icon: '👴'},
      {de: 'das Baby', cs: 'miminko', icon: '👶'},
      {de: 'die Familie', cs: 'rodina', icon: '👨‍👩‍👧‍👦'}
    ]
  },

  /* ─────────────────────────────────────────────
     5. TIERE — ZVÍŘATA
  ───────────────────────────────────────────── */
  {
    id: 'zvirata',
    title: 'Tiere',
    titleCs: 'Zvířata',
    icon: '🐻',
    color: 'green',
    desc: 'Domácí mazlíčci a zvířata kolem nás',
    items: [
      {de: 'der Hund', cs: 'pes', icon: '🐶'},
      {de: 'die Katze', cs: 'kočka', icon: '🐱'},
      {de: 'der Fisch', cs: 'ryba', icon: '🐟'},
      {de: 'der Vogel', cs: 'pták', icon: '🐦'},
      {de: 'die Maus', cs: 'myš', icon: '🐭'},
      {de: 'das Pferd', cs: 'kůň', icon: '🐴'},
      {de: 'die Kuh', cs: 'kráva', icon: '🐄'},
      {de: 'das Schwein', cs: 'prase', icon: '🐷'},
      {de: 'der Bär', cs: 'medvěd', icon: '🐻'},
      {de: 'der Hase', cs: 'zajíc', icon: '🐰'},
      {de: 'der Frosch', cs: 'žába', icon: '🐸'},
      {de: 'die Ente', cs: 'kachna', icon: '🦆'}
    ]
  },

  /* ─────────────────────────────────────────────
     6. ESSEN UND TRINKEN — JÍDLO A PITÍ
  ───────────────────────────────────────────── */
  {
    id: 'jidlo',
    title: 'Essen und Trinken',
    titleCs: 'Jídlo a pití',
    icon: '🍎',
    color: 'red',
    desc: 'Co jíme a pijeme',
    items: [
      {de: 'das Brot', cs: 'chleba', icon: '🍞'},
      {de: 'der Apfel', cs: 'jablko', icon: '🍎'},
      {de: 'die Banane', cs: 'banán', icon: '🍌'},
      {de: 'die Milch', cs: 'mléko', icon: '🥛'},
      {de: 'das Wasser', cs: 'voda', icon: '💧'},
      {de: 'der Saft', cs: 'džus', icon: '🧃'},
      {de: 'der Käse', cs: 'sýr', icon: '🧀'},
      {de: 'die Wurst', cs: 'klobása', icon: '🌭'},
      {de: 'die Pizza', cs: 'pizza', icon: '🍕'},
      {de: 'der Kuchen', cs: 'koláč', icon: '🍰'},
      {de: 'die Schokolade', cs: 'čokoláda', icon: '🍫'},
      {de: 'das Eis', cs: 'zmrzlina', icon: '🍦'}
    ]
  },

  /* ─────────────────────────────────────────────
     7. KÖRPER — TĚLO
  ───────────────────────────────────────────── */
  {
    id: 'telo',
    title: 'Körper',
    titleCs: 'Moje tělo',
    icon: '👤',
    color: 'purple',
    desc: 'Části těla',
    items: [
      {de: 'der Kopf', cs: 'hlava', icon: '🗣️'},
      {de: 'das Auge', cs: 'oko', icon: '👁️'},
      {de: 'der Mund', cs: 'pusa', icon: '👄'},
      {de: 'die Nase', cs: 'nos', icon: '👃'},
      {de: 'das Ohr', cs: 'ucho', icon: '👂'},
      {de: 'die Hand', cs: 'ruka', icon: '✋'},
      {de: 'der Fuß', cs: 'noha', icon: '🦶'},
      {de: 'das Haar', cs: 'vlasy', icon: '💇'}
    ]
  },

  /* ─────────────────────────────────────────────
     8. SCHULE — ŠKOLA
  ───────────────────────────────────────────── */
  {
    id: 'skola',
    title: 'Schule',
    titleCs: 'Ve škole',
    icon: '🏫',
    color: 'teal',
    desc: 'Věci, které potkáme ve škole',
    items: [
      {de: 'die Schule', cs: 'škola', icon: '🏫'},
      {de: 'das Buch', cs: 'kniha', icon: '📕'},
      {de: 'das Heft', cs: 'sešit', icon: '📓'},
      {de: 'der Stift', cs: 'tužka', icon: '✏️'},
      {de: 'die Tafel', cs: 'tabule', icon: '🟫'},
      {de: 'der Lehrer', cs: 'učitel', icon: '👨‍🏫'},
      {de: 'die Lehrerin', cs: 'učitelka', icon: '👩‍🏫'},
      {de: 'der Schüler', cs: 'žák', icon: '👦'},
      {de: 'die Tasche', cs: 'taška', icon: '🎒'},
      {de: 'das Papier', cs: 'papír', icon: '📄'}
    ]
  }

];
