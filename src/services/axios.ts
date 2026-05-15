import axios from 'axios';

const groqClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_GROQ_API_URL,
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_GROQ_API_KEY}`
  }
});

groqClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Unexpected error';
    return Promise.reject(new Error(message));
  }
);

const huggingFaceClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_HUGGINGFACE_API_URL,
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_HUGGINGFACE_API_KEY}`
  }
});

huggingFaceClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.error || error.message || 'Unexpected error';
    return Promise.reject(new Error(message));
  }
);

export { groqClient, huggingFaceClient };
