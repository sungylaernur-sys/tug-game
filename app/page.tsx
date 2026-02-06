"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="page">
      <div className="card">
        <h1>K0m._X</h1>
        <h2>Математика ойындары</h2>

        <button className="button red" onClick={() => router.push("/arkan")}>
          жылдамдықпен есептеу 
        </button>

        <button className="button green">
          Тірекке өрмелеу
        </button>

        <button className="button pink">
          Қаппен жарыс
        </button>
      </div>
    </div>
  );
}