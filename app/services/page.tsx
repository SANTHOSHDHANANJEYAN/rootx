import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function ServicesPage() {
  return (
    <>
    
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive vending machine solutions from installation to ongoing support and maintenance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Installation & Setup</h3>
              <p className="text-gray-600">
                Professional installation services ensuring your vending machines are properly set up and operational.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Maintenance & Repair</h3>
              <p className="text-gray-600">
                Regular maintenance and quick repair services to keep your machines running at peak performance.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Restocking Service</h3>
              <p className="text-gray-600">
                Scheduled restocking and inventory management to ensure fresh products and optimal stock levels.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Remote Monitoring</h3>
              <p className="text-gray-600">
                Advanced monitoring systems to track performance, inventory levels, and maintenance needs remotely.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Custom Solutions</h3>
              <p className="text-gray-600">
                Tailored vending solutions designed to meet specific business requirements and customer preferences.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Training & Support</h3>
              <p className="text-gray-600">
                Comprehensive training programs and 24/7 technical support for your team and operations.
              </p>
            </div>
          </div>

          <div className="bg-[#627d6a] text-white p-8 rounded-lg">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Service Guarantee</h2>
              <p className="text-lg mb-4">
                We pride ourselves on providing reliable, high-quality service with guaranteed uptime and satisfaction.
              </p>
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">99.9%</div>
                  <div className="text-sm">Uptime Guarantee</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-sm">Technical Support</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">4hr</div>
                  <div className="text-sm">Response Time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </>
  );
}
