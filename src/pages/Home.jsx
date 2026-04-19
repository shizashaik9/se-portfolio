export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <h1 className="text-5xl font-bold mb-4">
        Software Engineering Portfolio
      </h1>

      <p className="text-gray-600 mb-6">
        Interactive learning for all 5 units
      </p>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <p className="font-medium">
          Navigate using sidebar to explore topics
        </p>
      </div>
    </div>
  );
}