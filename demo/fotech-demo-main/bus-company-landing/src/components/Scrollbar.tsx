"use client";

import { OverlayScrollbars } from "overlayscrollbars";
import { useEffect } from "react";
import "overlayscrollbars/overlayscrollbars.css";

/** Thanh cuộn nổi đè lên trang. Cuộn vẫn là cuộn gốc của trình duyệt. */
export default function Scrollbar() {
  useEffect(() => {
    const instance = OverlayScrollbars(document.body, {});
    return () => instance.destroy();
  }, []);

  return null;
}
