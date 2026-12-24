/**
 * Конфигурация сайта the.bimbakz
 *
 * Все контактные данные и ссылки настраиваются ТОЛЬКО в этом файле.
 *
 * ВАЖНО О ПРИВАТНОСТИ:
 * Всё, что указано в этом файле, передаётся в браузер посетителя и становится
 * публично доступным (включая исходный код страницы).
 * Не указывайте здесь пароли, токены, API-ключи, домашний адрес или данные,
 * которые вы не готовы публиковать в открытом доступе.
 */

export const SITE_CONFIG = Object.freeze({
  brand: "the.bimbakz",
  role: "Автофотограф / видеограф",
  location: "Казахстан",

  /**
   * Контакты и социальные сети.
   * Оставьте поле пустым (""), чтобы автоматически скрыть карточку.
   *
   * Разрешённые форматы:
   * - TELEGRAM_URL:    полная ссылка вида "https://t.me/..."
   * - WHATSAPP_URL:    прямая ссылка на чат/QR (https://wa.me/...) ИЛИ
   *                    только цифры номера в международном формате без плюса, пробелов и скобок
   *                    (например, "77001234567"). ВНИМАНИЕ: ссылка или номер будут публично видны.
   * - EMAIL_URL:       адрес вида "mailto:example@domain.com" (или просто "example@domain.com")
   * - INSTAGRAM_URL:   полная ссылка вида "https://www.instagram.com/..."
   * - TIKTOK_URL:      полная ссылка вида "https://www.tiktok.com/@..."
   */
  contacts: Object.freeze({
    TELEGRAM_URL: "https://t.me/thebimbakz",
    WHATSAPP_URL: "https://wa.me/qr/UTVZOTBJW4OPG1?s=p",
    EMAIL_URL: "",
    INSTAGRAM_URL: "https://www.instagram.com/the.bimbakz?lqvp=MWZ5YjI4Z2R6dHg4dg%3D%3D",
    TIKTOK_URL: "https://www.tiktok.com/@the.bimbakz",
  }),

  /**
   * Настройки отображения карточек.
   * Установите false, чтобы временно скрыть карточку даже при заполненной ссылке.
   */
  contactVisibility: Object.freeze({
    telegram: true,
    whatsapp: true,
    email: true,
    instagram: true,
    tiktok: true,
  }),
});
