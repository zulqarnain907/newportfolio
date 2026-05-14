import { useEffect } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface SidebarSection {
  title: string;
  items: string[];
}

export interface SidebarProps {
  /** Section data – pass statically or from an API fetch */
  sections: SidebarSection[];
  /** Controlled open state (for mobile overlay). Parent manages this. */
  isOpen: boolean;
  onClose: () => void;
  /** Currently active item */
  activeItem?: string;
  onItemClick?: (item: string) => void;
  /** Optional header label shown above the section list */
  title?: string;
  /** Optional icon element rendered next to the title */
  icon?: React.ReactNode;
  /** Tailwind accent colour class used for active item bg, e.g. "bg-[#04AA6D]" */
  accentBgClass?: string;
  /** Loading skeleton shown while sections === [] */
  loading?: boolean;
}

// ─── Loading Skeleton ─────────────────────────────────────────────────────────

function SidebarSkeleton() {
  return (
    <div className="p-4 space-y-6 animate-pulse">
      {[1, 2, 3].map((g) => (
        <div key={g}>
          <div className="h-7 bg-gray-300 rounded mb-3 w-3/4" />
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-8 bg-gray-200 rounded w-full" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function Sidebar({
  sections,
  isOpen,
  onClose,
  activeItem,
  onItemClick,
  title = "Tutorial",
  icon,
  accentBgClass = "bg-[#04AA6D]",
  loading = false,
}: SidebarProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);


  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={[ 
          "fixed  left-0 top-0 h-full w-72 bg-[#E7E9EB] border-r border-gray-300",
          "overflow-y-auto transform transition-transform duration-300 z-40",
          "lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen",
          isOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        aria-label="Sidebar navigation"
      >
        <div className="p-4 ">
          {/* Header */}
          <div className="items-center justify-between mb-6">
            <h2 className="text-lg font-bold flex items-center text-gray-800">
              {icon && <span className="mr-2">{icon}</span>}
              {title}
            </h2>
              <div className="flex items-center justify-center bg-gray-100">
  <div className="px-2 py-2 bg-white rounded-2xl shadow-lg border border-gray-200 text-center">
    <h1 className="text-xl font-bold text-gray-800 mb-2">
      Coming Soon 
    </h1>

    <p className="text-gray-500 text-sm">
     <div className=" rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-center shadow-sm">
  <p className="text-sm font-semibold text-blue-800">
    🚀 All Topics Will Be Available Soon
  </p>

  <span className="mt-1 block text-xs text-blue-700">
    Our team is working hard to bring you complete tutorials.
  </span>
</div>
    </p>
  </div>
</div>
          
          </div>

          {/* Content */}
          {loading ? (
            <SidebarSkeleton />
          ) : (
            sections.map((section, idx) => (
              <div key={idx} className="mb-6">
                
                <h3 className="text-xs font-bold text-gray-800 mb-2 px-3 py-2 bg-gray-200 rounded">
                  {section.title}
                </h3>
             
                <ul className="space-y-1">
                  {section.items.map((item, itemIdx) => {
                    const isActive = activeItem === item;
                    return (
                      <li key={itemIdx}>
                        <button
                          onClick={() => {
                            onItemClick?.(item);
                            // navigate(`/${item.toLowerCase().replace(/\s+/g, "-")}`);
                            
                            onClose();          
                          }}
                          className={[
                            "w-full text-left px-3 py-2 rounded text-sm transition-all",
                            isActive
                              ? `${accentBgClass} text-white font-medium`
                              : "text-gray-700 hover:bg-gray-200",
                          ].join(" ")}
                          aria-current={isActive ? "page" : undefined}
                        >
                          {item}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>

      </aside>
    </>
  );
}