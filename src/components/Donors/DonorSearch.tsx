"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import { ChevronDown, Download, Search } from "lucide-react";
import { districts } from "@/data/bd-locations";
import { API_URL, bloodGroups } from "@/lib/Extra-Data";

type Donor = {
  id: string;
  name: string;
  image: string | null;
  bloodGroup: string | null;
  district: string | null;
  upazila: string | null;
};

const fieldClass =
  "h-10 w-full rounded-md border border-line bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none";

const chevron = (
  <ChevronDown
    className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-subtle"
    aria-hidden="true"
  />
);

export default function DonorSearch() {
  const [district, setDistrict] = useState("");
  // null = not searched yet, so nothing is shown below the form.
  const [donors, setDonors] = useState<Donor[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ bloodGroup: "", district: "", upazila: "" });
  const [downloading, setDownloading] = useState(false);
  const [generatedDate, setGeneratedDate] = useState("");
  const resultsRef = useRef<HTMLDivElement>(null);
  const lastResults = useRef<string | null>(null);
  const [resultRevision, setResultRevision] = useState(0);
  const reduceMotion = useReducedMotion();

  // Export the results block as a PDF (html2pdf.js = html -> canvas -> pdf).
  async function downloadPdf() {
    const element = resultsRef.current;
    if (!element) return;

    setDownloading(true);
    try {
      // html2pdf.js needs the browser, so load it only when the button is clicked.
      const html2pdf = (await import("html2pdf.js")).default;

      await html2pdf()
        .set({
          margin: [10, 10, 12, 10],
          filename: `bloodlink-donors-${new Date().toISOString().slice(0, 10)}.pdf`,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            backgroundColor: "#ffffff",
            // html2canvas cannot read the modern lab()/oklab() colors used by the
            // theme, so the cloned document is switched to plain hex colors.
            onclone: (doc: Document) => {
              const style = doc.createElement("style");
              style.textContent =
                // Override all oklch/lab color functions with hex values that html2canvas can parse
                ":root{--border:#e5e5e5;--ring:#b3b3b3;--input:#e5e5e5;--background:#ffffff;--foreground:#24252b;--muted:#f5f5f5;--muted-foreground:#6e717c;--color-brand:#c6283d;--color-brand-dark:#a81f33;--color-sidebar:#faf9f6;--color-text:#24252b;} *{outline-color:#b3b3b3 !important; color:#24252b !important; background:#ffffff !important;} body, .bg-background, .bg-paper, .bg-card, .bg-white{background:#ffffff !important;} .text-ink, .text-subtle, .text-brand, .text-foreground{color:#24252b !important;} .border-line{border:#e5e5e5 !important;}";
              doc.head.appendChild(style);
            },
            // Prevents timeout on slow rendering
            logging: (msg: string) => console.log("html2canvas:", msg),
            timeout: 15000, // 15 second timeout
          },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
          // Valid html2pdf option that is missing from @types/html2pdf.js.
          ...{ pagebreak: { mode: ["css", "legacy"], avoid: "li" } },
        })
        .from(element)
        .save();
    } catch (err) {
      console.error("PDF generation error:", err);
      toast.error("Could not generate the PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  async function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const params = new URLSearchParams();
    const bloodGroup = String(form.get("bloodGroup") || "");
    const upazila = String(form.get("upazila") || "");
    if (bloodGroup) params.set("bloodGroup", bloodGroup);
    if (district) params.set("district", district);
    if (upazila) params.set("upazila", upazila);

    // Remember the chosen filters so they can be printed in the PDF.
    setFilters({ bloodGroup, district, upazila });

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/donors?${params}`);
      const body = await res.json();
      if (!res.ok) throw new Error(body.message || "Search failed");
      const resultSignature = JSON.stringify(body);
      if (resultSignature !== lastResults.current) {
        lastResults.current = resultSignature;
        setResultRevision((revision) => revision + 1);
      }
      setGeneratedDate(new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }));
      setDonors(body);
    } catch (err) {
      lastResults.current = null;
      setError(err instanceof Error ? err.message : "Something went wrong");
      setDonors([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Search form */}
      <form
        onSubmit={handleSearch}
        className="rounded-xl border border-line bg-card p-5 sm:p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-xs leading-4 font-semibold text-ink">
            Blood Group
            <span className="relative mt-2 block">
              <select name="bloodGroup" defaultValue="" className={`${fieldClass} appearance-none pr-9`}>
                <option value="">Any blood group</option>
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
              {chevron}
            </span>
          </label>

          <label className="block text-xs leading-4 font-semibold text-ink">
            District
            <span className="relative mt-2 block">
              <select
                name="district"
                value={district}
                onChange={(event) => setDistrict(event.target.value)}
                className={`${fieldClass} appearance-none pr-9`}
              >
                <option value="">Any district</option>
                {Object.keys(districts).map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              {chevron}
            </span>
          </label>

          <label className="block text-xs leading-4 font-semibold text-ink">
            Upazila
            <span className="relative mt-2 block">
              <select
                name="upazila"
                defaultValue=""
                disabled={!district}
                className={`${fieldClass} appearance-none pr-9 disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <option value="">Any upazila</option>
                {(districts[district] ?? []).map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              {chevron}
            </span>
          </label>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              {loading ? "Searching..." : "Search Donors"}
            </button>
          </div>
        </div>
      </form>

      {error && (
        <p role="alert" className="mt-4 text-sm text-brand">
          {error}
        </p>
      )}

      {/* Results - only after a search */}
      {donors === null ? (
        <p className="mt-8 text-sm text-subtle">
          Choose a blood group, district or upazila and press Search to find donors.
        </p>
      ) : donors.length === 0 ? (
        <p className="mt-8 text-sm text-subtle">No donors found for this search.</p>
      ) : (
        <div className="mt-8">
          {/* Animate the result summary independently of the PDF capture block. */}
          <motion.div
            key={resultRevision}
            initial={reduceMotion ? false : { opacity: 0.85, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
            className="mb-3 flex flex-wrap items-center justify-between gap-3"
          >
            <p className="text-xs text-subtle">
              {donors.length} donor{donors.length === 1 ? "" : "s"} found
            </p>
            <button
              type="button"
              onClick={downloadPdf}
              disabled={downloading}
              className="inline-flex h-8 items-center gap-2 rounded-md border border-line bg-card px-3 text-xs font-medium text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {downloading ? "Generating PDF..." : "Download PDF"}
            </button>
          </motion.div>

          {/* This block is what gets exported to the PDF */}
          <div ref={resultsRef} className="rounded-xl bg-white p-4 text-[#24252b]">
            <div className="mb-4 border-b border-line pb-3">
              <p className="text-sm font-semibold text-ink">
                BloodLink - Donor Search Results
              </p>
              <p className="mt-0.5 text-xs leading-5 text-subtle">
                {[
                  filters.bloodGroup && `Blood group: ${filters.bloodGroup}`,
                  filters.district && `District: ${filters.district}`,
                  filters.upazila && `Upazila: ${filters.upazila}`,
                ]
                  .filter(Boolean)
                  .join(" · ") || "All donors"}
                {" · "}
                Generated{" "}
                {generatedDate}
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {donors.map((donor) => (
              <li
                key={donor.id}
                className="flex items-center gap-3 rounded-xl border border-line bg-card p-4"
              >
                {donor.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={donor.image}
                    alt={donor.name}
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                    {donor.name.charAt(0).toUpperCase()}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="text-sm leading-5 font-semibold break-words text-ink">
                    {donor.name}
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-xs leading-5 text-subtle">
                    {donor.bloodGroup && (
                      <span className="inline-flex rounded-full bg-[#FFEDEC] px-2 py-0.5 font-semibold text-brand">
                        {donor.bloodGroup}
                      </span>
                    )}
                    <span className="break-words">
                      {[donor.upazila, donor.district].filter(Boolean).join(", ") || "Location not set"}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
          </div>
        </div>
      )}
    </div>
  );
}
