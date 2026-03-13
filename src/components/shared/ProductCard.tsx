import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link href={`/product/${product.slug}`} className="group block space-y-4 animate-fade-in">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {product.isRare && (
          <Badge className="absolute top-4 left-4 bg-accent text-white border-none rounded-none px-3 py-1 text-[10px] uppercase tracking-widest font-normal">
            Rare Find
          </Badge>
        )}
        {product.isLimited && (
          <Badge className="absolute top-4 left-4 bg-primary text-white border-none rounded-none px-3 py-1 text-[10px] uppercase tracking-widest font-normal">
            Limited Edition
          </Badge>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
      </div>
      
      <div className="space-y-1">
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{product.origin}</p>
        <div className="flex justify-between items-baseline">
          <h3 className="font-headline text-xl text-primary">{product.name}</h3>
          <p className="text-sm font-light">${product.price}</p>
        </div>
      </div>
    </Link>
  );
};