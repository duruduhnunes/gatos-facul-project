import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 h-screen bg-fuchsia-950">
      <div className="text-4xl font-bold text-white text-center animate-bounce duration-1000">
        bem vindo aos gatos facul
      </div>
      <div className="text-2xl font-bold text-white text-center">
        Vamos conhecer os gatos facul?
      </div>
      <Link href="/gatos">
        <button className="bg-fuchsia-700 text-white p-2 rounded-md hover:bg-fuchsia-800 transition-all duration-300 border-2 border-fuchsia-400">
          Conhecer os gatos facul
        </button>
      </Link>
    </div>
  );
}
