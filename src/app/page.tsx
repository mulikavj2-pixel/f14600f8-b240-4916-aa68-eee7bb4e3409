"use client"

import { Award, Sparkles, CreditCard, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import SocialProofTwo from '@/components/sections/socialProof/SocialProofTwo';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ContactInline from '@/components/sections/contact/ContactInline';
import FooterSocial from '@/components/sections/footer/FooterSocial';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="small"
      sizing="large"
      background="noiseDiagonalGradient"
      cardStyle="neon-glow"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Inventory", id: "products" },
            { name: "About", id: "about" },
            { name: "Services", id: "pricing" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Schedule Test Drive", href: "contact" }}
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139800619-rfhvn7u2.jpg"
          logoAlt="Premium Cars Logo"
          brandName="Premium Autos"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Your Dream Car Awaits"
          description="Discover our premium collection of luxury vehicles. Expert financing, quality guarantee, and exceptional service on every purchase."
          kpis={[
            { value: "500+", label: "Vehicles In Stock" },
            { value: "98%", label: "Customer Satisfaction" },
            { value: "5-7 Days", label: "Delivery Timeframe" }
          ]}
          tag="Trusted Since 2010"
          tagIcon={Award}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139811695-qb26mnl3.png"
          imageAlt="Premium luxury car showcase"
          imagePosition="right"
          buttons={[
            { text: "Browse Inventory", href: "products" },
            { text: "Schedule Test Drive", href: "contact" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Excellence in automotive sales since" },
            { type: "image", src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139800619-rfhvn7u2.jpg", alt: "Premium Autos Brand" },
            { type: "text", content: "our mission is your satisfaction" }
          ]}
          useInvertedBackground="noInvert"
          buttons={[
            { text: "Learn More", href: "about" },
            { text: "View Fleet", href: "products" }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Our Premium Collection"
          description="Hand-selected vehicles from top manufacturers. Every car inspected, certified, and ready for the road."
          tag="Featured Inventory"
          tagIcon={Sparkles}
          products={[
            {
              id: "1",
              brand: "BMW",
              name: "3 Series Sedan 2023",
              price: "$42,500",
              rating: 5,
              reviewCount: "8.2k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139813252-qgzxe62r.jpg",
              imageAlt: "BMW 3 Series"
            },
            {
              id: "2",
              brand: "Toyota",
              name: "Highlander SUV 2023",
              price: "$38,900",
              rating: 5,
              reviewCount: "12.1k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139814480-jbf7tw7n.jpg",
              imageAlt: "Toyota Highlander"
            },
            {
              id: "3",
              brand: "Mercedes-Benz",
              name: "C-Class Coupe 2024",
              price: "Contact for Price",
              rating: 5,
              reviewCount: "5.9k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139815609-1aj59i6l.jpg",
              imageAlt: "Mercedes-Benz C-Class"
            },
            {
              id: "4",
              brand: "Audi",
              name: "A4 Premium Plus 2023",
              price: "$41,200",
              rating: 5,
              reviewCount: "7.3k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139816840-llpd0guf.jpg",
              imageAlt: "Audi A4"
            }
          ]}
          gridVariant="two-columns-alternating-heights"
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          buttons={[
            { text: "View All Vehicles", href: "products" }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Why Choose Premium Autos"
          description="Industry-leading service and customer satisfaction metrics"
          metrics={[
            { id: "1", value: "10,000+", description: "Happy Customers Served" },
            { id: "2", value: "500+", description: "Vehicles Available" },
            { id: "3", value: "24/7", description: "Customer Support" },
            { id: "4", value: "3 Years", description: "Warranty Coverage" }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="scale-rotate"
          containerStyle="card"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="What Our Customers Say"
          description="Real experiences from satisfied buyers"
          variant="card"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          testimonials={[
            {
              id: "1",
              title: "Best car buying experience ever",
              quote: "The entire process was seamless. From selection to financing to delivery, everything was handled professionally. I absolutely love my new BMW.",
              name: "Michael Thompson",
              role: "CEO, Thompson Industries",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139819972-rl85sohn.jpg",
              imageAlt: "Michael Thompson"
            },
            {
              id: "2",
              title: "Exceptional service and quality",
              quote: "I've never dealt with a dealership this transparent and honest. The team took time to understand my needs and found the perfect vehicle within budget.",
              name: "Sarah Mitchell",
              role: "Marketing Director, Brand Co",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139821109-i8cvsm8f.jpg",
              imageAlt: "Sarah Mitchell"
            },
            {
              id: "3",
              title: "Worth every penny",
              quote: "The financing options were flexible and the terms were clear. No hidden charges, just honest dealing. Highly recommend!",
              name: "David Chen",
              role: "Entrepreneur",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139822036-zat2q2z9.jpg",
              imageAlt: "David Chen"
            }
          ]}
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofTwo
          title="Trusted By Leading Brands"
          description="We proudly partner with the world's finest automotive manufacturers"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139801884-1vz3pipv.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139802964-3x8f7neu.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139804126-lp6dku49.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139805565-1tncgy2g.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766139806624-3hcb4ksn.jpg"
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardOne
          title="Flexible Financing Solutions"
          description="Tailored payment plans for every budget and lifestyle"
          tag="Financing"
          tagIcon={CreditCard}
          plans={[
            {
              id: "1",
              badge: "Popular",
              badgeIcon: Sparkles,
              price: "0% APR",
              subtitle: "Standard Auto Loan",
              features: [
                "12-36 month terms available",
                "Fixed interest rates",
                "Instant approval",
                "No prepayment penalties"
              ]
            },
            {
              id: "2",
              badge: "Best Value",
              badgeIcon: Award,
              price: "Flexible",
              subtitle: "Lease to Own Program",
              features: [
                "Low monthly payments",
                "Full warranty coverage",
                "Maintenance included",
                "Upgrade options available"
              ]
            }
          ]}
          animationType="slide-up"
          containerStyle="card"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          buttons={[
            { text: "Get Pre-Approved", href: "contact" }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactInline
          text="Ready to find your perfect vehicle?"
          animationType="background-highlight"
          inputPlaceholder="Enter your email for inventory alerts"
          buttonText="Get Started"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Premium Autos"
          logoWidth={120}
          logoHeight={40}
          copyrightText="© Premium Autos, Inc. 2024. All rights reserved."
          columns={[
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Careers", href: "#careers" },
                { label: "Press", href: "#press" }
              ]
            },
            {
              title: "Services",
              items: [
                { label: "Inventory", href: "products" },
                { label: "Financing", href: "pricing" },
                { label: "Trade-In", href: "#tradein" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "Contact Us", href: "contact" },
                { label: "Warranty", href: "#warranty" },
                { label: "Service", href: "#service" }
              ]
            },
            {
              title: "Legal",
              items: [
                { label: "Privacy Policy", href: "#privacy" },
                { label: "Terms of Service", href: "#terms" },
                { label: "Cookie Policy", href: "#cookies" }
              ]
            }
          ]}
          socialLinks={[
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Follow us on Facebook" },
            { icon: Twitter, href: "https://twitter.com", ariaLabel: "Follow us on Twitter" },
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Follow us on Instagram" },
            { icon: Linkedin, href: "https://linkedin.com", ariaLabel: "Follow us on LinkedIn" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}