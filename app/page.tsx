import Image from "next/image";
import Header from "./header";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center bg-background">
      <main className="md:grid md:grid-cols-2 w-full max-w-5xl items-center justify-between pt-8 pb-8 px-16 bg-background sm:items-start">
        <Header />
        <div className="h-fit min-h-[100px] md:col-span-full pt-30 pb-8 items-center gap-6 text-center">
          <h1 className="text-6xl md:text-7xl sm:text-center font-title leading-10 text-foreground">
            Caitlin Lambert
          </h1>
        </div>
        <div className="md:col-span-1 items-center gap-6 sm:items-start sm:text-left">
          <p className="pb-4 whitespace-pre-line font-body max-w-md text-lg leading-8 text-midground dark:text-foreground">
            Hello, I’m Caitlin, and I like solving problems.
          </p>
          <p className="pb-4 whitespace-pre-line font-body max-w-md text-lg leading-8 text-midground dark:text-foreground">
            I currently work as a full-stack developer, primarily coding in TypeScript, but in my career I’ve learned how to pick up languages on the fly, including Java, C#, C++, JavaScript, and more. I have a knack for identifying patterns, which translates well in software engineering, but also in quilting, suduko, and historical analysis.
          </p>
          <p className="whitespace-pre-line font-body max-w-md text-lg leading-8 text-midground dark:text-foreground">
            I grew up in Dallas, Texas, and now live in Seattle, Washington. I attended Amherst College in Western Massachusetts and double-majored Computer Science and History. There, I learned how to learn. Outside of work, I’m learning to play hockey, watching my dog Birdie roll around in the dirt, sewing my next quilt, playing Ultimate Frisbee, and reading past my bedtime.
          </p>
        </div>
        <div className="flex justify-center md:col-start-2 px-8 py-4 items-center gap-6 sm:items-start">
          <Image
            src="/CaitlinLambertPhoto.jpg"
            alt="Caitlin Lambert standing in front of the Holyoke Range in Amherst, Massachusetts"
            width={2622}
            height={3903}
            preload={true}
            className="max-w-xs object-scale-down"
          />
        </div>
      </main>
      <footer className="flex flex-col gap-4 text-base items-center py-2 px-8 bg-background font-title sm:flex-row">
        <a
            className="flex items-center pb-8 gap-2 justify-center text-foreground dark:text-midground transition-colors ease-in-out hover:text-midground dark:hover:text-foreground md:w-[158px]"
            href="https://www.linkedin.com/in/caitlinelambert/"
            target="_blank"
          >
            <svg className="fill-current size-5 transition duration-200 ease-in-out hover:rotate-180" viewBox="0 0 30 30">
              <path d="M30 15.1377H15V30H0V14.8623H15V0H30V15.1377Z" fill="currentColor"/>
            </svg>
            <span>LinkedIn</span>
          </a>
          <a
            className="flex items-center pb-8 gap-2 justify-center text-foreground dark:text-midground transition-colors ease-in-out hover:text-midground dark:hover:text-foreground md:w-[158px]"
            href="https://github.com/caitlinlambert"
            target="_blank"
          >
            <svg className="fill-current size-5 transition duration-200 ease-in-out hover:rotate-180" viewBox="0 0 30 30">
              <path d="M30 15.1377H15V30H0V14.8623H15V0H30V15.1377Z" fill="currentColor"/>
            </svg>
            <span>GitHub</span>
          </a>
      </footer>
    </div>
  );
}
