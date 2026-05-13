import { SectionHeading } from "@/src/UI/shared/SectionHeading";

type AnchorSectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description: string;
};

export function AnchorSection({ id, eyebrow, title, description }: AnchorSectionProps) {
  return (
    <section id={id} className="bg-white px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-slate-50 px-8 py-12 shadow-[0_18px_50px_rgba(148,163,184,0.12)]">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      </div>
    </section>
  );
}
