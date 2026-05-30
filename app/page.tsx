import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans text-gray-800 antialiased">

      {/* Hero Section */}
      <section id="hero" className="relative h-[600px] md:h-[700px] flex items-center justify-center text-center text-white bg-blue-700 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1544026601-081033c483d3?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Modern Car Wash Bay"
          layout="fill"
          objectFit="cover"
          quality={90}
          className="absolute inset-0 z-0 opacity-70"
        />
        <div className="relative z-10 px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
            Sparkle & Shine: The Ultimate Car Wash Experience
          </h1>
          <p className="mt-4 text-lg sm:text-xl md:text-2xl font-light drop-shadow-md">
            Your vehicle deserves nothing less than perfection. Discover a new level of clean.
          </p>
          <a
            href="#services"
            className="mt-8 inline-block bg-white text-blue-700 hover:bg-gray-100 px-8 py-3 rounded-full text-lg font-semibold transition duration-300 shadow-lg transform hover:scale-105"
          >
            Explore Our Services
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <Image
                src="https://images.unsplash.com/photo-1563273188-75c63564e9a4?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Car Wash Staff cleaning a car"
                width={700}
                height={500}
                className="rounded-xl shadow-xl object-cover w-full h-auto transform hover:scale-105 transition duration-300"
              />
            </div>
            <div className="md:w-1/2 text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                About Sparkle Car Wash
              </h2>
              <p className="mt-6 text-lg text-gray-700 leading-relaxed">
                At Sparkle Car Wash, we&apos;re committed to providing the highest quality car care experience. Established with a vision to combine efficiency with an impeccable clean, we utilize state-of-the-art equipment and environmentally friendly products to ensure your vehicle leaves our facility looking its absolute best.
              </p>
              <p className="mt-4 text-lg text-gray-700 leading-relaxed">
                Our dedicated team of professionals takes pride in every detail, offering a range of services from express washes to comprehensive detailing. We value your time and your vehicle, striving to deliver outstanding results with every visit, making us the preferred choice for a brilliant shine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-gray-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Our Premium Car Wash Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300 p-8 flex flex-col justify-between transform hover:-translate-y-2">
              <div>
                <h3 className="text-2xl font-semibold text-blue-700 mb-4">Express Exterior</h3>
                <p className="text-gray-700 mb-6">
                  A quick and thorough wash to get your car sparkling clean on the outside.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                  <li>Soft-touch wash</li>
                  <li>Spot-free rinse</li>
                  <li>Power dry</li>
                  <li>Tire shine application</li>
                </ul>
              </div>
              <div className="text-right">
                <span className="text-4xl font-bold text-gray-900">$15</span>
                <span className="text-lg text-gray-600">/wash</span>
                <a href="#contact" className="block mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-center font-semibold transition duration-300">
                  Choose This Wash
                </a>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300 p-8 flex flex-col justify-between transform hover:-translate-y-2">
              <div>
                <h3 className="text-2xl font-semibold text-blue-700 mb-4">Deluxe Interior & Exterior</h3>
                <p className="text-gray-700 mb-6">
                  Our most popular package, providing a deep clean both inside and out.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                  <li>Express Exterior features</li>
                  <li>Interior vacuuming</li>
                  <li>Window cleaning (interior & exterior)</li>
                  <li>Dashboard & console wipe down</li>
                  <li>Air freshener</li>
                </ul>
              </div>
              <div className="text-right">
                <span className="text-4xl font-bold text-gray-900">$45</span>
                <span className="text-lg text-gray-600">/wash</span>
                <a href="#contact" className="block mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-center font-semibold transition duration-300">
                  Select This Package
                </a>
              </div>
            </div>

            {/* Service Card 3 */}
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300 p-8 flex flex-col justify-between transform hover:-translate-y-2">
              <div>
                <h3 className="text-2xl font-semibold text-blue-700 mb-4">Premium Full Detail</h3>
                <p className="text-gray-700 mb-6">
                  The ultimate care for your vehicle, restoring it to showroom condition.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                  <li>Deluxe Interior & Exterior features</li>
                  <li>Full interior shampoo (carpets & seats)</li>
                  <li>Leather conditioning</li>
                  <li>Exterior wax & sealant application</li>
                  <li>Engine bay cleaning</li>
                </ul>
              </div>
              <div className="text-right">
                <span className="text-4xl font-bold text-gray-900">$120</span>
                <span className="text-lg text-gray-600">/detail</span>
                <a href="#contact" className="block mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-center font-semibold transition duration-300">
                  Book A Detail
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Get In Touch With Us
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Send Us a Message</h3>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                    placeholder="your@example.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                    placeholder="How can we help you?"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300 transform hover:scale-105"
                >
                  Submit Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Our Information</h3>
                <div className="space-y-4 text-gray-700 text-lg">
                  <p>
                    <strong className="text-gray-900">Address:</strong> 123 Sparkle Drive, Carwash City, CA 90210
                  </p>
                  <p>
                    <strong className="text-gray-900">Phone:</strong> <a href="tel:+15551234567" className="text-blue-600 hover:underline">(555) 123-4567</a>
                  </p>
                  <p>
                    <strong className="text-gray-900">Email:</strong> <a href="mailto:info@sparklecarwash.com" className="text-blue-600 hover:underline">info@sparklecarwash.com</a>
                  </p>
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Operating Hours</h4>
                <ul className="text-lg text-gray-700 space-y-2">
                  <li>Monday - Saturday: <span className="font-medium text-gray-800">8:00 AM - 7:00 PM</span></li>
                  <li>Sunday: <span className="font-medium text-gray-800">9:00 AM - 5:00 PM</span></li>
                </ul>
              </div>
              <div className="mt-8">
                {/* Placeholder for map or additional info */}
                <Image
                  src="https://via.placeholder.com/600x300?text=Map+Location+Placeholder"
                  alt="Map Location"
                  width={600}
                  height={300}
                  className="rounded-lg w-full h-auto object-cover shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center">
        <div className="container mx-auto px-6">
          <p>&copy; {new Date().getFullYear()} Sparkle Car Wash. All rights reserved.</p>
        </div>
      </footer>

    </main>
  );
}