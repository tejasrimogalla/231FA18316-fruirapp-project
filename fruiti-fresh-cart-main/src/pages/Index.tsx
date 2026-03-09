import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import FruitList from "@/components/FruitList";

const Index = () => {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (_id: number) => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartCount={cartCount} />
      <HeroBanner />
      <FruitList onAddToCart={handleAddToCart} />
    </div>
  );
};

export default Index;
