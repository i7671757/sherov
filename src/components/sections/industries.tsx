import { CheckIcon, MinusIcon } from "lucide-react";

import { products } from "@/config/products";
import type { Messages } from "@/i18n/get-messages";
import type { ProductId } from "@/types";

type IndustryKey = keyof Messages["industries"]["items"];

/** Which product is relevant to which industry. Edit here if the range changes. */
const industries: { key: IndustryKey; products: ProductId[] }[] = [
  { key: "sausage", products: ["chicken-breast-fillet", "chicken-skin", "chicken-mince"] },
  { key: "processing", products: ["chicken-breast-fillet", "chicken-skin", "chicken-mince"] },
  { key: "semiFinished", products: ["chicken-breast-fillet", "chicken-skin", "chicken-mince"] },
  { key: "distribution", products: ["chicken-breast-fillet", "chicken-skin", "chicken-mince"] },
  { key: "horeca", products: ["chicken-breast-fillet"] },
];

export function Industries({ t }: { t: Messages }) {
  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="py-20 lg:py-28"
    >
      <div className="container-page">
        <h2 id="industries-title" className="h-section">
          {t.industries.title}
        </h2>
        <p className="mt-4 max-w-[58ch] text-lg text-muted-foreground">
          {t.industries.lead}
        </p>

        <table className="mt-10 w-full border-collapse text-left lg:mt-14">
          <thead>
            <tr className="border-b border-navy-900/25 align-bottom text-[0.9375rem] text-muted-foreground">
              <th scope="col" className="py-3 pr-4 font-medium">
                <span className="sr-only">{t.industries.title}</span>
              </th>
              {products.map((product) => (
                <th
                  key={product.id}
                  scope="col"
                  className="w-[4.75rem] py-3 pl-2 text-center leading-tight font-medium sm:w-36"
                >
                  {t.products.items[product.id].short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {industries.map((industry) => {
              const item = t.industries.items[industry.key];
              return (
                <tr key={industry.key} className="border-b border-border">
                  <th scope="row" className="py-6 pr-4 font-normal">
                    <span className="grid gap-x-10 gap-y-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-baseline">
                      <span className="font-heading text-2xl leading-tight font-bold sm:text-[1.75rem]">
                        {item.title}
                      </span>
                      <span className="text-muted-foreground">{item.text}</span>
                    </span>
                  </th>
                  {products.map((product) => {
                    const applies = industry.products.includes(product.id);
                    return (
                      <td key={product.id} className="py-6 pl-2 text-center">
                        {applies ? (
                          <>
                            <CheckIcon
                              aria-hidden="true"
                              strokeWidth={2.5}
                              className="inline size-6 text-cyan-ink"
                            />
                            <span className="sr-only">{t.a11y.applies}</span>
                          </>
                        ) : (
                          <MinusIcon
                            aria-hidden="true"
                            className="inline size-5 text-input"
                          />
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>

        <p className="mt-6 max-w-[72ch] text-[0.9375rem] text-muted-foreground">
          {t.industries.note}
        </p>
      </div>
    </section>
  );
}
