import React from 'react'; // Ensure React is imported
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'; // Removed useNavigate since navigation is now in navbar

interface Flashcard {
  id: number;
  front: string;
  back: string;
}

interface Category {
  id: number;
  name: string;
  isLocked: boolean;
  flashcards: Flashcard[];
}

// Error Boundary Component
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean; error: string | null }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="text-white text-center mt-10">
          <h2 className="text-2xl font-bold">Something went wrong!</h2>
          <p>Error: {this.state.error}</p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="mt-4 px-4 py-2 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-all duration-300"
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function FlashcardView() {
  const { id } = useParams<{ id: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const purchasedCategories = currentUser.purchasedCategories || [];
  const [flippedCards, setFlippedCards] = useState<{ [key: number]: boolean }>({});

  useEffect(() => {
    const categories = [
      {
        id: 1,
        name: 'Verbs',
        isLocked: false,
        flashcards: [
          { id: 1, front: 'Run', back: 'To move quickly on foot' },
          { id: 2, front: 'Sing', back: 'To produce musical sounds' },
          { id: 3, front: 'Write', back: 'To create text' },
          { id: 4, front: 'Eat', back: 'To consume food' },
          { id: 5, front: 'Jump', back: 'To leap into the air' },
          { id: 6, front: 'Read', back: 'To look at and understand text' },
          { id: 7, front: 'Dance', back: 'To move rhythmically' },
          { id: 8, front: 'Swim', back: 'To move through water' },
          { id: 9, front: 'Cook', back: 'To prepare food' },
          { id: 10, front: 'Sleep', back: 'To rest the body' },
          { id: 11, front: 'Walk', back: 'To move on foot' },
          { id: 12, front: 'Laugh', back: 'To express amusement' },
        ],
      },
      {
        id: 2,
        name: 'Nouns',
        isLocked: false,
        flashcards: [
          { id: 13, front: 'Dog', back: 'A common domestic animal' },
          { id: 14, front: 'Car', back: 'A motor vehicle' },
          { id: 15, front: 'House', back: 'A building for living' },
          { id: 16, front: 'Book', back: 'A written work' },
          { id: 17, front: 'Tree', back: 'A large plant' },
          { id: 18, front: 'Chair', back: 'A piece of furniture' },
          { id: 19, front: 'Table', back: 'A flat surface' },
          { id: 20, front: 'Phone', back: 'A communication device' },
          { id: 21, front: 'Cat', back: 'A small domestic animal' },
          { id: 22, front: 'River', back: 'A large stream of water' },
          { id: 23, front: 'School', back: 'A place for learning' },
          { id: 24, front: 'Bag', back: 'A container for carrying items' },
        ],
      },
      {
        id: 3,
        name: 'Adjectives',
        isLocked: false,
        flashcards: [
          { id: 25, front: 'Big', back: 'Large in size' },
          { id: 26, front: 'Small', back: 'Little in size' },
          { id: 27, front: 'Beautiful', back: 'Pleasing to the eye' },
          { id: 28, front: 'Happy', back: 'Feeling joy' },
          { id: 29, front: 'Sad', back: 'Feeling sorrow' },
          { id: 30, front: 'Fast', back: 'Moving quickly' },
          { id: 31, front: 'Slow', back: 'Moving slowly' },
          { id: 32, front: 'Bright', back: 'Full of light' },
          { id: 33, front: 'Dark', back: 'Lacking light' },
          { id: 34, front: 'Cold', back: 'Low temperature' },
          { id: 35, front: 'Warm', back: 'Moderate temperature' },
          { id: 36, front: 'Loud', back: 'Strong sound' },
        ],
      },
    ];
    const selected = categories.find(c => c.id === parseInt(id || '0'));
    if (!selected || !purchasedCategories.includes(selected.id)) {
      window.location.href = '/categories'; // Fallback without navigate
    } else {
      setCategory(selected);
    }
  }, [id]);

  if (!category) return <div className="text-white text-center mt-10">Loading...</div>;

  const handleCardClick = (cardId: number) => {
    setFlippedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  return (
    <ErrorBoundary>
      <div className="w-screen h-screen bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')] bg-cover bg-center bg-no-repeat p-4 overflow-y-auto">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-8 animate-fadeIn">{category.name} Flashcards</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.flashcards.map((flashcard) => (
              <div
                key={flashcard.id}
                className="relative bg-white/10 rounded-xl p-4 shadow-xl border-2 border-yellow-300 cursor-pointer"
                onClick={() => handleCardClick(flashcard.id)}
              >
                <div className="relative w-full h-32">
                  <div
                    className={`absolute w-full h-full bg-white/40 rounded-lg p-4 flex items-center justify-center ${flippedCards[flashcard.id] ? 'hidden' : ''}`}
                  >
                    <span className="text-white text-lg font-medium">{flashcard.front}</span>
                  </div>
                  <div
                    className={`absolute w-full h-full bg-blue-600/90 rounded-lg p-4 flex items-center justify-center ${flippedCards[flashcard.id] ? '' : 'hidden'}`}
                  >
                    <span className="text-white text-lg font-medium">{flashcard.back}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default FlashcardView;