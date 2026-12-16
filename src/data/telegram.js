const STORAGE_KEY = 'quyoshcha_telegram_config';

export const DEFAULT_TELEGRAM_CONFIG = {
  botToken: '8746272362:AAGuDaAxP0xZXv53B3RzP1JXr3OcsJv0BJU',
  chatId: '7881483007',
  enabled: true,
  notifyOnLead: true,
  notifyOnPayment: true,
  notifyOnExpense: false,
};

export function getTelegramConfig() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...DEFAULT_TELEGRAM_CONFIG, ...JSON.parse(saved) };
    }
  } catch (error) {
    console.error('Telegram sozlamalarini o‘qishda xatolik:', error);
  }
  return DEFAULT_TELEGRAM_CONFIG;
}

export function saveTelegramConfig(config) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch (error) {
    console.error('Telegram sozlamalarini saqlashda xatolik:', error);
  }
}

export async function sendTelegramMessage(text, overrideConfig = null) {
  const config = overrideConfig || getTelegramConfig();

  if (!config.enabled && !overrideConfig) {
    return { ok: false, skipped: true, description: 'Bot bildirishnomalari o‘chirilgan' };
  }

  const token = (config.botToken || '').trim();
  const chatId = (config.chatId || '').trim();

  if (!token || !chatId) {
    return { ok: false, description: 'Bot Token yoki Chat ID kiritilmagan' };
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
      }),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Telegram API xatoligi:', error);
    return { ok: false, description: error.message || 'Tarmoq xatoligi' };
  }
}

export async function notifyNewLead(lead) {
  const config = getTelegramConfig();
  if (!config.enabled || !config.notifyOnLead) return null;

  const text = [
    '🌞 <b>QUYOSHCHA KIDS — YANGI ARIZA!</b>',
    '',
    `👤 <b>Ota-ona:</b> ${lead.parentName}`,
    `👶 <b>Bola ismi:</b> ${lead.childName || 'Ko‘rsatilmagan'}`,
    `🎂 <b>Yoshi:</b> ${lead.childAge || 'Ko‘rsatilmagan'}`,
    `📞 <b>Telefon:</b> ${lead.phone}`,
    lead.message ? `💬 <b>Izoh:</b> ${lead.message}` : null,
    `📅 <b>Sana:</b> ${lead.date}`,
  ]
    .filter(Boolean)
    .join('\n');

  return sendTelegramMessage(text, config);
}

export async function notifyNewPayment(payment) {
  const config = getTelegramConfig();
  if (!config.enabled || !config.notifyOnPayment) return null;

  const formattedAmount = Number(payment.amount || 0).toLocaleString('uz-UZ');

  const text = [
    '💰 <b>YANGI TO‘LOV QABUL QILINDI</b>',
    '',
    `👶 <b>Tarbiyalanuvchi:</b> ${payment.childName}`,
    `🏫 <b>Guruh:</b> ${payment.groupName}`,
    `💵 <b>Summa:</b> ${formattedAmount} so‘m`,
    `💳 <b>To‘lov turi:</b> ${payment.method}`,
    `🗓 <b>Oy:</b> ${payment.month}`,
    `📅 <b>Sana:</b> ${payment.date}`,
    payment.note ? `📝 <b>Izoh:</b> ${payment.note}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return sendTelegramMessage(text, config);
}

export async function notifyNewExpense(expense) {
  const config = getTelegramConfig();
  if (!config.enabled || !config.notifyOnExpense) return null;

  const formattedAmount = Number(expense.amount || 0).toLocaleString('uz-UZ');

  const text = [
    '📉 <b>YANGI CHIQIM (RASXOD)</b>',
    '',
    `📌 <b>Nomi:</b> ${expense.title}`,
    `📂 <b>Kategoriya:</b> ${expense.category}`,
    `💸 <b>Summa:</b> ${formattedAmount} so‘m`,
    `👷 <b>Mas’ul:</b> ${expense.responsible}`,
    `📅 <b>Sana:</b> ${expense.date}`,
  ].join('\n');

  return sendTelegramMessage(text, config);
}