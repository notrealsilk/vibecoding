import api from './api';
import type { ApiResponse, Board, BoardRequest, PageResponse } from '../types/index.js';

export const boardService = {
  // 게시글 목록 조회
  getBoards: async (page: number = 0, size: number = 10): Promise<PageResponse<Board>> => {
    const response = await api.get<ApiResponse<PageResponse<Board>>>('/boards', {
      params: { page, size },
    });
    return response.data.data;
  },

  // 게시글 상세 조회
  getBoard: async (id: number): Promise<Board> => {
    const response = await api.get<ApiResponse<Board>>(`/boards/${id}`);
    return response.data.data;
  },

  // 게시글 작성
  createBoard: async (data: BoardRequest): Promise<Board> => {
    const response = await api.post<ApiResponse<Board>>('/boards', data);
    return response.data.data;
  },

  // 게시글 수정
  updateBoard: async (id: number, data: BoardRequest): Promise<Board> => {
    const response = await api.put<ApiResponse<Board>>(`/boards/${id}`, data);
    return response.data.data;
  },

  // 게시글 삭제
  deleteBoard: async (id: number): Promise<void> => {
    await api.delete(`/boards/${id}`);
  },
};
