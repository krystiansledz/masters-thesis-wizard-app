import type { WizardConfig } from "./types";

export const CONFIG: WizardConfig = {
  id: "visaWizard",
  title: "Visa & Entry Check",
  firstQuestion: "nationality",
  questions: [
    {
      icon: "🌍",
      type: "question",
      key: "nationality",
      question: "What is your nationality?",
      options: [
        { value: "EU", label: "European Union" },
        { value: "US", label: "United States" },
        { value: "Other", label: "Other" },
      ],
      goto: { default: { type: "question", key: "destination" } },
    },
    {
      icon: "📍",
      type: "question",
      key: "destination",
      question: "Where do you want to travel?",
      options: [
        { value: "Schengen", label: "Schengen Area" },
        { value: "USA", label: "USA" },
        { value: "China", label: "China" },
      ],
      goto: {
        rules: [
          {
            if: { nationality: "EU", destination: "Schengen" },
            next: { type: "result", key: "noVisaEU" },
          },
        ],
        default: { type: "question", key: "purpose" },
      },
    },
    {
      icon: "🎯",
      type: "question",
      key: "purpose",
      question: "What is the purpose of your stay?",
      options: [
        { value: "tourism", label: "Tourism" },
        { value: "business", label: "Business" },
        { value: "study", label: "Study" },
        { value: "transit", label: "Transit" },
      ],
      goto: {
        rules: [
          {
            if: { purpose: "transit" },
            next: { type: "result", key: "transit" },
          },
        ],
        default: { type: "question", key: "stay" },
      },
    },
    {
      icon: "⏳",
      type: "question",
      key: "stay",
      question: "How long do you plan to stay?",
      options: [
        { value: "short", label: "Up to 90 days" },
        { value: "long", label: "More than 90 days" },
      ],
      goto: { default: { type: "result", key: "dynamic" } },
    },
  ],
  results: [
    {
      type: "result",
      key: "noVisaEU",
      title: "You do not need a visa",
      description:
        "EU citizens can travel within the Schengen Area with a passport or ID card for up to 90 days.",
      links: [{ label: "Official EU Info", href: "https://europa.eu" }],
    },

    {
      type: "result",
      key: "transit",
      title: "Transit - Basic Requirements",
      description:
        "For transit through {{destination}}, you need a valid passport and a connecting ticket to your final destination. The stay cannot exceed 24 hours.",
      links: [{ label: "Detailed Rules", href: "https://iac.travel/transit" }],
    },

    {
      type: "result",
      key: "dynamic",
      rules: [
        {
          if: { destination: "USA", purpose: "study", stay: "long" },
          title: "You need an F-1 (or J-1) visa",
          description:
            "For studies longer than 90 days in the USA, you need an I-20 from the university and an F-1 visa (or J-1 for exchange).",
          links: [
            { label: "DS-160 Form", href: "https://ceac.state.gov" },
            { label: "SEVIS I-901", href: "https://fmjfee.com" },
          ],
        },
        {
          if: {
            destination: "Schengen",
            nationality: "Other",
            stay: "long",
          },
          title: "National Visa (D-visa)",
          description:
            "As a third-country national, you must obtain a national D-type visa at the embassy of your destination country.",
          links: [{ label: "List of Embassies", href: "https://gov.pl/visas" }],
        },
        {
          if: {
            destination: "China",
            purpose: "business",
            stay: "short",
          },
          title: "M Visa (Business)",
          description:
            "For up to 90 days, an M visa is required. Prepare an invitation from your Chinese business partner.",
          links: [
            {
              label: "Visa Center Form",
              href: "https://cova.cs.mfa.gov.cn",
            },
          ],
        },
      ],
      default: {
        title: "Check visa-free travel or e-visa",
        description:
          "Based on your answers, you may qualify for a visa-free program or e-visa. Please verify details on the official consular website.",
        links: [
          {
            label: "IATA Travel Centre",
            href: "https://www.iatatravelcentre.com",
          },
        ],
      },
    },
  ],
};
