import Link from "next/link";
import { Sprout, ArrowUpRight } from "@/components/ui/icon";
export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <Sprout size={44} strokeWidth={1.2} />
      <span className="eyebrow">A LITTLE DETOUR</span>
      <h1>
        Let’s find our
        <br />
        way <em>back.</em>
      </h1>
      <p>That page doesn’t seem to be here.</p>
      <Link className="button button-green" href="/">
        Back to Oakfield
        <ArrowUpRight size={18} />
      </Link>
    </main>
  );
}
