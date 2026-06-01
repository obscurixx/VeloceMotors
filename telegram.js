/** Отправка заявки в Telegram (@username — клиент нажимает «Отправить» в приложении) */

function telegramOrderUrl({ name, phone, car, message }) {
  const lines = [
    "🚗 Заявка с сайта Veloce Motors (тест)",
    "",
    name ? `Имя: ${name}` : null,
    phone ? `Телефон: ${phone}` : null,
    car ? `Автомобиль: ${car}` : null,
    message ? `Комментарий: ${message}` : null,
  ].filter(Boolean);

  const text = lines.join("\n");
  const user = CONFIG.telegram.username;
  return `https://t.me/${user}?text=${encodeURIComponent(text)}`;
}

function openTelegramOrder(data) {
  const url = telegramOrderUrl(data);
  window.open(url, "_blank", "noopener,noreferrer");
}

function openTelegramChat() {
  window.open(CONFIG.telegram.url, "_blank", "noopener,noreferrer");
}
