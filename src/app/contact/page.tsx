import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-minimal-white">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-light text-minimal-black mb-8">
          Contact Us
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-light text-minimal-black mb-4">
                Get in Touch
              </h2>
              <p className="text-minimal-grey-medium leading-relaxed mb-6">
                Have questions about our products, need help with an order, or want to share feedback? 
                We're here to help. Our team typically responds within 24 hours.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-minimal-black rounded-full"></div>
                  <span className="text-minimal-grey-medium">support@ecentials.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-minimal-black rounded-full"></div>
                  <span className="text-minimal-grey-medium">1-800-ESSENTIALS</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-minimal-black rounded-full"></div>
                  <span className="text-minimal-grey-medium">Mon-Fri 9am-5pm EST</span>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-light text-minimal-black mb-4">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                <div className="border-b border-gray-200 pb-4">
                  <h3 className="text-lg font-medium text-minimal-black mb-2">
                    How long does shipping take?
                  </h3>
                  <p className="text-minimal-grey-medium">
                    Standard shipping typically takes 3-5 business days. Express shipping is available for 1-2 day delivery.
                  </p>
                </div>
                
                <div className="border-b border-gray-200 pb-4">
                  <h3 className="text-lg font-medium text-minimal-black mb-2">
                    What's your return policy?
                  </h3>
                  <p className="text-minimal-grey-medium">
                    We offer a 30-day return policy for all unopened items. If you're not satisfied with your purchase, contact us for a full refund.
                  </p>
                </div>
                
                <div className="border-b border-gray-200 pb-4">
                  <h3 className="text-lg font-medium text-minimal-black mb-2">
                    Are your products environmentally friendly?
                  </h3>
                  <p className="text-minimal-grey-medium">
                    We prioritize minimal packaging and work with manufacturers who use sustainable practices whenever possible.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <div>
            <form className="bg-minimal-white border border-gray-200 p-8 space-y-6">
              <h2 className="text-2xl font-light text-minimal-black mb-6">
                Send us a Message
              </h2>
              
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-minimal-black mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="input-field"
                  placeholder="Your name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-minimal-black mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="input-field"
                  placeholder="your@email.com"
                />
              </div>
              
              <div>
                <label htmlFor="order" className="block text-sm font-medium text-minimal-black mb-2">
                  Order Number (Optional)
                </label>
                <input
                  type="text"
                  id="order"
                  name="order"
                  className="input-field"
                  placeholder="#1234"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-minimal-black mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="input-field"
                >
                  <option value="">Select a topic</option>
                  <option value="order">Order Issue</option>
                  <option value="product">Product Question</option>
                  <option value="shipping">Shipping</option>
                  <option value="returns">Returns</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-minimal-black mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="input-field resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <button type="submit" className="w-full btn-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
