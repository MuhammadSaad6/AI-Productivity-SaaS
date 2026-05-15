import { groqClient } from '@/services/axios';

const basePrompt = (task: string, input: string) => `Task: ${task}\nInput: ${input}\nResponse:`;

export async function generateChatResponse(prompt: string) {
  const payload = { text: basePrompt('AI chat assistant', prompt) };
  const response = await groqClient.post('/chat', payload);
  return response.data?.output || 'Sorry, I could not generate a response.';
}

export async function generateSummary(text: string) {
  const payload = { text: basePrompt('Summarize the following text', text) };
  const response = await groqClient.post('/summarize', payload);
  return response.data?.summary || 'No summary available.';
}

export async function fixGrammar(text: string) {
  const payload = { text: basePrompt('Fix grammar and improve style', text) };
  const response = await groqClient.post('/grammar', payload);
  return response.data?.corrected || 'No corrected text returned.';
}

export async function explainCode(code: string, language: string) {
  const payload = { text: basePrompt(`Explain this ${language} code`, code) };
  const response = await groqClient.post('/explain', payload);
  return response.data?.explanation || 'No explanation returned.';
}
