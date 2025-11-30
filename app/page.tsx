'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Phone, MessageCircle, MapPin, Clock, Shield, TrendingUp, CheckCircle, Star, Scale, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    goldType: '',
    weight: '',
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
    setFormData({ name: '', phone: '', location: '', goldType: '', weight: '' });
  };

  const locations = [
    {
      name: 'Mancherial',
      description: 'Looking for trusted gold buyers in Mancherial? Trimukha Financial Services offers instant cash for your gold with transparent pricing and immediate payment. We understand urgent financial needs and provide the best rates in Mancherial for all types of gold jewelry, coins, and ornaments.',
    },
    {
      name: 'NTPC',
      description: 'Gold buyers in NTPC area providing quick cash solutions for your gold selling needs. Our experienced team ensures fair evaluation and instant payment. Serving NTPC residents with reliable gold buying services, offering competitive rates and complete transparency in the gold assessment process.',
    },
    {
      name: 'Mandamarri',
      description: 'Trimukha Financial Services is the most reliable gold buyer in Mandamarri. We offer immediate cash payment for gold jewelry, coins, and ornaments. Our transparent evaluation process ensures you get the best market price for your gold, helping you meet urgent financial requirements quickly.',
    },
    {
      name: 'Bellampalli',
      description: 'Need urgent cash in Bellampalli? Sell your gold to Trimukha Financial Services and receive instant payment. We are the trusted gold buyers in Bellampalli, offering premium rates for all types of gold items including broken jewelry, old ornaments, and gold coins with complete safety and privacy.',
    },
    {
      name: 'Kaghaznagar',
      description: 'Trimukha Financial Services provides professional gold buying services in Kaghaznagar. Get instant cash for your gold with fair pricing and transparent evaluation. We accept all forms of gold and ensure immediate payment, making us the preferred gold buyers in Kaghaznagar for urgent money needs.',
    },
    {
      name: 'Peddapalli',
      description: 'Gold buyers in Peddapalli offering the best rates and instant cash payment. Trimukha Financial Services ensures a safe, transparent, and quick gold selling experience. Whether you have gold jewelry, coins, or ornaments, we provide immediate financial assistance with competitive pricing in Peddapalli.',
    },
    {
      name: 'Godavarikhani',
      description: 'Located in Godavarikhani, Trimukha Financial Services is your trusted partner for selling gold and getting instant cash. As leading gold buyers in Godavarikhani, we offer transparent pricing, immediate payment, and professional service. Visit us for the best gold buying experience in Peddapalli District.',
    },
  ];

  const benefits = [
    {
      icon: <Clock className="w-10 h-10 text-yellow-600" />,
      title: 'Instant Cash Payment',
      description: 'Get immediate payment for your gold without any delays or paperwork hassles.',
    },
    {
      icon: <TrendingUp className="w-10 h-10 text-yellow-600" />,
      title: 'Best Market Prices',
      description: 'We offer competitive rates based on current market prices and gold purity.',
    },
    {
      icon: <Shield className="w-10 h-10 text-yellow-600" />,
      title: 'Safe & Transparent',
      description: 'Complete transparency in evaluation with secure and private transactions.',
    },
    {
      icon: <CheckCircle className="w-10 h-10 text-yellow-600" />,
      title: 'Financial Expertise',
      description: 'Years of experience in gold buying with professional assessment and service.',
    },
    {
      icon: <Scale className="w-10 h-10 text-yellow-600" />,
      title: 'Accurate Evaluation',
      description: 'Precise gold testing and weighing using certified equipment and methods.',
    },
    {
      icon: <Home className="w-10 h-10 text-yellow-600" />,
      title: 'Doorstep Service',
      description: 'We can visit your location for evaluation and instant cash payment.',
    },
  ];

  const faqs = [
    {
      question: 'How do you determine the price of gold?',
      answer: 'We determine gold prices based on current market rates, the purity of your gold (18K, 22K, 24K), and weight. Our evaluation is transparent, and we show you the complete calculation before finalizing the deal.',
    },
    {
      question: 'Is the cash payment really instant?',
      answer: 'Yes, absolutely. Once we evaluate your gold and you agree to the price, we provide immediate cash payment on the spot. No waiting, no delays, no hidden conditions.',
    },
    {
      question: 'Is it safe to sell gold to you?',
      answer: 'Completely safe. We are a registered financial services company with years of experience. All transactions are conducted professionally with complete privacy and security. We also provide proper documentation for your records.',
    },
    {
      question: 'What documents do I need to sell gold?',
      answer: 'You need to provide a valid government-issued ID proof (Aadhar, PAN card, Driving License, etc.). This is a standard requirement for gold transactions to ensure legal compliance.',
    },
    {
      question: 'Do you accept broken or old jewelry?',
      answer: 'Yes, we accept all types of gold including broken jewelry, old ornaments, gold coins, bars, and any other form of gold. The condition of the jewelry does not matter - we pay for the gold content.',
    },
    {
      question: 'Can you visit my home for gold evaluation?',
      answer: 'Yes, we offer doorstep service for your convenience. Contact us to schedule a visit, and our team will come to your location with all necessary equipment for evaluation and instant payment.',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-yellow-600/20 shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
                <Star className="w-7 h-7 text-black" fill="currentColor" />
              </div>
              <div>
                <h1 className="text-lg md:text-xl font-bold text-yellow-500">
                  Trimukha Financial Services
                </h1>
                <p className="text-xs text-gray-400">Private Limited</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 text-sm">
              <div className="text-white text-center sm:text-right">
                <p className="font-semibold">Tippani Mallesh</p>
                <p className="text-gray-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Godavarikhani
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => window.open('tel:+919989872527')}
                >
                  <Phone className="w-4 h-4 mr-1" />
                  Call Now
                </Button>
                <Button
                  size="sm"
                  className="bg-green-500 hover:bg-green-600 text-white"
                  onClick={() =>
                    window.open(
                      'https://wa.me/919989872527?text=I%20want%20to%20sell%20my%20gold',
                      '_blank'
                    )
                  }
                >
                  <MessageCircle className="w-4 h-4 mr-1" />
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-black via-gray-900 to-black py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmQwMDAiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6TTEyIDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTAtMTBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00ek0yNCAzNGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTAtMTBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] bg-repeat"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                <span className="text-yellow-500">Gold Buyers Near Me</span> -
                Instant Cash for Your Gold
              </h1>
              <p className="text-xl text-gray-300 mb-4">
                Trusted gold buyers in Godavarikhani, Mancherial, NTPC,
                Mandamarri, Bellampalli, Kaghaznagar, and Peddapalli
              </p>
              <p className="text-lg text-gray-400 mb-8">
                Need urgent money? Sell your gold and get instant cash at the
                best market price. Safe, transparent, and professional service.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold text-lg px-8"
                  onClick={() => window.open('tel:+919989872527')}
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call +91 9989872527
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-yellow-600 text-yellow-500 hover:bg-yellow-600 hover:text-black font-bold text-lg px-8"
                  onClick={() =>
                    window.open(
                      'https://wa.me/919989872527?text=I%20want%20to%20sell%20my%20gold',
                      '_blank'
                    )
                  }
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Now
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-64 rounded-lg overflow-hidden shadow-2xl transform hover:scale-105 transition-transform">
                  <Image
                    src="/1.png"
                    alt="Gold jewelry for sale in Godavarikhani - instant cash for gold buyers near me"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-64 rounded-lg overflow-hidden shadow-2xl transform hover:scale-105 transition-transform mt-8">
                  <Image
                    src="/2.png"
                    alt="Instant cash payment for gold in Mancherial and Peddapalli"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              How It <span className="text-yellow-600">Works</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple, fast, and transparent process to sell your gold and get
              instant cash
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Contact Us',
                description:
                  'Call us or send a WhatsApp message to schedule an appointment or request doorstep service.',
                icon: <Phone className="w-12 h-12" />,
              },
              {
                step: '2',
                title: 'Visit or Pickup',
                description:
                  'Visit our office in Godavarikhani or we can come to your location for evaluation.',
                icon: <MapPin className="w-12 h-12" />,
              },
              {
                step: '3',
                title: 'Gold Evaluation',
                description:
                  'We assess your gold purity and weight using certified equipment with complete transparency.',
                icon: <Scale className="w-12 h-12" />,
              },
              {
                step: '4',
                title: 'Instant Payment',
                description:
                  'Agree on the price and receive immediate cash payment. No waiting, no delays.',
                icon: <CheckCircle className="w-12 h-12" />,
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="relative border-2 border-gray-100 hover:border-yellow-600 hover:shadow-xl transition-all group"
              >
                <CardContent className="p-6 text-center">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-yellow-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                    {item.step}
                  </div>
                  <div className="text-yellow-600 flex justify-center mb-4 mt-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Location-Based SEO Sections */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Gold Buyers in{' '}
              <span className="text-yellow-600">Your Area</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Serving Telangana with trusted gold buying services across
              multiple locations
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((location, index) => (
              <Card
                key={index}
                className="border-2 border-gray-100 hover:border-yellow-600 hover:shadow-2xl transition-all"
              >
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <MapPin className="w-8 h-8 text-yellow-600" />
                    <h3 className="text-2xl font-bold text-gray-900">
                      Gold Buyers in {location.name}
                    </h3>
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {location.description}
                  </p>
                  <div className="flex gap-3">
                    <Button
                      className="bg-yellow-600 hover:bg-yellow-700 text-black font-semibold"
                      onClick={() => window.open('tel:+919989872527')}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call Now
                    </Button>
                    <Button
                      variant="outline"
                      className="border-yellow-600 text-yellow-600 hover:bg-yellow-50"
                      onClick={() =>
                        window.open(
                          'https://wa.me/919989872527?text=I%20want%20to%20sell%20my%20gold',
                          '_blank'
                        )
                      }
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="text-yellow-500">Us</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Trusted by thousands of customers across Telangana for gold buying
              services
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="bg-gray-900 border-2 border-gray-800 hover:border-yellow-600 transition-all"
              >
                <CardContent className="p-8 text-center">
                  <div className="flex justify-center mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-bold mb-3 text-white">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-400">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Our <span className="text-yellow-600">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Professional gold buying with transparency and trust
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                src: 'https://images.pexels.com/photos/1070850/pexels-photo-1070850.jpeg',
                alt: 'Gold jewelry evaluation by gold buyers in Godavarikhani',
                title: 'Gold Jewelry',
              },
              {
                src: 'https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg',
                alt: 'Instant cash payment for gold in Mancherial and NTPC',
                title: 'Instant Cash',
              },
              {
                src: 'https://images.pexels.com/photos/8442321/pexels-photo-8442321.jpeg',
                alt: 'Gold weighing scale used by trusted gold buyers near me',
                title: 'Accurate Weighing',
              },
              {
                src: 'https://images.pexels.com/photos/3760072/pexels-photo-3760072.jpeg',
                alt: 'Happy customers selling gold in Peddapalli and Bellampalli',
                title: 'Satisfied Customers',
              },
            ].map((image, index) => (
              <div
                key={index}
                className="relative h-80 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all group"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <p className="text-white font-bold text-xl p-6">
                    {image.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                Get <span className="text-yellow-600">Instant Quote</span>
              </h2>
              <p className="text-xl text-gray-600">
                Fill the form below and we'll contact you immediately
              </p>
            </div>
            {showSuccess && (
              <div className="bg-green-100 border-2 border-green-600 text-green-800 px-6 py-4 rounded-lg mb-6 flex items-center gap-3">
                <CheckCircle className="w-6 h-6" />
                <p className="font-semibold">
                  Thank you! We'll contact you shortly.
                </p>
              </div>
            )}
            <Card className="border-2 border-yellow-600 shadow-2xl">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">
                      Full Name *
                    </label>
                    <Input
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="border-2 border-gray-300 focus:border-yellow-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">
                      Phone Number *
                    </label>
                    <Input
                      required
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="border-2 border-gray-300 focus:border-yellow-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">
                      Your Location *
                    </label>
                    <Input
                      required
                      placeholder="e.g., Mancherial, NTPC, Godavarikhani"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      className="border-2 border-gray-300 focus:border-yellow-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">
                      Type of Gold
                    </label>
                    <Input
                      placeholder="e.g., Jewelry, Coins, Ornaments"
                      value={formData.goldType}
                      onChange={(e) =>
                        setFormData({ ...formData, goldType: e.target.value })
                      }
                      className="border-2 border-gray-300 focus:border-yellow-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">
                      Approximate Weight (in grams)
                    </label>
                    <Input
                      placeholder="e.g., 50 grams"
                      value={formData.weight}
                      onChange={(e) =>
                        setFormData({ ...formData, weight: e.target.value })
                      }
                      className="border-2 border-gray-300 focus:border-yellow-600"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-yellow-600 hover:bg-yellow-700 text-black font-bold text-lg py-6"
                  >
                    Submit & Get Instant Quote
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Visit <span className="text-yellow-600">Our Office</span>
            </h2>
            <p className="text-xl text-gray-600 mb-2">
              Godavarikhani, Peddapalli District, Telangana 505209
            </p>
            <p className="text-lg text-gray-500">
              Contact: Tippani Mallesh | Phone: +91 9989872527
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden shadow-2xl border-4 border-yellow-600">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30262.85!2d79.45!3d18.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a334a03e6d8f6c7%3A0x1c2c1e4b8c7d8e9f!2sGodavarikhani%2C%20Telangana%20505209!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Trimukha Financial Services location in Godavarikhani, Peddapalli District - Gold buyers near me"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                Frequently Asked <span className="text-yellow-600">Questions</span>
              </h2>
              <p className="text-xl text-gray-600">
                Everything you need to know about selling your gold
              </p>
            </div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-2 border-gray-200 rounded-lg px-6 hover:border-yellow-600 transition-colors"
                >
                  <AccordionTrigger className="text-left font-semibold text-lg text-gray-900 hover:text-yellow-600">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 border-t-4 border-yellow-600">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <Star className="w-7 h-7 text-black" fill="currentColor" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-yellow-500">
                    Trimukha Financial Services
                  </h3>
                  <p className="text-xs text-gray-400">Private Limited</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Trusted gold buyers providing instant cash for your gold across
                Telangana. Professional, transparent, and reliable service.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4 text-yellow-500">
                Contact Details
              </h4>
              <div className="space-y-3 text-gray-400">
                <p className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <span>
                    Godavarikhani, Peddapalli District, Telangana 505209
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-yellow-600" />
                  <a
                    href="tel:+919989872527"
                    className="hover:text-yellow-500"
                  >
                    +91 9989872527
                  </a>
                </p>
                <p>Contact: Tippani Mallesh</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4 text-yellow-500">
                Quick Links
              </h4>
              <div className="space-y-3">
                <Button
                  className="w-full bg-green-600 hover:bg-green-700 text-white justify-start"
                  onClick={() =>
                    window.open(
                      'https://wa.me/919989872527?text=I%20want%20to%20sell%20my%20gold',
                      '_blank'
                    )
                  }
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp Us
                </Button>
                <Button
                  className="w-full bg-yellow-600 hover:bg-yellow-700 text-black justify-start"
                  onClick={() => window.open('tel:+919989872527')}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 mb-2">
              <strong className="text-yellow-500">Disclaimer:</strong> Gold
              prices depend on purity and current market rates. Final rates are
              determined after physical evaluation.
            </p>
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Trimukha Financial Services
              Private Limited. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
