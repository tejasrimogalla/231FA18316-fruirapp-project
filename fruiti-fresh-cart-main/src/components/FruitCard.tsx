import type { Fruit } from "@/data/fruits";

interface FruitCardProps {
  fruit: Fruit;
  onAddToCart: (id: number) => void;
}

const FruitCard = ({ fruit, onAddToCart }: FruitCardProps) => {
  return (
    <div className="bg-card rounded-2xl border border-border p-4 flex flex-col items-center transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-card-hover)] shadow-[var(--shadow-card)]">
      <div className="w-full aspect-square flex items-center justify-center p-4">
        <img
          src={fruit.image}
          alt={fruit.name}
          className="w-3/4 h-3/4 object-contain"
        />
      </div>
      <h3 className="text-lg font-bold text-card-foreground mt-2">{fruit.name}</h3>
      <p className="text-base mt-1">
        <span className="text-primary font-extrabold text-xl">{fruit.price}</span>
        <span className="text-muted-foreground text-sm"> {fruit.unit}</span>
      </p>
      <button
        onClick={() => onAddToCart(fruit.id)}
        className="mt-4 w-full bg-secondary text-secondary-foreground font-bold py-2.5 rounded-xl text-sm hover:opacity-90 transition-opacity"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default FruitCard;
