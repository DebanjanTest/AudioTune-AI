import { AudioEditor } from "@/components/AudioEditor";
import { Header } from "@/components/layout/Header";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <AudioEditor />
      </main>
    </div>
  );
}
