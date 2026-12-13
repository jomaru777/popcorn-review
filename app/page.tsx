//フォルダのルート
import Map from "@/components/Map";

export default function Home() {
  return (
    <main>
      <h1 className="mt-6 text-2xl font-bold text-center">Poppin<span className="inline-block">ポップコーンレビューアプリ</span></h1>
      <Map />
    </main>
  );
}
