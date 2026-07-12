import { FaWhatsapp } from "react-icons/fa";
import { UI_IDS } from "@/constants/identifiers";
import { STORE_CONFIG } from "@/constants/store";

export default function WhatsAppButton() {
  return (
    <a
      id={UI_IDS.whatsappButton}
      className="fixed bottom-4 right-4 z-30 grid size-12 place-items-center rounded-full bg-[#1f9d61] text-2xl text-white shadow-lg transition hover:bg-[#178453] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#178453] motion-reduce:transition-none sm:bottom-6 sm:right-6 sm:size-14"
      href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact the store on WhatsApp placeholder"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}
