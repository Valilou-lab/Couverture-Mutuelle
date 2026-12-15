import { GUIDE_RUBRICS, type GuideCategorySlug } from "@/content/guides";

export type { GuideCategorySlug };
export { GUIDE_RUBRICS as GUIDE_CATEGORIES } from "@/content/guides";

/** Hub and rubrics stay noindex until every rubric has at least one indexable article. */
export function guidesReadyToIndex(): boolean {
  return GUIDE_RUBRICS.every((rubric) =>
    ARTICLES.some(
      (article) => article.category === rubric.slug && article.indexable,
    ),
  );
}

export type Article = {
  slug: string;
  category: GuideCategorySlug;
  title: string;
  /** Meta description (≈ 140–160 caractères). */
  description: string;
  /** Accroche courte pour les cartes. */
  excerpt: string;
  readingTime: string;
  /** ISO date (YYYY-MM-DD). */
  datePublished: string;
  /** ISO date (YYYY-MM-DD). */
  dateModified: string;
  /**
   * Blocs de texte. "## " = intertitre, "### " = sous-titre,
   * lignes "- " = liste, "[[cta]]" = encart formulaire.
   * Liens internes : [texte](/chemin).
   */
  content: string[];
  /**
   * false = brouillon : page en noindex et absente du sitemap.
   * Passer à true uniquement quand le texte définitif est relu.
   */
  indexable: boolean;
};

export const ARTICLES: Article[] = [
  {
    slug: "remboursement-300-br-mutuelle",
    category: "comprendre-sa-mutuelle",
    title: "100 %, 200 %, 300 % BR : comment se calcule le remboursement",
    description:
      "300 % BR, ça veut dire quoi ? La base de remboursement expliquée simplement, avec 4 exemples chiffrés : médecin, spécialiste, couronne dentaire, appareil auditif.",
    excerpt:
      "100 %, 200 % ou 300 % BR : ce que ces pourcentages veulent vraiment dire, et ce que vous toucherez, avec des exemples chiffrés.",
    readingTime: "7 min",
    datePublished: "2026-12-15",
    dateModified: "2026-12-15",
    indexable: true,
    content: [
      "« Dentaire : 300 % BR ». « Spécialistes : 200 % BR ». Dans un tableau de garanties, ces pourcentages sont partout, et ils donnent l’impression d’être très bien couvert. Pourtant, un contrat à 300 % ne rembourse pas trois fois ce que vous payez, et un contrat à 100 % ne rembourse pas tout. Voici comment lire ces chiffres, avec des exemples concrets pour savoir ce que vous toucherez vraiment.",
      "## La base de remboursement, point de départ de tout",
      "La base de remboursement (BR, parfois écrite BRSS) est un tarif de référence fixé par l’Assurance maladie pour chaque acte : une consultation, une couronne, un appareil auditif… C’est sur ce montant, et non sur le prix que vous payez réellement, que la Sécurité sociale calcule son remboursement.",
      "Quand le professionnel applique exactement ce tarif, la base et le prix sont identiques. Mais souvent, le prix est plus élevé : un spécialiste qui pratique des dépassements d’honoraires, une couronne dentaire à prix libre, un appareil auditif haut de gamme. La différence entre le prix et la base n’est jamais prise en charge par la Sécurité sociale. C’est là que la mutuelle, et son pourcentage de BR, entrent en jeu.",
      "## Ce que veut dire « 300 % BR »",
      "Un remboursement à 300 % BR signifie que, au total, vous pouvez être remboursé(e) jusqu’à trois fois la base de remboursement. Dans la grande majorité des contrats, ce total inclut la part de la Sécurité sociale : la mutuelle paie seulement la différence.",
      "Le calcul se fait en trois temps :",
      "- on multiplie la base par le pourcentage du contrat : c’est le remboursement maximum ;\n- on retire ce que la Sécurité sociale a déjà remboursé : c’est la part de la mutuelle ;\n- on compare au prix payé : le total ne peut jamais dépasser votre dépense réelle.",
      "Un point à vérifier dans votre tableau de garanties : la mention « Sécurité sociale incluse » ou « remboursement Sécurité sociale compris ». Plus rarement, un contrat indique un pourcentage « en plus » de la Sécurité sociale. Les deux contrats n’ont alors pas du tout le même niveau, même s’ils affichent le même chiffre.",
      "## Exemple 1 : une consultation chez le médecin traitant",
      "Une consultation chez un généraliste de secteur 1 coûte 30 €, et sa base de remboursement est aussi de 30 €.",
      "- Sécurité sociale : 70 % de 30 €, soit 21 €, moins la participation forfaitaire de 2 €. Vous recevez 19 €.\n- Mutuelle à 100 % BR : 30 € moins 21 €, soit 9 € (le ticket modérateur).\n- Reste à votre charge : 2 €.",
      "Avec un contrat à 300 % BR, le résultat est exactement le même : vous n’avez payé que 30 €, la mutuelle ne peut pas rembourser plus. Les 2 € de participation forfaitaire restent toujours à votre charge : les contrats dits responsables n’ont pas le droit de les rembourser.",
      "## Exemple 2 : un spécialiste avec dépassement d’honoraires",
      "C’est ici que les pourcentages font la différence. Prenons un exemple simplifié : un spécialiste de secteur 2 facture 75 € une consultation dont la base de remboursement est de 30 €.",
      "- Sécurité sociale : 21 €, moins les 2 € de participation forfaitaire.\n- Mutuelle à 100 % BR : 30 € moins 21 €, soit 9 €. Reste à votre charge : 47 €.\n- Mutuelle à 200 % BR : 60 € moins 21 €, soit 39 €. Reste à votre charge : 17 €.\n- Mutuelle à 300 % BR : le maximum (90 €) dépasse le prix, la mutuelle complète jusqu’à 75 €, soit 54 €. Reste à votre charge : 2 €.",
      "### Le piège de l’OPTAM",
      "Ce dernier calcul suppose que le médecin a adhéré à l’OPTAM, une option par laquelle les médecins de secteur 2 s’engagent à modérer leurs dépassements. Si ce n’est pas le cas, la règle change : un contrat responsable ne peut pas rembourser plus de 100 % de la base au titre des dépassements, et doit les rembourser moins bien que ceux des médecins adhérents. Dans notre exemple, même avec un contrat affiché à 300 %, le remboursement total est alors limité à 200 % de la base, soit 60 €, et il vous reste 17 € à payer.",
      "Le réflexe : avant un rendez-vous chez un spécialiste, vérifiez s’il est adhérent à l’OPTAM. L’information figure sur l’annuaire santé d’ameli.fr.",
      "[[cta]]",
      "## Exemple 3 : une couronne dentaire",
      "Pour une couronne céramo-métallique sur une molaire, hors panier 100 % Santé, la base de remboursement est de 120 € et la Sécurité sociale en rembourse 60 %, soit 72 €. Le prix, lui, est souvent de plusieurs centaines d’euros. Prenons une couronne facturée 600 € :",
      "- Mutuelle à 100 % BR : 120 € moins 72 €, soit 48 €. Reste à votre charge : 480 €.\n- Mutuelle à 200 % BR : 240 € moins 72 €, soit 168 €. Reste à votre charge : 360 €.\n- Mutuelle à 300 % BR : 360 € moins 72 €, soit 288 €. Reste à votre charge : 240 €.\n- Mutuelle à 400 % BR : 480 € moins 72 €, soit 408 €. Reste à votre charge : 120 €.",
      "Sur ce poste, chaque palier de 100 % représente 120 € de remboursement en plus. C’est pourquoi le dentaire est souvent la ligne qui distingue le plus deux contrats seniors.",
      "Bon à savoir : pour certaines couronnes, notamment sur les dents visibles, il existe une offre du panier 100 % Santé. Elle est remboursée intégralement par la Sécurité sociale et une mutuelle responsable, sans reste à charge. Votre dentiste doit vous la proposer quand elle existe. Pour les implants, qui n’ont pas de base de remboursement, tout se joue sur un forfait en euros : lisez notre article [Implant dentaire après 60 ans : quel remboursement ?](/articles/implant-dentaire-remboursement-mutuelle-senior).",
      "## Exemple 4 : un appareil auditif",
      "Pour un adulte, la base de remboursement d’une aide auditive est de 400 € par oreille, et la Sécurité sociale en rembourse 60 %, soit 240 €. Prenons un appareil hors 100 % Santé facturé 1 500 € par oreille, avec une mutuelle à 300 % BR :",
      "- Remboursement maximum : 300 % de 400 €, soit 1 200 €.\n- Mutuelle : 1 200 € moins 240 €, soit 960 €.\n- Reste à votre charge : 300 € par oreille, soit 600 € pour les deux.",
      "Deux limites à connaître : un contrat responsable ne peut pas rembourser plus de 1 700 € par oreille, Sécurité sociale comprise, et la prise en charge n’est renouvelable que tous les quatre ans. Les appareils de classe I, ceux du panier 100 % Santé, sont quant à eux remboursés sans reste à charge.",
      "## Quand le pourcentage ne veut plus rien dire : l’optique",
      "Pour les lunettes d’un adulte hors 100 % Santé, la base de remboursement est de quelques centimes à quelques euros seulement. Un remboursement à 300 % BR ne représente donc presque rien. C’est pourquoi les mutuelles expriment l’optique en forfaits en euros (par exemple 150 € ou 300 € tous les deux ans). Sur cette ligne, regardez le montant en euros, pas le pourcentage.",
      "## Les 4 points à vérifier dans votre tableau de garanties",
      "- La mention « Sécurité sociale incluse » à côté des pourcentages.\n- La distinction entre médecins adhérents à l’OPTAM et non adhérents pour les spécialistes et l’hospitalisation.\n- Les plafonds annuels, notamment en dentaire : un 300 % BR peut être limité à un montant total par an.\n- Les forfaits en euros pour l’optique, l’audition et l’implantologie, qui comptent souvent plus que les pourcentages.",
      "Les sigles de votre contrat (ticket modérateur, contrat responsable, 100 % Santé…) sont tous expliqués dans notre [lexique](/lexique).",
      "## En résumé",
      "Un pourcentage de BR est un plafond de remboursement calculé sur un tarif de référence, pas sur le prix que vous payez. Il ne sert à rien quand le professionnel applique le tarif de la Sécurité sociale, et devient décisif dès qu’il y a des dépassements : spécialistes, dentaire, audition. Pour savoir si votre contrat est adapté, regardez les postes où vous dépensez vraiment. Si vous voulez faire ce point avec quelqu’un, un courtier immatriculé à l’ORIAS peut le faire avec vous gratuitement : [voir comment ça marche](/comment-ca-marche). Et si votre contrat ne suit plus, voici [comment changer de mutuelle sans risque](/articles/changer-de-mutuelle-senior).",
      "Sources : ameli.fr (tarifs et remboursements, participation forfaitaire, annuaire santé), service-public.fr, Code de la sécurité sociale (article R871-2, contrats responsables). Bases de remboursement et taux en vigueur en décembre 2026. Les exemples sont simplifiés et les montants de mutuelle sont donnés à titre d’illustration : seul votre contrat fait foi.",
    ],
  },
  {
    slug: "augmentation-mutuelle-senior-2027",
    category: "budget",
    title: "Augmentation mutuelle senior 2027 : pourquoi et comment réagir",
    description:
      "Votre mutuelle augmente en 2027 ? Les raisons de la hausse, les ordres de grandeur de prix selon l’âge, et les 4 réflexes pour ne pas payer plus que nécessaire.",
    excerpt:
      "Hausse de cotisation annoncée pour 2027 ? Les raisons, les ordres de grandeur et les bons réflexes pour réagir sans perdre en couverture.",
    readingTime: "6 min",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    indexable: true,
    content: [
      "En fin d’année, beaucoup de retraités découvrent le nouveau tarif de leur mutuelle dans l’avis d’échéance ou le courrier de leur complémentaire. Pour 2027, les estimations publiées par plusieurs cabinets spécialisés tournent autour de 4 % à 10 % de hausse selon les contrats, avec une médiane proche de 8 % pour les contrats individuels. Sur une cotisation de 150 € par mois, 8 % représentent environ 12 € de plus chaque mois, soit près de 150 € sur l’année.",
      "Bonne nouvelle : une hausse n’est pas une fatalité. Voici pourquoi les tarifs augmentent, et ce que vous pouvez faire.",
      "## Pourquoi votre mutuelle augmente",
      "### L’avancée en âge",
      "La plupart des contrats individuels fixent la cotisation selon l’âge, par tranches ou année par année. Passer de 69 à 70 ans, ou de 74 à 75 ans, peut donc entraîner une hausse qui s’ajoute à l’augmentation générale. Regardez votre courrier : certaines mutuelles distinguent les deux.",
      "### Des dépenses de santé qui progressent",
      "Les seniors consomment davantage de soins, et le coût de ces soins augmente : hospitalisation, dentaire, optique, audition. Les mutuelles répercutent cette évolution sur l’ensemble de leurs adhérents.",
      "### Des remboursements transférés de la Sécurité sociale vers les mutuelles",
      "Depuis plusieurs années, l’Assurance maladie réduit sa part sur certains soins, et la différence passe aux complémentaires santé. Pour 2027, des textes publiés en 2026 et le budget de la Sécurité sociale prévoient de nouveaux transferts, notamment sur l’hospitalisation, les transports sanitaires et certains dispositifs médicaux. Ces coûts finissent en grande partie dans les cotisations.",
      "### Les taxes sur les contrats",
      "Une partie de ce que vous payez n’est pas de l’assurance mais des taxes sur les contrats de complémentaire santé. Leur évolution pèse aussi sur le tarif final.",
      "## Combien coûte une mutuelle senior ?",
      "Il n’existe pas de prix unique : tout dépend de l’âge, du département et du niveau de garanties. À titre d’ordre de grandeur, les estimations publiées par les sites spécialisés situent une mutuelle senior pour une personne seule le plus souvent entre 90 € et 200 € par mois, avec une progression nette entre 60 et 80 ans. Pour un couple, il faut compter environ le double.",
      "Ces chiffres sont des moyennes. Un contrat très complet en dentaire et en audition peut coûter bien plus, et un contrat ciblé sur l’hospitalisation bien moins. Ce qui compte, c’est l’écart entre ce que vous payez et ce que vous utilisez vraiment.",
      "[[cta]]",
      "## 4 réflexes face à une hausse",
      "### 1. Lisez votre courrier en détail",
      "Repérez le pourcentage de hausse, le nouveau montant mensuel et la date d’effet. Vérifiez si une partie de la hausse est liée à votre changement de tranche d’âge : elle se reproduira les années suivantes.",
      "### 2. Faites le point sur vos garanties",
      "Payez-vous pour des garanties que vous n’utilisez plus ? Un contrat très riche en optique alors que vous changez de lunettes tous les deux ans, ou des options devenues inutiles, alourdissent la cotisation. À l’inverse, vérifiez que les postes qui comptent pour vous (dentaire, audition, hospitalisation) sont bien couverts. Le [lexique](/lexique) vous aide à lire votre tableau de garanties.",
      "### 3. Demandez à votre mutuelle d’ajuster votre formule",
      "Passer à une formule inférieure chez le même organisme peut suffire à absorber la hausse, sans démarche de résiliation. Demandez par écrit ce que vous perdriez exactement en remboursements.",
      "### 4. Changez de mutuelle si c’est plus intéressant",
      "Si votre contrat a plus d’un an, vous pouvez le résilier à tout moment, sans frais et sans justification. La résiliation prend effet un mois après la demande, et votre nouvel organisme peut s’en charger pour vous. Tout est expliqué dans notre article [Changer de mutuelle senior : quand et comment le faire sans risque](/articles/changer-de-mutuelle-senior).",
      "## Les aides à connaître",
      "Si vos revenus sont modestes, vérifiez si vous avez droit à la Complémentaire santé solidaire (C2S). Selon vos ressources, elle est gratuite ou coûte une participation qui dépend de l’âge, au maximum 30 € par mois et par personne à partir de 70 ans en métropole. Elle couvre notamment le ticket modérateur et de nombreux soins dentaires, optiques et auditifs du panier 100 % Santé sans reste à charge. Le simulateur de droits sur ameli.fr vous dit en quelques minutes si vous êtes éligible.",
      "## Les erreurs à éviter",
      "- Résilier dans la précipitation avant d’avoir une nouvelle couverture : vous risquez des jours sans remboursement.\n- Choisir uniquement le contrat le moins cher : des plafonds faibles en dentaire ou en audition peuvent coûter bien plus que l’économie réalisée.\n- Oublier le délai de carence du nouveau contrat si des soins importants sont prévus.\n- Ne rien faire par habitude : sur plusieurs années, les hausses successives s’additionnent.",
      "## En résumé",
      "Les hausses de 2027 s’expliquent par l’âge, la progression des dépenses de santé et les transferts de charges vers les mutuelles. Vous ne pouvez pas les empêcher, mais vous pouvez éviter de payer pour des garanties inutiles, ajuster votre formule ou changer de contrat après un an. Un courtier immatriculé à l’ORIAS peut faire ce point avec vous gratuitement : [voir comment ça marche](/comment-ca-marche).",
      "Sources : estimations de hausse 2027 publiées par Addactis et Fact & Figures (relayées par la presse spécialisée, octobre–novembre 2026), service-public.fr, ameli.fr, complementaire-sante-solidaire.gouv.fr. Les ordres de grandeur de prix sont des moyennes indicatives : seul votre contrat fait foi.",
    ],
  },
  {
    slug: "implant-dentaire-remboursement-mutuelle-senior",
    category: "soins-seniors",
    title: "Implant dentaire après 60 ans : quel remboursement par la mutuelle ?",
    description:
      "Implant non remboursé par la Sécurité sociale, couronne prise en charge à 60 %, forfaits mutuelle : ce qui est remboursé, un exemple chiffré et les questions à poser avant de signer le devis.",
    excerpt:
      "Sécurité sociale, forfait implantologie, plafond dentaire : ce que vous toucherez vraiment pour un implant, avec un exemple chiffré.",
    readingTime: "7 min",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    indexable: true,
    content: [
      "Un implant dentaire remplace durablement une dent perdue, mais la facture est lourde : en moyenne entre 1 500 € et 3 000 € pour une dent complète, selon le dentiste, la région et les actes nécessaires. Après 60 ans, c’est souvent le soin qui révèle si une mutuelle protège vraiment. Voici qui rembourse quoi, et comment éviter les mauvaises surprises.",
      "## Un implant, ce sont trois éléments",
      "Pour comprendre les remboursements, il faut séparer ce que le dentiste facture :",
      "- l’implant lui-même, une petite vis en titane placée dans l’os de la mâchoire ;\n- le pilier, la pièce qui relie l’implant à la future dent ;\n- la couronne, la dent visible posée par-dessus.",
      "À cela peuvent s’ajouter des examens (radiographie 3D, scanner) et parfois une greffe osseuse si l’os n’est pas assez épais.",
      "## Ce que rembourse la Sécurité sociale",
      "### L’implant et le pilier : rien, sauf cas très rares",
      "L’implant et le pilier ne sont pas pris en charge par l’Assurance maladie, sauf dans quelques situations médicales très particulières. Leur prix est libre : tout ce qui est remboursé sur ces éléments vient de votre mutuelle.",
      "### La couronne : une petite partie",
      "La couronne posée sur l’implant a une base de remboursement de 107,50 €. La Sécurité sociale en rembourse 60 %, soit 64,50 €. Comme une couronne sur implant coûte généralement plusieurs centaines d’euros, l’essentiel reste à couvrir par la mutuelle ou par vous.",
      "## Ce que rembourse la mutuelle",
      "### Le forfait implantologie",
      "L’implant n’ayant pas de base de remboursement, les mutuelles ne le remboursent pas en pourcentage mais avec un forfait en euros : par exemple 300 €, 500 € ou 1 000 € par an ou par implant. Certains contrats n’en prévoient aucun. C’est la ligne la plus importante à vérifier dans votre tableau de garanties.",
      "### La couronne, en pourcentage de la base",
      "Pour la couronne, la mutuelle rembourse un pourcentage de la base de remboursement, par exemple 200 % ou 300 % BR. Attention, ce pourcentage inclut en général la part de la Sécurité sociale. Notre [lexique](/lexique) explique comment lire ces pourcentages.",
      "### Les plafonds et les délais",
      "Trois clauses peuvent réduire fortement ce que vous touchez :",
      "- le plafond annuel dentaire, qui limite le total remboursé sur une année, tous soins dentaires confondus ;\n- les garanties progressives, qui augmentent avec l’ancienneté dans le contrat : le forfait peut être faible la première année ;\n- le délai de carence, une période après la souscription pendant laquelle les prothèses et implants ne sont pas encore remboursés.",
      "[[cta]]",
      "## Un exemple chiffré",
      "Prenons un implant facturé 2 200 € au total : 1 500 € pour l’implant et le pilier, 700 € pour la couronne. Les montants de la mutuelle sont un exemple, ils varient d’un contrat à l’autre.",
      "- Sécurité sociale : 64,50 € (60 % de 107,50 €, sur la couronne uniquement).\n- Mutuelle, couronne à 300 % BR : 322,50 € moins les 64,50 € de la Sécurité sociale, soit 258 €.\n- Mutuelle, forfait implantologie de 500 € : 500 €.\n- Total remboursé : 822,50 €.\n- Reste à votre charge : 1 377,50 €.",
      "Avec un forfait implantologie de 1 000 € et la même couronne, le reste à charge descend à environ 877 €. Sans forfait du tout, il dépasse 1 870 €. L’écart entre deux contrats se joue presque entièrement sur cette ligne.",
      "## Les bons réflexes avant de vous engager",
      "### 1. Demandez un devis détaillé",
      "Le dentiste doit vous remettre un devis écrit avant de réaliser des prothèses. Vérifiez qu’il détaille séparément l’implant, le pilier, la couronne et les éventuels actes complémentaires.",
      "### 2. Envoyez le devis à votre mutuelle",
      "La plupart des mutuelles vous indiquent, à partir du devis, combien elles rembourseront. Faites-le avant le début des soins : vous saurez exactement ce qu’il vous restera à payer.",
      "### 3. Demandez s’il existe une alternative sans reste à charge",
      "L’implant ne fait pas partie du 100 % Santé. En revanche, d’autres solutions pour remplacer une dent, comme certains bridges ou prothèses amovibles, peuvent en relever : elles sont alors remboursées intégralement par la Sécurité sociale et une mutuelle responsable. Le dentiste doit vous présenter cette option quand elle existe. Elle n’offre pas toujours le même confort qu’un implant, mais elle mérite d’être connue.",
      "### 4. Anticipez si vous changez de mutuelle",
      "Si un implant est prévu dans les mois qui viennent, choisissez un contrat avec un vrai forfait implantologie et vérifiez le délai de carence avant de signer. Changer de mutuelle juste avant les soins peut vous priver de remboursement pendant plusieurs mois. Pour les démarches, lisez notre article [Changer de mutuelle senior](/articles/changer-de-mutuelle-senior).",
      "## En résumé",
      "Pour un implant, la Sécurité sociale ne rembourse presque rien : seule la couronne est prise en charge, à hauteur de 64,50 €. Tout se joue sur votre mutuelle, et surtout sur son forfait implantologie, ses plafonds et son délai de carence. Avant de signer un devis, faites-le chiffrer par votre mutuelle. Si votre contrat ne suit pas, un courtier immatriculé à l’ORIAS peut faire le point avec vous gratuitement : [voir comment ça marche](/comment-ca-marche).",
      "Sources : ameli.fr, service-public.fr, guides des complémentaires santé (AG2R La Mondiale, Groupama). Base de remboursement et taux en vigueur fin 2026. Les montants de mutuelle sont des exemples : seul votre contrat fait foi.",
    ],
  },
  {
    slug: "changer-de-mutuelle-senior",
    category: "changer-de-mutuelle",
    title: "Changer de mutuelle senior : quand et comment le faire sans risque",
    description:
      "Résilier à tout moment après un an, réagir à une hausse de tarif, passer de la mutuelle d’entreprise à une mutuelle retraite : les démarches pas à pas, sans trou de couverture.",
    excerpt:
      "Résiliation à tout moment après un an, hausse de tarif, départ à la retraite : les règles et les bons réflexes pour changer sans mauvaise surprise.",
    readingTime: "7 min",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    indexable: true,
    content: [
      "Votre cotisation a encore augmenté cette année, ou vous venez de partir à la retraite et votre mutuelle d’entreprise s’arrête ? Changer de mutuelle est devenu beaucoup plus simple qu’il y a quelques années. Encore faut-il savoir quand vous en avez le droit, ce qu’il faut vérifier avant de signer, et comment éviter de vous retrouver quelques jours sans couverture.",
      "## Quand pouvez-vous changer de mutuelle ?",
      "### À tout moment, après un an de contrat",
      "Depuis le 1er décembre 2020, vous pouvez résilier votre complémentaire santé individuelle à tout moment dès que votre contrat a plus d’un an. Pas besoin d’attendre la date anniversaire, ni de donner un motif, et aucun frais ne peut vous être réclamé. La résiliation prend effet un mois après que votre mutuelle a reçu votre demande.",
      "Si vous avez payé votre cotisation à l’avance, votre ancienne mutuelle doit vous rembourser la part qui correspond à la période après la résiliation, dans un délai de 30 jours.",
      "### Avant un an de contrat",
      "Pendant la première année, vous pouvez résilier à l’échéance annuelle, en respectant le préavis prévu par votre contrat. Certains changements de situation permettent aussi de partir plus tôt : déménagement, départ à la retraite, changement de situation familiale, ou adhésion obligatoire à la mutuelle d’un nouvel employeur. Le contrat ou votre mutuelle vous indiquent les justificatifs à fournir.",
      "### Quand votre cotisation augmente",
      "Votre mutuelle doit vous informer de toute modification de tarif. Si vous avez plus d’un an de contrat, une hausse n’est plus une fatalité : vous pouvez partir à tout moment. C’est justement le bon moment pour faire le point sur ce que vous payez et sur ce dont vous avez vraiment besoin.",
      "[[cta]]",
      "## Les démarches, étape par étape",
      "### 1. Faites le point sur vos besoins réels",
      "Avant de chercher un autre contrat, regardez vos dépenses de santé des deux dernières années : lunettes, soins dentaires, appareils auditifs, hospitalisation, consultations chez des spécialistes qui pratiquent des dépassements d’honoraires. C’est là que se jouent les écarts de remboursement entre deux contrats. Notre [lexique](/lexique) vous aide à lire votre tableau de garanties (BR, ticket modérateur, 100 % Santé…).",
      "### 2. Choisissez votre nouveau contrat avant de résilier l’ancien",
      "C’est la règle d’or pour ne jamais rester sans couverture. Vérifiez en particulier :",
      "- les niveaux de remboursement sur les postes qui comptent pour vous (dentaire, optique, audition, hospitalisation) ;\n- l’existence d’un délai de carence, c’est-à-dire une période après la souscription pendant laquelle certaines garanties ne remboursent pas encore ;\n- les plafonds annuels, notamment en dentaire et en optique ;\n- l’évolution prévue de la cotisation avec l’âge.",
      "Le délai de carence varie d’un contrat à l’autre et ne concerne souvent que certains postes. Demandez-le par écrit avant de signer, surtout si vous avez des soins prévus dans les mois qui viennent.",
      "### 3. Laissez le nouvel organisme résilier pour vous",
      "Pour une complémentaire santé individuelle, vous n’avez pas à écrire vous-même à votre ancienne mutuelle si votre contrat a plus d’un an. Lorsque vous souscrivez votre nouveau contrat, le nouvel organisme se charge de la résiliation de l’ancien et veille à ce que la nouvelle couverture démarre sans interruption. Il suffit de lui indiquer que vous souhaitez qu’il s’en occupe.",
      "Vous préférez le faire vous-même ? Vous pouvez envoyer une lettre ou un email, ou utiliser le bouton de résiliation en ligne que les assureurs doivent proposer depuis le 1er juin 2023 lorsque le contrat peut être souscrit en ligne (la « résiliation en trois clics »).",
      "### 4. Vérifiez la télétransmission avec l’Assurance maladie",
      "La télétransmission permet à vos remboursements de passer automatiquement de la Sécurité sociale à votre mutuelle, sans feuilles de soins à envoyer. Après le changement, assurez-vous auprès de votre nouvelle mutuelle que la liaison avec l’Assurance maladie a bien été mise en place, et vérifiez sur votre compte ameli que c’est le bon organisme qui apparaît. Pensez aussi à utiliser votre nouvelle carte de tiers payant.",
      "## Le cas du départ à la retraite",
      "Si vous étiez couvert(e) par la mutuelle de votre entreprise, elle ne s’arrête pas forcément le jour de votre départ. La loi Évin vous permet de la conserver à titre individuel, sans questionnaire de santé, à condition d’en faire la demande dans les six mois qui suivent la fin de votre contrat de travail.",
      "Attention au prix : l’employeur ne participe plus, vous payez donc toute la cotisation. Pour les contrats concernés par la réforme de 2017, la hausse est encadrée pendant trois ans : au maximum le tarif des salariés actifs la première année, 125 % de ce tarif la deuxième année et 150 % la troisième. Au-delà, le tarif est libre.",
      "Garder la mutuelle de l’entreprise est donc rarement la solution la moins chère à long terme. Le départ à la retraite est un bon moment pour mettre ce maintien en balance avec un contrat pensé pour les seniors, plus ciblé sur vos besoins actuels.",
      "## Les erreurs à éviter",
      "- Résilier avant d’avoir signé le nouveau contrat : vous risquez des jours sans remboursement.\n- Choisir uniquement sur le prix : une cotisation plus basse peut cacher des plafonds faibles en dentaire ou en audition.\n- Oublier le délai de carence alors qu’une prothèse ou des lunettes sont prévues.\n- Garder par habitude un contrat trop riche sur des postes que vous n’utilisez plus (maternité, par exemple).",
      "## En résumé",
      "Après un an de contrat, vous êtes libre de changer de mutuelle quand vous le souhaitez, sans frais, et le nouvel organisme peut s’occuper de la résiliation. Le vrai travail est en amont : savoir ce dont vous avez besoin et lire les garanties. Si vous préférez être accompagné(e), un courtier immatriculé à l’ORIAS peut faire ce point avec vous, gratuitement et sans engagement. [Voir comment ça marche](/comment-ca-marche).",
      "Sources : service-public.fr, ameli.fr, Code des assurances (article L113-15-2), loi n° 89-1009 du 31 décembre 1989 dite loi Évin, décret n° 2017-372 du 21 mars 2017. Informations générales, à vérifier selon votre contrat.",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
