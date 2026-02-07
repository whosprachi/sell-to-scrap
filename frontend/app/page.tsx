export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Sell to Scrap 🚛♻️
      </h1>
       <Link
        href="/sell"
        className="inline-block mt-6 px-6 py-3 bg-green-600 text-white rounded-lg"
      >
        Sell Scrap
      </Link>
    </main>
  );
}
