import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-green-800 mb-6">
            Plant Disease Detection
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Upload a photo of your plant and our AI-powered system will detect 
            any diseases and provide you with accurate results.
          </p>
          
          <div className="flex justify-center gap-4">
            <Link 
              href="/login"
              className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-green-700 transition"
            >
              Login
            </Link>
            <Link 
              href="/signup"
              className="bg-white text-green-600 border-2 border-green-600 px-8 py-3 rounded-lg text-lg hover:bg-green-50 transition"
            >
              Sign Up
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">📷</div>
            <h3 className="text-xl font-semibold mb-2">Upload Image</h3>
            <p className="text-gray-600">Simply upload a photo of your plant leaf</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2">AI Analysis</h3>
            <p className="text-gray-600">Our model analyzes the image instantly</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Get Results</h3>
            <p className="text-gray-600">Receive accurate disease predictions</p>
          </div>
        </div>
      </div>
    </div>
  );
}