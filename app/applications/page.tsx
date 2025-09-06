import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function ApplicationsPage() {
  return (
    <>
      
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Applications</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our diverse range of vending applications for various industries and environments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Office Buildings</h3>
              <p className="text-gray-600">
                Professional vending solutions for corporate environments, providing convenience for employees.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Retail Spaces</h3>
              <p className="text-gray-600">
                Enhance shopping experiences with integrated vending machines offering snacks and beverages.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Educational Institutions</h3>
              <p className="text-gray-600">
                Smart vending solutions for schools, colleges, and universities with nutritional options.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Healthcare Facilities</h3>
              <p className="text-gray-600">
                Meticulously designed vending systems compliant with healthcare standards and regulations.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Transportation Hubs</h3>
              <p className="text-gray-600">
                Gauge passenger needs with our flexible vending solutions at airports, train stations, and bus terminals.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Recreational Areas</h3>
              <p className="text-gray-600">
                Provide entertainment and convenience at amusement parks, gyms, and sporting venues.
              </p>
            </div>
          </div>
        </div>
      </div>
     
    </>
  );
}
