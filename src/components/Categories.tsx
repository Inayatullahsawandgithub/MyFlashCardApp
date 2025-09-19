import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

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

interface PendingActivation {
  id: number;
  userEmail: string;
  categoryId: number;
  categoryName: string;
  receiptFileName: string;
  transactionId: string;
  status: 'pending';
}

function Categories() {
  const navigate = useNavigate();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [price] = useState(5); // Adjustable price per category

  const [categories] = useState<Category[]>([
    {
      id: 1,
      name: 'Verbs',
      isLocked: true,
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
      isLocked: true,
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
      isLocked: true,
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
  ]);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!currentUser.email) {
      navigate('/login');
    }
  }, [navigate]);

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const purchasedCategories = currentUser.purchasedCategories || [];

  const handleUnlockClick = (category: Category) => {
    if (category.isLocked) {
      setSelectedCategory(category);
      setReceiptFile(null);
      setShowPaymentModal(true);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReceiptFile(e.target.files[0]);
    }
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiptFile || !selectedCategory) return;

    const transactionId = 'TXN-' + Date.now();
    const pendingActivations = JSON.parse(localStorage.getItem('pendingActivations') || '[]');
    const newPending: PendingActivation = {
      id: Date.now(),
      userEmail: currentUser.email,
      categoryId: selectedCategory.id,
      categoryName: selectedCategory.name,
      receiptFileName: receiptFile.name,
      transactionId,
      status: 'pending',
    };
    pendingActivations.push(newPending);
    localStorage.setItem('pendingActivations', JSON.stringify(pendingActivations));

    console.log('Pending activation submitted:', newPending);
    alert('Receipt submitted! Admin will review and activate the category.');
    setShowPaymentModal(false);
  };

  return (
    <div className="w-screen h-screen bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')] bg-cover bg-center bg-fixed relative overflow-y-auto parallax">
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div> 
      <div className="container mx-auto relative z-10 p-6">
        <h2 className="text-4xl font-extrabold text-white text-center mb-10 animate-fadeIn drop-shadow-lg">
          Flashcard Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const isUnlocked = purchasedCategories.includes(category.id);
            return (
              <div
                key={category.id}
                className="relative bg-white/15 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-white/20 transition-all duration-300 hover:shadow-[0_0_20px_rgba(99,102,241,0.7)] hover:scale-105 animate-slideUp"
              >
                {!isUnlocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl" style={{ pointerEvents: 'none' }}>
                    <span className="text-white text-xl font-semibold drop-shadow-md">Locked - Purchase to Unlock</span>
                  </div>
                )}
                <h3 className="text-2xl font-semibold text-white mb-6 text-center drop-shadow-md">{category.name}</h3>
                <div className="space-y-4">
                  {category.flashcards.slice(0, 3).map((flashcard) => (
                    <div key={flashcard.id} className="relative perspective-1000">
                      <div className="relative w-full h-24 transition-transform duration-500 transform-style-preserve-3d hover:rotate-y-180">
                        <div className="absolute w-full h-full bg-white/20 rounded-lg p-3 flex items-center justify-center backface-hidden shadow-inner">
                          <span className="text-white text-lg font-medium">{flashcard.front}</span>
                        </div>
                        <div className="absolute w-full h-full bg-blue-600/80 rounded-lg p-3 flex items-center justify-center backface-hidden rotate-y-180 shadow-inner">
                          <span className="text-white text-lg font-medium">{flashcard.back}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {isUnlocked ? (
                  <button
                    onClick={() => navigate(`/category/${category.id}`)}
                    className="mt-6 w-full py-3 text-white font-semibold rounded-lg bg-green-600 hover:bg-green-700 transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    View Category
                  </button>
                ) : (
                  <button
                    onClick={() => handleUnlockClick(category)}
                    className="mt-6 w-full py-3 text-white font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    Unlock Category
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {showPaymentModal && selectedCategory && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 w-full max-w-md border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">Unlock {selectedCategory.name}</h3>
            <p className="text-white mb-2">Price: ${price}</p>
            <p className="text-white mb-4">Send payment to:</p>
            <p className="text-white font-semibold mb-4">PayPal: your-paypal-inayatullah@gmial.com</p>
            <form onSubmit={handleSubmitPayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-1">Upload Payment Receipt</label>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={handleFileChange}
                  required
                  className="w-full p-2 bg-white/20 text-white rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                {receiptFile && <p className="text-sm text-gray-300 mt-1">Selected: {receiptFile.name}</p>}
              </div>
              <button
                type="submit"
                disabled={!receiptFile}
                className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-gray-500 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300"
              >
                Submit Receipt
              </button>
            </form>
            <button
              onClick={() => setShowPaymentModal(false)}
              className="w-full mt-4 py-2 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all duration-300"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Categories;