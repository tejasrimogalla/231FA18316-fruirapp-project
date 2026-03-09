import { ShoppingCart, Search, User } from "lucide-react";

interface NavbarProps {
  cartCount: number;
}

const Navbar = ({ cartCount }: NavbarProps) => {
  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border px-4 md:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-2xl">🍊</span>
          <span className="text-xl md:text-2xl font-extrabold text-foreground">
            Fruit<span className="text-primary">Store</span>
          </span>
        </div>

        {/* Nav Links - hidden on mobile */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
          <a href="#" className="text-primary border-b-2 border-primary pb-0.5">Home</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Shop</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">About</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact</a>
        </div>

        {/* Search + Icons */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center bg-muted rounded-full px-4 py-2 gap-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search fruits..."
              className="bg-transparent outline-none text-sm w-32 lg:w-48 text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
            <User className="w-5 h-5" />
          </button>
          <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
