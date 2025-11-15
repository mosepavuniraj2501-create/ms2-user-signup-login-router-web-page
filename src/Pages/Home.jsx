export default function Home({ user }) {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-blue-500 to-indigo-600">
      <div className="bg-white rounded-lg shadow-lg p-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Welcome, {user}!
        </h1>
        <p className="text-gray-600 text-lg">
          You have successfully logged in. Use the navbar to explore.
        </p>
      </div>
    </div>
  );
}
