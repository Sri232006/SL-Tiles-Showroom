import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { FadeUp, StaggerContainer, StaggerItem, ScaleUp } from './animations/MotionWrappers';
import { useLeadCapture } from '../context/LeadCaptureContext';
import { openWhatsApp } from '../utils/whatsappUtils';
import { useData } from '../context/DataContext';

const ContactSection = () => {
  const { captureLead } = useLeadCapture();
  const { settings } = useData();

  const whatsappNumber = settings?.whatsappNumber || '+918608666441';
  const emailAddress = settings?.emailAddress || 'hello@luxetiles.com';
  const address = settings?.address || '13-3011-10, Muniyasamy Nagar, Rameswaram ECR Road, Ramanathapuram';

  const handleWhatsApp = () => {
    const execute = () => {
      openWhatsApp({ phone: whatsappNumber });
    };
    captureLead('WhatsApp Enquiry', execute);
  };
  return (
    <section id="contact" className="py-20 bg-brand-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Column: Contact Info */}
          <div className="w-full lg:w-1/2">
            <FadeUp>
              <h2 className="text-3xl md:text-5xl font-bold font-luxury text-brand-black mb-4">Visit Our Showroom</h2>
              <p className="text-brand-textMuted text-lg mb-12">Experience the luxury firsthand. Our design experts are ready to turn your vision into reality.</p>
            </FadeUp>
            
            <StaggerContainer className="space-y-8">
              <StaggerItem className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-full text-brand-gold shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-luxury font-semibold text-brand-black">Showroom Address</h4>
                  <p className="text-brand-textMuted mt-1">{address}</p>
                </div>
              </StaggerItem>

              <StaggerItem className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-full text-brand-gold shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-luxury font-semibold text-brand-black">Phone Number</h4>
                  <p className="text-brand-textMuted mt-1">{whatsappNumber}</p>
                </div>
              </StaggerItem>

              <StaggerItem className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-full text-brand-gold shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-luxury font-semibold text-brand-black">Email Address</h4>
                  <p className="text-brand-textMuted mt-1">{emailAddress}</p>
                </div>
              </StaggerItem>

              <StaggerItem className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-full text-brand-gold shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-luxury font-semibold text-brand-black">Working Hours</h4>
                  <p className="text-brand-textMuted mt-1">Monday - Sunday: 10:00 AM - 8:00 PM</p>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>

          {/* Right Column: Map & Action */}
          <div className="w-full lg:w-1/2 flex flex-col items-center">
            <ScaleUp className="w-full h-72 sm:h-80 bg-gray-200 rounded-sm overflow-hidden mb-8 border border-gray-100 relative">
              {/* Dummy Map Placeholder */}
              <iframe 
                src="https://maps.google.com/maps?q=13-3011-10,%20Muniyasamy%20Nagar,%20Rameswaram%20ECR%20Road,%20Ramanathapuram&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="LuxeTiles Location Map"
                className="filter grayscale relative z-10 opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              ></iframe>
              <div className="absolute inset-0 bg-brand-lightBg flex flex-col items-center justify-center z-0 p-4 text-center">
                 <MapPin className="w-8 h-8 text-brand-gold mb-2" />
                 <p className="font-luxury text-brand-black">Map loading...</p>
              </div>
            </ScaleUp>
            
            <FadeUp delay={0.4} className="w-full bg-brand-lightBg p-8 rounded-sm border border-gray-100 flex flex-col items-center text-center">
              <h3 className="text-xl font-luxury font-bold text-brand-black mb-2">Need Immediate Assistance?</h3>
              <p className="text-brand-textMuted mb-6">Skip the wait and text our experts directly.</p>
              <button onClick={handleWhatsApp} className="w-full py-4 bg-brand-gold hover:bg-yellow-600 text-brand-white text-lg font-medium rounded-sm flex items-center justify-center gap-3 transition-colors shadow-lg shadow-brand-gold/20">
                <MessageCircle className="w-6 h-6" />
                Chat on WhatsApp
              </button>
            </FadeUp>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
