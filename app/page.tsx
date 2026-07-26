import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-background">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-background sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-5xl font-title leading-10 tracking-tight text-midground dark:text-foreground">
            Caitlin Lambert
          </h1>
          <p className="whitespace-pre-line font-body max-w-md text-lg leading-8 text-midground dark:text-foreground">
            Hello, I’m Caitlin, and I like solving problems.
          </p>
          <p className="whitespace-pre-line font-body max-w-md text-lg leading-8 text-midground dark:text-foreground">
            I currently work as a full-stack developer, primarily coding in TypeScript, but in my career I’ve learned how to pick up languages on the fly, including Java, C#, C++, JavaScript, and more. I have a knack for identifying patterns, which translates well in software engineering, but also in quilting, suduko, and historical analysis.
          </p>
          <p className="whitespace-pre-line font-body max-w-md text-lg leading-8 text-midground dark:text-foreground">
            I grew up in Dallas, Texas, and now live in Seattle, Washington. I attended Amherst College in Western Massachusetts and double-majored Computer Science and History. There, I learned how to learn. Outside of work, I’m learning to play hockey, watching my dog Birdie roll around in the dirt, sewing my next quilt, playing Ultimate Frisbee, and reading past my bedtime.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-title sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center text-midground transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://www.linkedin.com/in/caitlinelambert/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="flex h-12 w-full items-center justify-center text-midground transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://github.com/caitlinlambert"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </main>
    </div>
  );
}
