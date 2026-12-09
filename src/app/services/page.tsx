import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { ServicesCatalog } from "@/components/ServicesCatalog";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore BMV Engineers services: Mechanical QA/QC, Civil QA/QC, CNC Machining, Safety Services, Building Services, MEP & HVAC, 3D Printing, Interior Designing, and Landscaping.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[#E4E6E8] bg-[#F4F5F6] py-14 sm:py-16">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <Reveal variant="up">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#009FE3] uppercase">
              PORTFOLIO
            </p>
          </Reveal>
          <Reveal variant="up" delay={70}>
            <h1 className="mt-2 text-3xl font-light tracking-wide text-[#111214] uppercase sm:text-5xl">
              OUR ENGINEERING{" "}
              <span className="font-normal text-[#009FE3]">SERVICES</span>
            </h1>
          </Reveal>
          <Reveal variant="up" delay={140}>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5A6069]">
              Nine integrated disciplines spanning Mechanical and Civil QA/QC,
              workplace safety, 5-axis CNC machining, 3D printing, MEP &amp;
              HVAC, and turnkey development.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <ServicesCatalog />
        </div>
      </section>
    </>
  );
}
