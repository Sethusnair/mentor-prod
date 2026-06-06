import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Phone, Mail, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4 md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Logo className="h-12 w-12 rounded-full bg-background/5" />
            <div>
              <div className="font-display text-xl font-bold">Mentor</div>
              <div className="text-xs uppercase tracking-widest opacity-80">The Learning Spot</div>
            </div>
          </div>
          <p className="mt-4 text-sm opacity-85">Learn • Grow • Succeed. Unlocking potential, one student at a time.</p>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-gold">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li><Link to="/" className="hover:text-gold">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/courses" className="hover:text-gold">Courses</Link></li>
            <li><Link to="/question-bank" className="hover:text-gold">Question Bank</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-gold">Contact</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 8547410964</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 9400046976</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> support@mentorthelearningspot.com</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-gold">Follow Us</h4>
          <div className="flex gap-3">
            <a href="https://www.instagram.com/mentor_the_learning_spot" target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full bg-background/10 p-2 hover:bg-gold hover:text-primary transition-smooth"><Instagram className="h-5 w-5" /></a>
            <a href="https://www.facebook.com/mentorthelearningspot/" target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-full bg-background/10 p-2 hover:bg-gold hover:text-primary transition-smooth"><Facebook className="h-5 w-5" /></a>
            <a href="https://wa.me/918547410964" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="rounded-full bg-background/10 p-2 hover:bg-gold hover:text-primary transition-smooth"><MessageCircle className="h-5 w-5" /></a>
            <a href="https://www.youtube.com/@MentorThelearningSpot" target="_blank" rel="noreferrer" aria-label="YouTube" className="rounded-full bg-background/10 p-2 hover:bg-gold hover:text-primary transition-smooth"><Youtube className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-background/15 py-5 text-center text-xs opacity-80">
        © 2026 Mentor – The Learning Spot. All Rights Reserved.
      </div>
    </footer>
  );
}
