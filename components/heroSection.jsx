
import React from 'react';
import Link from 'next/link'; // Import the Next.js Link component

// Note: This assumes you have Tailwind CSS configured in your Next.js project.

function HeroSection() {
  return (
    <div className="relative isolate overflow-hidden bg-gray-900">
      {/* Background Shape/Gradient - For visual effect (Tailwind utility classes) */}
      <svg
        className="absolute inset-0 -z-10 h-full w-full stroke-gray-800 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="983e4e6c-6f77-4d92-97ce-80a524f96a2f"
            width={200}
            height={200}
            x="50%"
            y={-1}
            patternUnits="userSpaceOnUse"
          >
            <path d="M.5 200V.5H200" fill="none" />
          </pattern>
        </defs>
        <svg x="50%" y={-1} className="overflow-visible fill-gray-800">
          <path
            d="M-200 0h201v201h-201Z M600 0h201v201h-201Z"
            strokeWidth={0}
          />
        </svg>
        <rect width="100%" height="100%" strokeWidth={0} fill="url(#983e4e6c-6f77-4d92-97ce-80a524f96a2f)" />
      </svg>
      {/* Background Blur/Glow */}
      <div
        className="absolute left-[calc(50%-4rem)] top-10 -z-10 transform-gpu blur-3xl sm:left-[calc(50%-18rem)] lg:left-48 lg:top-[calc(50%-30rem)] xl:left-[calc(50%-24rem)]"
        aria-hidden="true"
      >
        <div
          className="aspect-[1108/632] w-[69.25rem] bg-gradient-to-r from-[#80ff80] to-[#00aaff] opacity-20"
          style={{
            clipPath:
              'polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 76.8%, 66.9% 77.8%, 10.9% 62.5%, 33% 49.7%, 21.3% 36.3%, 0% 51.8%, 100% 64.9%, 100% 0%)',
          }}
        />
      </div>

      {/* Hero Content Container */}
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8">
          
          {/* Announcement/Badge */}
          <div className="mt-24 sm:mt-10">
            {/* Using standard <a> for external or non-app internal links */}
            <a href="/updates" className="inline-flex space-x-6">
              <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-sm font-semibold leading-6 text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
                New Feature
              </span>
              <span className="inline-flex items-center space-x-2 text-sm font-medium leading-6 text-gray-300">
                <span>Just launched AI integration!</span>
                <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            </a>
          </div>

          {/* Headline and Subheadline */}
          <h1 className="mt-10 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            The **AI-Powered** Platform to Manage Your Team's Workflow
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Stop juggling spreadsheets and complicated tools. **Boost productivity by 40%** with a single, intuitive workspace designed for modern teams.
          </p>

          {/* Call-to-Action (CTA) Buttons - Using Next.js <Link> */}
          <div className="mt-10 flex items-center gap-x-6">
            {/* Primary CTA */}
            <Link
              href="/signup"
              className="rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              Start Your Free Trial 🚀
            </Link>
            
            {/* Secondary CTA */}
            <Link href="/demo" className="text-sm font-semibold leading-6 text-white">
              Watch a Demo <span aria-hidden="true">→</span>
            </Link>
          </div>
          
          {/* Social Proof/Trust Indicators */}
          <div className="mt-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              Trusted by leading teams at
            </p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-4">
              {/* Placeholder for company logos (use Next/Image for real logos) */}
              <span className="text-gray-500">Acme Inc.</span>
              <span className="text-gray-500">Globex</span>
              <span className="text-gray-500">Stark Industries</span>
            </div>
          </div>
        </div>

        {/* Product Visual/Screenshot */}
        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
              {/* NOTE: For a real Next.js app, use the next/image component here for optimization */}
              {/* <Image 
                src="/path/to/screenshot.png" 
                alt="SaaS App Dashboard" 
                width={2432} 
                height={1442} 
                className="w-full rounded-md bg-white/5 shadow-2xl ring-1 ring-white/10" 
              /> */}
              <div className="w-full rounded-md bg-gray-800 p-8 shadow-xl ring-1 ring-gray-900/10">
                <p className="text-center text-gray-400">
                  

[Image of SaaS App Dashboard or Main UI]

                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;