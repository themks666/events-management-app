import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono, Geist } from "next/font/google";
import "@/globals.css";
import Navbar from "@/components/Navbar"
import { cn } from "@/../lib/utils";
import Particles from "@/components/LightRays";
import { PostHogProvider } from "@/components/PostHogProvider";


const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fun Events",
  description: "get all the events in your hands",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "bg-white",
        "h-screen",
        "antialiased",
        schibstedGrotesk.variable,
        martianMono.variable,
        "font-sans",
        geist.variable,
      )}
    >
     <body className="min-h-full relative bg-black">
  <PostHogProvider>
  <div className="absolute z-10 h-full w-full">
    <Particles
      particleColors={["#9933ff"]}
      particleCount={200}
      particleSpread={10}
      speed={0.5}
      particleBaseSize={100}
      alphaParticles={false}
      disableRotation={false}
      pixelRatio={1}
      className="h-full w-full"
    />
  </div>
  <Navbar />
  <main className="relative">
    {children}
  </main>
  </PostHogProvider>
</body>
    </html>
  );
}
