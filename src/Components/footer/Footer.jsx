import React from "react";

function Footer() {
  return (
    <footer className="bg-slate-50 rounded-3xl py-10 relative mt-28">
      {/* Header Box */}
      <div className="bg-[#44B5F7] text-white rounded-3xl mx-auto p-9 relative max-w-4xl bottom-32">
        <h1 className="mb-4 font-bold text-xl">
          Don't wait — take the next step toward your brighter future. <br /> 
          Your journey begins with one simple action today
        </h1>
        <button className="bg-white text-[#44B5F7] font-semibold px-5 py-2 rounded-full hover:bg-blue-600 hover:text-white transition">
          Start Learning
        </button>
        <img
          src="src/assets/images/Vector (4).png"
          alt="Vector"
          className="absolute right-10 bottom-6 w-36 h-auto"
        />
      </div>

      {/* Footer Content */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 px-8 text-gray-700">
        {/* 1 */}
        <div>
          <h2 className="font-semibold mb-4">
            Empowering Afghan Youth With Skills for a Digital Future
          </h2>
          <div className="flex gap-3 mb-4">
            <img
              src="src/assets/images/facebook.png"
              alt="facebook"
              className="w-10 h-10"
            />
            <img
              src="src/assets/images/linkdIn.png"
              alt="linkedin"
              className="w-10 h-10"
            />
            <img
              src="src/assets/images/intagram.png"
              alt="instagram"
              className="w-10 h-10"
            />
          </div>
          <img
            src="src/assets/images/Scan QR.png"
            alt="QR code"
            className="w-24"
          />
        </div>

        {/* 2 */}
        <div>
          <h3 className="font-bold text-xl mb-4">Services</h3>
          <ul className="space-y-2">
            <li className="cursor-pointer hover:border-b-2 border-black w-32">
              Cleaning checklist
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-28">
              House cleaning
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-24">
              Apartments
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-20">
              Commercial
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-24">
              Spring center
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-24">
              Partnerships
            </li>
          </ul>
        </div>

        {/* 3 */}
        <div>
          <h3 className="font-bold text-xl mb-4">Helpful Links</h3>
          <ul className="space-y-2">
            <li className="cursor-pointer hover:border-b-2 border-black w-20">
              About us
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-28">
              Areas we serve
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-24">
              Work with us
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-16">
              Reviews
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-16">
              Contact
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-24">
              Partnerships
            </li>
          </ul>
        </div>

        {/* 4 */}
        <div>
          <h3 className="font-bold text-xl mb-4">Information</h3>
          <ul className="space-y-2">
            <li className="cursor-pointer hover:border-b-2 border-black w-10">
              Blog
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-9">
              Help
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-16">
              Reviews
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-28">
              Job application
            </li>
            <li className="cursor-pointer hover:border-b-2 border-black w-20">
              About us
            </li>
          </ul>
        </div>

        {/* 5 */}
        <div>
          <h3 className="font-bold text-xl mb-4">Location</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-2">
              <img src="src/assets/images/address.png" alt="address icon" />
              <span className="cursor-pointer">
                Kart-e-Char, 3rd Division Opposite Street, Sun Tower Plaza
              </span>
            </li>
            <li className="flex items-center gap-2 text-gray-500">
              <img
                src="src/assets/images/Phone Calling Rounded.png"
                alt="Phone icon"
              />
              <span className="cursor-pointer hover:border-b-2 border-black">
               0765000185
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-8 border-gray-300" />

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center px-8 text-sm text-gray-600">
        <p>@Copyright All rights reserved. 2025</p>
        <div className="flex gap-10">
          <p className="text-md font-semibold">Privacy & Policy</p>
          <p className="text-md font-semibold">Terms & Condition</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
