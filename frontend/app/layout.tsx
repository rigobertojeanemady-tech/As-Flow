// app/layout.tsx
import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "AsFlow — Todo App",
  description: "CRUD Todo app with Next.js + Django",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dracula">
      <body className="min-h-screen bg-base-200">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#282a36",
              color: "#f8f8f2",
              border: "1px solid #44475a",
            },
            success: {
              iconTheme: { primary: "#50fa7b", secondary: "#282a36" },
            },
            error: {
              iconTheme: { primary: "#ff5555", secondary: "#282a36" },
            },
          }}
        />
      </body>
    </html>
  );
}