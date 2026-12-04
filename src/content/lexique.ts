export const LEXIQUE_UPDATED_LABEL = "4 décembre 2026";

export const LEXIQUE_TERMS = [
  {
    slug: "base-de-remboursement",
    term: "Base de remboursement (BR)",
    definition:
      "Tarif de référence fixé par l’Assurance maladie pour chaque acte médical. C’est sur ce montant, et non sur le prix réellement payé, que sont calculés les remboursements de la Sécurité sociale et souvent ceux de la mutuelle.",
  },
  {
    slug: "300-pourcent-br",
    term: "300 % BR",
    definition:
      "Garantie qui rembourse jusqu’à trois fois la base de remboursement, Sécurité sociale comprise dans la plupart des contrats. Exemple : pour un acte dont la BR est de 50 €, le remboursement total peut aller jusqu’à 150 €. Au-delà, la différence reste à votre charge.",
  },
  {
    slug: "ticket-moderateur",
    term: "Ticket modérateur",
    definition:
      "Part de la base de remboursement que la Sécurité sociale ne rembourse pas. Une mutuelle dite « responsable » la prend en charge.",
  },
  {
    slug: "reste-a-charge",
    term: "Reste à charge",
    definition:
      "Somme qui reste à payer par le patient une fois que la Sécurité sociale et la mutuelle ont remboursé.",
  },
  {
    slug: "depassement-honoraires",
    term: "Dépassement d’honoraires",
    definition:
      "Montant facturé par un professionnel au-delà de la base de remboursement. La Sécurité sociale ne le rembourse pas ; la mutuelle peut le couvrir, selon le contrat.",
  },
  {
    slug: "secteur-1-secteur-2",
    term: "Secteur 1 / secteur 2",
    definition:
      "Un médecin conventionné de secteur 1 applique les tarifs de la Sécurité sociale. En secteur 2, il peut pratiquer des dépassements d’honoraires.",
  },
  {
    slug: "optam",
    term: "OPTAM",
    definition:
      "Option de pratique tarifaire maîtrisée. Les médecins de secteur 2 qui y adhèrent s’engagent à limiter leurs dépassements, et vous êtes en général mieux remboursé(e) chez eux.",
  },
  {
    slug: "100-sante",
    term: "100 % Santé",
    definition:
      "Réforme qui permet d’obtenir certaines lunettes, prothèses dentaires et aides auditives sans reste à charge, si vous avez une mutuelle responsable.",
  },
  {
    slug: "contrat-responsable",
    term: "Contrat responsable",
    definition:
      "Contrat de mutuelle qui respecte des règles fixées par l’État : prise en charge du ticket modérateur, du forfait journalier hospitalier et du 100 % Santé, plafonds sur certains remboursements. C’est le cas de la grande majorité des contrats.",
  },
  {
    slug: "forfait-journalier-hospitalier",
    term: "Forfait journalier hospitalier",
    definition:
      "Somme due pour chaque jour passé à l’hôpital, qui correspond aux frais d’hébergement et de repas. Il n’est pas remboursé par la Sécurité sociale, mais un contrat responsable le prend en charge sans limite de durée.",
  },
  {
    slug: "participation-forfaitaire",
    term: "Participation forfaitaire et franchise médicale",
    definition:
      "Petites sommes déduites de vos remboursements par la Sécurité sociale (consultation, médicaments, transports…). Les contrats responsables ne les remboursent pas.",
  },
  {
    slug: "tiers-payant",
    term: "Tiers payant",
    definition:
      "Système qui vous évite d’avancer les frais : le professionnel de santé est payé directement par la Sécurité sociale et/ou la mutuelle.",
  },
  {
    slug: "delai-de-carence",
    term: "Délai de carence",
    definition:
      "Période après la souscription pendant laquelle certaines garanties ne sont pas encore actives. Il faut le vérifier avant de changer de contrat.",
  },
  {
    slug: "resiliation-a-tout-moment",
    term: "Résiliation à tout moment",
    definition:
      "Depuis le 1er décembre 2020, après un an de contrat, vous pouvez résilier votre mutuelle quand vous le souhaitez. La résiliation prend effet un mois après réception de la demande.",
  },
  {
    slug: "complementaire-sante-solidaire",
    term: "Complémentaire santé solidaire (CSS)",
    definition:
      "Aide de l’État qui prend en charge la mutuelle des personnes aux revenus modestes : gratuite ou pour une participation limitée, selon les ressources et l’âge.",
  },
  {
    slug: "courtier",
    term: "Courtier en assurance",
    definition:
      "Professionnel qui compare des contrats de plusieurs assureurs et conseille son client. Il doit être immatriculé à l’ORIAS.",
  },
  {
    slug: "orias",
    term: "ORIAS",
    definition:
      "Registre unique des intermédiaires en assurance, banque et finance. Tout courtier doit y être inscrit ; son numéro peut être vérifié sur orias.fr.",
  },
] as const;
