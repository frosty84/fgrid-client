import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

export default function App() {
  const [matrix, setMatrix] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    fetchMatrix();
  }, []);

  const fetchMatrix = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/grid/matrix`, {
        headers: { 'Accept': 'application/json' }
      });
      setMatrix(response.data);
      setErrorMessage('');
    } catch (error) {
      console.error('Failed to fetch matrix', error);
      setErrorMessage('Failed to fetch matrix. Please ensure the backend is running and accessible.');
    }
  };

  const handleCellClick = async (x, y) => {
    try {
      await axios.put(
          `${API_BASE_URL}/grid/click`,
          { x, y },
          {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            }
          }
      );
      fetchMatrix(); // Refresh grid
    } catch (error) {
      console.error('Failed to update cell', error);
      setErrorMessage('Failed to update cell. Please check backend connectivity.');
    }
  };

  return (
      <div className="p-4">
        <h1 className="text-xl font-bold mb-4">Interactive Grid</h1>
        {errorMessage && (
            <div className="text-red-600 mb-4">
              {errorMessage}
            </div>
        )}
        <div className="grid grid-cols-50 gap-px">
          {matrix.map((row, x) =>
              row.map((value, y) => (
                  <div
                      key={`${x}-${y}`}
                      className="w-6 h-6 text-xs flex items-center justify-center border border-gray-300 cursor-pointer hover:bg-blue-100"
                      onClick={() => handleCellClick(x, y)}
                  >
                    {value > 0 ? value : ''}
                  </div>
              ))
          )}
        </div>
      </div>
  );
}
