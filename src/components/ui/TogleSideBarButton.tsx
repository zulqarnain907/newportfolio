import { Menu, X } from "lucide-react";

type ToggleSideBarButtonProps = {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  bg: string; // example: "bg-emerald-600"
};

export const ToggleSideBarButton = ({
  sidebarOpen,
  setSidebarOpen,
  bg,
}: ToggleSideBarButtonProps) => {
  return (
    <button
      onClick={() => setSidebarOpen((prev) => !prev)}
      className={`fixed top-14 left-4 z-50 w-12 h-12 rounded-full ${bg} text-white flex items-center justify-center shadow-lg lg:hidden`}
    >
      {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
    </button>
  );
};