import Link from "next/link";
import { ArrowRight } from "lucide-react";

const products = [
  { name: "Go! Gift Box", price: 45000 },
  { name: "Logo Tee", price: 35000 },
  { name: "Creator Hoodie", price: 55000 },
  { name: "Art Print Set", price: 25000 },
];

function formatPrice(amount: number): string {
  return new Intl.NumberFormat("mn-MN", { style: "currency", currency: "MNT", minimumFractionDigits: 0 }).format(amount);
}

export default function HomePage() {
  return (
    <>
      <section className="bg-[#FFD700] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6">
          <h1 className="text-[48px] lg:text-[72px] font-black text-[#222222] leading-[1.1] mb-6">
            Go!
            <br />
            Creative Lifestyle
            <br />
            & Commerce Hub
          </h1>
          <p className="text-[18px] text-[#222222] mb-8 max-w-[600px]">
            Coffee, gifts, events, content, studio, and brand services — all in one place.
          </p>
          <Link href="/products" className="inline-flex items-center gap-2 px-8 py-4 bg-[#222222] text-white text-[14px] font-bold">
            Shop Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 className="text-[30px] font-bold text-[#222222] mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.name} className="bg-[#f5f5f5]">
                <div className="aspect-square bg-[#e6e6e6]" />
                <div className="p-5">
                  <h3 className="text-[15px] font-bold text-[#222222]">{product.name}</h3>
                  <p className="text-[13px] text-[#727272]">{formatPrice(product.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
