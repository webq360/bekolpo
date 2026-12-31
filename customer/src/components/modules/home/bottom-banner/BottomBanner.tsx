import Image from "next/image";

export default function BottomBanner() {
  return (
    <div className="w-full">
      <div className="relative w-full h-auto">
        <Image
          src="/buttom_banner.png"
          alt="Bottom Banner"
          width={1200}
          height={100}
          className="w-full h-auto object-cover rounded-lg md:rounded-xl"
          priority={false}
        />
      </div>
    </div>
  );
}
