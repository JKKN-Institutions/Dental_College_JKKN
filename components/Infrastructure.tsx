import { Building2, Laptop, Microscope, Cog, BookOpen, Home, Activity, LucideIcon } from 'lucide-react';

// content-visibility (2026-12-28, speed): this section and the four below it are laid out only when the
// visitor scrolls near them. The three heights are the measured phone / tablet / laptop heights without
// padding; update them if a section grows, or the scroll bar jumps.
export default function Infrastructure() {
  const facilities: Array<{
    icon: LucideIcon;
    title: string;
    description: string;
  }> = [
    {
      icon: Building2,
      title: '200+ Dental Chairs & 100+ Hospital Beds',
      description: 'Treating 500+ patients daily'
    },
    {
      icon: Laptop,
      title: 'Simulation Learning Labs',
      description: 'Pre-clinical training'
    },
    {
      icon: Microscope,
      title: 'Advanced Imaging',
      description: 'CBCT, OPG, RVG systems'
    },
    {
      icon: Cog,
      title: 'CAD/CAM Learning Lab',
      description: 'Digital prosthetics'
    },
    {
      icon: BookOpen,
      title: 'Digital Learning Commons',
      description: '10,000+ resources'
    },
    {
      icon: Microscope,
      title: 'Research Learning Labs',
      description: 'Dedicated research facilities'
    },
    {
      icon: Home,
      title: 'Hostels',
      description: 'Separate for men & women'
    },
    {
      icon: Activity,
      title: 'Sports Complex',
      description: 'Indoor & outdoor facilities'
    }
  ];

  return (
    <section className="[content-visibility:auto] [contain-intrinsic-height:auto_934px] md:[contain-intrinsic-height:auto_763px] lg:[contain-intrinsic-height:auto_570px] px-4 sm:px-6 py-14 sm:py-[72px] lg:py-24 bg-[#f3f9f5]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 lg:mb-12">
          <h3 className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">Infrastructure</h3>
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] mb-4">
            State-of-the-Art Facilities
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty">
            Experience dental education with cutting-edge technology and comprehensive clinical infrastructure.
          </p>
        </div>

        {/* Facilities Grid */}
        <ul className="grid grid-cols-2 lg:grid-cols-4 list-none p-0 m-0 overflow-hidden rounded-[20px] border border-[#d9e4dc] bg-white">
          {facilities.map((facility, index) => (
            <li
              key={index}
              className="-mb-px -mr-px border-b border-r border-[#d9e4dc] px-4 py-5 lg:p-7"
            >
              <div className="mb-3.5 flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <facility.icon className="h-[22px] w-[22px]" />
              </div>
              <h4 className="text-base lg:text-lg leading-[1.35] font-semibold text-[#032816] mb-1 sm:mb-2">{facility.title}</h4>
              <p className="text-xs sm:text-sm text-[#46564d]">{facility.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
