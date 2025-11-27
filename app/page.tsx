import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8">
      <main className="flex flex-col gap-[32px] row-start-2 items-center text-center">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />

        <ol className="font-mono list-inside list-decimal text-sm text-center">
          <li className="mb-2 tracking-[.01em]">
            <b>Chaitanya Kulkarni</b>
            <br />
            <code className="bg-black/5 dark:bg-white/5 px-2 py-1 rounded-md">
              app/page.tsx
            </code>
          </li>
          <li className="tracking-[.01em]">
            Save and see your changes instantly.
          </li>
          <li className="tracking-[.01em] mt-2 text-green-600 dark:text-green-400">
            Project configured and run successfully by{" "}
            <b>Chaitanya Kulkarni</b>
          </li>
        </ol>

        <div className="flex gap-4 items-center flex-col sm:flex-row mt-6">
          <a
            className="rounded-full border border-solid border-transparent bg-blue-600 text-white px-6 py-2 font-semibold transition-colors hover:bg-blue-500"
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
          >
            Deploy Now 🚀
          </a>
        </div>
      </main>
    </div>
  );
}