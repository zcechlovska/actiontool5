```react
import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Search,
  Sparkles,
  Camera,
  Upload,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Crown,
  MessageCircle,
  Loader2,
  Image as ImageIcon,
  Star,
  Zap,
  Tag,
  Heart,
  RefreshCw,
  ThumbsUp,
  AlertCircle,
  PackageCheck,
  ExternalLink,
  Smartphone,
  Download,
  X,
  Scale,
  ShoppingBasket,
  MapPin
} from 'lucide-react';

const FB_GROUP_URL = 'https://www.facebook.com/share/g/1EaPwdqbHX/';

// ============================================================================
// OVĚŘENÁ DATABÁZE REÁLNÝCH PRODUKTŮ Z ACTION CZ (PŘESNÉ CENY + PŘÍMÉ URL)
// ============================================================================
const ACTION_PRODUCTS_DB = [
  {
    id: 'camo-backpack-99',
    badge: 'AKČNÍ CENA • 99,90 Kč',
    category: 'Tašky & Doplňky',
    name: 'Batoh – různé varianty',
    price: '99,90 Kč',
    actionUrl: 'https://www.action.com/cs-cz/p/3220405/batoh/',
    recommended: true,
    shortVerdict: 'Lehký batoh s praktickými kapsami do školy, na výlet nebo na sport za 99,90 Kč.',
    howItWorks:
      'Klasický lehký batoh s hlavní přihrádkou, přední kapsou na drobnosti a bočními síťkami na láhev. Nastavitelné ramenní popruhy usnadňují každodenní nošení.',
    qualityVerdict:
      'Za 99,90 Kč výborný poměr cena/výkon na běžné nošení, do školy nebo na sport. Není určený na těžké horské túry.',
    cartExtras: 'Svačinový box nebo láhev na pití z oddělení kuchyně/sportu.',
    keyFeatures: [
      'Přehledné členění na hlavní kapsu, přední kapsu a boční kapsy na pití',
      'Lehké provedení vhodné pro děti do školy i na volný čas',
      'Přímo ověřená cena 99,90 Kč v katalogu Action CZ'
    ],
    faqAnswer:
      'Na školní sešity, svačinu, láhev a přezůvky nebo sportovní věci bohatě stačí.',
    tip: 'Před nákupem zkontroluj konkrétní motiv a zipy přímo v regálu prodejny.',
    visualTheme: {
      bgFrom: '#002E63',
      bgTo: '#005EB8',
      accent: '#FDE047',
      emoji: '🎒',
      tag: '99,90 Kč • ACTION CZ'
    }
  },
  {
    id: 'desk-pouf-449',
    badge: 'DOMÁCNOST • 449,00 Kč',
    category: 'Nábytek & Úložné prostory',
    name: 'Úložný taburet s deskou stolu (Ø 55 × 38 cm)',
    price: '449,00 Kč',
    actionUrl: 'https://www.action.com/cs-cz/p/3224002/ulozny-taburet-s-deskou-stolu/',
    recommended: true,
    shortVerdict: 'Chytrý kus nábytku 2 v 1 – úložný prostor i odkládací stolek v jednom.',
    howItWorks:
      'Kombinuje vnitřní úložný prostor pro deky, polštáře nebo drobnosti s pevným víkem/deskou, kterou lze využít jako odkládací plochu u gauče či křesla.',
    qualityVerdict:
      'Velmi stabilní na odkládání věcí i uložení textilu. Horní deska vypadá v interiéru moderně a čistě.',
    cartExtras: 'Plstěné podložky pod nábytek (ochrání plovoučku i dlažbu).',
    keyFeatures: [
      'Šetří místo v obýváku, ložnici i menším bytě díky úložnému prostoru uvnitř',
      'Praktická deska horní plochy umožní odložit hrnek, knihu nebo drobnosti',
      'Ověřená cena 449,00 Kč v nabídce Action CZ'
    ],
    faqAnswer:
      'Skvěle funguje jako kombinace odkládacího stolku a schovky na věci, které nechceš mít na očích.',
    tip: 'Pokládej na něj jen běžné předměty (hrnek, knihu, ovladač) a uvnitř skladuj lehčí textil.',
    visualTheme: {
      bgFrom: '#003A75',
      bgTo: '#0284C7',
      accent: '#FDE047',
      emoji: '🛋️',
      tag: '449,00 Kč • 2 V 1'
    }
  },
  {
    id: 'play-vehicles-249',
    badge: 'PRO DĚTI • 249,90 Kč',
    category: 'Hračky & Vozidla',
    name: 'Sada vozidel na hraní (od 3 let)',
    price: '249,90 Kč',
    actionUrl: 'https://www.action.com/cs-cz/p/3217590/sada-vozidel-na-hrani/',
    recommended: true,
    shortVerdict: 'Vděčná sada autíček pro malé řidiče – ideální na doma i na písek.',
    howItWorks:
      'Sada herních vozidel určená dětem od 3 let pro samostatnou hru na podlaze, koberci nebo pískovišti bez nutnosti složitého skládání.',
    qualityVerdict:
      'Odolný plast bez ostrých hran, skvěle snáší dětské zacházení doma i venku na pískovišti.',
    cartExtras: 'Úložný plastový box s víkem na úklid autíček.',
    keyFeatures: [
      'Okamžitá zábava pro děti od 3 let bez zdlouhavé přípravy',
      'Snadno uchopitelné tvary přizpůsobené dětským ručkám',
      'Ověřená cena 249,90 Kč v katalogu Action CZ'
    ],
    faqAnswer:
      'Nejlépe poslouží jako rychlý dárek nebo doplněk do herničky, když potřebuješ děti zabavit hned.',
    tip: 'Zkontroluj na obalu konkrétní variantu vozidel v balení, ať sedí na zájmy dítěte.',
    visualTheme: {
      bgFrom: '#003366',
      bgTo: '#2563EB',
      accent: '#F9A8D4',
      emoji: '🚚',
      tag: '249,90 Kč • OD 3 LET'
    }
  },
  {
    id: 'fabulosa-cleaner-73',
    badge: 'ÚKLID & VŮNĚ • 73,50 Kč',
    category: 'Praní & Úklid',
    name: 'Prací prostředek nebo aviváž Fabulosa Zralá',
    price: '73,50 Kč',
    actionUrl: 'https://www.action.com/cs-cz/p/3222504/praci-prostredek-fabulosa-zrala/',
    recommended: true,
    shortVerdict: 'Oblíbená značka na provonění a praní prádla za dostupnou cenu.',
    howItWorks:
      'Dávkuje se podle doporučení na obalu do pračky (případně dle varianty pro praní či aviváž), aby prádlo zůstalo čisté a svěže provoněné.',
    qualityVerdict:
      'Výrazná dlouhotrvající parfemace za zlomek ceny drogerie. Na běžně znečištěné prádlo funguje spolehlivě.',
    cartExtras: 'Ubrousky proti zabarvení prádla (Color Catcher z regálu praní).',
    keyFeatures: [
      'Výrazný parfemační profil typický pro řadu Fabulosa',
      'Snadné dávkování podle míry znečištění a tvrdosti vody',
      'Ověřená cena 73,50 Kč v nabídce Action CZ'
    ],
    faqAnswer:
      'U výraznějších vůní platí, že méně je někdy více – začni menší dávkou a uprav podle zvyku.',
    tip: 'Vždy si ověř na lahvi, zda bereš prací prostředek nebo aviváž pro danou várku prádla.',
    visualTheme: {
      bgFrom: '#004B93',
      bgTo: '#0EA5E9',
      accent: '#FDE047',
      emoji: '🫧',
      tag: '73,50 Kč • FABULOSA'
    }
  },
  {
    id: 'notebook-a5-39',
    badge: 'ŠKOLA & POZNÁMKY • 39,90 Kč',
    category: 'Kancelář & Psací potřeby',
    name: 'Poznámkový blok s flitry A5 (96 listů)',
    price: '39,90 Kč',
    actionUrl: 'https://www.action.com/cs-cz/p/3220570/poznamkovy-blok-s-flitry-a5/',
    recommended: true,
    shortVerdict: 'Hravý formát A5 s flitrovými deskami a záložkou za 39,90 Kč.',
    howItWorks:
      'Klasický zápisník formátu A5 s 96 listy a praktickou záložkou pro rychlé nalistování poznámek, nápadů nebo školních zápisků.',
    qualityVerdict:
      'Pevná vazba i flitry drží překvapivě dobře, papír se nepropíjí běžnou propiskou.',
    cartExtras: 'Sada barevných gelových per nebo zvýrazňovačů z papírnictví.',
    keyFeatures: [
      'Kompaktní formát A5 se vejde do batohu i větší kabelky',
      '96 listů a vestavěná záložka pro lepší přehled',
      'Ověřená cena 39,90 Kč v katalogu Action CZ'
    ],
    faqAnswer:
      'Skvěle funguje jako deník, sešit na nápady nebo drobný dárek pro děti a milovníky zápisníků.',
    tip: 'Pokud používáš gelová pera, nech inkoust vteřinu zaschnout, ať se nerozmázne.',
    visualTheme: {
      bgFrom: '#1D4ED8',
      bgTo: '#004B93',
      accent: '#F472B6',
      emoji: '📓',
      tag: '39,90 Kč • FORMÁT A5'
    }
  },
  {
    id: 'earrings-9pairs-49',
    badge: 'DOPLNĚK • 49,90 Kč',
    category: 'Šperky & Móda',
    name: 'Náušnice (9 párů, různé varianty)',
    price: '49,90 Kč',
    actionUrl: 'https://www.action.com/cs-cz/p/3223247/sperky/',
    recommended: true,
    shortVerdict: 'Celá sada 9 párů náušnic pro střídání outfitů za 49,90 Kč.',
    howItWorks:
      'Balení obsahuje několik párů náušnic v jednom setu, takže snadno sladíš šperk s denním nebo večerním outfitem.',
    qualityVerdict:
      'Lehká bižuterie na příležitostné nošení – vyplatí se díky nízké ceně za 9 párů, není určena do vody.',
    cartExtras: 'Malý cestovní organizér na šperky z oddělení doplňků.',
    keyFeatures: [
      '9 párů v jednom balení – nízká cena za jeden pár',
      'Různé barevné a stylové varianty v sortimentu',
      'Ověřená cena 49,90 Kč v katalogu Action CZ'
    ],
    faqAnswer:
      'Hodí se na občasné nošení, experimentování se stylem nebo jako levný doplněk do balíčku.',
    tip: 'Po nošení bižuterii otři suchým hadříkem a uchovávej ji v suchu mimo koupelnu.',
    visualTheme: {
      bgFrom: '#002E63',
      bgTo: '#3B82F6',
      accent: '#FBCFE8',
      emoji: '✨',
      tag: '49,90 Kč • 9 PÁRŮ'
    }
  },
  {
    id: 'notebook-96-44',
    badge: 'ZÁPISNÍK • 44,90 Kč',
    category: 'Kancelář & Psací potřeby',
    name: 'Poznámkový blok (96 listů)',
    price: '44,90 Kč',
    actionUrl: 'https://www.action.com/cs-cz/p/3215629/poznamkovy-blok/',
    recommended: true,
    shortVerdict: 'Praktický blok s pevnými deskami a záložkou na každodenní poznámky.',
    howItWorks:
      'Poskytuje 96 listů pro nákupní seznamy, pracovní poznámky, studium nebo plánování; pevné desky chrání stránky při přenášení.',
    qualityVerdict:
      'Kvalitní tvrdé desky a gumička/záložka působí mnohem dráž, než kolik stojí.',
    cartExtras: 'Sada kuličkových per nebo samolepicích záložek.',
    keyFeatures: [
      'Pevné desky drží tvar i v plné tašce',
      'Praktická záložka usnadní orientaci v zápiscích',
      'Ověřená cena 44,90 Kč v katalogu Action CZ'
    ],
    faqAnswer:
      'Spolehlivý obyčejný blok na stůl i do tašky, když nechceš plýtvat drahým diářem.',
    tip: 'Rozděl si ho na začátku na dvě části – například na rychlé poznámky a dlouhodobé úkoly.',
    visualTheme: {
      bgFrom: '#003A75',
      bgTo: '#005EB8',
      accent: '#FDE047',
      emoji: '📝',
      tag: '44,90 Kč • 96 LISTŮ'
    }
  },
  {
    id: 'furniture-movers-299',
    badge: 'DOMÁCNOST • 299,00 Kč',
    category: 'Nářadí & Stěhování',
    name: 'Sada na stěhování nábytku',
    price: '299,00 Kč',
    actionUrl: 'https://www.action.com/cs-cz/p/3221551/sada-na-stehovani-nabytku/',
    recommended: true,
    shortVerdict: 'Šikovný pomocník pro posunutí těžších skříní, pračky nebo komody bez dření podlahy.',
    howItWorks:
      'Pomocí páky mírně nadzvedneš hranu nábytku, podložíš ji pojezdovými podložkami a těžký kus přesuneš plynuleji po hladké podlaze.',
    qualityVerdict:
      'Na rovných tvrdých podlahách ušetří záda i podlahu; kolečka zvládnou běžný bytový nábytek.',
    cartExtras: 'Pracovní rukavice nebo plstěné kluzáky pod nohy nábytku.',
    keyFeatures: [
      'Usnadňuje manipulaci s těžším nábytkem nebo spotřebiči v bytě',
      'Chrání podlahu před poškrábáním při přesouvání',
      'Ověřená cena 299,00 Kč v katalogu Action CZ'
    ],
    faqAnswer:
      'Nejlépe funguje na rovných a tvrdých podlahách (plovoučka, dlažba, vinyl), ne na vysokém koberci.',
    tip: 'Při zvedání těžších skříní si vždy přizvi druhou osobu pro větší stabilitu.',
    visualTheme: {
      bgFrom: '#0F172A',
      bgTo: '#004B93',
      accent: '#38BDF8',
      emoji: '📦',
      tag: '299,00 Kč • STĚHOVÁNÍ'
    }
  }
];

// ============================================================================
// POMOCNÉ FUNKCE PRO CENU, ODKAZY NA ACTION.COM/CS-CZ A ANDROID BALÍČEK
// ============================================================================
function buildActionSearchUrl(queryText) {
  const clean = encodeURIComponent(String(queryText || 'Action').trim());
  return `https://www.action.com/cs-cz/search/?q=${clean}`;
}

function estimateActionPrice(name, category) {
  const text = `${name} ${category}`.toLowerCase();
  if (
    text.includes('spotřebič') ||
    text.includes('konvice') ||
    text.includes('mixér') ||
    text.includes('přikrývka') ||
    text.includes('skříňka') ||
    text.includes('taburet') ||
    text.includes('kamera') ||
    text.includes('tiskárn') ||
    text.includes('leštičk')
  ) {
    return 'Orientačně 249,90 – 1 229,00 Kč (dle konkrétní položky v Action CZ)';
  }
  if (
    text.includes('hra') ||
    text.includes('sada') ||
    text.includes('nářadí') ||
    text.includes('batoh') ||
    text.includes('lamp') ||
    text.includes('projektor') ||
    text.includes('panel')
  ) {
    return 'Orientačně 99,90 – 299,00 Kč (dle varianty v Action CZ)';
  }
  if (
    text.includes('parfém') ||
    text.includes('šampon') ||
    text.includes('krém') ||
    text.includes('balzám') ||
    text.includes('blok') ||
    text.includes('čistič') ||
    text.includes('praní') ||
    text.includes('žárovk') ||
    text.includes('fóli')
  ) {
    return 'Orientačně 39,90 – 99,90 Kč (dle balení v Action CZ)';
  }
  return 'Orientačně 39,90 – 149,90 Kč (dle cenovky v prodejně Action CZ)';
}

// ============================================================================
// KOMPONENTA: VIZUÁL VÝROBKU (VYFOCENÁ FOTKA / KATALOGOVÝ VIZUÁL / AUTO NÁHLED)
// ============================================================================
const ProductVisualCard = ({ product, uploadedPhotoUrl, compact = false }) => {
  const theme = product.visualTheme || {
    bgFrom: '#003A75',
    bgTo: '#0066B3',
    accent: '#FDE047',
    emoji: '🛍️',
    tag: 'ACTION CZ'
  };

  if (uploadedPhotoUrl) {
    return (
      <div
        className={`relative rounded-2xl overflow-hidden border border-sky-200 bg-slate-900 ${
          compact ? 'h-32' : 'h-48 sm:h-56'
        }`}
      >
        <img
          src={uploadedPhotoUrl}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-[#002E63]/90 text-white text-[10px] font-black uppercase tracking-wider shadow">
          📸 Tvoje fotka z regálu
        </span>
      </div>
    );
  }

  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${theme.bgFrom} 0%, ${theme.bgTo} 100%)`
      }}
      className={`relative rounded-2xl overflow-hidden border border-sky-300/40 text-white flex flex-col justify-between p-3.5 ${
        compact ? 'h-32' : 'h-48 sm:h-56'
      }`}
    >
      <div className="flex items-center justify-between gap-2 z-10">
        <span className="px-2.5 py-1 rounded-lg bg-white/15 backdrop-blur-sm text-[10px] font-black uppercase tracking-wider text-white border border-white/20">
          {theme.tag}
        </span>
        <span
          style={{ color: theme.accent }}
          className="text-[11px] font-black uppercase tracking-wider"
        >
          ACTIONTOOL 5
        </span>
      </div>

      <div className="flex items-center gap-3 z-10 my-auto">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-2xl sm:text-3xl shrink-0 shadow-inner">
          {theme.emoji}
        </div>
        <div className="min-w-0">
          <p className="font-black text-sm sm:text-base leading-snug line-clamp-2 text-white">
            {product.name}
          </p>
          <p className="text-[11px] text-sky-100/90 font-semibold truncate mt-0.5">
            {product.category} • {product.price}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-bold text-sky-100/80 z-10">
        <span>Přímý odkaz na action.com/cs-cz</span>
        <span>by Suzie</span>
      </div>
    </div>
  );
};

function buildGeneratedVisualTheme(name, category) {
  const lower = `${name} ${category}`.toLowerCase();
  if (lower.includes('svít') || lower.includes('lamp') || lower.includes('led') || lower.includes('projektor')) {
    return { bgFrom: '#002E63', bgTo: '#1D4ED8', accent: '#FDE047', emoji: '💡', tag: 'SVĚTELNÝ ÚLOVEK' };
  }
  if (lower.includes('čistič') || lower.includes('úklid') || lower.includes('praní') || lower.includes('troub') || lower.includes('sod')) {
    return { bgFrom: '#003A75', bgTo: '#0284C7', accent: '#A7F3D0', emoji: '✨', tag: 'DOMÁCNOST & ÚKLID' };
  }
  if (lower.includes('krém') || lower.includes('pleť') || lower.includes('vlasy') || lower.includes('parfém') || lower.includes('kosmetik')) {
    return { bgFrom: '#004B93', bgTo: '#2563EB', accent: '#F9A8D4', emoji: '✨', tag: 'KRÁSA & PÉČE' };
  }
  if (lower.includes('hra') || lower.includes('děti') || lower.includes('fix') || lower.includes('malov') || lower.includes('kuchyň')) {
    return { bgFrom: '#003366', bgTo: '#0EA5E9', accent: '#FDE047', emoji: '🎨', tag: 'ZÁBAVA & TVOŘENÍ' };
  }
  return { bgFrom: '#003A75', bgTo: '#0066B3', accent: '#FDE047', emoji: '🛍️', tag: 'AUTO NÁHLED • ACTION' };
}

// ============================================================================
// HLAVNÍ APLIKACE: ACTIONTOOL 5 by Suzie (v1.0)
// ============================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState('lookup'); // 'lookup' | 'top-picks' | 'creator'
  const [lookupMode, setLookupMode] = useState('product'); // 'product' | 'solution'
  const [queryText, setQueryText] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(ACTION_PRODUCTS_DB[0]);
  const [customResult, setCustomResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState(null);
  const [favorites, setFavorites] = useState(['camo-backpack-99', 'desk-pouf-449']);
  const [jokeIndex, setJokeIndex] = useState(0);
  const [toastMsg, setToastMsg] = useState(null);
  const [showApkModal, setShowApkModal] = useState(false);

  const fileInputRef = useRef(null);

  const actionJokes = useMemo(
    () => [
      'Jdeš do Actionu pro dvě tužkové baterie za třicet kaček a vracíš se s nákupem za tisícovku a plným pytlem blbostí, o kterých jsi netušil, že je potřebuješ.',
      'V Actionu to jede jako na dostizích: startuješ u regálu s bateriemi a cílovou rovinku protínáš s košíkem za litr a dvanácti nezbytnými kravinami.',
      'Plán byl jasný: koupit jen jednu drobnost a vypadnout. Realita: nákup za tisícovku, svítící kravinky a otázka, kam to doma vlastně postavím.',
      'Do Actionu se nechodí na pět minut. Tam se jde pro jednu blbost a odchází s plným vozíkem a účtenkou, u které si říkáš, jak se to stalo.'
    ],
    []
  );

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(null), 3000);
    return () => clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    return () => {
      if (photoPreviewUrl && photoPreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

  const triggerToast = (msg) => setToastMsg(msg);

  const handleDownloadApkBuildKit = () => {
    const content = [
      'ACTIONTOOL 5 by Suzie (v1.0) — SESTAVENÍ ANDROID .APK BALÍČKU',
      'Autorka aplikace: Suzie Čechlovská',
      '====================================================================',
      '1. Připrav webový build z React projektu:',
      '   npm install',
      '   npm run build',
      '',
      '2. Přidej Android obal přes Capacitor:',
      '   npm install @capacitor/core @capacitor/cli @capacitor/android',
      '   npx cap init "ACTIONTOOL 5 by Suzie" "cz.suziecechlovska.actiontool5"',
      '   npx cap add android',
      '   npx cap sync android',
      '',
      '3. Sestav .apk v Android Studio nebo příkazem:',
      '   cd android && ./gradlew assembleDebug',
      '   Výsledný APK soubor najdeš v:',
      '   android/app/build/outputs/apk/debug/app-debug.apk'
    ].join('\n');

    try {
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ACTIONTOOL5-by-Suzie-APK-navod.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      triggerToast('Stažen podklad pro sestavení
