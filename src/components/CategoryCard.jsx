export default function CategoryCard({ title, image }) {
  return (
    <div className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer">
      <div className="h-44 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover group-hover:scale-110 transition duration-300"
        />
      </div>

      <div className="p-4 text-center bg-white">
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
    </div>
  );
}
