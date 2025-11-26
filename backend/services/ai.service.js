const { Configuration, OpenAIApi } = require('openai');

const configuration = new Configuration({ apiKey: process.env.OPENAI_API_KEY });
const openai = new OpenAIApi(configuration);

// Generate interview questions for a specific job role and difficulty
exports.generateInterviewQuestions = async (jobRole, difficulty) => {
  // Robust prompt with structure and explicit instructions for variety and accuracy
  const prompt = `Generate 10 unique, realistic, and relevant interview questions for the job role of "${jobRole}" (${difficulty} level). Cover a mix of technical, behavioral, and scenario-based. Do not repeat questions and keep them concise.`;

  const response = await openai.createChatCompletion({
    model: 'gpt-4',
    messages: [
      {
        role: 'system',
        content: 'You are a professional interview assistant. Generate only a well-formatted array of 10 unique questions as instructed.'
      },
      { role: 'user', content: prompt }
    ],
    max_tokens: 400,
    temperature: 0.9,
  });
  // Parse questions from response
  return response.data.choices[0].message.content.split('\n').filter(q => !!q).map(q => q.replace(/^(\d+\.|[-•])\s*/, '').trim());
};

// Evaluate a user's answer using OpenAI
exports.evaluateAnswer = async (question, answer) => {
  // Custom, clear prompt for robust, repeatable feedback
  const evaluationPrompt = `You are an expert technical interviewer. Evaluate the following answer for correctness, clarity, and depth. Give a score out of 10, list strengths, suggest improvements, and mention any key missing points.\n\nQuestion: ${question}\nAnswer: ${answer}\n`;

  const response = await openai.createChatCompletion({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: 'Give a JSON response: {score (0-10), strengths, improvements, missingPoints, feedback }' },
      { role: 'user', content: evaluationPrompt },
    ],
    max_tokens: 300,
    temperature: 0.7
  });
  // Best-effort parse for JSON
  try {
    const start = response.data.choices[0].message.content.indexOf('{');
    const end = response.data.choices[0].message.content.lastIndexOf('}');
    const result = JSON.parse(response.data.choices[0].message.content.substring(start, end + 1));
    return result;
  } catch (err) {
    // Fallback: return entire response content
    return { feedback: response.data.choices[0].message.content, score: 0 };
  }
};

