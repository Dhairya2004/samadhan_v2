import { useState } from "react";
import { Menu } from "lucide-react";

export default function NavBar({ onNavigate }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-blue-600 text-white p-3 flex justify-between items-center shadow-md fixed top-0 left-0 right-0 z-10">
      <h1 className="text-lg font-semibold">SAMADHAN</h1>
      <button onClick={() => setOpen(!open)} className="md:hidden">
        <Menu size={24} />
      </button>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-6">
        <button onClick={() => onNavigate("submit")} className="hover:text-gray-200">
          Submit Complaint
        </button>
        <button onClick={() => onNavigate("complaints")} className="hover:text-gray-200">
          My Complaints
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="absolute top-12 right-0 bg-blue-700 text-white p-4 w-48 rounded-lg shadow-lg flex flex-col gap-3 md:hidden">
          <button
            onClick={() => {
              onNavigate("submit");
              setOpen(false);
            }}
            className="hover:text-gray-200"
          >
            Submit Complaint
          </button>
          <button
            onClick={() => {
              onNavigate("complaints");
              setOpen(false);
            }}
            className="hover:text-gray-200"
          >
            My Complaints
          </button>
        </div>
      )}
    </div>
  );
}
