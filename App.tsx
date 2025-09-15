
import React, { useState, useCallback } from 'react';
import { Input } from './components/Input';
import { Button } from './components/Button';
import { ResultCard } from './components/ResultCard';
import { PizzaIcon } from './components/icons/PizzaIcon';

const App: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [food, setFood] = useState<string>('');
  const [color, setColor] = useState<string>('');
  const [personality, setPersonality] = useState<string>('');

  const canGenerate = name.trim() !== '' && food.trim() !== '' && color.trim() !== '';

  const handleGenerate = useCallback(() => {
    if (canGenerate) {
      const newPersonality = `${name} is basically a walking ${food} in a ${color} outfit.`;
      setPersonality(newPersonality);
    }
  }, [name, food, color, canGenerate]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-gradient-to-br from-orange-100 to-amber-200">
      <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-2xl p-8 transform transition-all hover:scale-105 duration-300">
        <div className="flex items-center justify-center gap-3 mb-6">
          <PizzaIcon className="h-10 w-10 text-orange-500" />
          <h1 className="text-3xl font-bold text-gray-800 text-center">
            Food Personality
          </h1>
        </div>
        <p className="text-center text-gray-500 mb-8">
          Discover your delicious alter ego!
        </p>
        <div className="space-y-6">
          <Input
            id="name"
            label="What's your name?"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Alex"
          />
          <Input
            id="food"
            label="Your favorite food?"
            value={food}
            onChange={(e) => setFood(e.target.value)}
            placeholder="e.g., pizza"
          />
          <Input
            id="color"
            label="And your favorite color?"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            placeholder="e.g., red"
          />
        </div>
        <div className="mt-8">
          <Button onClick={handleGenerate} disabled={!canGenerate}>
            Generate My Personality
          </Button>
        </div>
        {personality && (
          <div className="mt-8">
             <ResultCard text={personality} />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
