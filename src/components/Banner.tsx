import Image from "next/image";
import Link from "next/link";


const BannerPage = () => {
    return (
      <div className="flex flex-col md:flex-row items-center justify-between px-4 py-8 bg-blue-950">
        <div className="flex flex-col gap-4 text-white max-w-2xl">
          <h2 className="text-6xl font-bold">Your Health care is our priority.</h2>
          <p className="text-lg">
            Welcome to our health care services. We are dedicated to providing
            the best medical care for our patients.
          </p>
          <Link href="/services" className="bg-blue-500 hover:bg-blue-700 text-blue-950 font-bold py-2 px-4 rounded flex items-center gap-2 w-fit">
            Browse Services
          </Link>
        </div>

        <div className="mt-4 md:mt-0">
            <Image
              src="/medifact-home.png"
              alt="Healthcare"
              width={500}
              height={100}
              className="rounded-lg"
            />
        </div>
      </div>
    );
};

export default BannerPage;