import Feature from "@/components/Feature";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Offers from "@/components/Offers";
import GoToTop from "@/components/scrollToTop";
import Testimonials from "@/components/Testimonials";
import { TextHover } from "@/components/Texthover";
import UpcomingFeature from "@/components/Upcomingfeatures";
import { ClockIcon, FolderIcon, LayersIcon, UsersIcon } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] text-gray-50">
      <main className="flex-1">
      <Hero />
      
      <section className="w-full py-12 md:py-24 lg:py-24 bg-[#151519] text-gray-50">
          <div className="container px-4 md:px-2">
            <div className=" items-center gap-6 lg:gap-10">
              <div className="flex justify-center space-y-4 pl-40">
                <Feature />
              </div>
            </div>
          </div>
        </section>
      {/* <Offers/> */}
      {/* <section className="w-full bg-[#0E0E11]">
        <div className="space-y-4">
          <h2 className="text-3xl">CodeSnip Offers</h2>
        </div>
      </section> */}


        <section className="w-full py-12 md:py-20 lg:pt-32 pb-24 bg-[#0E0E11] px-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6 lg:gap-10">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-gray-50">
                CodeSnip Offers
              </h2>
              <p className="mx-auto max-w-[700px] text-secondary md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"></p>
            </div>
            <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"></div>
          </div>
          <div className="overflow-y-hidden">
            <div className="pb-16" style={{ fontFamily: '"Lato", sans-serif' }}>
              <section className="bg-[#0E0E11] py-2">
                <div
                  tabIndex={0}
                  aria-label="group of cards"
                  className="focus:outline-none px-4 lg:px-0"
                >
                  <div className="mx-auto container flex flex-wrap px-2 lg:px-24">
                    <div
                      tabIndex={0}
                      aria-label="card 1"
                      className="focus:outline-none flex sm:w-full md:w-1/2 lg:border-r md:border-r sm:border-r-0 border-indigo-400 pb-10 lg:pt-10"
                    >
                      {/* <div className=" flex flex-shrink-0 mr-5 text-white">
                        <ClockIcon className="h-8 w-8 text-[#045AA6]" />
                      </div> */}

                      <div className="w-20 h-20 relative mr-5">
                        <div className="absolute top-0 right-0 bg-indigo-100 rounded w-16 h-16 mt-2 mr-1" />
                        <div className="absolute text-white bottom-0 left-0 bg-[#045AA6] rounded w-16 h-16 flex items-center justify-center mt-2 mr-3">
                          <ClockIcon className="h-8 w-8 text-[#fff]" />
                        </div>
                      </div>

                      <div className="md:w-9/12 lg:w-9/12">
                        <h2
                          tabIndex={0}
                          className="focus:outline-none text-lg font-semibold leading-5 text-white"
                        >
                          Save Time
                        </h2>
                        <p
                          tabIndex={0}
                          className="focus:outline-none text-base text-white leading-normal xl:w-10/12 pt-2"
                        >
                          Quickly find and reuse the code snippets you need,
                          reducing development time and increasing productivity.
                        </p>
                      </div>
                    </div>
                    <div
                      tabIndex={0}
                      aria-label="card 2"
                      className="focus:outline-none pl-8 flex sm:w-full md:w-1/2 lg:pb-10 lg:pt-10"
                    >
                      {/* <div className=" flex flex-shrink-0 sm:ml-0 md:ml-10 lg:ml-10 mr-5 text-white">
                        <FolderIcon className="h-8 w-8 text-[#045AA6]" />
                      </div> */}
                      <div className="w-20 h-20 relative mr-5">
                        <div className="absolute top-0 right-0 bg-indigo-100 rounded w-16 h-16 mt-2 mr-1" />
                        <div className="absolute text-white bottom-0 left-0 bg-[#045AA6] rounded w-16 h-16 flex items-center justify-center mt-2 mr-3">
                          <FolderIcon className="h-8 w-8 text-[#fff]" />
                        </div>
                      </div>
                      <div className="md:w-9/12 lg:w-9/12 ">
                        <h2
                          tabIndex={0}
                          className="focus:outline-none text-lg font-semibold leading-5 text-white"
                        >
                          Stay Organized
                        </h2>
                        <p
                          tabIndex={0}
                          className="focus:outline-none text-base text-white leading-normal xl:w-10/12 pt-2"
                        >
                          Keep your code snippets neatly organized and easily
                          accessible, so you can focus on writing great code.
                        </p>
                      </div>
                    </div>
                    <div
                      tabIndex={0}
                      aria-label="card 3"
                      className="focus:outline-none flex sm:w-full md:w-1/2 lg:border-t md:border-t sm:border-t-0 lg:border-r md:border-r sm:border-r-0 border-indigo-400 pt-10 lg:pb-20"
                    >
                      <div className="w-20 h-20 relative mr-5">
                        <div className="absolute top-0 right-0 bg-indigo-100 rounded w-16 h-16 mt-2 mr-1" />
                        <div className="absolute text-white bottom-0 left-0 bg-[#045AA6] rounded w-16 h-16 flex items-center justify-center mt-2 mr-3">
                          <LayersIcon className="h-8 w-8 text-[#fff]" />
                        </div>
                      </div>
                      <div className="md:w-9/12 lg:w-9/12 ">
                        <h2
                          tabIndex={0}
                          className="focus:outline-none text-lg font-semibold leading-5 text-white"
                        >
                          Personalized Experience
                        </h2>
                        <p
                          tabIndex={0}
                          className="focus:outline-none text-base text-white leading-normal xl:w-10/12 pt-2"
                        >
                          Empowers users with personalized workspaces and
                          repositories tailored to their individual preferences
                          and workflow.
                        </p>
                      </div>
                    </div>
                    <div
                      tabIndex={0}
                      aria-label="card 4"
                      className="focus:outline-none pl-8 flex sm:w-full md:w-1/2 lg:border-t md:border-t sm:border-t-0 border-indigo-400 pt-10 lg:pb-20"
                    >
                      <div className="w-20 h-20 relative mr-5">
                        <div className="absolute top-0 right-0 bg-indigo-100 rounded w-16 h-16 mt-2 mr-1" />
                        <div className="absolute text-white bottom-0 left-0 bg-[#045AA6] rounded w-16 h-16 flex items-center justify-center mt-2 mr-3">
                          <UsersIcon className="h-8 w-8 text-[#fff]" />
                        </div>
                      </div>
                      <div className="md:w-9/12 lg:w-9/12 ">
                        <h2
                          tabIndex={0}
                          className="focus:outline-none text-lg font-semibold leading-5 text-white"
                        >
                          Effortless Collaboration
                        </h2>
                        <p
                          tabIndex={0}
                          className="focus:outline-none text-base text-white leading-normal xl:w-10/12 pt-2"
                        >
                          Share and collaborate on code snippets with your team,
                          ensuring everyone has access to the resources they
                          need.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              {/* </dh-component> */}
              {/* Code block ends */}
            </div>
          </div>
        </section>
      <UpcomingFeature/>  
      <Testimonials/>
      <TextHover/>                 
      </main>
      <GoToTop/>
      <Footer/>
    </div>
  );
}
