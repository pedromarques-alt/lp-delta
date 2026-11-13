import type { ClientConfig } from "@/core/types";

/**
 * Delta Capital — Crédito Habitação
 * Textos copiados do design aprovado pelo cliente. Campos marcados com
 * TODO são dados legais/operacionais que o design não traz.
 */
export const deltaCapital: ClientConfig = {
  id: "delta-capital",
  lang: "pt-PT",

  brand: {
    name: "Delta Capital",
    logo: {
      src: "/clients/delta-capital/logo.png",
      alt: "Delta Capital",
      width: 500,
      height: 300,
      heightRem: 4.1,
    },
  },

  theme: {
    primary: "#D4B04E",
    primaryText: "#1B3550",
    primarySoft: "#F3EBD2",
    navy: "#14304D",
    text: "#2F4A63",
    muted: "#587087",
    bg: "#FAFAF6",
    surface: "#FFFFFF",
    border: "#E4E6E3",
  },

  seo: {
    // TODO: confirmar título/descrição com o cliente
    title: "Delta Capital | Crédito Habitação",
    description:
      "Comparamos propostas de vários bancos e acompanhamos todo o processo para encontrar o melhor crédito habitação para si, sem custos de intermediação para o cliente.",
  },

  header: { cta: { label: "Preencha o Formulário", href: "#simulacao" } },

  sections: [
    {
      type: "hero",
      badge: "Crédito Habitação",
      // \n = quebra de linha igual ao design (em mobile reflui sozinho)
      title: "Tratamos de encontrar\no melhor crédito habitação\npara si.",
      subtitle:
        "Seja para comprar a sua casa, construir ou transferir o crédito que já tem, ajudamos a encontrar a solução mais adequada ao seu perfil — e sem custos para si.",
      benefits: [
        "Comparamos propostas de vários bancos.",
        "Acompanhamento especializado.",
        "Sem custos de intermediação para o cliente",
      ],
      cta: { label: "Preencha o Formulário", href: "#simulacao" },
      image: {
        src: "/clients/delta-capital/hero.jpg",
        alt: "Casal a ver um tablet no meio de caixas de mudança",
        position: "58% 40%",
      },
      imageCaption: ["Mais do que um crédito.", "É o seu próximo capítulo."],
    },
    {
      type: "explainer",
      eyebrow: "O que é a Delta Capital?",
      title: "Não precisa de\nir banco a banco.",
      text: "A Delta Capital é uma intermediária de crédito que analisa o seu perfil, compara propostas das instituições financeiras parceiras e acompanha todo o processo, para encontrar uma solução adequada às suas necessidades.",
      link: { label: "Saber mais sobre nós", href: "#simulacao" },
      stepsTitle: "Como funciona?",
      steps: [
        {
          icon: "profile",
          title: "Perfil",
          text: "Percebemos a sua situação financeira e os seus objetivos.",
        },
        {
          icon: "bank",
          title: "Comparação",
          text: "Analisamos as soluções junto dos bancos parceiros.",
        },
        {
          icon: "docs",
          title: "Acompanhamento",
          text: "Apoiamos na documentação e acompanhamos todo o processo.",
        },
      ],
    },
    { type: "form" },
  ],

  form: {
    id: "simulacao",
    badge: "Simulação de crédito habitação",
    title: "Diga-nos o que procura.",
    subtitle:
      "Responda a algumas perguntas para encontrarmos a melhor solução para si.",
    choice: {
      label: "O que pretende fazer?",
      options: [
        { value: "comprar-casa", label: "Comprar casa", icon: "house" },
        { value: "construir-casa", label: "Construir casa", icon: "build" },
        {
          value: "transferir-credito",
          label: "Transferir o crédito atual",
          icon: "transfer",
        },
      ],
    },
    phaseSelect: {
      label: "Em que fase está o processo?",
      placeholder: "Selecione uma opção",
      options: [
        "Procuro crédito para agora",
        "Procuro algo para daqui a 3 meses",
        "Procuro algo para daqui a 6 meses",
        "Sem urgência",
      ],
    },
    select: {
      label: "Valor pretendido de crédito habitação",
      placeholder: "Selecione uma opção",
      // TODO: o design não define os escalões — confirmar com o cliente
      options: [
        "Até 100.000 €",
        "100.000 € – 200.000 €",
        "200.000 € – 300.000 €",
        "300.000 € – 500.000 €",
        "Mais de 500.000 €",
      ],
    },
    // TODO: o design não define os escalões — confirmar com o cliente
    incomeSelect: {
      label: "Rendimento líquido mensal do agregado",
      placeholder: "Selecione uma opção",
      options: [
        "Até 1.000 €",
        "1.000 € – 1.500 €",
        "1.500 € – 2.000 €",
        "2.000 € – 3.000 €",
        "3.000 € – 5.000 €",
        "Mais de 5.000 €",
      ],
    },
    labels: {
      name: "Nome",
      namePlaceholder: "O seu nome",
      phone: "Contacto telefónico",
      phonePlaceholder: "O seu número de telefone",
      email: "Email",
      emailPlaceholder: "O seu email",
      message: "Mensagem",
      messagePlaceholder: "Escreva a sua mensagem...",
      optional: "opcional",
    },
    submit: "Enviar pedido",
    submitting: "A enviar...",
    successTitle: "Pedido enviado com sucesso.",
    successText: "Entraremos em contacto consigo em breve.",
    errorText:
      "Não foi possível enviar o pedido. Tente novamente dentro de instantes.",
    privacyNote:
      "Os seus dados estão seguros e são tratados de forma confidencial.",
    // Recomendado para RGPD; desligado por defeito para respeitar o design.
    consentCheckbox: false,
    consentText:
      "Li e aceito que os meus dados sejam tratados para me contactarem sobre este pedido, nos termos da",
  },

  thankYou: {
    seoTitle: "Pedido enviado",
    badge: "Pedido recebido",
    title: "Obrigado! Recebemos o seu pedido.",
    text: "A nossa equipa vai analisar o seu perfil e entrar em contacto consigo em breve para apresentar as melhores soluções.",
    stepsTitle: "O que acontece a seguir?",
    steps: [
      {
        icon: "profile",
        title: "Análise do perfil",
        text: "Avaliamos a sua situação financeira e os seus objetivos.",
      },
      {
        icon: "bank",
        title: "Contacto da nossa equipa",
        text: "Um consultor contacta-o para esclarecer dúvidas e recolher o que falta.",
      },
      {
        icon: "docs",
        title: "Propostas e acompanhamento",
        text: "Comparamos propostas dos bancos parceiros e acompanhamos todo o processo.",
      },
    ],
    back: { label: "Voltar ao início", href: "/" },
  },

  footer: {
    partners: {
      title: "Parceiros de confiança",
      subtitle:
        "Trabalhamos com as principais instituições financeiras para encontrar a melhor solução para si.",
      // Logótipos recebidos do cliente, convertidos para o tom único do tema.
      // TODO: confirmar com o cliente que as parcerias e o uso das marcas estão autorizados.
      items: [
        { name: "Santander", logo: "/clients/delta-capital/partners/santander.png", heightRem: 0.85 },
        { name: "BPI", logo: "/clients/delta-capital/partners/bpi.png", heightRem: 1.15 },
        { name: "CGD", logo: "/clients/delta-capital/partners/cgd.png", heightRem: 1.5 },
        { name: "Bankinter", logo: "/clients/delta-capital/partners/bankinter.png", heightRem: 0.95 },
        { name: "UCI", logo: "/clients/delta-capital/partners/uci.png", heightRem: 1.05 },
        { name: "CTT", logo: "/clients/delta-capital/partners/ctt.png", heightRem: 1.25 },
        { name: "ABANCA", logo: "/clients/delta-capital/partners/abanca.png", heightRem: 0.7 },
      ],
    },
    links: [
      { label: "Termos e Condições", href: "https://www.deltacapital.pt/termos-e-condicoes" },
      { label: "Política de Privacidade", href: "https://www.deltacapital.pt/politica-de-privacidade" },
      { label: "Política de Cookies", href: "https://www.deltacapital.pt/politica-de-cookies" },
      { label: "Canal de Denúncia", href: "https://www.deltacapital.pt/denuncias" },
      {
        label: "Livro de Reclamações",
        href: "https://www.livroreclamacoes.pt/Inicio/",
        image: { src: "/clients/delta-capital/livro-reclamacoes.png", heightRem: 2 },
      },
      { label: "Centro de Arbitragem Nacional", href: "https://www.cniacc.pt/pt/" },
      { label: "Centro de Arbitragem Regional", href: "https://consumoalgarve.pt/index.php/pt/" },
      { label: "Livro de Reclamações", href: "https://www.livroreclamacoes.pt/Inicio/" },
    ],
    website: { label: "www.deltacapital.pt", href: "https://deltacapital.pt/" },
    registration: {
      text: "Registada no Banco de Portugal com n.º 8238.",
      link: { label: "Informação Legal", href: "https://www.deltacapital.pt/informacao-legal" },
    },
  },

  legal: {
    // TODO: dados reais da empresa (todos obrigatórios antes de publicar)
    legalName: "Delta Capital Intermediários de Crédito, Lda.",
    tradeName: "Delta Capital",
    nif: "518677150",
    address: "Rua João de Deus, n.º 20, Faro",
    email: "[email de contacto]",
    privacyEmail: "[email de proteção de dados]",
    retention: "[prazo de conservação, ex.: 24 meses]",
    complaintsBook: true,
    lastUpdated: "23 de outubro de 2026",
  },

  tracking: { gtmId: "GTM-TPJF4CT4" },
  // tracking: { gaId: "G-XXXXXXX", metaPixelId: "000000000000000" },

  cookies: {
    text: "Utilizamos cookies para garantir o funcionamento do site e, com o seu consentimento, medir a sua utilização.",
    accept: "Aceitar",
    reject: "Recusar",
    policyLabel: "Política de Cookies",
    privacyNotice: "Ao aceitar, está também a concordar com a nossa",
    formBlocked:
      "Para enviar o pedido tem de aceitar os cookies e a Política de Privacidade.",
    formAccept: "Aceitar cookies e Política de Privacidade",
  },

  labels: {
    privacy: "Política de Privacidade",
    cookies: "Política de Cookies",
    complaintsBook: "Livro de Reclamações",
    rights: "Todos os direitos reservados.",
  },
};
