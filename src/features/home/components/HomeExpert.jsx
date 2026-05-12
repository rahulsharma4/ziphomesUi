import { EXPERT_COLUMNS } from "@/features/home/data/homeData";

export default function HomeExpert() {
  return (
    <section className="bg-white py-8 md:py-9">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <h2 className="text-center text-[21px] font-extrabold tracking-[-0.02em] text-[#0f172a] md:text-[22px]">
          Why search on Ziphomz
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {EXPERT_COLUMNS.map((col) => (
            <div
              key={col.title}
              className="rounded-2xl border border-[#E8ECF2] bg-[#FAFBFC] p-4 text-left shadow-sm ring-1 ring-black/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl text-[18px] font-bold ${col.color}`}
                aria-hidden
              >
                ✦
              </div>
              <h3 className="text-[15px] font-bold text-[#1a1a1a]">
                {col.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#64748B]">
                {col.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
