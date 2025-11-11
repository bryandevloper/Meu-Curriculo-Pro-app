import type { User, ResumeData } from './types';
import { API_BASE_URL } from './apiConfig';

// Helper function to handle fetch responses with detailed logging
async function handleResponse<T>(response: Response): Promise<T> {
  const responseText = await response.text();
  
  // Log the full response for debugging purposes
  console.log(`Response from ${response.url}:`, {
    status: response.status,
    statusText: response.statusText,
    headers: Object.fromEntries(response.headers.entries()),
    body: responseText,
  });

  if (!response.ok) {
    try {
      // If the server returns a JSON error, parse and throw it
      const errorData = JSON.parse(responseText);
      const errorMessage = errorData.message || `Erro ${response.status}: ${response.statusText}`;
      throw new Error(errorMessage);
    } catch (e) {
      // If the body is not JSON (e.g., a PHP error page), throw a generic error
      // and let the developer inspect the logged response body.
      throw new Error(`Erro no servidor: ${response.status} ${response.statusText}. A resposta não foi um JSON válido, o que geralmente indica um erro no PHP. Verifique o log no console acima para ver o corpo da resposta e os logs de erro do XAMPP/Apache.`);
    }
  }

  try {
    // For successful responses, parse the JSON body
    return JSON.parse(responseText) as T;
  } catch (e) {
    // This case handles when response.ok is true but the body is not valid JSON
    throw new Error('A resposta do servidor foi bem-sucedida, mas o formato não é um JSON válido. Verifique o log do console.');
  }
}


export const login = async (email: string, password_sent: string): Promise<User> => {
  const response = await fetch(`${API_BASE_URL}/login.php`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password: password_sent }),
  });
  return handleResponse<User>(response);
};

export const register = async (name: string, email: string, password_sent: string): Promise<{ success: boolean; message: string }> => {
  const response = await fetch(`${API_BASE_URL}/register.php`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, password: password_sent }),
  });
  return handleResponse<{ success: boolean; message: string }>(response);
};

export const getResumes = async (userId: number): Promise<ResumeData[]> => {
  const response = await fetch(`${API_BASE_URL}/get_resumes.php?userId=${userId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await handleResponse<{resumes: ResumeData[]}>(response);
  return data.resumes || [];
};

export const saveResume = async (resume: ResumeData, userId: number): Promise<ResumeData> => {
  const response = await fetch(`${API_BASE_URL}/save_resume.php`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ resume, userId }),
  });
  return handleResponse<ResumeData>(response);
};

export const deleteResume = async (id: string, userId: number): Promise<{ success: boolean }> => {
  const response = await fetch(`${API_BASE_URL}/delete_resume.php`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ resumeId: id, userId }),
  });
  return handleResponse<{ success: boolean }>(response);
};