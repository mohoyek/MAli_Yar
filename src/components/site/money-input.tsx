"use client";

import { Input } from "@/components/ui/input";
import { toLatinDigits, formatGrouped } from "@/lib/format";

/**
 * ورودی مبلغ با جداکننده‌ی زنده‌ی هزارگان (Persian grouping).
 *
 * - مقدار state همیشه **رقم‌های خام لاتین** است (بدون جداکننده) تا parseMoney مستقیم کار کند.
 * - نمایش (value) با formatGrouped قالب‌بندی می‌شود (مثلاً ۱۲٬۰۰۰٬۰۰۰٬۰۰۰).
 * - کاربر می‌تواند رقم فارسی/عربی یا کاما/فاصله تایپ کند؛ همه به رقم لاتین تبدیل می‌شود.
 *
 * onChange یک رشته‌ی تنها-رقم برمی‌گرداند (همان رفتار MoneyField در declaration).
 */
export function MoneyInput({
  value,
  onChange,
  placeholder,
  className,
  id,
  ariaLabel,
}: {
  value: string;
  onChange: (rawDigits: string) => void;
  placeholder?: string;
  className?: string;
  id?: string;
  ariaLabel?: string;
}) {
  const display = value ? formatGrouped(value) : "";

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const digits = toLatinDigits(e.target.value).replace(/[^0-9]/g, "");
    onChange(digits);
  }

  return (
    <Input
      id={id}
      aria-label={ariaLabel}
      inputMode="numeric"
      value={display}
      onChange={handleChange}
      placeholder={placeholder}
      className={className}
      dir="ltr"
    />
  );
}
