import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ScreenProvider } from '@/context/ScreenContext/ScreenContext'
import { UIProvider } from '@/context/UIContext/UIContext'
import { PostProvider } from '@/context/PostContext/PostContext'
import { AuthProvider } from '@/context/AuthContext/AuthContext'
import { UserProvider } from '@/context/UserContext/UserContext'

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PADS",
  description: "お気に入りのゲームのクリップを共有しよう！",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        <ScreenProvider>
          <UIProvider>
            <AuthProvider>
              <UserProvider>
                <PostProvider>
                  {children}
                </PostProvider>
              </UserProvider>
            </AuthProvider>
          </UIProvider>
        </ScreenProvider>
      
      </body>
    </html>
  );
}
