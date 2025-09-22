export default function HomePage() {
  return (
    <div className="text-center">
      {/* Hero Section */}
      <h1 className="text-4xl font-bold mb-4">Welcome to Shoe Style</h1>
      <p className="text-lg mb-6">
        Step into comfort and fashion with our premium collection of shoes for
        every occasion.
      </p>
      <img
        src="shoe.jpeg"
        alt="Shoes"
        className="mx-auto rounded-lg shadow-lg w-96 mb-6"
      />

      {/* Featured Shoes */}
      <h2 className="text-2xl font-semibold mb-4">Featured Shoes</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="border p-4 rounded-lg shadow hover:shadow-lg">
          <h3 className="font-bold">Running Shoes</h3>
          <p className="text-gray-600">Lightweight & durable</p>
        </div>
        <div className="border p-4 rounded-lg shadow hover:shadow-lg">
          <h3 className="font-bold">Formal Shoes</h3>
          <p className="text-gray-600">Elegant for office & events</p>
        </div>
        <div className="border p-4 rounded-lg shadow hover:shadow-lg">
          <h3 className="font-bold">Sneakers</h3>
          <p className="text-gray-600">Trendy & comfortable</p>
        </div>
        <div className="border p-4 rounded-lg shadow hover:shadow-lg">
          <h3 className="font-bold">Sandals</h3>
          <p className="text-gray-600">Casual wear for summer</p>
        </div>
      </div>
    </div>
  );
}
