import type {ApiResponse} from '../models/ApiResponse';
import type {DetailThread, Thread} from '../models/Thread';
import api from './api';


export const threadService = {
  getAllThreads: async (): Promise<ApiResponse<Thread[]>> => {
    const response = await api.get('/threads');
    return response.data;
  },

  getThreadDetail: async (id: string): Promise<ApiResponse<DetailThread>> => {
    const response = await api.get(`/threads/${id}`);
    return response.data;
  },

  createThread: async (
    payload: {
        title: string,
        body: string,
        category?: string
    }): Promise<ApiResponse<Thread>> => {
    const response = await api.post('/treads', payload);
    return response.data;
  },
};
