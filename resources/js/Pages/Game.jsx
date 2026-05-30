import { useState, useEffect } from 'react';
import axios from 'axios';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Game() {
  const [wood, setWood] = useState(0);
  const [stone, setStone] = useState(0);
  const [food, setFood] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    try {
      const response = await axios.get('/api/resources');
      const resources = response.data;

      resources.forEach(res => {
        if (res.name === 'wood') setWood(res.amount);
        if (res.name === 'stone') setStone(res.amount);
        if (res.name === 'food') setFood(res.amount);
      });
      setLoading(false);
    } catch (error) {
      console.error('Error loading resources:', error);
    }
  };

  const gatherWood = async () => {
    try {
      await axios.post('/api/gather/wood');
      loadResources(); // Refresh resources
    } catch (error) {
      console.error('Error gathering wood:', error);
    }
  };

  if (loading) {
    return <div>Loading game...</div>;
  }

  return (
    <AuthenticatedLayout>
      <div className="py-12">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
            <div className="p-6 text-gray-900">
              <h1 className="text-2xl font-bold mb-4">Stellar Colony</h1>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-green-100 p-4 rounded">
                  <h2 className="text-xl">🪵 Wood: {wood}</h2>
                </div>
                <div className="bg-gray-100 p-4 rounded">
                  <h2 className="text-xl">🪨 Stone: {stone}</h2>
                </div>
                <div className="bg-yellow-100 p-4 rounded">
                  <h2 className="text-xl">🍎 Food: {food}</h2>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={gatherWood}
                  className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                >
                  Gather Wood (+5)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}