import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DesktopFrame, PhoneFrame } from "@/components/preview/SiteMock";
import { designToHash, previewPath, type PreviewDesign } from "@/data/website-preview";

/** A sample homepage inside an article, with a link that opens the same design in the preview tool. */
export function DesignExample({ design, caption }: { design: PreviewDesign; caption: string }) {
  const href = `${previewPath}#${designToHash({ ...design, name: "", city: "" })}`;

  return (
    <figure className="!my-9">
      <div className="relative rounded-[var(--radius-card)] border border-line bg-stone p-5 sm:p-8">
        <DesktopFrame sample design={design} className="w-[88%]" />
        <PhoneFrame
          design={design}
          className="absolute bottom-4 right-4 w-[24%] !rounded-[1.1rem] !border-4 sm:bottom-6 sm:right-7 sm:!rounded-[1.5rem] sm:!border-[5px]"
        />
      </div>
      <figcaption className="mt-3 flex flex-col gap-1 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <span>{caption} Sample with a made-up name.</span>
        <Link href={href} className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-ink underline underline-offset-4">
          Try this design
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </figcaption>
    </figure>
  );
}
