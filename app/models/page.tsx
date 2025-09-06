import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function ModelsPage() {
  return (
    <>
     
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Models</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive range of vending machine models designed for versatility and performance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Classic Series</h3>
              <p className="text-gray-600 mb-4">
                Traditional vending machines with reliable performance and user-friendly interfaces.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 30+ product selections</li>
                <li>• Energy efficient operation</li>
                <li>• Easy maintenance</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Smart Series</h3>
              <p className="text-gray-600 mb-4">
                Advanced models with IoT connectivity, remote monitoring, and digital payment systems.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Real-time inventory tracking</li>
                <li>• Cashless payment solutions</li>
                <li>• Data analytics dashboard</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Premium Series</h3>
              <p className="text-gray-600 mb-4">
                High-end vending machines with premium materials and advanced customization options.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Custom branding options</li>
                <li>• Enhanced security features</li>
                <li>• 24/7 technical support</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Compact Series</h3>
              <p className="text-gray-600 mb-4">
                Space-efficient designs perfect for small offices and limited floor space areas.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Footprint optimized</li>
                <li>• High capacity in small space</li>
                <li>• Multiple payment options</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Eco Series</h3>
              <p className="text-gray-600 mb-4">
                Environmentally conscious vending machines with sustainable materials and low power consumption.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Recycled materials</li>
                <li>• Energy star certified</li>
                <li>• Carbon footprint reduction</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Custom Solutions</h3>
              <p className="text-gray-600 mb-4">
                Tailored vending solutions designed specifically for unique requirements and special applications.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Bespoke configurations</li>
                <li>• Specialized product handling</li>
                <li>• Integration with existing systems</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
    </>
  );
}
