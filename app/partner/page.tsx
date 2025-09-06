import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function PartnerPage() {
  return (
    <>
      
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Partner with us</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our network and grow your business with RootX vending solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Business Partnership</h3>
              <p className="text-gray-600">
                Become a valued partner and expand your market presence with our innovative vending technology.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Technical Collaboration</h3>
              <p className="text-gray-600">
                Work with our team on cutting-edge vending machine innovations and smart solutions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Distribution Opportunities</h3>
              <p className="text-gray-600">
                Access our extensive network and distribution channels to reach new customers.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href="/contact"
              className="bg-[#627d6a] text-white px-8 py-3 rounded-lg hover:bg-[#4a5d51] transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
      
    </>
  );
}
