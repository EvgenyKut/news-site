// Всё, что меняется под ваш проект: название, описание, домен, рубрики
export const site = {
  name: "Сводка",
  tagline: "Технологии простым языком",
  title: "Сводка: новости и разборы о технологиях",
  description:
    "Понятные разборы о технологиях, безопасности и гаджетах: что происходит, почему это важно и что с этим делать.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://apexnovatech.com").replace(/\/$/, ""),
};

export const categories = [
  { slug: "security", name: "Безопасность", description: "Как защитить аккаунты, устройства и личные данные." },
  { slug: "gadgets", name: "Гаджеты", description: "Смартфоны, ноутбуки и всё, что мы носим с собой." },
  { slug: "internet", name: "Интернет", description: "Сайты, сервисы и то, как устроена сеть." },
];
