import Image from "next/image";
import Link from "next/link";

const NavbarPage = () => {
  return (
    <div className='flex justify-between items-center px-4 py-2 bg-gray-800 text-white'>
      <div className='flex items-center gap-2'>
        <Image src='/medifact-logo.png' alt='Logo' width={30} height={30} />
        <h4 className='text-xl font-bold'>
          medi<span className='text-blue-500'>F</span>ACT
        </h4>
      </div>

      <div className='flex gap-4'>
        <ul className='flex gap-4'>
          <Link href='/'>
            <li>Home</li>
          </Link>
          <Link href='/about'>
            <li>About</li>
          </Link>
          <Link href='/doctors'>
            <li>Doctors</li>
          </Link>
          <Link href='/services'>
            <li>Services</li>
          </Link>
          <Link href='/contact'>
            <li>Contact</li>
          </Link>
        </ul>
      </div>

      <div className='flex gap-4'>
        <Link href='/login'>
          <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-1.5 px-3 rounded hover:cursor-pointer'>
            Sign In
          </button>
        </Link>
        <Link href='/signup'>
          <button className='bg-transparent hover:bg-blue-700 text-white font-bold py-1.5 px-3 rounded hover:cursor-pointer'>
            Sign Up
          </button>
        </Link>
      </div>
    </div>
  );
};

export default NavbarPage;
