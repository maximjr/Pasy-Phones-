import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star, RefreshCcw, CreditCard } from "lucide-react";
import { Product } from "../data/mockData";
import { cn } from "../lib/utils";
import React from "react";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

export default function ProductCard({ product, ...props }: { product: Product } & React.HTMLAttributes<HTMLDivElement>) {
  const [isHovered, setIsHovered] = useState(false);
  const [activeColor, setActiveColor] = useState(product.colors?.[0] || "");
  
  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
  const monthlyPayment = Math.round(product.price / 24);

  return (
    <div 
      className="group relative flex flex-col transition-all duration-500 rounded-3xl p-3 hover:bg-white hover:shadow-xl hover:shadow-black/5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-50/50 mb-5 border border-border">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
          {product.isNew && (
            <Badge variant="default">New Release</Badge>
          )}
          {discount > 0 && (
            <Badge variant="destructive">{discount}% OFF</Badge>
          )}
          {product.stock && product.stock < 10 && (
            <Badge variant="secondary" className="bg-orange-100 text-orange-700">Only {product.stock} left</Badge>
          )}
        </div>

        {/* Action Buttons (Right) */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
          <button 
            className="p-2.5 rounded-full bg-white/80 backdrop-blur-md hover:bg-white text-gray-500 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 shadow-sm border border-border"
            title="Add to Wishlist"
          >
            <Heart className="h-4 w-4" />
          </button>
          <button 
            className="p-2.5 rounded-full bg-white/80 backdrop-blur-md hover:bg-white text-gray-500 hover:text-blue-500 transition-all opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 shadow-sm border border-border delay-75"
            title="Compare"
          >
            <RefreshCcw className="h-4 w-4" />
          </button>
        </div>

        {/* Images */}
        <Link to={`/product/${product.id}`} className="block h-full w-full p-6">
          <img 
            src={product.image} 
            alt={product.name} 
            className={cn(
              "absolute inset-0 h-full w-full object-contain p-8 transition-all duration-700 mix-blend-multiply",
              isHovered && product.hoverImage ? "opacity-0 scale-95" : "opacity-100 scale-100 group-hover:scale-105"
            )}
          />
          {product.hoverImage && (
            <img 
              src={product.hoverImage} 
              alt={`${product.name} alt`} 
              className={cn(
                "absolute inset-0 h-full w-full object-contain p-8 transition-all duration-700 mix-blend-multiply",
                isHovered ? "opacity-100 scale-105" : "opacity-0 scale-110"
              )}
            />
          )}
        </Link>

        {/* Quick Add - Desktop */}
        <div className="absolute bottom-3 left-3 right-3 z-10 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <Button variant="primary" className="w-full h-12 rounded-xl text-sm gap-2">
            <ShoppingBag className="h-4 w-4" /> Quick Add
          </Button>
        </div>
      </div>

      <div className="flex flex-col flex-1 px-2">
        <div className="flex justify-between items-start mb-2">
          <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">{product.brand}</p>
          <div className="flex items-center gap-1 text-xs font-medium text-gray-700">
            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            <span>{product.rating}</span>
            <span className="text-gray-400">({product.reviews})</span>
          </div>
        </div>
        
        <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors block mb-1">
          <h3 className="font-semibold text-lg leading-tight line-clamp-1">{product.name}</h3>
        </Link>
        
        {/* Storage Options Preview */}
        {product.storage && product.storage.length > 0 && (
          <p className="text-xs text-gray-500 mb-3">{product.storage.join(' / ')}</p>
        )}

        <div className="mt-auto pt-4 flex items-end justify-between border-t border-border/50">
          <div>
            <div className="flex items-center gap-2 font-mono mb-1">
              <span className="font-bold text-lg">${product.price}</span>
              {product.oldPrice && (
                <span className="text-gray-400 line-through text-sm">${product.oldPrice}</span>
              )}
            </div>
            {/* Installment Badge */}
            {product.price > 200 && (
              <div className="flex items-center gap-1 text-[10px] text-gray-500">
                <CreditCard className="h-3 w-3" />
                <span>${monthlyPayment}/mo. for 24 mo.</span>
              </div>
            )}
          </div>
          
          {/* Color Dots */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex gap-1">
              {product.colors.slice(0, 4).map((color, i) => (
                <button 
                  key={i}
                  onMouseEnter={() => setActiveColor(color)}
                  className={cn(
                    "w-5 h-5 rounded-full border-2 shadow-sm transition-all",
                    activeColor === color ? "border-primary scale-110" : "border-white hover:scale-110"
                  )} 
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
              {product.colors.length > 4 && (
                <div className="w-5 h-5 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[8px] font-medium shadow-sm">
                  +{product.colors.length - 4}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
