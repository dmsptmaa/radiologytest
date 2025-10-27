import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

export function FloatingButton() {
  return (
    <Link
      to="/add-reservation"
      className="fixed bottom-8 right-8 z-40 w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg flex items-center justify-center text-white transition-all duration-200 hover:scale-110 active:scale-95"
    >
      <Plus className="w-6 h-6" />
    </Link>
  );
}
