import Image from "next/image";
import AddPostModal from "./AddPostModal";

export default function Header() {
  return (
    <header className="flex justify-between p-2">
      <nav>Reddit</nav>

      <input
        type="text"
        className="border border-orange-500 rounded-md px-2"
        placeholder="search..."
      />

      <div className="flex justify-between gap-2">
        <nav>icon</nav>
        <nav>icon</nav>
        <AddPostModal />
        <nav>icon</nav>
        <nav>User</nav>
      </div>
    </header>
  );
}
