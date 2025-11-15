import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';
import { 
  Package, 
  TrendingUp, 
  ShieldCheck, 
  Truck, 
  Users, 
  HeadphonesIcon, 
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  MessageCircle
} from 'lucide-react';
import mockData from '../utils/mockData';

const LandingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    message: ''
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    mockData.submissions.push({
      ...formData,
      id: Date.now(),
      submittedAt: new Date().toISOString()
    });
    
    toast({
      title: "Pendaftaran Berhasil!",
      description: "Tim kami akan segera menghubungi Anda.",
    });

    setFormData({
      name: '',
      phone: '',
      email: '',
      city: '',
      message: ''
    });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img 
                src="https://customer-assets.emergentagent.com/job_e927dcc5-c62d-46fc-9d0d-66e06876a37e/artifacts/6ir3eyc5_motoris.jpg" 
                alt="Holyland Logo" 
                className="h-12 w-auto object-contain"
              />
              <span className="text-xl font-bold text-[#2C8ACB]">Motoris Agency</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('beranda')} className="text-gray-700 hover:text-[#2C8ACB] transition-colors font-medium">Beranda</button>
              <button onClick={() => scrollToSection('produk')} className="text-gray-700 hover:text-[#2C8ACB] transition-colors font-medium">Produk</button>
              <button onClick={() => scrollToSection('join')} className="text-gray-700 hover:text-[#2C8ACB] transition-colors font-medium">Join</button>
              <button onClick={() => scrollToSection('layanan')} className="text-gray-700 hover:text-[#2C8ACB] transition-colors font-medium">Layanan</button>
              <button onClick={() => scrollToSection('tentang')} className="text-gray-700 hover:text-[#2C8ACB] transition-colors font-medium">Tentang Kami</button>
              <Button onClick={() => scrollToSection('join')} className="bg-[#2C8ACB] hover:bg-[#2377a8] text-white">Gabung Sekarang</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="beranda" className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2C8ACB]/10 via-white to-[#2C8ACB]/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Kemitraan <span className="text-[#2C8ACB]">Motoris Agency</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Bergabunglah dengan program kemitraan yang menawarkan <span className="font-semibold text-[#2C8ACB]">sistem sederhana</span>, <span className="font-semibold text-[#2C8ACB]">modal terjangkau</span>, dan <span className="font-semibold text-[#2C8ACB]">keuntungan besar</span>.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button onClick={() => scrollToSection('join')} size="lg" className="bg-[#2C8ACB] hover:bg-[#2377a8] text-white text-lg px-8 py-6">
                  Gabung Sekarang
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button onClick={() => window.open('https://wa.me/6285722225173', '_blank')} size="lg" variant="outline" className="border-[#2C8ACB] text-[#2C8ACB] hover:bg-[#2C8ACB] hover:text-white text-lg px-8 py-6">
                  <Phone className="mr-2 h-5 w-5" />
                  Hubungi Sales
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#2C8ACB]">Rp 30 JT</div>
                  <div className="text-sm text-gray-600">Modal Awal</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#2C8ACB]">Rp 9,6 JT</div>
                  <div className="text-sm text-gray-600">Income/Bulan</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://customer-assets.emergentagent.com/job_e927dcc5-c62d-46fc-9d0d-66e06876a37e/artifacts/frorcg47_new%20bie.jpg" 
                alt="Motoris Delivery" 
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Produk Section */}
      <section id="produk" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Produk Berkualitas</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Semua produk dikirim <span className="font-semibold text-[#2C8ACB]">langsung dari pabrik</span> untuk menjamin kualitas terbaik</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {mockData.products.map((product, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-[#2C8ACB]">
                <div className="bg-gradient-to-br from-[#2C8ACB]/5 to-white p-6">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-64 object-contain rounded-lg"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">{product.name}</CardTitle>
                  <CardDescription className="text-base">{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-[#2C8ACB] mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Alur Pendaftaran Section */}
      <section id="join" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Alur Pendaftaran</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Bergabung dengan kami sangat mudah dan cepat</p>
          </div>
          
          {/* Steps */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {mockData.registrationSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#2C8ACB] text-white flex items-center justify-center text-2xl font-bold shadow-lg">
                    {index + 1}
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
                {index < mockData.registrationSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-[#2C8ACB]/30"></div>
                )}
              </div>
            ))}
          </div>

          {/* Contact & Form Section */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Contact Box */}
            <Card className="bg-gradient-to-br from-[#2C8ACB] to-[#2377a8] text-white border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Hubungi Sales Kami</CardTitle>
                <CardDescription className="text-white/90">Tim kami siap membantu Anda</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm text-white/80">WhatsApp</div>
                    <div className="text-lg font-semibold">+62 857-2222-5173</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm text-white/80">Email</div>
                    <div className="text-lg font-semibold">info@holyland.id</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm text-white/80">Kantor</div>
                    <div className="text-lg font-semibold">PT. Holyland Food Indonesia</div>
                  </div>
                </div>
                <Button 
                  onClick={() => window.open('https://wa.me/6285722225173', '_blank')} 
                  className="w-full bg-white text-[#2C8ACB] hover:bg-gray-100 text-lg py-6"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Chat via WhatsApp
                </Button>
              </CardContent>
            </Card>

            {/* Registration Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Daftar Sekarang</CardTitle>
                <CardDescription>Isi form di bawah untuk bergabung</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nama Lengkap *</Label>
                    <Input 
                      id="name" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="Masukkan nama lengkap"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Nomor Telepon *</Label>
                    <Input 
                      id="phone" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="08xx xxxx xxxx"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      placeholder="email@example.com"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">Kota *</Label>
                    <Input 
                      id="city" 
                      name="city" 
                      value={formData.city} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="Masukkan kota Anda"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Pesan</Label>
                    <Textarea 
                      id="message" 
                      name="message" 
                      value={formData.message} 
                      onChange={handleInputChange} 
                      placeholder="Tulis pesan atau pertanyaan Anda"
                      className="mt-1"
                      rows={3}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-[#2C8ACB] hover:bg-[#2377a8] text-white py-6 text-lg">
                    Kirim Pendaftaran
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Layanan Section */}
      <section id="layanan" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Layanan Kami</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Didukung langsung oleh <span className="font-semibold text-[#2C8ACB]">Tim Holyland</span></p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {mockData.services.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-[#2C8ACB]">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto mb-4 bg-[#2C8ACB]/10 rounded-full flex items-center justify-center">
                    {service.icon === 'support' && <HeadphonesIcon className="h-8 w-8 text-[#2C8ACB]" />}
                    {service.icon === 'truck' && <Truck className="h-8 w-8 text-[#2C8ACB]" />}
                    {service.icon === 'shield' && <ShieldCheck className="h-8 w-8 text-[#2C8ACB]" />}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tentang Kami Section */}
      <section id="tentang" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tentang Kami</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-2 border-[#2C8ACB]">
                <CardHeader>
                  <CardTitle className="text-2xl text-[#2C8ACB]">Visi Kami</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">
                    Menjadi motoris yang agresif dan inovatif melayani konsumen dengan produk berkualitas dan terpercaya.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-2 border-[#2C8ACB]">
                <CardHeader>
                  <CardTitle className="text-2xl text-[#2C8ACB]">Misi Kami</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {mockData.missions.map((mission, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-[#2C8ACB] mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{mission}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-[#2C8ACB]">Motoris Agency</h3>
              <p className="text-gray-400">PT. Holyland Food Indonesia</p>
              <p className="text-gray-400 mt-2">Kemitraan terpercaya untuk masa depan cerah Anda</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Kontak</h3>
              <div className="space-y-2 text-gray-400">
                <p>WhatsApp: +62 857-2222-5173</p>
                <p>Email: info@holyland.id</p>
                <p>Website: Holyland.id</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Menu</h3>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('beranda')} className="block text-gray-400 hover:text-[#2C8ACB] transition-colors">Beranda</button>
                <button onClick={() => scrollToSection('produk')} className="block text-gray-400 hover:text-[#2C8ACB] transition-colors">Produk</button>
                <button onClick={() => scrollToSection('join')} className="block text-gray-400 hover:text-[#2C8ACB] transition-colors">Join</button>
                <button onClick={() => scrollToSection('layanan')} className="block text-gray-400 hover:text-[#2C8ACB] transition-colors">Layanan</button>
                <button onClick={() => scrollToSection('tentang')} className="block text-gray-400 hover:text-[#2C8ACB] transition-colors">Tentang Kami</button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Motoris Agency - PT. Holyland Food Indonesia. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <button
        onClick={() => window.open('https://wa.me/6285722225173', '_blank')}
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
        aria-label="Chat WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </button>
    </div>
  );
};

export default LandingPage;