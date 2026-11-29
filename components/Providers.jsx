"use client";
import { MotionConfig } from "framer-motion";

// reducedMotion="user": animasi otomatis nonaktif bagi pengguna yang memintanya di sistem.
export default function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
