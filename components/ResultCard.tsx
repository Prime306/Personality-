
import React from 'react';

interface ResultCardProps {
  text: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({ text }) => {
  return (
    <div className="p-5 bg-orange-100 border-l-4 border-orange-500 text-orange-800 rounded-r-lg shadow-inner">
      <p className="text-center font-semibold italic">"{text}"</p>
    </div>
  );
};
