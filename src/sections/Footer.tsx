import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1a2332]">
      <div className="w-full px-6 lg:px-10 py-8 lg:py-10">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
          {/* Map */}
          <div className="lg:col-span-1">
            <div className="relative overflow-hidden rounded-lg h-32 w-full">
              <div className="w-full h-full bg-[#2a3442] flex items-center justify-center border border-white/5">
                <MapPin className="text-[#c9a962] w-12 h-12 opacity-50" />
              </div>
            </div>
          </div>

          {/* Map Info */}
          <div>
            <h4 className="text-[#c9a962] text-lg font-heading font-bold mb-4">
              Map
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#c9a962] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">
                  Rösslimattstrasse 15<br />
                  3270 Aarberg
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#c9a962] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">
                  Mo-Fr: 08:00 - 12:00<br />
                  14:00 - 18:00
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#c9a962] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">
                  Sa: 09:00 - 12:00<br />
                  (Notfälle rund um die Uhr)
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[#c9a962] text-lg font-heading font-bold mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#c9a962] flex-shrink-0" />
                <span className="text-white/70 text-sm">
                  032 391 00 00
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#c9a962] flex-shrink-0" />
                <span className="text-white/70 text-sm">
                  info@roesslimatte.ch
                </span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#c9a962] flex-shrink-0" />
                <span className="text-white/70 text-sm">
                  Schweiz, Kanton Bern
                </span>
              </li>
            </ul>

            <a
              href="tel:+41323910000"
              className="inline-flex items-center justify-center bg-[#c9a962] hover:bg-[#b89852] text-[#1a2332] px-6 py-2.5 rounded-full text-sm font-semibold mt-6 transition-colors duration-200"
            >
              <Phone className="w-4 h-4 mr-2" />
              Per Telefon
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-10 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <img src="/images/logo-new.png" alt="Logo" className="w-12 h-12 object-contain" />
              <span className="text-white/60 text-sm">
                Tierarztpraxis Rösslimatte
              </span>
            </div>

            <div className="flex items-center gap-6">
              <a href="#" className="text-white/50 hover:text-[#c9a962] text-xs transition-colors">
                Datenschutz
              </a>
              <a href="#" className="text-white/50 hover:text-[#c9a962] text-xs transition-colors">
                Impressum
              </a>
              <span className="text-white/30 text-xs">
                © 2024 Rösslimatte
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
