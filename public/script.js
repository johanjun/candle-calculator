// Candle Calculator: math + i18n + page wiring. No framework, no build step.
const LANGS = ['en', 'de', 'fr', 'ja'];
const G_PER_OZ = 28.349523125;
const ML_PER_FLOZ = 29.5735295625;
// ponytail: one density for every wax (the figure suppliers publish); add a per-wax table if users ask for it
const WAX_G_PER_ML = 0.86;
// grams of candle (wax + oil) per unit of fill
const GRAMS_PER_UNIT = { g: 1, oz: G_PER_OZ, ml: WAX_G_PER_ML, floz: ML_PER_FLOZ * WAX_G_PER_ML };

function calc({ count, fill, unit, load, method }) {
    const total = fill * GRAMS_PER_UNIT[unit];
    const r = load / 100;
    // 'wax': oil = wax × r (supplier convention). 'total': oil = total × r.
    const wax = method === 'total' ? total * (1 - r) : total / (1 + r);
    const fo = total - wax;
    return { wax: wax * count, fo: fo * count, total: total * count, each: { wax, fo, total } };
}

const T = {
    en: {
        siteName: 'Candle Calculator',
        title: 'Candle Wax & Fragrance Oil Calculator | Free, no sign-up',
        metaDesc: 'Work out how much wax and fragrance oil to weigh for any number of candles. Enter your jar size and fragrance load, get grams and ounces.',
        privacyTitle: 'Privacy policy | Candle Calculator',
        termsTitle: 'Terms of use | Candle Calculator',
        langLabel: 'Language',
        h1: 'Wax and fragrance oil calculator',
        lede: "Enter your jar size and fragrance load. You'll get the grams and ounces to put on the scale.",
        labelCount: 'Number of candles',
        labelFill: 'Fill per candle',
        unitFloz: 'fl oz (jar volume)',
        unitMl: 'ml (jar volume)',
        unitOz: 'oz (weight)',
        unitG: 'g (weight)',
        hintFill: "Measure up to where you'll pour, not to the brim. Volume converts at 0.86 g of wax per ml.",
        labelLoad: 'Fragrance load',
        hintLoad: "Most waxes hold 6–10%. Check your wax's maximum before going higher.",
        legendMethod: 'Fragrance load is a percentage of',
        methodWax: 'wax weight (most suppliers)',
        methodTotal: 'total weight',
        resultsTitle: 'What to weigh',
        resWax: 'Wax',
        resFo: 'Fragrance oil',
        perCandle: 'Per candle: {wax} wax and {fo} fragrance oil, {total} in total.',
        invalid: 'Enter at least 1 candle, a fill above 0 and a fragrance load from 0 to 15%.',
        copyLink: 'Copy link',
        copied: 'Link copied',
        print: 'Print',
        howTitle: "How it's calculated",
        how1: 'Volume is turned into wax weight at 0.86 g per ml, the figure most suppliers use for soy and paraffin.',
        how2: 'With load as a % of wax weight: wax = fill ÷ (1 + load), fragrance oil = wax × load.',
        how3: 'With load as a % of total weight: fragrance oil = fill × load, wax = fill − fragrance oil.',
        how4: "Weigh fragrance oil on a scale. Oils vary in density, so a measuring cup won't give you the right amount.",
        faqTitle: 'Questions',
        q1: 'How much fragrance oil goes in an 8 oz candle?',
        a1: "An 8 fl oz jar holds about 203 g of wax. At an 8% load measured against wax weight, that's about 15 g (0.53 oz) of fragrance oil and 188 g (6.65 oz) of wax.",
        q2: 'What fragrance load should I use?',
        a2: "Start at 6–8% for most soy and paraffin blends. Many waxes accept up to 10 or 12%, but past your wax's limit the oil seeps out onto the surface, which makers call sweating. Your supplier lists the maximum on the product page.",
        q3: 'Is the load a percentage of the wax or of the whole candle?',
        a3: 'Most suppliers mean the wax weight: an 8% load is 8 g of oil per 100 g of wax. Some makers calculate against the total weight instead, which gives slightly more oil. Pick the convention your recipe or supplier uses.',
        q4: 'Why does my jar hold less wax than its fl oz size?',
        a4: "Fl oz measures volume, and wax is lighter than water. One fluid ounce of melted wax weighs about 0.9 oz, so an 8 fl oz jar takes roughly 7.2 oz of wax. Jars are also sold by brim capacity, and you'll pour below the rim.",
        footerHome: 'Calculator',
        footerArticles: "Articles",
        footerPrivacy: 'Privacy',
        footerTerms: 'Terms',
        footerFeedback: 'Send feedback',
        whyTitle: "Why weigh instead of measure",
        why1: "Fragrance oils do not share a density. Depending on the blend they weigh roughly 0.9 to 1.05 g per ml, so a tablespoon of one oil can hold up to 15% more fragrance than a tablespoon of another. Measure by volume and two batches made from the same recipe will throw differently, and you will never know why. A kitchen scale that reads to 0.1 g costs less than a bottle of fragrance oil. Put the pouring pitcher on it, zero it, and add oil until the grams match the number the calculator gives.",
        why2: "The size printed on a jar is its brim capacity in fluid ounces, and you never pour to the brim. To find what a jar really holds, set it empty on the scale and zero it, fill it with water to the line where you intend to pour, and read the grams. Water weighs 1 g per ml, so that number is the jar's usable volume in ml. Multiply it by 0.86 to get the grams of wax it takes. An 8 oz jar filled to a normal pour line usually comes out near 200 ml, or about 172 g of wax, not the 203 g the label implies.",
        why3: "Plan a batch on paper before melting anything. Work out one candle, multiply by the number of jars, then add 5 to 10% because wax clings to the pitcher and the stir stick and the last jar always comes up short. For 6 candles at 172 g of wax each, melt about 1,100 g rather than 1,032 g. Write down the wax, the fragrance and its load, the wick size and the temperatures you added fragrance and poured at. A candle that burns well is only useful if you can make it again a month later, and memory does not hold pour temperatures.",
        startTitle: "Starting points by wax",
        start1: "Soy container wax: 6 to 10% load. Add fragrance around 185°F (85°C), stir for 2 minutes, and pour at the temperature your wax sheet gives. Cure 1 to 2 weeks before the first test burn.",
        start2: "Paraffin: 6 to 10% load as well, but it binds fragrance faster. Most paraffin blends are ready to test after 3 to 5 days, and they give a stronger hot throw at the same load.",
        start3: "Coconut-soy blends: 8 to 12% load. The wax is soft and softens further in a warm car, so wick-test it on its own instead of copying a soy recipe. Its cold throw is the best of the common waxes.",
        start4: "Beeswax: 0 to 6% load, and many makers leave it unscented. Its own honey note competes with added fragrance, and it burns hotter and slower than soy, so a soy wick chart does not carry over.",
        footerNote: "Results are estimates. Follow your wax and fragrance supplier's safety guidance."
    },
    de: {
        siteName: 'Kerzenrechner',
        title: 'Kerzenrechner für Wachs und Duftöl | Kostenlos, ohne Anmeldung',
        metaDesc: 'Berechne, wie viel Wachs und Duftöl du für deine Kerzen abwiegen musst. Gefäßgröße und Duftanteil eingeben, Gramm und Unzen erhalten.',
        privacyTitle: 'Datenschutzerklärung | Kerzenrechner',
        termsTitle: 'Nutzungsbedingungen | Kerzenrechner',
        langLabel: 'Sprache',
        h1: 'Wachs- und Duftölrechner',
        lede: 'Gib Gefäßgröße und Duftanteil ein. Du bekommst die Gramm und Unzen, die auf die Waage müssen.',
        labelCount: 'Anzahl Kerzen',
        labelFill: 'Füllmenge pro Kerze',
        unitFloz: 'fl oz (Gefäßvolumen)',
        unitMl: 'ml (Gefäßvolumen)',
        unitOz: 'oz (Gewicht)',
        unitG: 'g (Gewicht)',
        hintFill: 'Miss bis zur Füllhöhe, nicht bis zum Rand. Volumen wird mit 0,86 g Wachs pro ml umgerechnet.',
        labelLoad: 'Duftanteil',
        hintLoad: 'Die meisten Wachse vertragen 6–10 %. Prüfe vor höheren Werten das Maximum deines Wachses.',
        legendMethod: 'Der Duftanteil bezieht sich auf',
        methodWax: 'das Wachsgewicht (bei den meisten Händlern)',
        methodTotal: 'das Gesamtgewicht',
        resultsTitle: 'Das kommt auf die Waage',
        resWax: 'Wachs',
        resFo: 'Duftöl',
        perCandle: 'Pro Kerze: {wax} Wachs und {fo} Duftöl, insgesamt {total}.',
        invalid: 'Gib mindestens 1 Kerze, eine Füllmenge über 0 und einen Duftanteil von 0 bis 15 % ein.',
        copyLink: 'Link kopieren',
        copied: 'Link kopiert',
        print: 'Drucken',
        howTitle: 'So wird gerechnet',
        how1: 'Volumen wird mit 0,86 g pro ml in Wachsgewicht umgerechnet. Mit diesem Wert rechnen die meisten Händler für Soja- und Paraffinwachs.',
        how2: 'Duftanteil bezogen auf das Wachsgewicht: Wachs = Füllmenge ÷ (1 + Duftanteil), Duftöl = Wachs × Duftanteil.',
        how3: 'Duftanteil bezogen auf das Gesamtgewicht: Duftöl = Füllmenge × Duftanteil, Wachs = Füllmenge − Duftöl.',
        how4: 'Wiege Duftöl immer ab. Öle haben unterschiedliche Dichten, ein Messbecher trifft die Menge daher nicht genau.',
        faqTitle: 'Häufige Fragen',
        q1: 'Wie viel Duftöl kommt in eine Kerze mit 200 ml?',
        a1: 'Ein Glas mit 200 ml Füllmenge fasst etwa 172 g Wachs. Bei 8 % Duftanteil bezogen auf das Wachs sind das rund 13 g Duftöl und 159 g Wachs.',
        q2: 'Welchen Duftanteil sollte ich nehmen?',
        a2: 'Starte bei 6–8 % für die meisten Soja- und Paraffinmischungen. Viele Wachse vertragen bis 10 oder 12 %. Über dem Limit deines Wachses tritt Öl an der Oberfläche aus. Das Maximum steht beim Händler auf der Produktseite.',
        q3: 'Bezieht sich der Duftanteil auf das Wachs oder auf die ganze Kerze?',
        a3: 'Die meisten Händler meinen das Wachsgewicht: 8 % sind 8 g Öl pro 100 g Wachs. Manche rechnen mit dem Gesamtgewicht, das ergibt etwas mehr Öl. Wähle die Methode, die dein Rezept oder Händler verwendet.',
        q4: 'Warum passt weniger Wachs in Gramm ins Glas, als die ml-Angabe vermuten lässt?',
        a4: 'ml misst das Volumen, und Wachs ist leichter als Wasser. Ein Milliliter geschmolzenes Wachs wiegt etwa 0,86 g, ein 200-ml-Glas nimmt also rund 172 g Wachs auf. Gläser werden außerdem mit Randvolumen verkauft, gegossen wird darunter.',
        footerHome: 'Rechner',
        footerArticles: "Ratgeber",
        footerPrivacy: 'Datenschutz',
        footerTerms: 'Nutzungsbedingungen',
        footerFeedback: 'Feedback senden',
        whyTitle: "Warum wiegen statt abmessen",
        why1: "Duftöle haben keine einheitliche Dichte. Je nach Mischung wiegen sie etwa 0,9 bis 1,05 g pro ml, ein Esslöffel des einen Öls kann also bis zu 15 % mehr Duft enthalten als ein Esslöffel des anderen. Wer nach Volumen abmisst, bekommt aus demselben Rezept zwei Chargen, die unterschiedlich duften, und findet nie heraus, warum. Eine Küchenwaage mit 0,1-g-Anzeige kostet weniger als eine Flasche Duftöl. Gießkanne daraufstellen, auf null setzen und Öl zugeben, bis die Gramm dem Wert aus dem Rechner entsprechen.",
        why2: "Die auf dem Glas angegebene Größe ist das Randvolumen, und bis zum Rand gießt niemand. Um das tatsächliche Fassungsvermögen zu finden, stellst du das leere Glas auf die Waage, setzt sie auf null, füllst Wasser bis zur geplanten Gießhöhe ein und liest die Gramm ab. Wasser wiegt 1 g pro ml, die Zahl ist also das nutzbare Volumen in ml. Multipliziere sie mit 0,86 und du hast die Gramm Wachs, die hineinpassen. Ein Glas mit 8 oz Randvolumen kommt bei normaler Gießhöhe meist auf rund 200 ml, also etwa 172 g Wachs statt der 203 g, die das Etikett nahelegt.",
        why3: "Plane eine Charge auf Papier, bevor etwas schmilzt. Rechne eine Kerze aus, multipliziere mit der Anzahl der Gläser und gib dann 5 bis 10 % dazu, weil Wachs an Gießkanne und Rührstab hängen bleibt und das letzte Glas sonst immer zu knapp wird. Für 6 Kerzen mit je 172 g Wachs schmilzt du also rund 1.100 g statt 1.032 g. Notiere Wachs, Duft und Duftanteil, Dochtgröße sowie die Temperaturen beim Zugeben des Dufts und beim Gießen. Eine Kerze, die gut brennt, nützt nur, wenn du sie einen Monat später wieder so hinbekommst, und Gießtemperaturen merkt sich niemand.",
        startTitle: "Startwerte nach Wachs",
        start1: "Soja-Containerwachs: 6 bis 10 % Duftanteil. Duft bei etwa 85 °C (185 °F) zugeben, 2 Minuten rühren und bei der Temperatur gießen, die das Datenblatt deines Wachses nennt. Vor dem ersten Testbrand 1 bis 2 Wochen aushärten lassen.",
        start2: "Paraffin: ebenfalls 6 bis 10 %, bindet den Duft aber schneller. Die meisten Paraffinmischungen sind nach 3 bis 5 Tagen testbereit und geben beim gleichen Duftanteil einen stärkeren Duft beim Brennen ab.",
        start3: "Kokos-Soja-Mischungen: 8 bis 12 % Duftanteil. Das Wachs ist weich und wird im warmen Auto noch weicher, teste den Docht also eigens statt ein Sojarezept zu kopieren. Der Kaltduft ist der beste unter den gängigen Wachsen.",
        start4: "Bienenwachs: 0 bis 6 % Duftanteil, viele lassen es ganz unparfümiert. Die eigene Honignote konkurriert mit zugesetztem Duft, und es brennt heißer und langsamer als Soja, eine Soja-Dochttabelle lässt sich also nicht übertragen.",
        footerNote: 'Alle Werte sind Richtwerte. Beachte die Sicherheitshinweise deiner Wachs- und Duftöllieferanten.'
    },
    fr: {
        siteName: 'Calculateur de bougies',
        title: "Calculateur de cire et d'huile parfumée pour bougies | Gratuit, sans inscription",
        metaDesc: 'Calculez la quantité de cire et de parfum à peser pour vos bougies. Indiquez le contenant et le taux de parfum, obtenez les grammes et les onces.',
        privacyTitle: 'Politique de confidentialité | Calculateur de bougies',
        termsTitle: "Conditions d'utilisation | Calculateur de bougies",
        langLabel: 'Langue',
        h1: 'Calculateur de cire et de parfum',
        lede: 'Indiquez la taille du contenant et le taux de parfum. Vous obtenez les grammes et les onces à peser.',
        labelCount: 'Nombre de bougies',
        labelFill: 'Remplissage par bougie',
        unitFloz: 'fl oz (volume du contenant)',
        unitMl: 'ml (volume du contenant)',
        unitOz: 'oz (poids)',
        unitG: 'g (poids)',
        hintFill: "Mesurez jusqu'au niveau de coulage, pas jusqu'au bord. Le volume est converti à 0,86 g de cire par ml.",
        labelLoad: 'Taux de parfum',
        hintLoad: "La plupart des cires acceptent 6 à 10 %. Vérifiez le maximum de votre cire avant d'aller au-delà.",
        legendMethod: 'Le taux de parfum est calculé sur',
        methodWax: 'le poids de cire (la plupart des fournisseurs)',
        methodTotal: 'le poids total',
        resultsTitle: 'À peser',
        resWax: 'Cire',
        resFo: 'Parfum',
        perCandle: 'Par bougie : {wax} de cire et {fo} de parfum, {total} au total.',
        invalid: 'Indiquez au moins 1 bougie, un remplissage supérieur à 0 et un taux de parfum de 0 à 15 %.',
        copyLink: 'Copier le lien',
        copied: 'Lien copié',
        print: 'Imprimer',
        howTitle: 'Méthode de calcul',
        how1: 'Le volume est converti en poids de cire à 0,86 g par ml, la valeur utilisée par la plupart des fournisseurs pour la cire de soja et la paraffine.',
        how2: 'Taux sur le poids de cire : cire = remplissage ÷ (1 + taux), parfum = cire × taux.',
        how3: 'Taux sur le poids total : parfum = remplissage × taux, cire = remplissage − parfum.',
        how4: "Pesez toujours le parfum. Les huiles n'ont pas toutes la même densité, un verre doseur ne donne donc pas la bonne quantité.",
        faqTitle: 'Questions fréquentes',
        q1: 'Combien de parfum pour une bougie de 200 ml ?',
        a1: 'Un contenant rempli à 200 ml accueille environ 172 g de cire. Avec un taux de 8 % calculé sur la cire, il faut environ 13 g de parfum et 159 g de cire.',
        q2: 'Quel taux de parfum choisir ?',
        a2: "Commencez à 6–8 % pour la plupart des cires de soja et de paraffine. Beaucoup de cires acceptent jusqu'à 10 ou 12 %. Au-delà de la limite de votre cire, l'huile remonte en surface et la bougie « transpire ». Le fournisseur indique le maximum sur la fiche produit.",
        q3: 'Le taux se calcule-t-il sur la cire ou sur la bougie entière ?',
        a3: "La plupart des fournisseurs parlent du poids de cire : 8 % correspond à 8 g d'huile pour 100 g de cire. Certains calculent sur le poids total, ce qui donne un peu plus d'huile. Choisissez la méthode de votre recette ou de votre fournisseur.",
        q4: 'Pourquoi mon contenant prend-il moins de grammes de cire que de ml ?',
        a4: "Les ml mesurent un volume, et la cire est plus légère que l'eau. Un millilitre de cire fondue pèse environ 0,86 g, un contenant de 200 ml prend donc environ 172 g de cire. Les contenants sont aussi vendus avec leur volume à ras bord, et l'on coule en dessous.",
        footerHome: 'Calculateur',
        footerArticles: "Guides",
        footerPrivacy: 'Confidentialité',
        footerTerms: "Conditions d'utilisation",
        footerFeedback: 'Donner votre avis',
        whyTitle: "Pourquoi peser plutôt que mesurer",
        why1: "Les huiles parfumées n'ont pas toutes la même densité. Selon le mélange, elles pèsent environ 0,9 à 1,05 g par ml, si bien qu'une cuillère à soupe d'une huile peut contenir jusqu'à 15 % de parfum de plus qu'une cuillère de l'autre. Mesurez au volume et deux lots faits avec la même recette ne sentiront pas pareil, sans que vous sachiez jamais pourquoi. Une balance de cuisine au 0,1 g coûte moins cher qu'un flacon de parfum. Posez le pichet de coulage dessus, faites la tare et ajoutez l'huile jusqu'à ce que les grammes correspondent au chiffre du calculateur.",
        why2: "La taille imprimée sur un contenant est sa capacité à ras bord en onces liquides, et personne ne coule à ras bord. Pour connaître la contenance réelle, posez le contenant vide sur la balance, faites la tare, remplissez d'eau jusqu'au niveau de coulage prévu et lisez les grammes. L'eau pèse 1 g par ml, ce chiffre est donc le volume utile en ml. Multipliez-le par 0,86 pour obtenir les grammes de cire nécessaires. Un contenant de 8 oz rempli à un niveau de coulage normal arrive en général vers 200 ml, soit environ 172 g de cire, et non les 203 g que l'étiquette laisse supposer.",
        why3: "Préparez un lot sur papier avant de faire fondre quoi que ce soit. Calculez une bougie, multipliez par le nombre de contenants, puis ajoutez 5 à 10 % parce que la cire reste collée au pichet et à la spatule et que le dernier contenant manque toujours de cire. Pour 6 bougies à 172 g de cire chacune, faites fondre environ 1 100 g plutôt que 1 032 g. Notez la cire, le parfum et son taux, la taille de mèche et les températures d'ajout du parfum et de coulage. Une bougie qui brûle bien ne sert à rien si vous ne pouvez pas la refaire un mois plus tard, et personne ne retient les températures de coulage de mémoire.",
        startTitle: "Points de départ selon la cire",
        start1: "Cire de soja pour contenant : 6 à 10 % de parfum. Ajoutez le parfum vers 85 °C (185 °F), remuez 2 minutes et coulez à la température indiquée sur la fiche de votre cire. Laissez durcir 1 à 2 semaines avant le premier test de combustion.",
        start2: "Paraffine : 6 à 10 % également, mais elle fixe le parfum plus vite. La plupart des mélanges paraffine se testent après 3 à 5 jours et donnent, au même taux, un parfum plus fort à la combustion.",
        start3: "Mélanges coco-soja : 8 à 12 % de parfum. La cire est molle et ramollit encore dans une voiture chaude, testez donc la mèche séparément au lieu de copier une recette soja. Son parfum à froid est le meilleur des cires courantes.",
        start4: "Cire d'abeille : 0 à 6 % de parfum, et beaucoup la laissent non parfumée. Sa propre note de miel rivalise avec le parfum ajouté, et elle brûle plus chaud et plus lentement que le soja, un tableau de mèches soja ne s'applique donc pas.",
        footerNote: 'Les résultats sont indicatifs. Suivez les consignes de sécurité de vos fournisseurs de cire et de parfum.'
    },
    ja: {
        siteName: 'キャンドル計算機',
        title: 'キャンドルのワックス・香料計算機｜無料・登録不要',
        metaDesc: '作るキャンドルの数に必要なワックスとフレグランスオイルの量を計算します。容器のサイズと香料の割合を入れるだけで、グラムとオンスで表示します。',
        privacyTitle: 'プライバシーポリシー｜キャンドル計算機',
        termsTitle: '利用規約｜キャンドル計算機',
        langLabel: '言語',
        h1: 'ワックスと香料の計算機',
        lede: '容器のサイズと香料の割合を入力すると、はかりで量るグラム数とオンス数がわかります。',
        labelCount: 'キャンドルの数',
        labelFill: '1個あたりの充填量',
        unitFloz: 'fl oz（容器の容量）',
        unitMl: 'ml（容器の容量）',
        unitOz: 'oz（重さ）',
        unitG: 'g（重さ）',
        hintFill: '縁までではなく、実際に注ぐ高さまでの容量を入れてください。容量はワックス1 mlあたり0.86 gで換算します。',
        labelLoad: '香料の割合',
        hintLoad: '多くのワックスは6〜10%まで入ります。それ以上にする前に、ワックスの上限を確認してください。',
        legendMethod: '香料の割合の基準',
        methodWax: 'ワックスの重さ（多くの販売店の方式）',
        methodTotal: '全体の重さ',
        resultsTitle: '量る分量',
        resWax: 'ワックス',
        resFo: 'フレグランスオイル',
        perCandle: '1個あたり：ワックス{wax}、フレグランスオイル{fo}、合計{total}。',
        invalid: 'キャンドルの数は1以上、充填量は0より大きい値、香料の割合は0〜15%で入力してください。',
        copyLink: 'リンクをコピー',
        copied: 'コピーしました',
        print: '印刷',
        howTitle: '計算方法',
        how1: '容量は1 mlあたり0.86 gでワックスの重さに換算します。ソイワックスやパラフィンで多くの販売店が使う値です。',
        how2: 'ワックスの重さ基準：ワックス＝充填量÷(1＋割合)、フレグランスオイル＝ワックス×割合。',
        how3: '全体の重さ基準：フレグランスオイル＝充填量×割合、ワックス＝充填量−フレグランスオイル。',
        how4: 'フレグランスオイルは必ずはかりで量ってください。オイルによって密度が違うため、計量カップでは正確に量れません。',
        faqTitle: 'よくある質問',
        q1: '200 mlのキャンドルにはフレグランスオイルがどれくらい必要？',
        a1: '200 ml分を注ぐ容器には、ワックスが約172 g入ります。ワックス基準で8%なら、フレグランスオイル約13 gとワックス約159 gです。',
        q2: '香料の割合は何%がいい？',
        a2: '多くのソイ・パラフィン系ワックスは6〜8%から始めるのがおすすめです。10〜12%まで入るワックスも多いですが、上限を超えると表面にオイルがにじみ出ます。上限は販売店の商品ページに記載されています。',
        q3: '割合はワックスに対して？キャンドル全体に対して？',
        a3: '多くの販売店はワックスの重さを基準にしています。8%なら、ワックス100 gに対してオイル8 gです。全体の重さを基準にする作り手もいて、その場合はオイルが少し多くなります。レシピや販売店の方式に合わせて選んでください。',
        q4: '容器の容量（ml）よりワックスのグラム数が少ないのはなぜ？',
        a4: 'mlは体積で、ワックスは水より軽いためです。溶かしたワックス1 mlは約0.86 gなので、200 mlの容器に入るワックスは約172 gです。また容器の容量は縁まで満杯の値で、実際にはそれより下まで注ぎます。',
        footerHome: '計算機',
        footerArticles: "読みもの",
        footerPrivacy: 'プライバシーポリシー',
        footerTerms: '利用規約',
        footerFeedback: 'ご意見を送る',
        whyTitle: "計量カップではなく、はかりを使う理由",
        why1: "フレグランスオイルの密度は種類ごとに違います。ブレンドによって1 mlあたりおよそ0.9〜1.05 gで、同じ大さじ1杯でもオイルによって香料の量が最大15%変わります。容量で量ると、同じレシピから作った2ロットの香り立ちが違い、原因も分からないままになります。0.1 g単位で読めるキッチンスケールはフレグランスオイル1本より安く買えます。注ぎ用ピッチャーを載せてゼロにし、計算機が出したグラム数になるまでオイルを足してください。",
        why2: "容器に印刷されたサイズは縁までの容量をフルイドオンスで示したもので、縁まで注ぐ人はいません。実際の容量を知るには、空の容器をはかりに載せてゼロにし、注ぐ予定の高さまで水を入れてグラムを読みます。水は1 mlが1 gなので、その数値がそのまま使える容量(ml)です。0.86を掛ければ必要なワックスのグラム数になります。8 oz表記の容器を通常の高さまで満たすと200 ml前後になることが多く、ワックスは約172 gで、ラベルから想像する203 gではありません。",
        why3: "溶かす前に紙の上でロットを設計します。1個分を計算して容器の数を掛け、そこに5〜10%を足します。ワックスはピッチャーやかき混ぜ棒に残り、最後の1個が必ず足りなくなるからです。ワックス172 gのキャンドル6個なら、1,032 gではなく約1,100 gを溶かします。ワックス、香料とその割合、芯のサイズ、香料を入れた温度と注いだ温度を書き残してください。よく燃えるキャンドルは1か月後に同じものが作れて初めて価値があり、注ぎ温度は記憶に残りません。",
        startTitle: "ワックス別の出発点",
        start1: "ソイ容器用ワックス: 香料6〜10%。85°C(185°F)前後で香料を加えて2分かき混ぜ、ワックスの仕様書にある温度で注ぎます。最初のテスト燃焼まで1〜2週間寝かせてください。",
        start2: "パラフィン: 同じく6〜10%ですが、香料をなじませるのが速いワックスです。多くのパラフィン系ブレンドは3〜5日でテストでき、同じ割合でも燃焼時の香りが強く出ます。",
        start3: "ココナッツ・ソイブレンド: 香料8〜12%。柔らかいワックスで暖かい車内ではさらに柔らかくなるため、ソイのレシピを流用せずに芯を個別にテストしてください。冷えた状態での香りは一般的なワックスの中で最も良好です。",
        start4: "ビーズワックス: 香料0〜6%で、無香のまま使う人も多いです。蜂蜜の香りが加えた香料と競合し、ソイより高温でゆっくり燃えるため、ソイ用の芯の表はそのまま使えません。",
        footerNote: '計算結果は目安です。ワックスと香料の販売店の安全上の注意に従ってください。'
    }
};

if (typeof module !== 'undefined') module.exports = { calc, T };

if (typeof document !== 'undefined') {
    const params = new URLSearchParams(location.search);

    // Priority: ?lang= (hreflang targets) > saved choice > browser > en
    let lang = (() => {
        if (LANGS.includes(params.get('lang'))) return params.get('lang');
        try { const s = localStorage.getItem('lang'); if (LANGS.includes(s)) return s; } catch (e) { }
        const b = (navigator.language || '').slice(0, 2).toLowerCase();
        return LANGS.includes(b) ? b : 'en';
    })();
    const t = (k) => T[lang][k] ?? T.en[k];

    const langSelect = document.getElementById('lang');
    const form = document.getElementById('calc');
    let update = () => { };

    function applyLang() {
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
        document.querySelectorAll('[data-i18n-content]').forEach((el) => { el.content = t(el.dataset.i18nContent); });
        document.querySelectorAll('.lang-block').forEach((el) => { el.hidden = el.dataset.lang !== lang; });
        langSelect.value = lang;
    }

    // Each ?lang= variant is its own canonical page, so it doesn't fight its hreflang tag.
    // functions/index.js already sends the right canonical in the HTML; this keeps the DOM in step.
    const canon = document.querySelector('link[rel=canonical]');
    if (canon && LANGS.includes(params.get('lang')) && params.get('lang') !== 'en') {
        canon.href = location.origin + location.pathname + '?lang=' + params.get('lang');
    }

    langSelect.addEventListener('change', () => {
        lang = langSelect.value;
        try { localStorage.setItem('lang', lang); } catch (e) { }
        const u = new URL(location.href);
        u.searchParams.set('lang', lang);
        history.replaceState(null, '', u);
        applyLang();
        update();
    });

    applyLang();

    if (form) {
        const F = form.elements;
        const KEYS = ['count', 'fill', 'unit', 'load', 'method'];
        const ENUMS = { unit: ['floz', 'ml', 'oz', 'g'], method: ['wax', 'total'] };
        const $ = (id) => document.getElementById(id);

        // Restore a shared link. Only known numbers and enum values get in.
        for (const k of ['count', 'fill', 'load']) {
            const v = params.get(k);
            if (v && Number.isFinite(+v)) F[k].value = v;
        }
        for (const k of ['unit', 'method']) {
            if (ENUMS[k].includes(params.get(k))) F[k].value = params.get(k);
        }
        // Metric-first languages start in ml
        if (!params.has('unit') && lang !== 'en') {
            F.unit.value = 'ml';
            if (!params.has('fill')) F.fill.value = 200;
        }

        const num = (v, d) => new Intl.NumberFormat(lang, { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
        const g = (v) => num(v, v >= 100 ? 0 : 1) + '\u00a0g'; // no-break space keeps the unit on the number's line
        const oz = (v) => num(v / G_PER_OZ, 2) + '\u00a0oz';

        update = () => {
            const ok = form.checkValidity();
            const r = ok && calc({ count: +F.count.value, fill: +F.fill.value, unit: F.unit.value, load: +F.load.value, method: F.method.value });
            $('out-wax').textContent = ok ? g(r.wax) : '—';
            $('out-wax-oz').textContent = ok ? oz(r.wax) : '';
            $('out-fo').textContent = ok ? g(r.fo) : '—';
            $('out-fo-oz').textContent = ok ? oz(r.fo) : '';
            $('out-each').textContent = ok
                ? t('perCandle').replace('{wax}', g(r.each.wax)).replace('{fo}', g(r.each.fo)).replace('{total}', g(r.each.total))
                : t('invalid');
            // jar fill area is 104 units tall; the top band shows the oil share
            $('jar-oil').setAttribute('height', ok && r.total > 0 ? (104 * r.fo / r.total).toFixed(2) : 0);
        };

        // Inputs go in the URL so a result can be bookmarked or shared. Defaults depend on language, so always spell them out.
        const shareUrl = () => {
            const u = new URL(location.href);
            for (const k of KEYS) u.searchParams.set(k, F[k].value);
            return u.href;
        };

        form.addEventListener('input', () => { update(); history.replaceState(null, '', shareUrl()); });
        form.addEventListener('submit', (e) => e.preventDefault());

        $('print').addEventListener('click', () => window.print());
        $('copy').addEventListener('click', () => {
            const btn = $('copy');
            (navigator.clipboard ? navigator.clipboard.writeText(shareUrl()) : Promise.reject())
                .then(() => {
                    btn.textContent = t('copied');
                    setTimeout(() => { btn.textContent = t('copyLink'); }, 2000);
                }, () => prompt(t('copyLink'), shareUrl()));
        });

        update();
    }
}
