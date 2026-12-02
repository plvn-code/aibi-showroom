/**
 * Store facts — from Instagram @aibi_showroom («Aibi | Fashion showroom | Almaty», 12,5K followers).
 * Bio: «Эстетика 🇮🇹 🇰🇷 люкса · Стиль и качество по доступной цене🔥 · 📍 г.Алматы, ул.Жарокова 230, ТД Florya 2 бутик ·
 * 🕙 10.00–20.00». Captions: «📲 W'app 87754520309 · KaspiRed / Kaspi Рассрочка · Доставка по всему Казахстану📮🚕»;
 * order-from-catalogue terms (DdM35_9OJ-h): 100% prepayment before purchase, everything agreed by photo/video, air delivery
 * to Almaty ~1–4/5 days, Kaspi Red / Kaspi Рассрочка, cost depends on the yuan rate. Highlights: Оплата, Онлайн заказы, Местоположение.
 */
export type Chat = "whatsapp" | "telegram" | "direct" | "viber";

export const site = {
  name: "Aibi",
  full: "Aibi Showroom",
  logoText: "Aibi",
  logo: "" as string,
  langs: ["ru", "kz"] as const,
  country: "KZ" as "KZ" | "UA",
  currency: "₸",
  phone: "+7 775 452 03 09",
  phoneHref: "tel:+77754520309",
  phone2: "" as string,
  chat: "whatsapp" as Chat,
  whatsapp: "77754520309",
  telegram: "" as string,
  instagram: "aibi_showroom",
  city: { ru: "Алматы", kz: "Алматы" },
  address: { ru: "Алматы, ул. Жарокова, 230, ТД Florya, бутик 2", kz: "Алматы, Жароков к-сі, 230, Florya СҮ, 2-бутик" } as { ru: string; kz?: string },
  hours: { ru: "Ежедневно 10:00–20:00", kz: "Күн сайын 10:00–20:00" } as { ru: string; kz?: string },
  mapUrl: "https://2gis.kz/almaty/search/%D0%96%D0%B0%D1%80%D0%BE%D0%BA%D0%BE%D0%B2%D0%B0%20230",
  measure: false,
  sizeWord: { ru: "Размер", kz: "Өлшем" } as { ru: string; kz?: string },
  facetWord: { ru: "Состав", kz: "Құрамы" } as { ru: string; kz?: string },
  unit: "thing" as "thing" | "item",
  showSizeGuide: true,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3062",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const directUrl = `https://ig.me/m/${site.instagram}`;
export const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : "";
export const telegramUrl = site.telegram ? `https://t.me/${site.telegram}` : "";
export const viberUrl = site.phoneHref ? `viber://chat?number=${encodeURIComponent(site.phoneHref.replace("tel:", ""))}` : "";

/** the main chat link; WhatsApp can carry a prefilled text, the others open the chat (the text is copied first) */
export const chatUrl = site.chat === "whatsapp" ? whatsappUrl : site.chat === "telegram" ? telegramUrl : site.chat === "viber" ? viberUrl : directUrl;
export const chatName = site.chat === "whatsapp" ? "WhatsApp" : site.chat === "telegram" ? "Telegram" : site.chat === "viber" ? "Viber" : "Direct";
export const chatPrefill = site.chat === "whatsapp";
export const chatLink = (text: string) => (chatPrefill ? `${whatsappUrl}?text=${encodeURIComponent(text)}` : chatUrl);
