import OpenAI from 'openai';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const guitarModel = body.guitarName;
  const filter = body.filter;

  const openai = new OpenAI({
    apiKey: process.env.NUXT_OPEN_AI_KEY,
  });

  try {
    const aiResponse = await openai.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: `Replay only with String from one option in ${JSON.stringify(filter)} that will most likly be parameter of guitar model ${guitarModel}. Reply should only contain a value from name field coresponding to that option. No quotes. Do not correct typos from filters`,
        },
      ],
      model: 'gpt-3.5-turbo-0125',
    });

    const result = aiResponse.choices[0].message.content;

    return { parameters: result };
  } catch (error) {
    console.error('API Error');
  }
});
