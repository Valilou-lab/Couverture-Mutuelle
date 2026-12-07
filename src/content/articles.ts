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
    slug: "hospitalisation-dentaire-optique",
    category: "soins-seniors",
    title: "Hospitalisation, dentaire, optique : que prioriser ?",
    description:
      "Hospitalisation, dentaire ou optique : quels postes renforcer dans votre mutuelle selon votre âge, vos soins et votre budget ? Un guide simple pour y voir clair.",
    excerpt:
      "Selon votre âge et votre situation, certains postes méritent un renfort. Un guide simple pour y voir clair.",
    readingTime: "5 min",
    datePublished: "2026-11-24",
    dateModified: "2026-11-24",
    indexable: false,
    content: [
      "L’hospitalisation reste souvent le poste le plus sensible en cas de coup dur. Dentaire et optique génèrent surtout des restes à charge au quotidien.",
      "La bonne priorité dépend de votre âge, de votre historique de soins et de votre budget. Le formulaire vous aide à clarifier ces choix.",
      "Contenu temporaire à remplacer par vos articles éditoriaux.",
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
