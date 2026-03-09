import { fruits } from "@/data/fruits";
import FruitCard from "./FruitCard";

interface FruitListProps {
  onAddToCart: (id: number) => void;
}

const FruitList = ({ onAddToCart }: FruitListProps) => {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">Featured Fruits</h2>
        <button className="border border-border text-foreground font-semibold px-5 py-2 rounded-xl text-sm hover:bg-muted transition-colors">
          View All
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {fruits.map((fruit) => (
          <FruitCard key={fruit.id} fruit={fruit} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
};

export default FruitList;
