import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

export default function BlogsPage() {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Smart Vending Machines",
      excerpt: "Explore how IoT technology is revolutionizing the vending industry with real-time monitoring and predictive maintenance.",
      date: "2024-01-15",
      readTime: "5 min read",
    },
    {
      id: 2,
      title: "Sustainable Vending: Eco-Friendly Solutions",
      excerpt: "Discover innovative ways to reduce environmental impact through sustainable vending machine practices and materials.",
      date: "2024-01-10",
      readTime: "4 min read",
    },
    {
      id: 3,
      title: "Maximizing Revenue in Vending Operations",
      excerpt: "Learn proven strategies to optimize your vending machine placement and product selection for maximum profitability.",
      date: "2024-01-05",
      readTime: "6 min read",
    },
    {
      id: 4,
      title: "The Rise of Cashless Payment Systems",
      excerpt: "Understanding the shift towards digital payments and how it's transforming customer experience in vending.",
      date: "2024-01-01",
      readTime: "4 min read",
    },
    {
      id: 5,
      title: "Machine Learning in Vending Analytics",
      excerpt: "How AI-driven insights are helping businesses make data-driven decisions in vending operations.",
      date: "2023-12-28",
      readTime: "7 min read",
    },
    {
      id: 6,
      title: "Healthcare Vending: Meeting Special Requirements",
      excerpt: "Specialized vending solutions designed for healthcare facilities with unique operational and compliance needs.",
      date: "2023-12-22",
      readTime: "5 min read",
    },
  ];

  return (
    <>
     
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Blog</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest trends, insights, and innovations in the vending industry.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div key={post.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="mb-4">
                  <time className="text-sm text-gray-500">{post.date}</time>
                  <span className="text-sm text-gray-500 ml-2">• {post.readTime}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 hover:text-[#627d6a] transition-colors">
                  <Link href={`/blogs/${post.id}`}>
                    {post.title}
                  </Link>
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blogs/${post.id}`}
                  className="text-[#627d6a] font-medium hover:text-[#4a5d51] transition-colors"
                >
                  Read More →
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2">
              <button className="px-4 py-2 bg-[#627d6a] text-white rounded-lg hover:bg-[#4a5d51] transition-colors">
                Load More Articles
              </button>
            </div>
          </div>

          <div className="mt-16 bg-[#627d6a] text-white p-8 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-lg mb-4">
              Get the latest insights and industry updates delivered to your inbox.
            </p>
            <div className="max-w-md mx-auto flex">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-2 rounded-l-lg text-gray-900"
              />
              <button className="bg-[#4a5d51] px-6 py-2 rounded-r-lg hover:bg-[#3a4539] transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
      
    </>
  );
}
