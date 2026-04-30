import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono } from "next/font/google";
import "./globals.css";
import LightRays from "@/components/LightRays";
<<<<<<< HEAD
import Navbar from "@/components/Navbar";

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
=======
import NavBar from "@/components/NavBar";
import { PostHogProvider } from "./providers";

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-geist-sans",
>>>>>>> 3763c1e46b35262f9c743b9fb5ba9b09c1ff261f
  subsets: ["latin"],
});

const martianMono = Martian_Mono({
<<<<<<< HEAD
  variable: "--font-martian-mono",
=======
  variable: "--font-geist-mono",
>>>>>>> 3763c1e46b35262f9c743b9fb5ba9b09c1ff261f
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevEvent",
<<<<<<< HEAD
  description: "The Hub for Every Dev Event You Mustn't Miss",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${schibstedGrotesk.variable} ${martianMono.variable} min-h-screen antialiased`}
      >
      <Navbar />

          <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
              <LightRays
                  raysOrigin="top-center-offset"
                  raysColor="#5dfeca"
                  raysSpeed={0.5}
                  lightSpread={0.9}
                  rayLength={1.4}
                  followMouse={true}
                  mouseInfluence={0.02}
                  noiseAmount={0.0}
                  distortion={0.01}
              />
          </div>

          <main>
            {children}
          </main>
      </body>
    </html>
=======
  description: "The Hub for Every Dev Event You Must not Miss",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en">
      <body className={`${schibstedGrotesk.variable} ${martianMono.variable} min-h-screen antialiased`}>
      <PostHogProvider>
      <NavBar />
        <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
          <LightRays
              raysOrigin="top-center-offset"
              raysColor="#5dfeca"
              raysSpeed={0.5}
              lightSpread={0.9}
              rayLength={1.4}
              followMouse={true}
              mouseInfluence={0.02}
              noiseAmount={0}
              distortion={0.01}
              className="custom-rays"
              saturation={1}
          />
        </div>
        <main>

          {children}

        </main>
      </PostHogProvider>

      </body>
      </html>
>>>>>>> 3763c1e46b35262f9c743b9fb5ba9b09c1ff261f
  );
}
