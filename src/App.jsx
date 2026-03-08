import { useState, useEffect } from 'react'
import './App.css'
import MenuIcon from '@mui/icons-material/Menu';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { name: "Haircut", price: "$35", description: "Classic cut with style consultation" },
    { name: "Beard Trim", price: "$25", description: "Shape and style your beard" },
    { name: "Hot Towel Shave", price: "$40", description: "Traditional straight razor shave" },
    { name: "Hair & Beard Combo", price: "$55", description: "Complete grooming package" },
    { name: "Kids Cut", price: "$25", description: "Ages 12 and under" },
    { name: "Senior Cut", price: "$30", description: "Ages 65 and over" },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 mt-[10px] ${isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-[10px] container">
          <div className="flex items-center justify-center">
            {/* Logo */}
            <div className="text-2xl font-bold tracking-wider absolute left-6">
              <span className="text-amber-500">FADE</span>TOWN
            </div>

            {/* Desktop Menu - Centered */}
            <div id='nav_container' className="hidden md:flex items-center gap-[35px]">
              <a href="#home" className="hover:text-amber-500 transition">Home</a>
              <a href="#services" className="hover:text-amber-500 transition">Services</a>
              <a href="#about" className="hover:text-amber-500 transition">About</a>
              <a href="#gallery" className="hover:text-amber-500 transition">Gallery</a>
              <a href="#contact" className="hover:text-amber-500 transition">Contact</a>
              <button className="bg-amber-500 text-black px-6 py-2 font-semibold hover:bg-amber-600 transition ml-[35px]">
                BOOK NOW
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white absolute right-6"
            >
              <MenuIcon className="text-3xl" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md">
            <div className="px-6 py-4 space-y-4">
              <a href="#home" className="block hover:text-amber-500 transition" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#service" className="block hover:text-amber-500 transition" onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#about" className="block hover:text-amber-500 transition" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#gallery" className="block hover:text-amber-500 transition" onClick={() => setIsMenuOpen(false)}>Gallery</a>
              <a href="#contact" className="block hover:text-amber-500 transition" onClick={() => setIsMenuOpen(false)}>Contact</a>
              <button className="w-full bg-amber-500 text-black px-6 py-2 p-20 font-semibold hover:bg-amber-600 transition">
                BOOK NOW
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 animate-fade-in leading-tight">
            PREMIUM BARBERSHOP
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 text-gray-300">
            Where Style Meets Tradition
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <button className="w-full sm:w-auto bg-amber-500 text-black px-10 sm:px-12 md:px-16 py-3 sm:py-4 font-bold text-base sm:text-lg hover:bg-amber-600 transition transform hover:scale-105">
              BOOK APPOINTMENT
            </button>
            <button className="w-full sm:w-auto border-2 border-white text-white px-10 sm:px-12 md:px-16 py-3 sm:py-4 font-bold text-base sm:text-lg hover:bg-white hover:text-black transition">
              VIEW SERVICES
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="service services-container" className="py-32 px-8 md:px-12 lg:px-16 bg-gradient-to-b from-neutral-900 via-black to-neutral-900 relative overflow-hidden">
        {/* Background decoration */}
        <div id='service-wrapper' className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div id='text-container' className="text-center mb-24 px-4">
            <p className="text-amber-500 text-sm tracking-[0.3em] mb-6 font-light uppercase">What We Offer</p>
            <h2 className="section-title text-5xl md:text-6xl lg:text-7xl font-bold mb-8">OUR SERVICES</h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Professional grooming services for the modern gentleman. Experience excellence in every cut.
            </p>
          </div>

          <div id='icon-wrapper' className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 px-4">
            {services.map((service, index) => (
              <div 
                key={index}
                className={`service-card bg-gradient-to-br from-neutral-900 to-black border-2 border-neutral-800 rounded-2xl p-6 lg:p-8 stagger-${index + 1}`}
              >
                <div className="service-image-wrapper mb-6 overflow-hidden rounded-xl">
                  <img 
                    src={
                      index === 0 ? 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&q=80' :
                      index === 1 ? 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&q=80' :
                      index === 2 ? 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&q=80' :
                      index === 3 ? 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=400&q=80' :
                      index === 4 ? 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&q=80' :
                      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&q=80'
                    }
                    alt={service.name}
                    className="service-image w-full h-48 object-cover rounded-xl"
                  />
                </div>
                
                <div className="service-content">
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <h3 className="service-title text-xl font-bold text-white">{service.name}</h3>
                    <span className="text-amber-500 text-xl font-bold bg-amber-500/10 px-3 py-1 rounded-lg whitespace-nowrap">
                      {service.price}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 leading-relaxed mb-6 text-sm">
                    {service.description}
                  </p>
                  
                  <button className=" group text-amber-500 font-semibold hover:text-amber-400 transition-all flex items-center gap-2 text-sm">
                    Learn More 
                    <span className="transform group-hover:translate-x-2 transition-transform">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 lg:py-32 px-8 md:px-12 lg:px-16 bg-gradient-to-b from-black via-neutral-950 to-black relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/3 right-10 w-96 h-96 bg-amber-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div id='about-wrapper' className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div id='about-text' className="space-y-8">
              <div>
                <p className="text-amber-500 text-sm tracking-[0.3em] mb-4 font-light uppercase">Our Story</p>
                <h2 className="section-title text-4xl md:text-5xl lg:text-6xl font-bold mb-6">ABOUT US</h2>
              </div>
              
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                We are a premium barbershop dedicated to providing exceptional grooming services 
                in a welcoming atmosphere. Our experienced barbers combine traditional techniques 
                with modern styles to give you the perfect look.
              </p>
              
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                With years of experience and a passion for the craft, we ensure every client 
                leaves looking and feeling their best. Quality, precision, and customer satisfaction 
                are at the heart of everything we do.
              </p>

              <div id='about-btn' className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="team-button bg-gradient-to-r from-amber-500 to-amber-600 text-black px-6 py-2.5 font-bold text-sm hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105">
                  MEET THE TEAM
                </button>
                <button className="border-2 border-amber-500 text-amber-500 px-6 py-2.5 font-bold text-sm hover:bg-amber-500 hover:text-black transition-all duration-300 transform hover:scale-105">
                  OUR STORY
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-neutral-800">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-amber-500 mb-2">15+</div>
                  <div className="text-sm text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-amber-500 mb-2">10K+</div>
                  <div className="text-sm text-gray-400">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-amber-500 mb-2">5★</div>
                  <div className="text-sm text-gray-400">Rating</div>
                </div>
              </div>
            </div>

            <div className="about-image-wrapper relative h-96 lg:h-[600px] rounded-[10px] overflow-hidden p-[10px]">
              <img 
                src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80"
                alt="Barbershop"
                className="about-image w-full h-full object-cover rounded-[10px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-6 bg-neutral-900 mt-5">
        <div  className="max-w-7xl mx-auto">
          <div id='gallery_wrapper' className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">GALLERY</h2>
            <p className="text-gray-400 text-lg">Check out our latest work</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="gallery-item relative h-64">
              <img 
                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&q=80"
                alt="Gallery 1"
                className="w-full h-full object-cover"
              />
              <div className="gallery-overlay">
                <span>CLASSIC FADE</span>
              </div>
            </div>
            <div className="gallery-item relative h-64">
              <img 
                src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&q=80"
                alt="Gallery 2"
                className="w-full h-full object-cover"
              />
              <div className="gallery-overlay">
                <span>BEARD MASTERY</span>
              </div>
            </div>
            <div className="gallery-item relative h-64">
              <img 
                src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&q=80"
                alt="Gallery 3"
                className="w-full h-full object-cover"
              />
              <div className="gallery-overlay">
                <span>FRESH CUT</span>
              </div>
            </div>
            <div className="gallery-item relative h-64">
              <img 
                src="https://images.unsplash.com/photo-1621607512214-68297480165e?w=400&q=80"
                alt="Gallery 4"
                className="w-full h-full object-cover"
              />
              <div className="gallery-overlay">
                <span>SMOOTH SHAVE</span>
              </div>
            </div>
            <div className="gallery-item relative h-64">
              <img 
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&q=80"
                alt="Gallery 5"
                className="w-full h-full object-cover"
              />
              <div className="gallery-overlay">
                <span>STYLE KING</span>
              </div>
            </div>
            <div className="gallery-item relative h-64">
              <img 
                src="https://images.unsplash.com/photo-1621274790572-7c32596bc67f?w=400&q=80"
                alt="Gallery 6"
                className="w-full h-full object-cover"
              />
              <div className="gallery-overlay">
                <span>SHARP LOOK</span>
              </div>
            </div>
            <div className="gallery-item relative h-64">
              <img 
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&q=80"
                alt="Gallery 7"
                className="w-full h-full object-cover"
              />
              <div className="gallery-overlay">
                <span>PRECISION CUT</span>
              </div>
            </div>
            <div className="gallery-item relative h-64">
              <img 
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&q=80"
                alt="Gallery 8"
                className="w-full h-full object-cover"
              />
              <div className="gallery-overlay">
                <span>GENTLEMAN'S CHOICE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 lg:py-32 px-6 md:px-12 lg:px-16 bg-gradient-to-b from-black via-neutral-950 to-black relative overflow-hidden">
        {/* Background decoration */}
        <div id='contact_list' className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 px-4">
            <p className="text-amber-500 text-sm tracking-[0.3em] mb-6 font-light uppercase">Get In Touch</p>
            <h2 className="section-title text-5xl md:text-6xl lg:text-7xl font-bold mb-8">CONTACT US</h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Ready for a fresh look? Book your appointment or reach out with any questions.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section bg-neutral-950 py-16 lg:py-20 px-6 md:px-12 lg:px-16 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Grid */}
          <div id='footer_respo' className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-12">
            
            {/* Explore Column */}
            <div className="footer-column">
              <h4 className="text-white font-bold text-lg mb-6">Explore</h4>
              <ul className="space-y-3">
                <li><a href="#home" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Home</a></li>
                <li><a href="#services" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Services</a></li>
                <li><a href="#gallery" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Gallery</a></li>
                <li><a href="#about" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">About Us</a></li>
              </ul>
            </div>

            {/* Learn & Get Help Column */}
            <div className="footer-column">
              <h4 className="text-white font-bold text-lg mb-6">Learn & get help</h4>
              <ul className="space-y-3">
                <li><a href="#contact" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Support</a></li>
                <li><a href="#services" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Services Guide</a></li>
                <li><a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Blog</a></li>
                <li><a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">FAQs</a></li>
                <li><a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Community</a></li>
                <li><a href="#contact" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Contact</a></li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="footer-column">
              <h4 className="text-white font-bold text-lg mb-6">Company</h4>
              <ul className="space-y-3">
                <li><a href="#about" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">About</a></li>
                <li><a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Careers</a></li>
                <li><a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Locations</a></li>
                <li><a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Franchise</a></li>
              </ul>
              <div className="mt-8 ml-8">
                <h5 className="text-white font-bold text-lg mb-4">Terms & policy</h5>
                <ul className="space-y-3">
                  <li><a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Terms of Service</a></li>
                  <li><a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Privacy policy</a></li>
                  <li><a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm">Cookie policy</a></li>
                </ul>
              </div>
            </div>

            {/* Social Column */}
            <div id='footer_container' className="footer-column">
              <h4 className="text-white font-bold text-lg mb-6">Social</h4>
              <ul className="space-y-4">
                <li>
                  <a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm flex items-center gap-3">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm flex items-center gap-3">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    YouTube
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm flex items-center gap-3">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm flex items-center gap-3">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/></svg>
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link text-gray-400 hover:text-amber-500 transition-colors text-sm flex items-center gap-3">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
                    TikTok
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="py-5 border-t border-neutral-800">
            <div className="flex justify-center items-center">
              <p className="text-gray-400 text-base md:text-lg">
                <span className="text-amber-500 font-bold">FADETOWN</span> &copy; 2026 QaDiRe Barbers. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
