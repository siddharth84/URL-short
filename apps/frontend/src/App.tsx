import UrlForm from './components/UrlForm';

function App() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full flex flex-col items-center gap-8 animate-fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            Link Shortener
          </h1>
          <p className="text-gray-400 text-lg">
            Make your links short, manageable, and trackable.
          </p>
        </div>

        <UrlForm />
      </div>

      <footer className="mt-16 text-gray-600 text-sm">
        Built with React, Vite & Tailwind CSS
      </footer>
    </div>
  );
}

export default App;
