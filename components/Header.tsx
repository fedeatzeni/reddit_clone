import Image from "next/image";
import AddPostModal from "./AddPostModal";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-2 border-b border-gray-100 bg-white sticky top-0 z-50">
      <nav className="text-xl text-orange-500 font-bold px-2">Reddit</nav>

      <div className="flex-1 max-w-xl mx-4">
        <input
          type="text"
          className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-orange-500 rounded-full px-4 py-1.5 text-sm transition-all outline-none"
          placeholder="Search Reddit..."
        />
      </div>

      <div className="flex items-center gap-3 text-gray-600">
        <nav className="p-2">icon</nav>
        <nav className="p-2">icon</nav>
        <div className="flex items-center">
          <AddPostModal />
        </div>
        <nav className="p-2">icon</nav>
        <nav className="p-2 font-medium text-gray-900">User</nav>
      </div>
    </header>
  );
}
