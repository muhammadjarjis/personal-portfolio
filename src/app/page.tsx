import { profile } from "@/lib/site";

// Placeholder that shows the identity tokens; Task 7 replaces it with the real hero.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col justify-between">
      <section className="px-6 pt-24">
        <p className="text-muted">Based in Bandung · Open to remote</p>
        <h1 className="mt-4 font-display font-extrabold font-stretch-expanded text-6xl leading-none text-accent sm:text-8xl">
          {profile.name}
        </h1>
        <p className="mt-6 text-xl">{profile.role}</p>
        <a href={profile.cvPath} download className="mt-8 inline-block rounded-full bg-accent px-5 py-3 text-bg">
          Download CV
        </a>
      </section>
      <footer className="mt-24 bg-curtain px-6 py-12 text-bg">
        <p className="font-display font-extrabold font-stretch-expanded text-3xl">Let&apos;s work together</p>
        <p className="mt-2 text-curtain-muted">Footer and page curtain colour</p>
      </footer>
    </main>
  );
}
