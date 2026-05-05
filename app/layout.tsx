import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "TabFlow — Auto-organize browser tabs by project context",
  description: "Browser extension that automatically groups and manages tabs based on project context, with session saving and restoration. Built for developers, researchers, and knowledge workers."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5b15cc0a-fa92-43f1-a08d-295a43f4c92a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
