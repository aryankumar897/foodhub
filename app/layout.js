"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import TapNav from "@/components/nav/topnav/TopNav";
import Nav from "@/components/nav/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { store } from "./store";

import { Provider } from "react-redux";
import { SessionProvider } from "next-auth/react";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <SessionProvider>
        <Provider store={store}>
          <body className={`${geistSans.variable} ${geistMono.variable}`}>
            <ToastContainer />

            <TapNav />
            <Nav />

            {children}
          </body>
        </Provider>
      </SessionProvider>
    </html>
  );
}
