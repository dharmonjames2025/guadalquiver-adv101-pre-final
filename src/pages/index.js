import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="text-center text-white">
        <h1 className="text-5xl font-bold mb-6">Welcome to My App</h1>
        <p className="text-xl mb-8 opacity-90">
          Manage your tasks efficiently with our to-do application
        </p>
        <Link href="/todos">
          <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-all transform hover:scale-105">
            Go to To-Do App →
          </button>
        </Link>
      </div>
    </div>
  );
}
