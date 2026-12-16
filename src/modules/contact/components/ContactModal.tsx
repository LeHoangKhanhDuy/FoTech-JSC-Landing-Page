import { memo, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { getNavbarPageConfig } from "@/components/layout/navbar/navbarData";
import { useLocation } from "react-router-dom";
import Button from "@/components/ui/Button";
import { ContactModalProps } from "@/modules/contact/types";
import { ContactHeader } from "@/modules/contact/components/ContactHeader";
import { ContactFormFields } from "@/modules/contact/components/ContactFormFields";
import { ContactProductSelect } from "@/modules/contact/components/ContactProductSelect";
import { ContactSuccessView } from "@/modules/contact/components/ContactSuccessView";
import { useContactModal } from "@/modules/contact/hooks/useContactModal";

export const ContactModal = memo(function ContactModal({
  isOpen,
  onClose,
  title,
  subtitle,
  type = "consulting",
  initialEmail,
  defaultProductId,
  planName,
}: ContactModalProps) {
  const { pathname } = useLocation();
  const { productId, accentHex, accentHoverHex, accentSoftHex } = getNavbarPageConfig(pathname);
  const accentStyle = {
    "--contact-accent": productId === "fomed" ? "#047857" : accentHex,
    "--contact-accent-hover": productId === "fomed" ? "#059669" : accentHoverHex,
    "--contact-accent-soft": productId === "fomed" ? "rgba(4, 120, 87, 0.2)" : accentSoftHex,
  } as CSSProperties;
  const {
    formData,
    errors,
    isSubmitting,
    isSuccess,
    handleFieldChange,
    handleSubmit,
    handleReset,
  } = useContactModal({ isOpen, onClose, initialEmail, defaultProductId, planName, intent: type });

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-slate-950/75 transition-opacity duration-200 transform-gpu"
        onClick={onClose}
      />

      <div style={accentStyle} data-lenis-prevent className="relative max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl transition-transform duration-200 transform-gpu dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {isSuccess ? (
          <ContactSuccessView email={formData.email} onReset={handleReset} />
        ) : (
          <div>
            <ContactHeader
              type={type}
              title={title ?? (productId === "fosales" ? "Đặt lịch demo FoSales" : undefined)}
              subtitle={subtitle ?? (productId === "fosales" ? "Để lại thông tin để đội ngũ FoTech Solutions hẹn bạn xem quy trình bán hàng tại quầy." : undefined)}
            />

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <ContactFormFields
                formData={formData}
                errors={errors}
                onChange={handleFieldChange}
              />

              <ContactProductSelect
                selectedProductId={formData.selectedProductId}
                error={errors.selectedProductId}
                onSelectProduct={(id) => handleFieldChange("selectedProductId", id)}
              />

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full !bg-[var(--contact-accent)] hover:!bg-[var(--contact-accent-hover)] focus:!ring-[var(--contact-accent-soft)]"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Đang xử lý..."
                    : type === "demo"
                    ? "Đặt Lịch Xem Demo 1:1"
                    : type === "trial"
                    ? "Bắt Đầu Dùng Thử Miễn Phí"
                    : "Gửi Yêu Cầu"}
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>, document.body);
});

export default ContactModal;
