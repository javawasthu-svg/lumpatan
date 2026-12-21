import type { Metadata } from "next";
import { LoginPanel } from "@/components/perangkat/login-panel";

export const metadata: Metadata = {
  title: "Login Perangkat Desa",
  description: "Masuk ke ruang kerja digital Pemerintah Desa Lumpatan.",
};

export default function LoginPerangkatPage() {
  return <LoginPanel />;
}
