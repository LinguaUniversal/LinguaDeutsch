# Lingua · Deutsch · 1. stupeň ZŠ

Webová aplikace pro výuku němčiny na 1. stupni ZŠ Lingua Universal.

## Soubory

```
index.html              ← Landing (rozcestník 5 tříd)
1trida.html             ← Aplikace pro 1. třídu (žlutá, hravá)
data-1trida.js          ← Slovíčka a fráze pro 1. třídu
logo.png                ← Školní logo
```

## Aktuálně dostupné

### 🌱 1. třída — Zauberbuch Starter

**8 lekcí · 81 slov**

| Lekce | Téma | Slov |
|-------|------|------|
| 👋 Hallo! | Pozdravy a fráze | 11 |
| 🔢 Zahlen | Čísla 1-10 | 10 |
| 🎨 Farben | Barvy | 10 |
| 👨‍👩‍👧‍👦 Familie | Rodina | 8 |
| 🐻 Tiere | Zvířata | 12 |
| 🍎 Essen und Trinken | Jídlo a pití | 12 |
| 👤 Körper | Moje tělo | 8 |
| 🏫 Schule | Ve škole | 10 |

**3 hry pro každou lekci**:
- 🎴 **Kartičky** — slovo, obrázek a poslech
- 🧩 **Pexeso** — najdi dvojici slovo + obrázek
- 👂 **Poslouchej** — uslyšíš slovo, klikni na obrázek

## Technologie

- **Audio**: Web Speech API (`speechSynthesis` s `lang="de-DE"`) — funguje v Chrome, Edge, Safari
- **Obrázky**: Emoji (univerzální, dostupné na všech zařízeních)
- **Vizuál**: Žlutá barva pro 1. třídu (hravý, dětský), přechod do tmavších barev v dalších třídách
- **Žádné dependencies** — čistý HTML/CSS/JS

## Plán dalšího vývoje

| Třída | Učebnice | Co bude | Stav |
|-------|----------|---------|------|
| 🌱 1. | Zauberbuch Starter | Slovíčka, hry, audio | ✅ |
| 🌿 2. | Zauberbuch 1 | + první čtení | 🔄 |
| 🌳 3. | — | + psaní, gramatika přes vzory | 🔄 |
| 🌲 4. | — | + gramatika s teorií | 🔄 |
| 🌴 5. | — | + věty, konverzace | 🔄 |

## Nasazení (GitHub Pages)

1. Vytvoř nový repozitář na GitHubu (např. `lingua-deutsch`)
2. Nahraj všechny 4 soubory (index.html, 1trida.html, data-1trida.js, logo.png)
3. Settings → Pages → Source: Deploy from a branch → main / (root) → Save
4. Po 1-2 minutách: `https://linguauniversal.github.io/lingua-deutsch/`

## Audio — důležitá poznámka

Aplikace používá **vestavěný hlas prohlížeče** přes Web Speech API. Kvalita se liší:
- ✅ **Chrome / Edge** (Windows, Android): velmi dobrá
- ✅ **Safari** (Mac, iOS): velmi dobrá  
- ⚠️ **Firefox**: někdy chybí německý hlas
- ❌ Některé starší Android zařízení: nemusí mít německý hlas

Pokud zvuk nefunguje, doporučujeme **Chrome** nebo **Edge**.

## Licence

Materiál pro vzdělávací účely ZŠ Lingua Universal Litoměřice.
