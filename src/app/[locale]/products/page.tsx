import Link from "next/link";

const products = [
  { name: "Go! Gift Box", price: 45000 },
  { name: "Logo Tee", price: 35000 },
  { name: "Creator Hoodie", price: 55000 },
  { name: "Art Print Set", price: 25000 },
  { name: "Go! Mug", price: 15000 },
  { name: "Sticker Pack", price: 8000 },
  { name: "Tote Bag", price: 20000 },
  { name: "Notebook", price: 12000 },
];

function formatPrice(amount: number): string {
  return new Intl.NumberFormat("mn-MN", { style: "currency", currency: "MNT", minimumFractionDigits: 0 }).format(amount);
}

export default function ProductsPage() {
  return (
    <>
      <section className="bg-[#FFD700] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <h1 className="text-[48px] font-black text-[#222222]">Shop Go!</h1>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.name} className="bg-[#f5f5f5]">
                <div className="aspect-square bg-[#e6e6e6]" />
                <div className="p-5">
                  <h3 className="text-[15px] font-bold text-[#222222]">{product.name}</h3>
                  <p className="text-[13px] text-[#727272] mb-4">{formatPrice(product.price)}</p>
                  <button className="px-5 py-2 bg-[#222222] text-white text-[12px] font-bold">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
