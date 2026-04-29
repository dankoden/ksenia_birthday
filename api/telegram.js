const TELEGRAM_API_URL = 'https://api.telegram.org';

const normalizeText = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

const buildMessage = ({ guestName, score, total, answers }) => {
  const safeName = normalizeText(guestName) || 'Без імені';
  const summary = `🎉 Новий результат квізу!\n\n👤 Гість: ${safeName}\n⭐ Результат: ${score}/${total}\n`;

  const details = (Array.isArray(answers) ? answers : [])
    .map((item, index) => {
      const status = item?.isCorrect ? '✅' : '❌';
      return `${status} ${index + 1}. ${normalizeText(item?.question)}\n• Відповідь: ${normalizeText(item?.selectedAnswer)}\n• Правильно: ${normalizeText(item?.correctAnswer)}`;
    })
    .join('\n\n');

  return details ? `${summary}\n${details}` : summary;
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({
      ok: false,
      error: 'TELEGRAM_BOT_TOKEN або TELEGRAM_CHAT_ID не налаштовані'
    });
  }

  const { guestName, score, total, answers } = req.body ?? {};
  if (!guestName || typeof score !== 'number' || typeof total !== 'number') {
    return res.status(400).json({ ok: false, error: 'Невалідний payload' });
  }

  const text = buildMessage({ guestName, score, total, answers });

  try {
    const telegramResponse = await fetch(`${TELEGRAM_API_URL}/bot${token}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        chat_id: chatId,
        text
      })
    });

    const telegramResult = await telegramResponse.json();

    if (!telegramResponse.ok || !telegramResult.ok) {
      return res.status(502).json({
        ok: false,
        error: 'Telegram API error',
        telegramResult
      });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: 'Не вдалося відправити повідомлення',
      details: String(error)
    });
  }
}

