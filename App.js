const { useState } = React;

function FitnessCoachSite() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just log the form data
    console.log('Form submitted:', formData);
    alert('Thank you for your message! Malik will get back to you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-white bg-black scroll-smooth">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-8 py-4 bg-black text-white fixed top-0 w-full z-50 shadow-md">
        <h1 className="text-xl md:text-2xl font-extrabold tracking-wide">MGC Coaching</h1>
        <div className="hidden md:flex space-x-8 uppercase text-sm font-semibold">
          <a href="#about" className="hover:text-gray-300 cursor-pointer">About</a>
          <a href="#services" className="hover:text-gray-300 cursor-pointer">Services</a>
          <a href="#testimonials" className="hover:text-gray-300 cursor-pointer">Testimonials</a>
          <a href="#contact" className="hover:text-gray-300 cursor-pointer">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section id="hero" className="relative flex flex-col items-center justify-center text-center bg-black text-white pt-32 pb-24 px-4 md:px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Transform Your Body & Mind</h2>
        <p className="text-lg md:text-xl mb-8 text-gray-300 max-w-2xl">
          Personalized fitness coaching to help you reach your goals.
        </p>
        <button
          onClick={() => scrollToSection("contact")}
          className="bg-white text-black px-6 md:px-8 py-3 rounded font-bold tracking-wide hover:bg-gray-200 w-full sm:w-auto transition-colors duration-200"
        >
          Try a Free Class
        </button>
      </section>

      {/* About */}
      <section id="about" className="container mx-auto py-20 md:py-32 px-4 md:px-6 text-center bg-gray-900">
        <h3 className="text-2xl md:text-3xl font-extrabold mb-6 text-white">About Me</h3>
        <p className="text-gray-300 max-w-3xl mx-auto text-base md:text-lg">
          I'm Malik, a Puerto Rican guy who likes to lift things up and put them down.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="bg-black text-white py-20 md:py-32 px-4 md:px-6">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-extrabold mb-12 text-white">Services</h3>
          <div className="grid md:grid-cols-3 gap-6 md:gap-10">
            <div className="p-6 md:p-8 bg-gray-900 rounded-lg shadow-lg hover:bg-gray-800 transition-colors duration-200">
              <h4 className="text-lg md:text-xl font-semibold mb-3">1-on-1 Coaching</h4>
              <p className="text-gray-400 text-sm md:text-base">Personalized workouts tailored to your goals and fitness level.</p>
            </div>
            <div className="p-6 md:p-8 bg-gray-900 rounded-lg shadow-lg hover:bg-gray-800 transition-colors duration-200">
              <h4 className="text-lg md:text-xl font-semibold mb-3">Online Training</h4>
              <p className="text-gray-400 text-sm md:text-base">Flexible virtual sessions and check-ins to keep you on track.</p>
            </div>
            <div className="p-6 md:p-8 bg-gray-900 rounded-lg shadow-lg hover:bg-gray-800 transition-colors duration-200">
              <h4 className="text-lg md:text-xl font-semibold mb-3">Nutrition Guidance</h4>
              <p className="text-gray-400 text-sm md:text-base">Meal plans and advice to fuel your training and recovery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="container mx-auto py-20 md:py-32 px-4 md:px-6 text-center bg-gray-900">
        <h3 className="text-2xl md:text-3xl font-extrabold mb-12 text-white">What Clients Say</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          <blockquote className="p-4 md:p-6 bg-gray-800 rounded-lg shadow hover:bg-gray-700 transition-colors duration-200">
            <p className="italic text-base md:text-lg">"Malik helped me lose 20 pounds and gain confidence. Highly recommend!"</p>
            <footer className="mt-3 text-xs md:text-sm text-gray-400">— Sarah M.</footer>
          </blockquote>
          <blockquote className="p-4 md:p-6 bg-gray-800 rounded-lg shadow hover:bg-gray-700 transition-colors duration-200">
            <p className="italic text-base md:text-lg">"The workouts are challenging but fun. I've never felt stronger."</p>
            <footer className="mt-3 text-xs md:text-sm text-gray-400">— James K.</footer>
          </blockquote>
          <blockquote className="p-4 md:p-6 bg-gray-800 rounded-lg shadow hover:bg-gray-700 transition-colors duration-200">
            <p className="italic text-base md:text-lg">"Malik's coaching gave me the structure I needed to stay consistent."</p>
            <footer className="mt-3 text-xs md:text-sm text-gray-400">— Carlos R.</footer>
          </blockquote>
          <blockquote className="p-4 md:p-6 bg-gray-800 rounded-lg shadow hover:bg-gray-700 transition-colors duration-200">
            <p className="italic text-base md:text-lg">"Great mix of encouragement and accountability. I've hit PRs I never thought possible."</p>
            <footer className="mt-3 text-xs md:text-sm text-gray-400">— Emma L.</footer>
          </blockquote>
          <blockquote className="p-4 md:p-6 bg-gray-800 rounded-lg shadow hover:bg-gray-700 transition-colors duration-200">
            <p className="italic text-base md:text-lg">"Malik genuinely cares about his clients. It's more than just workouts—it's a lifestyle change."</p>
            <footer className="mt-3 text-xs md:text-sm text-gray-400">— Daniel W.</footer>
          </blockquote>
          <blockquote className="p-4 md:p-6 bg-gray-800 rounded-lg shadow hover:bg-gray-700 transition-colors duration-200">
            <p className="italic text-base md:text-lg">"I finally feel confident stepping into the gym thanks to Malik's guidance."</p>
            <footer className="mt-3 text-xs md:text-sm text-gray-400">— Sophia T.</footer>
          </blockquote>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-black text-white py-20 md:py-32 px-4 md:px-6">
        <div className="container mx-auto max-w-md text-center">
          <h3 className="text-2xl md:text-3xl font-extrabold mb-6 text-white">Let's Chat</h3>
          <form className="space-y-4 md:space-y-5" onSubmit={handleSubmit}>
            <input 
              type="text" 
              name="name"
              placeholder="Name" 
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-gray-200 placeholder-gray-400 text-sm md:text-base focus:outline-none focus:border-white transition-colors duration-200" 
            />
            <input 
              type="email" 
              name="email"
              placeholder="Email" 
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-gray-200 placeholder-gray-400 text-sm md:text-base focus:outline-none focus:border-white transition-colors duration-200" 
            />
            <input 
              type="tel" 
              name="phone"
              placeholder="Phone" 
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-gray-200 placeholder-gray-400 text-sm md:text-base focus:outline-none focus:border-white transition-colors duration-200" 
            />
            <textarea 
              name="message"
              placeholder="Message" 
              value={formData.message}
              onChange={handleInputChange}
              required
              rows="4"
              className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-gray-200 placeholder-gray-400 text-sm md:text-base focus:outline-none focus:border-white transition-colors duration-200 resize-vertical"
            ></textarea>
            <button 
              type="submit" 
              className="w-full bg-white text-black px-6 py-3 rounded font-bold tracking-wide hover:bg-gray-200 transition-colors duration-200"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="p-4 md:p-6 bg-black text-center text-gray-400 text-xs md:text-sm">
        © {new Date().getFullYear()} MGC Coaching. All rights reserved.
      </footer>
    </div>
  );
}

// Render the app
ReactDOM.render(<FitnessCoachSite />, document.getElementById('root'));
