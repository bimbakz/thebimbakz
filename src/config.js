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
  tagline: "Автомобильная фотография, cinematic-видео и визуальные истории",
  location: "Казахстан",

  /**
   * Контакты и социальные сети.
   * Оставьте поле пустым (""), чтобы автоматически скрыть карточку.
   *
   * Разрешённые форматы:
   * - INSTAGRAM_URL: полная ссылка вида "https://instagram.com/..."
   * - TELEGRAM_URL:  полная ссылка вида "https://t.me/..."
   * - TIKTOK_URL:    полная ссылка вида "https://www.tiktok.com/@..."
   * - WHATSAPP_NUMBER: только цифры в международном формате БЕЗ плюса, пробелов и скобок
   *   (например, "77001234567"). ВНИМАНИЕ: номер в ссылке https://wa.me/...
   *   будет публично виден любому посетителю и может быть извлечён из исходного кода.
   * - EMAIL_URL:     адрес вида "mailto:example@domain.com" (или просто "example@domain.com")
   */
  contacts: Object.freeze({
    INSTAGRAM_URL: "https://www.instagram.com/the.bimbakz?lqvp=MWZ5YjI4Z2R6dHg4dg%3D%3D",
    TELEGRAM_URL: "https://t.me/thebimbakz",
    TIKTOK_URL: "https://www.tiktok.com/@the.bimbakz",
    WHATSAPP_NUMBER: "https://wa.me/qr/UTVZOTBJW4OPG1?s=p",
    EMAIL_URL: "",
  }),

  /**
   * Настройки отображения карточек.
   * Установите enabled: false, чтобы временно скрыть карточку даже при заполненной ссылке.
   */
  contactVisibility: Object.freeze({
    instagram: true,
    telegram: true,
    tiktok: true,
    whatsapp: true,
    email: true,
  }),

  /**
   * Портфолио («Мои работы»).
   * Чтобы добавить свою фотографию:
   * 1. Удалите EXIF/GPS-метаданные из снимка.
   * 2. Сохраните файл в папку assets/portfolio/ (рекомендуется WebP, AVIF или JPG).
   * 3. Добавьте объект ниже:
   *    - src: путь к файлу от корня сайта
   *    - alt: краткое описание на русском (для доступности и SEO)
   *    - title: короткое название кадра (необязательно)
   *    - orientation: "landscape" (горизонтальное) | "portrait" (вертикальное)
   *    - isPlaceholder: false
   */
  portfolio: Object.freeze([
    {
      src: "assets/portfolio/placeholder-01.svg",
      alt: "Место для горизонтальной автомобильной фотографии",
      title: "Кадр 01",
      orientation: "landscape",
      isPlaceholder: true,
    },
    {
      src: "assets/portfolio/placeholder-02.svg",
      alt: "Место для вертикальной автомобильной фотографии",
      title: "Кадр 02",
      orientation: "portrait",
      isPlaceholder: true,
    },
    {
      src: "assets/portfolio/placeholder-03.svg",
      alt: "Место для горизонтальной автомобильной фотографии",
      title: "Кадр 03",
      orientation: "landscape",
      isPlaceholder: true,
    },
    {
      src: "assets/portfolio/placeholder-04.svg",
      alt: "Место для вертикальной автомобильной фотографии",
      title: "Кадр 04",
      orientation: "portrait",
      isPlaceholder: true,
    },
  ]),
});
