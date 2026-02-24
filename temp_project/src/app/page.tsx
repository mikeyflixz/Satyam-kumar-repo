import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-dark text-light">
      {/* Header/Navigation */}
      <header className="fixed w-full top-0 z-50 bg-dark/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-accent">
                ZENITH<span className="text-primary">ESPORTS</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="nav-link text-light hover:text-accent transition-colors">Home</Link>
              <Link href="/about" className="nav-link text-light hover:text-accent transition-colors">About</Link>
              <Link href="/teams" className="nav-link text-light hover:text-accent transition-colors">Teams</Link>
              <Link href="/events" className="nav-link text-light hover:text-accent transition-colors">Events</Link>
              <Link href="/news" className="nav-link text-light hover:text-accent transition-colors">News</Link>
              <Link href="/contact" className="nav-link text-light hover:text-accent transition-colors">Contact</Link>
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Link href="/join" className="btn-hover-effect bg-primary hover:bg-primary/90 text-white font-medium py-2 px-6 rounded-full transition-all duration-300 glow">
                Join Us
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button className="text-light hover:text-accent transition-colors">
                <i className="fas fa-bars text-2xl"></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu (Hidden by default) */}
      <div className="mobile-menu fixed top-0 left-0 w-full h-screen bg-dark z-40 p-6 flex flex-col justify-center items-center space-y-8">
        <button className="absolute top-6 right-6 text-light hover:text-accent transition-colors">
          <i className="fas fa-times text-2xl"></i>
        </button>
        <Link href="/" className="text-2xl font-medium text-light hover:text-accent transition-colors">Home</Link>
        <Link href="/about" className="text-2xl font-medium text-light hover:text-accent transition-colors">About</Link>
        <Link href="/teams" className="text-2xl font-medium text-light hover:text-accent transition-colors">Teams</Link>
        <Link href="/events" className="text-2xl font-medium text-light hover:text-accent transition-colors">Events</Link>
        <Link href="/news" className="text-2xl font-medium text-light hover:text-accent transition-colors">News</Link>
        <Link href="/contact" className="text-2xl font-medium text-light hover:text-accent transition-colors">Contact</Link>
        <Link href="/join" className="btn-hover-effect bg-primary hover:bg-primary/90 text-white font-medium py-3 px-8 rounded-full transition-all duration-300 mt-4 glow">
          Join Us
        </Link>
      </div>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-12 md:mb-0" data-aos="fade-right" data-aos-duration="1000">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Elevating <span className="text-primary">India's</span> Gaming <span className="text-accent">Talent</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg">
                Join India's premier esports organization and compete at the highest level. We discover, nurture, and promote the best gaming talent across the country.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/join" className="btn-hover-effect bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 text-center glow">
                  Join Our Team
                </Link>
                <Link href="/events" className="btn-hover-effect bg-transparent border-2 border-accent hover:bg-accent/10 text-accent font-bold py-3 px-8 rounded-full transition-all duration-300 text-center">
                  Upcoming Events
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 relative" data-aos="fade-left" data-aos-duration="1000">
              <div className="relative w-full h-[400px] md:h-[500px] animate-float">
                {/* Replace with your hero image */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl opacity-20 blur-3xl"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl mb-4"><i className="fas fa-gamepad"></i></div>
                    <p className="text-xl font-medium">Hero Image Placeholder</p>
                    <p className="text-sm text-gray-400 mt-2">Replace with your gaming/esports image</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-primary rounded-full opacity-20 blur-xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-secondary rounded-full opacity-20 blur-xl animate-pulse-slow"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-accent rounded-full opacity-20 blur-xl animate-pulse-slow"></div>
      </section>

      {/* Games Section */}
      <section className="py-20 bg-dark/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our <span className="text-primary">Games</span></h2>
            <p className="text-gray-300 max-w-2xl mx-auto">We compete in the most popular esports titles across multiple platforms.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Game 1 */}
            <div className="game-icon text-center p-6 rounded-xl bg-dark/80 card-hover" data-aos="fade-up" data-aos-delay="100">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-crosshairs text-5xl text-primary"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Valorant</h3>
              <p className="text-sm text-gray-400">Tactical 5v5 shooter</p>
            </div>

            {/* Game 2 */}
            <div className="game-icon text-center p-6 rounded-xl bg-dark/80 card-hover" data-aos="fade-up" data-aos-delay="200">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-bomb text-5xl text-primary"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">CS2</h3>
              <p className="text-sm text-gray-400">Competitive FPS</p>
            </div>

            {/* Game 3 */}
            <div className="game-icon text-center p-6 rounded-xl bg-dark/80 card-hover" data-aos="fade-up" data-aos-delay="300">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-chess-rook text-5xl text-primary"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">League of Legends</h3>
              <p className="text-sm text-gray-400">MOBA strategy</p>
            </div>

            {/* Game 4 */}
            <div className="game-icon text-center p-6 rounded-xl bg-dark/80 card-hover" data-aos="fade-up" data-aos-delay="400">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-parachute-box text-5xl text-primary"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fortnite</h3>
              <p className="text-sm text-gray-400">Battle royale</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-12 md:mb-0" data-aos="fade-right">
              <div className="relative w-full h-[400px] rounded-2xl overflow-hidden card-3d-effect">
                {/* Replace with your about image */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl mb-4"><i className="fas fa-users"></i></div>
                    <p className="text-xl font-medium">Team Image Placeholder</p>
                    <p className="text-sm text-gray-400 mt-2">Replace with your team image</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:w-1/2 md:pl-12" data-aos="fade-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">About <span className="text-primary">Zenith</span> Esports</h2>
              <p className="text-gray-300 mb-6">
                Founded in 2023, Zenith Esports is on a mission to discover and nurture the best gaming talent across India. We provide our players with world-class coaching, training facilities, and opportunities to compete on national and international stages.
              </p>
              <p className="text-gray-300 mb-8">
                Our organization is built on the values of excellence, teamwork, and innovation. We believe in the power of esports to transform lives and create new opportunities for talented gamers.
              </p>
              <Link href="/about" className="btn-hover-effect bg-transparent border-2 border-primary hover:bg-primary/10 text-primary font-bold py-3 px-8 rounded-full transition-all duration-300 inline-block">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {/* Stat 1 */}
            <div className="p-6" data-aos="fade-up" data-aos-delay="100">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">20+</div>
              <p className="text-gray-300">Professional Players</p>
            </div>

            {/* Stat 2 */}
            <div className="p-6" data-aos="fade-up" data-aos-delay="200">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">15</div>
              <p className="text-gray-300">Tournament Wins</p>
            </div>

            {/* Stat 3 */}
            <div className="p-6" data-aos="fade-up" data-aos-delay="300">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">4</div>
              <p className="text-gray-300">Esports Teams</p>
            </div>

            {/* Stat 4 */}
            <div className="p-6" data-aos="fade-up" data-aos-delay="400">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">50K+</div>
              <p className="text-gray-300">Community Members</p>
            </div>
          </div>
        </div>
      </section>

      {/* Teams Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our <span className="text-primary">Teams</span></h2>
            <p className="text-gray-300 max-w-2xl mx-auto">Our roster features some of the most talented players in the Indian esports scene.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Team Card 1 */}
            <div className="bg-dark/50 rounded-xl overflow-hidden card-hover" data-aos="fade-up" data-aos-delay="100">
              <div className="h-48 bg-gradient-to-r from-primary/20 to-secondary/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2"><i className="fas fa-crosshairs"></i></div>
                    <p className="font-medium">Valorant Team</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Zenith Valorant</h3>
                <p className="text-gray-400 mb-4">Our tactical shooter specialists with precise aim and strategic gameplay.</p>
                <Link href="/teams/valorant" className="text-primary hover:text-accent transition-colors font-medium inline-flex items-center">
                  Meet the team <i className="fas fa-arrow-right ml-2"></i>
                </Link>
              </div>
            </div>

            {/* Team Card 2 */}
            <div className="bg-dark/50 rounded-xl overflow-hidden card-hover" data-aos="fade-up" data-aos-delay="200">
              <div className="h-48 bg-gradient-to-r from-primary/20 to-secondary/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2"><i className="fas fa-bomb"></i></div>
                    <p className="font-medium">CS2 Team</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Zenith CS2</h3>
                <p className="text-gray-400 mb-4">Our veteran Counter-Strike squad with years of competitive experience.</p>
                <Link href="/teams/cs2" className="text-primary hover:text-accent transition-colors font-medium inline-flex items-center">
                  Meet the team <i className="fas fa-arrow-right ml-2"></i>
                </Link>
              </div>
            </div>

            {/* Team Card 3 */}
            <div className="bg-dark/50 rounded-xl overflow-hidden card-hover" data-aos="fade-up" data-aos-delay="300">
              <div className="h-48 bg-gradient-to-r from-primary/20 to-secondary/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2"><i className="fas fa-chess-rook"></i></div>
                    <p className="font-medium">LoL Team</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Zenith Legends</h3>
                <p className="text-gray-400 mb-4">Our strategic MOBA team with exceptional teamwork and macro play.</p>
                <Link href="/teams/lol" className="text-primary hover:text-accent transition-colors font-medium inline-flex items-center">
                  Meet the team <i className="fas fa-arrow-right ml-2"></i>
                </Link>
              </div>
            </div>

            {/* Team Card 4 */}
            <div className="bg-dark/50 rounded-xl overflow-hidden card-hover" data-aos="fade-up" data-aos-delay="400">
              <div className="h-48 bg-gradient-to-r from-primary/20 to-secondary/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2"><i className="fas fa-parachute-box"></i></div>
                    <p className="font-medium">Fortnite Team</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Zenith Royale</h3>
                <p className="text-gray-400 mb-4">Our battle royale experts with incredible building and shooting skills.</p>
                <Link href="/teams/fortnite" className="text-primary hover:text-accent transition-colors font-medium inline-flex items-center">
                  Meet the team <i className="fas fa-arrow-right ml-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-dark/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our <span className="text-primary">Players</span> Say</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">Hear from the talented individuals who are part of the Zenith Esports family.</p>
          </div>

          <div className="testimonial-container flex overflow-x-auto pb-8 -mx-4 px-4 space-x-6">
            {/* Testimonial 1 */}
            <div className="testimonial flex-shrink-0 w-full md:w-1/2 lg:w-1/3 bg-dark/80 p-8 rounded-xl" data-aos="fade-up" data-aos-delay="100">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                  <i className="fas fa-user text-2xl text-primary"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Arjun Sharma</h3>
                  <p className="text-gray-400">Valorant Team Captain</p>
                </div>
              </div>
              <p className="text-gray-300 italic">
                "Joining Zenith Esports was the best decision of my gaming career. The support structure, coaching, and opportunities have helped me grow not just as a player but as a leader."
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="testimonial flex-shrink-0 w-full md:w-1/2 lg:w-1/3 bg-dark/80 p-8 rounded-xl" data-aos="fade-up" data-aos-delay="200">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                  <i className="fas fa-user text-2xl text-primary"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Priya Patel</h3>
                  <p className="text-gray-400">CS2 Rifler</p>
                </div>
              </div>
              <p className="text-gray-300 italic">
                "The professional environment at Zenith has transformed how I approach the game. The training regimen and analytics have taken my gameplay to a whole new level."
              </p>
            </div>

            {/* Testimonial 3 */}
            <div className="testimonial flex-shrink-0 w-full md:w-1/2 lg:w-1/3 bg-dark/80 p-8 rounded-xl" data-aos="fade-up" data-aos-delay="300">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                  <i className="fas fa-user text-2xl text-primary"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Rahul Mehta</h3>
                  <p className="text-gray-400">League of Legends Mid Laner</p>
                </div>
              </div>
              <p className="text-gray-300 italic">
                "Being part of Zenith means being part of a family. The team chemistry we've developed has been crucial to our success in tournaments across Asia."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-4 text-center">
          <div data-aos="zoom-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Join the Zenith Family?</h2>
            <p className="text-white/90 max-w-2xl mx-auto mb-8 text-lg">
              Whether you're a competitive player looking to go pro or a fan wanting to support our teams, there's a place for you in our community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/join" className="btn-hover-effect bg-white text-primary hover:bg-white/90 font-bold py-3 px-8 rounded-full transition-all duration-300">
                Join Our Team
              </Link>
              <Link href="/community" className="btn-hover-effect bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold py-3 px-8 rounded-full transition-all duration-300">
                Join Community
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark/80 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Column 1 - About */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Zenith Esports</h3>
              <p className="text-gray-400 mb-4">
                India's premier esports organization dedicated to discovering and nurturing gaming talent.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  <i className="fab fa-twitter text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  <i className="fab fa-youtube text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  <i className="fab fa-discord text-xl"></i>
                </a>
              </div>
            </div>

            {/* Column 2 - Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-gray-400 hover:text-accent transition-colors">About Us</Link></li>
                <li><Link href="/teams" className="text-gray-400 hover:text-accent transition-colors">Our Teams</Link></li>
                <li><Link href="/events" className="text-gray-400 hover:text-accent transition-colors">Events</Link></li>
                <li><Link href="/news" className="text-gray-400 hover:text-accent transition-colors">News</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-accent transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Column 3 - Games */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Games</h3>
              <ul className="space-y-2">
                <li><Link href="/teams/valorant" className="text-gray-400 hover:text-accent transition-colors">Valorant</Link></li>
                <li><Link href="/teams/cs2" className="text-gray-400 hover:text-accent transition-colors">CS2</Link></li>
                <li><Link href="/teams/lol" className="text-gray-400 hover:text-accent transition-colors">League of Legends</Link></li>
                <li><Link href="/teams/fortnite" className="text-gray-400 hover:text-accent transition-colors">Fortnite</Link></li>
              </ul>
            </div>

            {/* Column 4 - Newsletter */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Stay Updated</h3>
              <p className="text-gray-400 mb-4">Subscribe to our newsletter for the latest news and updates.</p>
              <form className="flex">
                <input type="email" placeholder="Your email" className="bg-dark/50 text-light px-4 py-2 rounded-l-md w-full focus:outline-none focus:ring-2 focus:ring-primary" />
                <button type="submit" className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-r-md transition-colors">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-500 text-sm mb-4 md:mb-0">
                © 2023 Zenith Esports. All rights reserved.
              </p>
              <div className="flex space-x-6">
                <Link href="/privacy" className="text-gray-500 hover:text-gray-400 text-sm">Privacy Policy</Link>
                <Link href="/terms" className="text-gray-500 hover:text-gray-400 text-sm">Terms of Service</Link>
                <Link href="/cookies" className="text-gray-500 hover:text-gray-400 text-sm">Cookie Policy</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
    </div>
  );
}
