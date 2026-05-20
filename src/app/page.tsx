"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmall"
        background="noise"
        cardStyle="soft-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="ZokinZonaKinclong"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Premium Shoe Cleaning, Expertly Restored"
      description="Professional restoration for sneakers, dress shoes, and luxury footwear. Fast turnaround, guaranteed results."
      buttons={[
        {
          text: "Get Your Shoes Cleaned Today",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-s-white-canvas-sneaker-white_53876-96608.jpg"
      imageAlt="Expert shoe cleaning service"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/new-sneakers_93675-130447.jpg",
          alt: "Satisfied client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-wearing-white-ice-skates_23-2148320574.jpg",
          alt: "Satisfied client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/white-canvas-sneakers-unisex-footwear-fashion_53876-106038.jpg",
          alt: "Satisfied client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/white-simple-knitted-high-top-slip-sneakers_53876-96610.jpg",
          alt: "Satisfied client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/fashion-shoes-sneaker_1203-8079.jpg",
          alt: "Satisfied client 5",
        },
      ]}
      avatarText="Trusted by over 5,000 sneaker enthusiasts"
      marqueeItems={[
        {
          type: "text",
          text: "Deep Cleaning",
        },
        {
          type: "text",
          text: "Leather Care",
        },
        {
          type: "text",
          text: "Rapid Turnaround",
        },
        {
          type: "text",
          text: "Eco-Friendly Agents",
        },
        {
          type: "text",
          text: "Expert Restoration",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Restoring Your Footwear to Pristine Condition",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/high-angle-new-pair-shoes_23-2149007458.jpg",
          alt: "Shoe cleaning process",
        },
      ]}
      buttons={[
        {
          text: "Learn More",
          href: "#features",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "1",
          title: "Deep Sneaker Cleaning",
          tags: [
            "Deep Clean",
            "Safe",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/cobbler-works-his-workshop_641386-1147.jpg",
        },
        {
          id: "2",
          title: "Leather Restoration",
          tags: [
            "Polish",
            "Condition",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/shoemaker-workshop-making-shoes_171337-12252.jpg",
        },
        {
          id: "3",
          title: "Protective Coating",
          tags: [
            "Shield",
            "Waterproof",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/man-with-bike-urban-environment_23-2148012763.jpg",
        },
      ]}
      title="Professional Services"
      description="Comprehensive care for every type of shoe in your collection."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Essential",
          price: "$29",
          subtitle: "Perfect for sneakers",
          buttons: [
            {
              text: "Book Now",
              href: "#contact",
            },
          ],
          features: [
            "Cleaning",
            "Disinfection",
            "Basic Polish",
          ],
        },
        {
          id: "premium",
          badge: "Popular",
          price: "$59",
          subtitle: "Luxury restoration",
          buttons: [
            {
              text: "Book Now",
              href: "#contact",
            },
          ],
          features: [
            "Deep Clean",
            "Leather Conditioning",
            "Protective Shield",
            "Express Turnaround",
          ],
        },
      ]}
      title="Simple Pricing"
      description="Transparent plans for your footwear maintenance needs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Alex R.",
          role: "Sneaker Enthusiast",
          company: "Collector",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-wearing-total-denim-outfit_23-2150105210.jpg",
        },
        {
          id: "2",
          name: "Sarah M.",
          role: "Corporate Professional",
          company: "Tech Firm",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-wearing-total-denim-outfit_23-2150105205.jpg",
        },
        {
          id: "3",
          name: "Mark D.",
          role: "Fashion Blogger",
          company: "Style Daily",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-enjoying-favorite-job-workshop-potter-carefully-works-clay-whale_1153-6714.jpg",
        },
        {
          id: "4",
          name: "Jessica L.",
          role: "Designer",
          company: "Creative Agency",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cropped-image-young-african-man-sitting-office_171337-13530.jpg",
        },
        {
          id: "5",
          name: "Tom H.",
          role: "Collector",
          company: "Sneaker Head",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/boss-boot-service-is-thinking-about-new-design-project_613910-17427.jpg",
        },
      ]}
      title="Loved by sneakerheads"
      description="See why our clients choose ZokinZonaKinclong."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Nike",
        "Adidas",
        "New Balance",
        "Puma",
        "Reebok",
        "Vans",
        "ASICS",
      ]}
      title="Trusted Partner Brands"
      description="We are trusted by leading fashion and corporate retailers."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "How long is the turnaround time?",
          content: "Standard cleaning takes 48 hours. Express options are available.",
        },
        {
          id: "2",
          title: "Do you handle designer shoes?",
          content: "Yes, we specialize in high-end luxury footwear restoration.",
        },
        {
          id: "3",
          title: "Can I request bulk services?",
          content: "Certainly, we offer corporate rates for bulk footwear maintenance.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-woman-legs-jeans-sneakers-near-decorative-hearts_23-2148012099.jpg"
      mediaAnimation="slide-up"
      title="Common Questions"
      description="Everything you need to know about our service."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Ready to restore?"
      title="Book Your Service"
      description="Professional restoration is just a click away."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="ZokinZonaKinclong"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
          ],
        },
        {
          title: "Help",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
