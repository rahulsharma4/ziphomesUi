import Image from "next/image";
import { getAgentCea } from "../utils/agentCea";

function IconHome({ className }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M3 8.5L10 3l7 5.5V17a1 1 0 01-1 1h-4v-5H8v5H4a1 1 0 01-1-1V8.5z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconDoc({ className }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M5 3h7l3 3v11a1 1 0 01-1 1H5a1 1 0 01-1-1V4a1 1 0 011-1z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M7 8h6M7 11h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function IconPhone({ className }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M4.5 3.5c-.5 0-1 .4-1 1 0 7.2 5.8 13 13 13 .6 0 1-.4 1-1v-2.2a1 1 0 00-.8-1l-2.4-.6a1 1 0 00-1.1.5l-.8 1.5a10.1 10.1 0 01-4.5-4.5l1.5-.8a1 1 0 00.5-1.1l-.6-2.4a1 1 0 00-1-.8H5.5z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconWhatsApp({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#25D366" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function agencyInitials(agency) {
  const a = String(agency ?? "").trim();
  if (!a) return "AG";
  return a
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 3);
}

export default function AgentCard({ agent }) {
  const n = Number.parseInt(agent.id, 10) || 0;
  const cea = agent.cea ?? getAgentCea(agent.id);
  const listings = agent.listings ?? 8 + (n * 7) % 28;
  const transactions = agent.transactions ?? 6 + (n * 5) % 36;
  const tel = "+6560000000";
  const wa = "6581234567";
  const imgSrc = String(agent?.image_url ?? agent?.image ?? "").trim();

  return (
    <article className="relative rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
      <div className="absolute right-4 top-4 flex h-9 min-w-[52px] items-center justify-center rounded border border-[#E5E7EB] bg-white px-2 text-[10px] font-bold uppercase tracking-wide text-[#64748B]">
        {agencyInitials(agent.agency)}
      </div>

      <div className="flex gap-4 pr-14">
        <div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-lg bg-[#F3F4F6] ring-1 ring-[#E5E7EB]">
          {imgSrc ? (
            <Image
              src={imgSrc}
              alt=""
              width={76}
              height={76}
              className="h-full w-full object-cover"
              sizes="76px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[12px] font-extrabold text-[#94A3B8]">
              {String(agent?.name ?? "A")
                .trim()
                .slice(0, 1)
                .toUpperCase()}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[16px] font-bold leading-tight text-[#111827]">{agent.name}</h3>
          <p className="mt-1 text-[13px] text-[#6B7280]">{agent.agency}</p>
          <p className="mt-1.5 text-[12px] text-[#9CA3AF]">RERA ID: {cea}</p>
        </div>
      </div>

      <div className="mt-4 space-y-2.5 border-t border-[#F3F4F6] pt-4 text-[13px] text-[#4B5563]">
        <p className="flex items-center gap-2">
          <IconHome className="h-4 w-4 shrink-0 text-[#94A3B8]" />
          <span>
            <span className="font-semibold text-[#111827]">{listings}</span> active listings
          </span>
        </p>
        <p className="flex items-center gap-2">
          <IconDoc className="h-4 w-4 shrink-0 text-[#94A3B8]" />
          <span>
            <span className="font-semibold text-[#111827]">{transactions}</span> transactions in last 24 months
          </span>
        </p>
      </div>

      <div className="mt-5 flex gap-2">
        <a
          href={`tel:${tel}`}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white py-2.5 text-[13px] font-semibold text-[#374151] transition hover:bg-[#F9FAFB]"
        >
          <IconPhone className="h-4 w-4 text-[#6B7280]" />
          Call
        </a>
        <a
          href={`https://wa.me/${wa}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white py-2.5 text-[13px] font-semibold text-[#374151] transition hover:bg-[#F9FAFB]"
        >
          <IconWhatsApp className="h-4 w-4 text-[#25D366]" />
          WhatsApp
        </a>
      </div>
    </article>
  );
}
