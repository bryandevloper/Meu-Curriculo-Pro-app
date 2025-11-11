import type { User, ResumeData } from './types';

// Simula um banco de dados em memória
let mockResumes: ResumeData[] = [
    {
        id: 'resume-1',
        personalData: { id: 'pd-1', name: 'João da Silva', email: 'joao@example.com', phone: '11 98765-4321', address: 'Rua Exemplo, 123', role: 'Desenvolvedor Frontend', objective: 'Buscar novas oportunidades em uma empresa de tecnologia inovadora, onde eu possa aplicar minhas habilidades em React e TypeScript para criar soluções de alta qualidade.' },
        education: [{ id: 'edu-1', institution: 'Universidade Exemplo', degree: 'Ciência da Computação', startDate: 'Fev 2018', endDate: 'Dez 2022' }],
        experience: [{ id: 'exp-1', company: 'Empresa Tech', role: 'Desenvolvedor Frontend Jr.', startDate: 'Jan 2022', endDate: 'Atual', description: 'Desenvolvimento e manutenção de componentes React para a plataforma principal da empresa, utilizando TypeScript e Redux para gerenciamento de estado.' }],
        skills: ['React', 'TypeScript', 'Node.js', 'SQL', 'Git'],
        languages: ['Português Nativo', 'Inglês Avançado'],
        courses: ['Curso de React Avançado - 2023'],
        createdAt: new Date().toISOString(),
    }
];
let nextUserId = 2;
let nextResumeId = 2;

// Simula um banco de dados de usuários.
const users: { [email: string]: User & { password?: string } } = {
    'user@example.com': { id: 1, email: 'user@example.com', name: 'Usuário de Teste', password: 'password123' }
};

const simulateDelay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const mockLogin = async (email: string, password_sent: string): Promise<User> => {
    await simulateDelay(500);
    const user = users[email];
    if (user && user.password === password_sent) {
        // Nunca retorne a senha para o frontend
        const { password, ...userWithoutPassword } = user;
        return Promise.resolve(userWithoutPassword);
    } else {
        return Promise.reject(new Error("E-mail ou senha inválidos."));
    }
};

export const mockRegister = async (email: string, password_sent: string): Promise<{ success: boolean }> => {
    await simulateDelay(500);
    if (users[email]) {
        return Promise.reject(new Error("Este e-mail já está cadastrado."));
    }
    users[email] = { id: nextUserId++, email: email, name: email.split('@')[0], password: password_sent };
    return Promise.resolve({ success: true });
};

export const mockGetResumes = async (userId: number): Promise<ResumeData[]> => {
    await simulateDelay(500);
    // Em um app real, os currículos seriam filtrados por userId
    return Promise.resolve(JSON.parse(JSON.stringify(mockResumes))); // Retorna uma cópia para evitar mutações
};

export const mockSaveResume = async (resume: ResumeData, userId: number): Promise<ResumeData> => {
    await simulateDelay(500);
    const existingIndex = mockResumes.findIndex(r => r.id === resume.id);
    if (existingIndex !== -1) {
        // Atualiza um currículo existente
        mockResumes[existingIndex] = { ...resume, createdAt: new Date().toISOString() };
        return Promise.resolve(mockResumes[existingIndex]);
    } else {
        // Cria um novo currículo
        const newResume = { ...resume, id: `resume-${nextResumeId++}`, createdAt: new Date().toISOString() };
        mockResumes.push(newResume);
        return Promise.resolve(newResume);
    }
};

export const mockDeleteResume = async (id: string, userId: number): Promise<{ success: boolean }> => {
    await simulateDelay(500);
    const initialLength = mockResumes.length;
    mockResumes = mockResumes.filter(r => r.id !== id);
    if (mockResumes.length < initialLength) {
        return Promise.resolve({ success: true });
    } else {
        return Promise.reject(new Error("Currículo não encontrado para exclusão."));
    }
};