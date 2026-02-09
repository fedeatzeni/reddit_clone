import Image from "next/image";
import AddPostModal from "./AddPostModal";
import SearchBar from "./SearchBar";
import HomeButton from "./HomeButton";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-2 border-b border-gray-100 bg-white sticky top-0 z-50">
      <HomeButton />

      <SearchBar />

      <div className="flex items-center gap-3 text-gray-600">
        {/* <nav className="p-2">icon</nav> */}
        {/* <nav className="p-2">icon</nav> */}
        <div className="flex items-center">
          <AddPostModal />
        </div>
        {/* <nav className="p-2">icon</nav> */}
        <Image width={40} height={40} src={"/user.png"} alt="User profile" />
      </div>
    </header>
  );
}
