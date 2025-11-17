import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { boardService } from '../services/boardService';
import type { Board } from '../types/index.js';
import { useAuth } from '../context/AuthContext';
import Loading from '../components/Loading';
import Button from '../components/Button';

const BoardDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [board, setBoard] = useState<Board | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (id && !hasFetchedRef.current) {
      hasFetchedRef.current = true;
      fetchBoard(Number.parseInt(id));
    }
  }, [id]);

  const fetchBoard = async (boardId: number) => {
    try {
      setLoading(true);
      setError('');
      const data = await boardService.getBoard(boardId);
      setBoard(data);
    } catch (err: any) {
      setError('Failed to load board');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!board || !window.confirm('Are you sure you want to delete this post?')) return;

    try {
      setDeleting(true);
      await boardService.deleteBoard(board.id);
      navigate('/');
    } catch (err: any) {
      alert('Failed to delete board');
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) return <Loading />;

  if (error || !board) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-red-600 text-lg">{error || 'Board not found'}</p>
          <Link to="/" className="text-blue-600 hover:underline mt-4 inline-block">
            Go back to list
          </Link>
        </div>
      </div>
    );
  }

  const isAuthor = isAuthenticated && user?.id === board.author.id;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-4">
          <Link to="/" className="text-blue-600 hover:underline">
            ← Back to list
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="border-b pb-4 mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{board.title}</h1>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <div className="flex items-center space-x-4">
                <span>By {board.author.username}</span>
                <span>{formatDate(board.createdAt)}</span>
              </div>
              <span className="flex items-center">
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                {board.viewCount}
              </span>
            </div>
          </div>

          <div className="prose max-w-none mb-8">
            <p className="text-gray-700 whitespace-pre-wrap">{board.content}</p>
          </div>

          {board.createdAt !== board.updatedAt && (
            <p className="text-sm text-gray-500 mb-4">
              Last updated: {formatDate(board.updatedAt)}
            </p>
          )}

          {isAuthor && (
            <div className="flex space-x-3 pt-4 border-t">
              <Link to={`/boards/${board.id}/edit`}>
                <Button variant="secondary">Edit</Button>
              </Link>
              <Button variant="danger" onClick={handleDelete} disabled={deleting}>
                {deleting ? 'Deleting...' : 'Delete'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BoardDetail;
