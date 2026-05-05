// content.js — all copy, EN + FR, in one place.
// Exposed on window so the main app can pick it up without ES modules
// (GitHub Pages serves static files; no bundler).

window.SITE_CONTENT = {
  meta: {
    name: "Aurélien Fontaine",
    role_en: "Engineering Director",
    role_fr: "Directeur Ingénierie",
    location: "Paris, France",
    email: "hello@aurelienfontaine.com", // placeholder — replace with real address
    linkedin: "https://www.linkedin.com/in/aur%C3%A9lien-fontaine-6a116128/",
  },

  en: {
    nav: { now: "Now", about: "About", work: "Work", contact: "Contact" },

    hero: {
      eyebrow: "Engineering leadership · Paris",
      // Headline is split into parts so we can animate the rotating word.
      lineA: "I build",
      rotating: ["calm teams", "shared vision", "engineering culture", "great careers", "real impact"],
      lineB: "around hard technical problems.",
      sub: "Engineering Director at leboncoin. Ten years leading mobile, search, and now the platform that processes billions of euros for 30 million people.",
    },

    now: {
      label: "Now — May 2026",
      items: [
        "Leading 12 teams (~100 people) in leboncoin's Transaction tribe — web, mobile, backend, QA, data.",
        "Moving the payment platform from a single PSP to a multi-PSP architecture, and tightening fraud detection.",
        "Working with product and data on ML-based dynamic pricing and a new subscription business model.",
      ],
    },

    about: {
      label: "About",
      paragraphs: [
        "I'm passionate about building and developing great teams — giving them an environment to work in, a vision to share, and a clear direction to walk in together.",
        "I love coaching individuals to achieve their own best and feel fulfilled at work. I lean on the values of the Agile Manifesto and on principles from the Host Leadership community.",
        "I've spent the last decade at leboncoin, growing from managing 10 iOS engineers to directing a tribe of around 100. I'm 45, based in Paris, and still curious — recently about complexity science, ML, and the origins of life.",
      ],
    },

    work: {
      label: "Selected work",
      sub: "leboncoin · 2016 → today",
      roles: [
        {
          title: "Engineering Director, Transaction",
          period: "2025 — now",
          body: "12 teams, ~100 people. Payments, monetization, consumer goods. Multi-PSP migration, ML-driven pricing, new subscription model. Platform serving ~30M users and several €B / year.",
        },
        {
          title: "Engineering Director, Search & Discovery",
          period: "2023 — 2024",
          body: "9 teams, ~80 people. Search, homepage, recommendations, advertising. Led the shift to AI-driven ranking and recommendations through a major organizational change.",
        },
        {
          title: "Engineering Manager, Search",
          period: "2019 — 2023",
          body: "16-people cross-functional team. 100M+ visits / week, 15k search QPS. Led the move from index-based search to a vector-based retrieval and re-ranking system.",
        },
        {
          title: "iOS Engineering Manager",
          period: "2016 — 2018",
          body: "Grew the team from 5 to 10. iOS app with 1M daily users. Scrum Master for the team's transition to Scrum.",
        },
      ],
    },

    extras: {
      label: "Also",
      items: [
        "EDHEC Business School · MSc Marketing (1999—2003)",
        "École Polytechnique Executive Education · Advanced AI for Data Analysis (2020—2021)",
        "Coursera — ML, NLP · Santa Fe Institute — Complexity, Origins of Life · Certified Scrum Master",
      ],
    },

    contact: {
      label: "Get in touch",
      lines: [
        "Always happy to talk engineering leadership, search, payments, or the messy bit between people and systems.",
      ],
      cta_email: "Email",
      cta_linkedin: "LinkedIn",
    },

    footer: {
      built: "Built quietly in Paris.",
      year: "© 2026",
    },
  },

  fr: {
    nav: { now: "Aujourd'hui", about: "À propos", work: "Parcours", contact: "Contact" },

    hero: {
      eyebrow: "Direction de l'ingénierie · Paris",
      lineA: "Je construis",
      rotating: ["des équipes apaisées", "une vision partagée", "une culture technique", "de belles carrières", "de l'impact réel"],
      lineB: "autour de problèmes techniques exigeants.",
      sub: "Engineering Director chez leboncoin. Dix ans à diriger des équipes mobile, search, et aujourd'hui la plateforme qui traite plusieurs milliards d'euros pour 30 millions de personnes.",
    },

    now: {
      label: "Aujourd'hui — Mai 2026",
      items: [
        "Je dirige 12 équipes (~100 personnes) dans la tribu Transaction de leboncoin — web, mobile, backend, QA, data.",
        "Migration de la plateforme de paiement d'un PSP unique vers une architecture multi-PSP, et renforcement de la détection de fraude.",
        "Travail avec produit et data sur le pricing dynamique par ML et un nouveau modèle d'abonnement.",
      ],
    },

    about: {
      label: "À propos",
      paragraphs: [
        "J'aime construire et faire grandir des équipes — leur offrir un environnement où travailler, une vision à partager, et une direction claire à suivre ensemble.",
        "J'aime accompagner les individus pour qu'ils donnent le meilleur d'eux-mêmes et se sentent bien au travail. Je m'appuie sur les valeurs du Manifeste Agile et sur les principes de la communauté Host Leadership.",
        "J'ai passé la dernière décennie chez leboncoin, en passant de la gestion de 10 développeurs iOS à la direction d'une tribu d'une centaine de personnes. 45 ans, basé à Paris, encore curieux — en ce moment des sciences de la complexité, du ML et des origines de la vie.",
      ],
    },

    work: {
      label: "Parcours",
      sub: "leboncoin · 2016 → aujourd'hui",
      roles: [
        {
          title: "Engineering Director, Transaction",
          period: "2025 — aujourd'hui",
          body: "12 équipes, ~100 personnes. Paiements, monétisation, biens de consommation. Migration multi-PSP, pricing ML, nouveau modèle d'abonnement. Plateforme qui sert ~30M d'utilisateurs et plusieurs G€/an.",
        },
        {
          title: "Engineering Director, Search & Discovery",
          period: "2023 — 2024",
          body: "9 équipes, ~80 personnes. Search, homepage, recommandations, publicité. J'ai conduit le passage à un ranking et des recommandations pilotés par l'IA, à travers un changement organisationnel majeur.",
        },
        {
          title: "Engineering Manager, Search",
          period: "2019 — 2023",
          body: "Équipe pluridisciplinaire de 16 personnes. 100M+ visites/semaine, 15k requêtes/s. J'ai conduit le passage d'un search par index à un système vectoriel de retrieval et re-ranking.",
        },
        {
          title: "iOS Engineering Manager",
          period: "2016 — 2018",
          body: "Équipe passée de 5 à 10 développeurs. App iOS d'1M d'utilisateurs/jour. Scrum Master pour la transition de l'équipe vers Scrum.",
        },
      ],
    },

    extras: {
      label: "Aussi",
      items: [
        "EDHEC Business School · MSc Marketing (1999—2003)",
        "École Polytechnique Executive Education · Advanced AI for Data Analysis (2020—2021)",
        "Coursera — ML, NLP · Santa Fe Institute — Complexité, Origines de la Vie · Certified Scrum Master",
      ],
    },

    contact: {
      label: "Me contacter",
      lines: [
        "Toujours partant pour discuter direction technique, search, paiements, ou la zone trouble entre les gens et les systèmes.",
      ],
      cta_email: "Email",
      cta_linkedin: "LinkedIn",
    },

    footer: {
      built: "Fait calmement à Paris.",
      year: "© 2026",
    },
  },
};
