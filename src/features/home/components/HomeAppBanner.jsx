import Image from "next/image";

/** Phone mockup — high-quality stock (Unsplash); swap with your own asset in /public if needed. */
const APP_PHONE_IMAGE =
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=88&auto=format&fit=crop";

export default function HomeAppBanner() {
  return (
    <section
      className="border-y border-[#D6E8FF] bg-linear-to-br from-[#EEF5FF] via-[#F0F7FF] to-[#E8F2FF] py-8 md:py-10"
      aria-labelledby="app-banner-heading"
    >
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-6 px-4 sm:px-6 md:flex-row md:justify-between md:gap-8">
        <div className="relative h-[260px] w-[min(100%,260px)] max-w-[280px] shrink-0 sm:h-[300px] sm:max-w-[320px] md:h-[320px] md:w-[280px]">
          <Image
            src={APP_PHONE_IMAGE}
            alt="Ziphomz mobile app on a smartphone — search property listings on the go"
            fill
            className="object-contain object-center drop-shadow-[0_20px_50px_rgba(33,107,255,0.2)]"
            sizes="(max-width:768px) 260px, 280px"
          />
        </div>
        <div className="max-w-xl text-center md:text-left">
          <h2
            id="app-banner-heading"
            className="text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-[#0f172a] md:text-[32px] lg:text-[34px]"
          >
            <span className="bg-linear-to-r from-[#0f172a] via-[#1e3a5f] to-[#216BFF] bg-clip-text text-transparent">
              Find Your Ideal Home on Ziphomz
            </span>
          </h2>
          <p className="mt-4 text-[15px] font-normal leading-relaxed text-[#475569] md:text-[16px]">
            Save your searches, track enquiries, see floor plans and more — wherever
            you are.
          </p>
          <div className="mt-7 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center md:justify-start">
            <button
              type="button"
              className="min-h-[48px] rounded-xl bg-[#0f172a] px-6 text-[14px] font-semibold text-white shadow-md transition hover:bg-black sm:min-h-[46px]"
            >
              App Store
            </button>
            <button
              type="button"
              className="min-h-[48px] rounded-xl bg-[#216BFF] px-6 text-[14px] font-semibold text-white shadow-md shadow-[#216BFF]/35 transition hover:bg-[#1a5ae6] sm:min-h-[46px]"
            >
              Google Play
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
