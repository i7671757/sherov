"use client";

import { useEffect, useId, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlertIcon, CircleCheckIcon } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/get-messages";
import { fmt, formatNumber } from "@/lib/format";
import {
  buildInquiryText,
  getInquiryChannel,
  inquiryProductEvent,
  telegramUrl,
  whatsappUrl,
} from "@/lib/inquiry";
import {
  inquiryProducts,
  inquirySchema,
  parseQuantity,
  type InquiryErrorKey,
  type InquiryValues,
} from "@/lib/validations/inquiry";
import type { InquiryProduct, ProductId } from "@/types";

type Props = {
  locale: Locale;
  labels: Messages["contact"]["form"];
  messageLabels: Messages["inquiryMessage"];
  productNames: Record<ProductId, string>;
  stockKg: Record<ProductId, number>;
  unit: string;
};

type Status =
  | { kind: "idle" }
  | { kind: "success"; channel: "whatsapp" | "telegram" | "endpoint"; url?: string }
  | { kind: "error"; reason: "notConfigured" | "network" };

const emptyValues: InquiryValues = {
  name: "",
  company: "",
  phone: "",
  telegram: "",
  product: "",
  quantityKg: "",
  message: "",
  website: "",
};

export function InquiryForm({
  locale,
  labels,
  messageLabels,
  productNames,
  stockKg,
  unit,
}: Props) {
  const id = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);
  const channel = getInquiryChannel();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    // Check a field when the visitor leaves it, then re-check as they fix it.
    mode: "onTouched",
    defaultValues: emptyValues,
  });

  // "Request price" links elsewhere on the page carry a product id; picking it
  // up here means the visitor arrives at the form with the product selected.
  useEffect(() => {
    function selectProduct(product: string | undefined) {
      if (product && (inquiryProducts as readonly string[]).includes(product)) {
        setValue("product", product, { shouldValidate: true });
        setStatus({ kind: "idle" });
      }
    }
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-inquiry-product]",
      );
      selectProduct(link?.dataset.inquiryProduct);
    }
    function onEvent(event: Event) {
      selectProduct((event as CustomEvent<string>).detail);
    }
    document.addEventListener("click", onClick);
    window.addEventListener(inquiryProductEvent, onEvent);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener(inquiryProductEvent, onEvent);
    };
  }, [setValue]);

  useEffect(() => {
    if (status.kind !== "idle") statusRef.current?.focus();
  }, [status]);

  const selectedProduct = watch("product") as InquiryProduct | "";

  function productLabel(product: string): string {
    return product === "both"
      ? Object.values(productNames).join(" + ")
      : productNames[product as ProductId];
  }

  async function onSubmit(values: InquiryValues) {
    const quantity = `${formatNumber(parseQuantity(values.quantityKg), locale)} ${unit}`;
    const text = buildInquiryText(
      { ...messageLabels, greeting: fmt(messageLabels.greeting, { brand: siteConfig.name }) },
      {
        productName: productLabel(values.product),
        quantity,
        company: values.company,
        name: values.name,
        phone: values.phone,
        telegram: values.telegram ? `@${values.telegram.replace(/^@/, "")}` : "",
        message: values.message,
      },
    );

    // SPAM PROTECTION PLACEHOLDER: the hidden "website" field below is a
    // honeypot. When a backend endpoint is connected, verify a captcha token
    // (e.g. Cloudflare Turnstile) here and on the server before accepting.

    if (channel === "endpoint") {
      try {
        const response = await fetch(siteConfig.inquiry.endpoint!, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...values,
            quantityKg: parseQuantity(values.quantityKg),
            locale,
            text,
          }),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        setStatus({ kind: "success", channel: "endpoint" });
      } catch {
        setStatus({ kind: "error", reason: "network" });
      }
      return;
    }

    const url =
      channel === "whatsapp"
        ? whatsappUrl(text)
        : channel === "telegram"
          ? telegramUrl(text)
          : null;

    if (!url || channel === "none") {
      setStatus({ kind: "error", reason: "notConfigured" });
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
    setStatus({ kind: "success", channel, url });
  }

  function errorText(key: string | undefined): string | undefined {
    return key ? labels.errors[key as InquiryErrorKey] : undefined;
  }

  if (status.kind === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-lg outline-none"
      >
        <CircleCheckIcon
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-12 text-success"
        />
        <h3 className="mt-4 text-3xl font-bold">{labels.success.title}</h3>
        <p className="mt-2 max-w-[48ch] text-muted-foreground">
          {labels.success[status.channel]}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          {status.url && (
            <a
              href={status.url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants()}
            >
              {labels.success.openAgain}
            </a>
          )}
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              reset(emptyValues);
              setStatus({ kind: "idle" });
            }}
          >
            {labels.success.newInquiry}
          </Button>
        </div>
      </div>
    );
  }

  const stockHint =
    selectedProduct && selectedProduct !== "both"
      ? fmt(labels.quantityHint, {
          qty: formatNumber(stockKg[selectedProduct], locale),
        })
      : undefined;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* No channel configured: say so before anyone fills the form in. */}
      {channel === "none" && (
        <div className="mb-6 flex gap-3 rounded-md border border-border bg-secondary p-4">
          <CircleAlertIcon
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0 text-navy-700"
          />
          <p className="text-[0.9375rem]">{labels.error.notConfigured}</p>
        </div>
      )}

      {status.kind === "error" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mb-6 flex gap-3 rounded-md border border-destructive/40 bg-destructive/5 p-4 outline-none"
        >
          <CircleAlertIcon
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0 text-destructive"
          />
          <div>
            <p className="font-semibold">{labels.error.title}</p>
            <p className="mt-1 text-[0.9375rem] text-muted-foreground">
              {labels.error[status.reason]}
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <Field id={`${id}-name`} label={labels.name} error={errorText(errors.name?.message)}>
          {(props) => (
            <Input {...props} autoComplete="name" {...register("name")} />
          )}
        </Field>

        <Field id={`${id}-company`} label={labels.company} error={errorText(errors.company?.message)}>
          {(props) => (
            <Input {...props} autoComplete="organization" {...register("company")} />
          )}
        </Field>

        <Field
          id={`${id}-phone`}
          label={labels.phone}
          hint={labels.phoneHint}
          error={errorText(errors.phone?.message)}
        >
          {(props) => (
            <Input
              {...props}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              {...register("phone")}
            />
          )}
        </Field>

        <Field
          id={`${id}-telegram`}
          label={labels.telegram}
          optional={labels.optional}
          error={errorText(errors.telegram?.message)}
        >
          {(props) => (
            <Input
              {...props}
              placeholder="@username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              {...register("telegram")}
            />
          )}
        </Field>

        <Field id={`${id}-product`} label={labels.product} error={errorText(errors.product?.message)}>
          {(props) => (
            <NativeSelect {...props} {...register("product")}>
              <NativeSelectOption value="" disabled>
                {labels.productPlaceholder}
              </NativeSelectOption>
              {(Object.keys(productNames) as ProductId[]).map((product) => (
                <NativeSelectOption key={product} value={product}>
                  {productNames[product]}
                </NativeSelectOption>
              ))}
              <NativeSelectOption value="both">{labels.both}</NativeSelectOption>
            </NativeSelect>
          )}
        </Field>

        <Field
          id={`${id}-quantity`}
          label={labels.quantity}
          hint={stockHint}
          error={errorText(errors.quantityKg?.message)}
        >
          {(props) => (
            <Input {...props} inputMode="decimal" autoComplete="off" {...register("quantityKg")} />
          )}
        </Field>

        <Field
          id={`${id}-message`}
          label={labels.message}
          optional={labels.optional}
          error={errorText(errors.message?.message)}
          className="sm:col-span-2"
        >
          {(props) => (
            <Textarea
              {...props}
              placeholder={labels.messagePlaceholder}
              {...register("message")}
            />
          )}
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="mt-7 flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting || channel === "none"}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? labels.submitting : labels.submit}
        </Button>
        <p className="text-[0.9375rem] text-muted-foreground">
          {channel === "whatsapp"
            ? labels.viaWhatsapp
            : channel === "telegram"
              ? labels.viaTelegram
              : labels.requiredNote}
        </p>
      </div>
    </form>
  );
}

type FieldControlProps = {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
  "aria-required": boolean;
};

function Field({
  id,
  label,
  optional,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  optional?: string;
  hint?: string;
  error?: string;
  className?: string;
  children: (props: FieldControlProps) => React.ReactNode;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={className}>
      <Label htmlFor={id}>
        {label}
        {optional && (
          <span className="font-normal text-muted-foreground">{optional}</span>
        )}
      </Label>
      <div className="mt-1.5">
        {children({
          id,
          "aria-invalid": Boolean(error),
          "aria-describedby": [errorId, hintId].filter(Boolean).join(" ") || undefined,
          "aria-required": !optional,
        })}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-[0.9375rem] font-medium text-destructive">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="mt-1.5 text-[0.9375rem] text-muted-foreground">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
