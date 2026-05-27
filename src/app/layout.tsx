import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { PortfolioProvider } from "../context/PortfolioContext";
import { CustomCursor } from "../components/effects/CustomCursor";
import { NeuralNetwork } from "../components/effects/NeuralNetwork";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Himanshu Gahlot | AI, Data & Full Stack Engineer Portfolio",
  description:
    "Professional portfolio of Himanshu Gahlot, a world-class AI Engineer, Data Engineer, and Full Stack Developer specializing in Agentic AI, LangChain, LangGraph, MCP, RAG, and big data cloud systems.",
  keywords: [
    "AI Engineer",
    "Agentic AI",
    "Data Engineer",
    "Full Stack Developer",
    "LangChain",
    "LangGraph",
    "Model Context Protocol",
    "RAG pipelines",
    "Databricks",
    "Azure",
    "PySpark",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Himanshu Gahlot" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} dark scroll-smooth`}
    >
      <body className="bg-[#030406] text-slate-100 antialiased overflow-x-hidden font-sans selection:bg-cyan-500/30 selection:text-white">
        <PortfolioProvider>
          <NeuralNetwork />
          <CustomCursor />
          <div className="relative min-h-screen flex flex-col z-10">
            {children}
          </div>
        </PortfolioProvider>
      </body>
    </html>
  );
}
