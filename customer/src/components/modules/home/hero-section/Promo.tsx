"use client";

import Image from "next/image";

interface Banner {
  _id: string;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

const Promo = ({ banners }: { banners: Banner[] }) => {
  const bannerList = Array.isArray(banners) ? banners : [];

  if (bannerList.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
        <p className="text-gray-500">No banners available</p>
      </div>
    );
  }

  console.log(bannerList);
  

  return (
    <section className="grid grid-cols-1 gap-2 md:gap-4">
      {/* Top collage - 2 banners */}
      <div className="grid grid-cols-12 gap-2 md:gap-4 h-28 md:h-[200px] xl:h-64">
        {/* Left Top Banner */}
        <div className="col-span-7 h-full relative rounded-[20px] overflow-hidden group">
          {bannerList[0]?.image && (
            <Image
              src={bannerList[0].image}
              alt={`Banner ${bannerList[0]?._id}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
          )}
        </div>

        {/* Right Top Banner */}
        <div className="col-span-5 h-full relative rounded-[20px] overflow-hidden group">
          {bannerList[1]?.image && (
            <Image
              src={bannerList[1].image}
              alt={`Banner ${bannerList[1]?._id}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
          )}
        </div>
      </div>

      {/* Bottom section - 4 banners in grid */}
      <div className="grid grid-cols-3 gap-2 md:gap-4 h-52 md:h-[440px] xl:h-[480px]">
        {/* Left Column */}
        <div className="h-full relative rounded-[20px] overflow-hidden group">
          {bannerList[2]?.image && (
            <Image
              src={bannerList[2].image}
              alt={`Banner ${bannerList[2]?._id}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
          )}
        </div>

        {/* Middle Column - 2 stacked banners */}
        <div className="flex flex-col h-full gap-2 md:gap-4">
          {/* Top image */}
          <div className="h-1/2 relative rounded-[20px] overflow-hidden group">
            {bannerList[3]?.image && (
              <Image
                src={bannerList[3].image}
                alt={`Banner ${bannerList[3]?._id}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority
              />
            )}
          </div>

          {/* Bottom image */}
          <div className="h-1/2 relative rounded-[20px] overflow-hidden group">
            {bannerList[4]?.image && (
              <Image
                src={bannerList[4].image}
                alt={`Banner ${bannerList[4]?._id}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority
              />
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="h-full relative rounded-[20px] overflow-hidden group">
          {bannerList[5]?.image && (
            <Image
              src={bannerList[5].image}
              alt={`Banner ${bannerList[5]?._id}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default Promo;
