import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Carousel from '@/components/Carousel';
import { Heart, BookOpen, Users, Home as HomeIcon, Music } from 'lucide-react';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-orange-50">
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        {/* Home/Carousel Section */}
        <section id="home">
          <Carousel />
        </section>

        {/* Welcome Section */}
        <section id="about" className="smst-section bg-white">
          <div className="container mx-auto px-4">
            <h2 className="smst-section-title">Welcome to Sai Master Seva Trust</h2>
            
            <div className="max-w-4xl mx-auto mb-12">
              <p className="text-gray-700 mb-6 leading-relaxed">
                The Sri Sai Master Seva Trust, located in Golagamudi, Nellore District, Andhra Pradesh, is dedicated to upholding the spiritual values of <span className="font-semibold">Satyam (Truth)</span>, <span className="font-semibold">Dharmam (Righteousness)</span>, <span className="font-semibold">Sampannatvam (Prosperity)</span>, <span className="font-semibold">Sadharanativam (Simplicity)</span>, and <span className="font-semibold">Sadgurutva (Service to the Guru)</span>.
              </p>
              
              <p className="text-gray-700 mb-6 leading-relaxed">
                Founded on the teachings of Sri Peeda Subrahmaiah (affectionately known as STP), the Trust continues to serve as a beacon for devotees seeking spiritual guidance. Even after His MahaSamadhi in 2007, the divine guidance continues through the Trust, protecting and guiding devotees on the righteous path inspired by the Dattatreya Sampradaya and the teachings of great Mahatmas who have preceded STP.
              </p>
              
              <p className="text-gray-700 mb-8 leading-relaxed">
                We are committed to spreading spiritual wisdom through books, publications, discourses, and preserving the rich legacy of teachings on truth, dharma, and self-realization.
              </p>

              <div className="smst-disclaimer">
                <p className="smst-disclaimer-title">⚠️ Important Disclaimer</p>
                <p className="smst-disclaimer-text">
                  We are NOT organized or connected with "Bhagavan Sri Venkayya Swami-Ashramam (or) Temples". All activities of this website are connected with "Sri Sai Master Seva Trust, Golagamudi" only.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <h3 className="smst-section-title text-3xl mb-12">Our Core Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="smst-card">
                <div className="smst-card-icon">✨</div>
                <h4 className="smst-card-title">Satyam & Dharmam</h4>
                <p className="smst-card-text">Upholding truth and righteous conduct in all our endeavors</p>
              </div>
              <div className="smst-card">
                <div className="smst-card-icon">🙏</div>
                <h4 className="smst-card-title">Seva & Simplicity</h4>
                <p className="smst-card-text">The path of service with a focus on simple, humble living</p>
              </div>
              <div className="smst-card">
                <div className="smst-card-icon">🛡️</div>
                <h4 className="smst-card-title">Guidance & Protection</h4>
                <p className="smst-card-text">Protecting and guiding devotees on their spiritual journey</p>
              </div>
            </div>

            {/* Offerings Stats */}
            <h3 className="smst-section-title text-3xl mt-16 mb-12">Our Offerings</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="smst-stats-box">
                <BookOpen className="w-12 h-12 mx-auto mb-4 text-orange-600" />
                <div className="smst-stats-number">74+</div>
                <div className="smst-stats-label">Books & Discourses</div>
              </div>
              <div className="smst-stats-box">
                <Music className="w-12 h-12 mx-auto mb-4 text-orange-600" />
                <div className="smst-stats-number">33+</div>
                <div className="smst-stats-label">Satsang Discourses</div>
              </div>
              <div className="smst-stats-box">
                <Users className="w-12 h-12 mx-auto mb-4 text-orange-600" />
                <div className="smst-stats-number">44+</div>
                <div className="smst-stats-label">Saints & Masters</div>
              </div>
              <div className="smst-stats-box">
                <HomeIcon className="w-12 h-12 mx-auto mb-4 text-orange-600" />
                <div className="smst-stats-number">Free</div>
                <div className="smst-stats-label">Accommodation</div>
              </div>
            </div>
          </div>
        </section>

        {/* Books & Downloads Section */}
        <section id="books" className="smst-section bg-orange-50">
          <div className="container mx-auto px-4">
            <h2 className="smst-section-title">Books & Downloads</h2>
            <p className="smst-section-subtitle">Books are available for purchase at Sai Master Seva Trust, Colagamudi. Check the list and books by prof.</p>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <div className="smst-stats-box">
                <div className="smst-stats-number">74+</div>
                <div className="smst-stats-label">Total Books</div>
              </div>
              <div className="smst-stats-box">
                <div className="smst-stats-number">6+</div>
                <div className="smst-stats-label">Languages</div>
              </div>
              <div className="smst-stats-box">
                <div className="smst-stats-number">8</div>
                <div className="smst-stats-label">Categories</div>
              </div>
              <div className="smst-stats-box">
                <div className="smst-stats-number">2</div>
                <div className="smst-stats-label">Formats (PDF & Audio)</div>
              </div>
            </div>

            {/* Books List */}
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-orange-600 mb-6">Featured Books</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Avadhoota Leela', category: 'Spiritual Teaching', languages: 'Telugu, Hindi', pdfLink: '/avadhuthaleelau.pdf', audioLink: '/AvadutaBodhamrutam_1.mp3' },
                  { title: 'MAHATVA LEELA - English', category: 'Spiritual Teaching', languages: 'English', pdfLink: null, audioLink: null },
                  { title: 'Avadhoota Leela (Tamil)', category: 'Spiritual Teaching', languages: 'Tamil', pdfLink: null, audioLink: null },
                  { title: 'Bhagawan Sri Venkaiah Swamy', category: 'Biography', languages: 'English', pdfLink: null, audioLink: null },
                  { title: 'Sri Swami Samadhi', category: 'Devotional', languages: 'Hindi', pdfLink: null, audioLink: null },
                  { title: 'Guru Stuthi', category: 'Devotional', languages: 'Sanskrit', pdfLink: null, audioLink: null },
                ].map((book, idx) => (
                  <div key={idx} className="smst-card">
                    <h4 className="font-bold text-lg mb-2 text-orange-600">{book.title}</h4>
                    <p className="text-sm text-gray-600 mb-2"><span className="font-semibold">Category:</span> {book.category}</p>
                    <p className="text-sm text-gray-600 mb-4"><span className="font-semibold">Languages:</span> {book.languages}</p>
                    <div className="flex gap-2">
                      <a 
                        href={book.pdfLink || '#'} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={`flex-1 p-2 rounded transition-colors text-sm font-semibold ${
                          book.pdfLink 
                            ? 'bg-orange-500 text-white hover:bg-orange-600 cursor-pointer' 
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                        onClick={(e) => !book.pdfLink && e.preventDefault()}
                      >
                        View PDF
                      </a>
                      <a 
                        href={book.audioLink || '#'} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={`flex-1 p-2 rounded transition-colors text-sm font-semibold ${
                          book.audioLink 
                            ? 'bg-green-500 text-white hover:bg-green-600 cursor-pointer' 
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                        onClick={(e) => !book.audioLink && e.preventDefault()}
                      >
                        Listen Audio
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center mt-12">
              <p className="text-gray-700 mb-4">Looking for More Materials?</p>
              <p className="text-gray-600 mb-6">Our complete collection is available at Sai Master Seva Trust, Colagamudi. Visit us or contact us for more information.</p>
              <button className="bg-orange-600 text-white px-8 py-3 rounded font-bold hover:bg-orange-700 transition-colors">
                📥 Download Complete Catalog
              </button>
            </div>
          </div>
        </section>

        {/* Satsang Section */}
        <section id="satsang" className="smst-section bg-white">
          <div className="container mx-auto px-4">
            <h2 className="smst-section-title">What is Satsang?</h2>
            <p className="smst-section-subtitle">Satsang refers to spiritual discourses in the company of truth-seekers. These audio recordings contain teachings on spiritual practice, the path of Guru Seva (service to the Guru), and methods for inner transformation and self realization.</p>

            <p className="text-center text-gray-700 mb-12 max-w-3xl mx-auto">
              Each discourse is designed to guide devotees on their spiritual journey, addressing practical challenges and providing wisdom from the Dattatreya Sampradaya tradition.
            </p>

            {/* Satsang Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <div className="smst-stats-box">
                <div className="smst-stats-number">33+</div>
                <div className="smst-stats-label">Total Discourses</div>
              </div>
              <div className="smst-stats-box">
                <div className="smst-stats-label">Format</div>
                <p className="text-gray-700 font-semibold">Audio (MP3)</p>
              </div>
              <div className="smst-stats-box">
                <div className="smst-stats-label">Duration</div>
                <p className="text-gray-700 font-semibold">Varies</p>
              </div>
              <div className="smst-stats-box">
                <div className="smst-stats-label">Language</div>
                <p className="text-gray-700 font-semibold">English</p>
              </div>
            </div>

            {/* Discourse Table */}
            <div className="max-w-4xl mx-auto overflow-x-auto">
              <h3 className="text-2xl font-bold text-orange-600 mb-6">Discourse Collection</h3>
              <table className="smst-table">
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Discourse Title</th>
                    <th>Topic</th>
                    <th>Format</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { no: 1, title: 'Likes and Dislikes', topic: 'Spiritual Practice', format: 'Audio' },
                    { no: 2, title: 'How to Serve SadGuru', topic: 'Guru Seva', format: 'Audio' },
                    { no: 3, title: 'Eradicating Deep Routed Samskaras', topic: 'Inner Transformation', format: 'Audio' },
                    { no: 4, title: 'Mama Maaya Duratyaya', topic: 'Spiritual Teaching', format: 'Audio' },
                    { no: 5, title: 'Work is Worship', topic: 'Spiritual Practice', format: 'Audio' },
                    { no: 6, title: 'True Meaning of Resorting to Sadguru', topic: 'Guru Seva', format: 'Audio' },
                    { no: 7, title: 'Sri Guru Smarana', topic: 'Devotion', format: 'Audio' },
                    { no: 8, title: 'Readiness to Serve Sadguru', topic: 'Guru Seva', format: 'Audio' },
                  ].map((discourse) => (
                    <tr key={discourse.no}>
                      <td>{discourse.no}</td>
                      <td className="font-semibold">{discourse.title}</td>
                      <td><span className="smst-badge smst-badge-blue">{discourse.topic}</span></td>
                      <td><span className="smst-badge smst-badge-green">🎵 {discourse.format}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-center mt-12">
              <p className="text-gray-700 font-semibold">33+ Audio Discourses Available</p>
              <p className="text-gray-600">Free Access to All • Regular Updates</p>
            </div>
          </div>
        </section>

        {/* Saints & Living Section */}
        <section id="saints" className="smst-section bg-orange-50">
          <div className="container mx-auto px-4">
            <h2 className="smst-section-title">Spiritual Lineage & Wisdom</h2>
            <p className="smst-section-subtitle italic">
              "Due as the honey-bee goes from flower to flower, so should the wisdom-seeker go from saint to Saint."
            </p>

            <p className="text-center text-gray-700 mb-12 max-w-3xl mx-auto">
              This collection features the lives and teachings of great saints, spiritual masters, and realized souls from various spiritual traditions. These are individuals who have dedicated their lives to spiritual practice, service, and the guidance of seekers on the path of enlightenment. By studying their lives, we gain inspiration and practical wisdom for our own spiritual journey.
            </p>

            {/* Saints Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <div className="smst-stats-box">
                <div className="smst-stats-number">64+</div>
                <div className="smst-stats-label">Total Saints</div>
              </div>
              <div className="smst-stats-box">
                <div className="smst-stats-label">Traditions</div>
                <p className="text-gray-700 font-semibold">Multiple</p>
              </div>
              <div className="smst-stats-box">
                <div className="smst-stats-label">Eras</div>
                <p className="text-gray-700 font-semibold">Ancient to Modern</p>
              </div>
              <div className="smst-stats-box">
                <div className="smst-stats-label">Regions</div>
                <p className="text-gray-700 font-semibold">India & Beyond</p>
              </div>
            </div>

            {/* Saints Grid */}
            <h3 className="text-2xl font-bold text-orange-600 mb-8">Saints & Masters</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { name: 'Akkalkota Swami', desc: 'A holy saint of the Dattatreya tradition known for his ascetic power and guidance.' },
                { name: 'Sripada Sri Vallabha Swami', desc: 'The divine incarnation regarded as the first avatar of Lord Dattatreya.' },
                { name: 'Narasimha Saraswathi Swami', desc: 'A revered master known for spiritual wisdom and divine grace.' },
                { name: 'Tajuddin Baba of Nagpur', desc: 'A Sufi saint known for his love and compassion.' },
                { name: 'Gajanan Maharaj of Shegaon', desc: 'A great saint known for his miraculous spiritual guidance.' },
                { name: 'Narayana Maharaj of Kedgaon', desc: 'A spiritual master revered for his teachings and divine wisdom.' },
                { name: 'Dhuniwala Dada', desc: 'A saint known for his ascetic life and wisdom grace.' },
                { name: 'Manikya Prabhu', desc: 'A great master known for his divine teachings and grace.' },
                { name: 'Ramakrishna Paramahamsa', desc: 'A great saint of Bengal known for his spiritual realization.' },
              ].map((saint, idx) => (
                <div key={idx} className="smst-card">
                  <div className="smst-card-icon">👤</div>
                  <h4 className="smst-card-title">{saint.name}</h4>
                  <p className="smst-card-text text-sm">{saint.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <p className="text-lg font-bold text-orange-600 mb-4">🔵 And 52+ More Saints</p>
              <p className="text-gray-700">
                This collection includes 64+ saints in total, featuring spiritual masters from various traditions and eras. For a complete list and detailed biographies, please visit the original trust website or download our books.
              </p>
            </div>

            {/* Saint Categories */}
            <h3 className="text-2xl font-bold text-orange-600 mt-12 mb-8">Saint Categories</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="smst-card text-center">
                <h4 className="font-bold text-lg mb-2">Ancient Saints</h4>
                <p className="text-gray-600 text-sm">Revered masters from ancient spiritual traditions.</p>
              </div>
              <div className="smst-card text-center">
                <h4 className="font-bold text-lg mb-2">Medieval Saints</h4>
                <p className="text-gray-600 text-sm">Spiritual masters from the medieval period.</p>
              </div>
              <div className="smst-card text-center">
                <h4 className="font-bold text-lg mb-2">Modern Saints</h4>
                <p className="text-gray-600 text-sm">Contemporary spiritual masters and realized souls.</p>
              </div>
              <div className="smst-card text-center">
                <h4 className="font-bold text-lg mb-2">Global Masters</h4>
                <p className="text-gray-600 text-sm">Saints from various traditions worldwide.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
