import Link from 'next/link'
import { FadeIn } from '@/components/animations/FadeIn'
import ProductGrid from '@/components/products/ProductGrid'
import { Skiper17 } from '@/components/ui/skiper-ui/skiper17'
import { Skiper30 } from '@/components/ui/skiper-ui/skiper30'
import AboutPage from './about/page'

export default function HomePage() {
  return (
    <div className="container-fluid">
      
      {/* Hero Video Section */}
      <section className="relative w-full h-screen overflow-hidden ">
        {/* Video Background */}
    <video
  autoPlay
  loop
  muted
  playsInline
  preload="auto"
  className="absolute top-0 left-0 w-full h-full object-cover"
>
  <source src="https://cms.longines.com/media/2910/download/Longines-Primaluna-Jennifer-Lawrence-7s-desktop.mp4?v=1" type="video/mp4" />
  Your browser does not support the video tag.
</video>


        {/* Dark Overlay */}
        {/* <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-40 z-10"></div> */}

        {/* Content Over Video */}
        {/* <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Welcome to Our Store
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl">
            Discover amazing products at great prices
          </p>
          <Link 
            href="/products"
            className="bg-white text-black px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg"
          >
            Shop Now
          </Link>
        </div> */}
      </section>

      <AboutPage/>

      <FadeIn>
        <section className="py-20 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Featured Collection
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Explore our handpicked selection
          </p>
        </section>
      </FadeIn>

      {/* <Skiper17 /> */}
      <Skiper30 />

      <section className="py-10">
        <h2 className="text-3xl font-bold mb-6">Featured Products</h2>
        <ProductGrid featured={true} />
      </section>
    </div>
  )
}
