"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import AboutMetric from '@/components/sections/about/AboutMetric';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { Clock, Leaf, Heart, Globe, Sparkles, Trophy, Star, Mail, Shield, Users, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="medium"
      sizing="mediumLarge"
      background="circleGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="solid"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Niter & Spice"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Products", id: "products" },
            { name: "Why Us", id: "features" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Order Now", href: "#products" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitTestimonial
          title="Authentic Ethiopian Butter & Homemade Mustard"
          description="Crafted with heritage recipes and pure ingredients. Experience the rich flavors of Ethiopia in every jar. From our family kitchen to your table."
          background={{ variant: "plain" }}
          tag="Artisanal Quality"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Shop Products", href: "#products" },
            { text: "Learn Our Story", href: "#about" }
          ]}
          buttonAnimation="slide-up"
          testimonials={[
            {
              name: "Chef Marcus",              handle: "@marcusinthekitchen",              testimonial: "The most authentic Ethiopian butter I've found. It transforms every dish with its rich, aromatic flavor.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/brazilian-people-celebrating-easter_23-2151297741.jpg?_wi=1",              imageAlt: "happy customer chef cooking Ethiopian"
            },
            {
              name: "Sarah L.",              handle: "@foodlover_eth",              testimonial: "Their homemade mustard is incredible. I use it on everything. Pure quality, no compromises.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-family-enjoying-food-together_23-2149228795.jpg?_wi=1",              imageAlt: "food enthusiast Ethiopian cuisine passionate"
            },
            {
              name: "Restaurant Owner",              handle: "@taste_of_addis",              testimonial: "My customers keep asking about our condiments. Now I can proudly tell them where they come from.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/selling-plant-online-couples-happy-while-taking-photo-plants-by-mobile-phone_1150-26619.jpg?_wi=1",              imageAlt: "home chef cooking with quality butter"
            }
          ]}
          mediaAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/top-view-fresh-vegetables-with-different-seasonings-dark-desk_140725-76222.jpg"
          imageAlt="Ethiopian butter and homemade mustard products"
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Crafted with Heritage & Integrity"
          metrics={[
            { icon: Clock, label: "Years of Tradition", value: "3 Generations" },
            { icon: Leaf, label: "Pure Ingredients", value: "100% Natural" },
            { icon: Heart, label: "Handmade With Care", value: "Small Batch" },
            { icon: Globe, label: "Ethiopian Heritage", value: "Family Recipe" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardThree
          title="Our Premium Selection"
          description="Each jar is handcrafted with the finest ingredients sourced from Ethiopia. Experience authentic flavors in every spoonful."
          products={[
            {
              id: "niter-kibbeh",              name: "Traditional Niter Kibbeh",              price: "$24.99",              imageSrc: "http://img.b2bpic.net/free-photo/assorted-spices-near-stew_23-2147894907.jpg",              imageAlt: "Golden Ethiopian butter niter kibbeh",              initialQuantity: 1
            },
            {
              id: "mustard-classic",              name: "Homemade Classic Mustard",              price: "$16.99",              imageSrc: "http://img.b2bpic.net/free-photo/roasted-chicken-served-with-salad-garlic-bread_1150-6520.jpg",              imageAlt: "Artisanal homemade mustard",              initialQuantity: 1
            },
            {
              id: "spiced-butter",              name: "Spiced Niter Butter",              price: "$28.99",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-delicious-fresh-cheese_23-2150167002.jpg",              imageAlt: "Premium spiced clarified butter",              initialQuantity: 1
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Bestsellers"
          tagIcon={Trophy}
          buttons={[{ text: "View All Products", href: "#" }]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureHoverPattern
          title="Why Choose Niter & Spice"
          description="We're committed to delivering authentic, high-quality Ethiopian condiments that honor our heritage and satisfy discerning palates."
          features={[
            {
              icon: Leaf,
              title: "100% Pure Ingredients",              description: "No preservatives, no additives. Just pure, natural ingredients sourced directly from Ethiopia."
            },
            {
              icon: Users,
              title: "Family Recipe",              description: "Three generations of tradition and expertise. Every jar carries the heart of our family kitchen."
            },
            {
              icon: Zap,
              title: "Handcrafted Quality",              description: "Small-batch production ensures consistency and quality. Each jar is made with meticulous attention to detail."
            },
            {
              icon: Heart,
              title: "Authentic Heritage",              description: "Celebrate Ethiopian culinary traditions with condiments that taste like home, delivered to your door."
            },
            {
              icon: Shield,
              title: "Trusted Quality",              description: "Our commitment to excellence means every purchase is backed by our satisfaction guarantee."
            },
            {
              icon: Globe,
              title: "Sustainably Sourced",              description: "We support local Ethiopian farmers and use sustainable practices in every step of production."
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Premium Quality"
          tagIcon={Sparkles}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Loved by Customers Worldwide"
          description="From home cooks to professional chefs, everyone agrees: our butter and mustard are exceptional."
          testimonials={[
            {
              id: "1",              name: "Emma Rodriguez",              role: "Home Chef",              company: "Food Enthusiast",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/brazilian-people-celebrating-easter_23-2151297741.jpg?_wi=2",              imageAlt: "happy customer chef cooking Ethiopian"
            },
            {
              id: "2",              name: "James Mitchell",              role: "Restaurant Owner",              company: "Addis Kitchen",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-family-enjoying-food-together_23-2149228795.jpg?_wi=2",              imageAlt: "food enthusiast Ethiopian cuisine passionate"
            },
            {
              id: "3",              name: "Patricia Okonkwo",              role: "Food Blogger",              company: "Taste Chronicles",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/selling-plant-online-couples-happy-while-taking-photo-plants-by-mobile-phone_1150-26619.jpg?_wi=2",              imageAlt: "home chef cooking with quality butter"
            },
            {
              id: "4",              name: "David Chen",              role: "Chef",              company: "Fusion Kitchen Studio",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/happy-young-male-chef-doing-ok-sign_23-2147863541.jpg",              imageAlt: "Ethiopian food enthusiast authentic cuisine"
            }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          tag="5-Star Ratings"
          tagIcon={Star}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get in Touch"
          tagIcon={Mail}
          title="Ready to Experience Authentic Flavors?"
          description="Order your jar of premium Ethiopian butter or homemade mustard today. Questions? We'd love to hear from you."
          buttons={[
            { text: "Order Now", href: "#products" },
            { text: "Send Us a Message", href: "#" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Niter & Spice"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "Terms of Service", href: "#" }}
        />
      </div>
    </ThemeProvider>
  );
}