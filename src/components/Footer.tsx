 import Image from "next/image";
import React from "react";
import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { FaX, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className=" xl:px-20 lg:px-12 sm:px-6 px-4 py-12 dark:bg-black">
      <div className="flex flex-col items-center justify-center">
        {/* <div className="flex flex-row">
          <Image width={200} height={100} src="/fullLogo.png" alt="" />
        </div> */}
        <div className="flex flex-row gap-4">
        <div className="flex items-center gap-x-8 mt-6">
          <a
            href="https://www.facebook.com/CodeSnip/"
            target="_blank"
            className="cursor-pointer"
          >
            <FaFacebook size={25} />
          </a>
        </div>    
        <div className="flex items-center gap-x-8 mt-6">
          <a
            href="https://www.linkedin.com/company/CodeSnip-official"
            target="_blank"
            className="cursor-pointer"
          >
            <FaLinkedin size={25} />
          </a>
        </div>
        <div className="flex items-center gap-x-8 mt-6">
          <a
            href="https://www.github.com/CodeSnip/"
            target="_blank"
            className="cursor-pointer"
          >
            <FaGithub size={25} />
          </a>
        </div>
        <div className="flex items-center gap-x-8 mt-6">
          <a
            href="https://www.twitter.com/CodeSnip/"
            target="_blank"
            className="cursor-pointer"
          >
            <FaXTwitter size={25} />
          </a>
        </div>
        </div>
        <div className="flex items-center mt-6">
          <p className="text-base leading-4 text-gray-300">
            2021 <span className="font-semibold">CodeSnip</span>
          </p>
          <div className="border-l border-gray-800 pl-2 ml-2">
            <p className="text-base leading-4 text-gray-300">
              Inc. All rights reserved
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
