import { SiteShell } from "@/components/shell/SiteShell";

export default function Home() {
  return (
    <SiteShell theme="group" current="/" action={{ label: "Contact us", href: "/contact" }}>
      <section className="frame py-24">
        <h1 className="text-6xl">Larkhaven Group</h1>
      </section>
    </SiteShell>
  );
}
