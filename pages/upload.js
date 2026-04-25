import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function Upload() {
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select an image');
      return;
    }

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('https://plant-disease-detection-web-backend.onrender.com/api/predict', {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Prediction failed');
        return;
      }

      setResult(data);
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-green-600 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Plant Disease Detection</h1>
          <div className="flex items-center gap-4">
            <Link href="/history" className="hover:underline">History</Link>
            <button onClick={handleLogout} className="hover:underline">Logout</button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto p-8">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Upload Plant Image</h2>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Select Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>

            {preview && (
              <div className="mb-6">
                <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !file}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
            >
              {loading ? 'Analyzing...' : 'Detect Disease'}
            </button>
          </form>

          {result && (
            <div className="mt-6 p-6 bg-green-100 rounded-lg">
              <h3 className="text-xl font-bold mb-2">Result</h3>
              <p className="text-lg">
                <span className="font-semibold">Disease:</span> {result.prediction}
              </p>
              <p className="text-gray-600">
                Confidence: {(result.confidence * 100).toFixed(2)}%
              </p>
              <img 
                src={result.image_url} 
                alt="Uploaded" 
                className="mt-4 max-h-48 mx-auto rounded-lg"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}