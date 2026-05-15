import { huggingFaceClient } from '@/services/axios';

function arrayBufferToBase64(buffer: ArrayBuffer) {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}

export async function generateImage(prompt: string) {
  const response = await huggingFaceClient.post('', { inputs: prompt }, { responseType: 'arraybuffer' });
  const base64 = arrayBufferToBase64(response.data);
  return `data:image/png;base64,${base64}`;
}
