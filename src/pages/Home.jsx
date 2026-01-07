import CategoryCard from "../components/CategoryCard";

const categories = [
  {
    title: "Clothing",
    image:
      "https://images.unsplash.com/photo-1521334884684-d80222895322",
  },
  {
    title: "Electronics",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
  },
  {
    title: "Grocery",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e",
  },
  {
    title: "Books",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794",
  },
  {
    title: "Alcohol",
    image:
      "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-indigo-600 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Everything You Need, One Place
        </h1>
        <p className="text-lg opacity-90">
          Shop clothes, electronics, groceries, books & more
        </p>
      </section>

      {/* Categories */}
      <section className="px-8 py-12 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Shop by Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <CategoryCard key={cat.title} {...cat} />
          ))}
        </div>
      </section>
    </div>
  );
}
