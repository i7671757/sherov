import { ProductCard } from "@/components/products/product-card";
import { products } from "@/config/products";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/get-messages";

export function Products({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <section
      id="products"
      tabIndex={-1}
      aria-labelledby="products-title"
      className="pt-20 pb-8 outline-none lg:pt-28 lg:pb-12"
    >
      <div className="container-page">
        <h2 id="products-title" className="h-section">
          {t.products.title}
        </h2>
        <p className="mt-4 mb-10 max-w-[52ch] text-lg text-muted-foreground lg:mb-14">
          {t.products.lead}
        </p>
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            locale={locale}
            t={t}
            reversed={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}
