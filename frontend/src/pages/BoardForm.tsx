import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { boardService } from '../services/boardService';
import type { BoardRequest } from '../types/index.js';
import Input from '../components/Input';
import Button from '../components/Button';
import Loading from '../components/Loading';

const BoardForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<BoardRequest>();
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(isEditMode);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditMode && id) {
      fetchBoard(parseInt(id));
    }
  }, [id, isEditMode]);

  const fetchBoard = async (boardId: number) => {
    try {
      setFetchLoading(true);
      const board = await boardService.getBoard(boardId);
      setValue('title', board.title);
      setValue('content', board.content);
    } catch (err: any) {
      setError('Failed to load board');
    } finally {
      setFetchLoading(false);
    }
  };

  const onSubmit = async (data: BoardRequest) => {
    try {
      setLoading(true);
      setError('');

      if (isEditMode && id) {
        await boardService.updateBoard(parseInt(id), data);
      } else {
        await boardService.createBoard(data);
      }

      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'create'} board`);
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            {isEditMode ? 'Edit Post' : 'Create New Post'}
          </h1>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Input
              label="Title"
              type="text"
              placeholder="Enter post title"
              {...register('title', {
                required: 'Title is required',
                minLength: {
                  value: 1,
                  message: 'Title must be at least 1 character',
                },
                maxLength: {
                  value: 200,
                  message: 'Title must not exceed 200 characters',
                },
              })}
              error={errors.title?.message}
            />

            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Content
              </label>
              <textarea
                placeholder="Write your content here..."
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[300px] ${
                  errors.content ? 'border-red-500' : 'border-gray-300'
                }`}
                {...register('content', {
                  required: 'Content is required',
                  minLength: {
                    value: 1,
                    message: 'Content is required',
                  },
                })}
              />
              {errors.content && (
                <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
              )}
            </div>

            <div className="flex space-x-3">
              <Button type="submit" disabled={loading}>
                {loading ? 'Saving...' : isEditMode ? 'Update' : 'Create'}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BoardForm;
