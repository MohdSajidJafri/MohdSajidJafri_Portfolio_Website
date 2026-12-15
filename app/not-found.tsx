import { Arrow, Stripes } from "@/components/Marks";

export default function NotFound() {
  return <main className="wrap message" id="main">
    <Stripes/>
    <h1>Page not found</h1>
    <p>This address doesn’t lead to a published page.</p>
    <a className="ink-link" href="/#work"><Arrow direction="left"/> Browse selected work</a>
  </main>;
}
