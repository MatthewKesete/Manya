
import { useState, useEffect } from 'react';
import { QuestData } from '../types/db';
import { firebaseService } from '../services/firebase';

export const useCurriculum = (worldId: string) => {
  const [nodes, setNodes] = useState<QuestData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchNodes = async () => {
      try {
        setLoading(true);
        const data = await firebaseService.getCurriculum(worldId);
        if (mounted) {
          setNodes(data);
        }
      } catch (err) {
        if (mounted) {
          setError('Failed to load learning map.');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchNodes();

    return () => {
      mounted = false;
    };
  }, [worldId]);

  return { nodes, loading, error };
};
