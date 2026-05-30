"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Award, BookOpen, Flame, Heart, Leaf, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="medium"
        background="fluid"
        cardStyle="soft-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#offerings",
        },
        {
          name: "Products",
          id: "#products",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/restaurant-retro-logo-collection-template_23-2148367002.jpg"
      logoAlt="Maccheroni Republic logo"
      brandName="Maccheroni Republic"
      bottomLeftText="Authentic Italian Cuisine"
      bottomRightText="info@maccheronirepublic.com"
      button={{
        text: "Reserve or Order",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Authentic Italian Pasta, Crafted with Tradition"
      description="Experience genuine Italian flavors prepared with heritage recipes and premium ingredients. From our kitchen to your table, every dish tells a story of Italian mastery."
      testimonials={[
        {
          name: "Isabella Rossi",
          handle: "@isabella.foodie",
          testimonial: "Maccheroni Republic is a true gem! The pasta transported me straight to Italy. Pure perfection!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/appetizing-spaghetti-italian-pasta-with-tomato-sauce_1150-20325.jpg",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-bartender-with-arms-crossed-leaning-bar-counter_107420-65491.jpg",
        },
        {
          name: "Marco Bianchi",
          handle: "@marcob_eats",
          testimonial: "Unforgettable dining! The wine pairing was exquisite, complementing the rich flavors of the handmade pasta.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/relaxing-couple-enjoying-dinner-cafe_23-2147735747.jpg",
          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-eating-salmon-bowl_23-2150427596.jpg",
        },
        {
          name: "Sofia Ricci",
          handle: "@sofia_gourmet",
          testimonial: "Every dish felt like a culinary masterpiece. The tiramisu was the perfect end to a perfect meal.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-round-cake-with-sugar-powder-red-strawberries-tea-white-desk-berry-fruit-cake_140725-21986.jpg",
          avatarSrc: "http://img.b2bpic.net/free-photo/head-shot-happy-beautiful-young-woman-posing-indoors-looking-camera-smiling_74855-10218.jpg",
        },
        {
          name: "Giovanni Moretti",
          handle: "@giovanni.chef",
          testimonial: "As a chef, I appreciate true authenticity. Maccheroni Republic delivers on every front with passion and skill.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/illustration-tourist-attraction-city_23-2151852343.jpg",
          avatarSrc: "http://img.b2bpic.net/free-photo/waiter-shirt-vest-holding-metal-fork-spoon-looking-confident-front-view_176474-14572.jpg",
        },
        {
          name: "Elena Ferrara",
          handle: "@elena_dining",
          testimonial: "A wonderful experience from start to finish. The service was impeccable, and the food truly sensational.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/baker-work_1098-13800.jpg",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-baker-standing-near-dough-machine_1170-2316.jpg",
        },
      ]}
      tagAnimation="none"
      buttons={[
        {
          text: "Reserve Your Table",
          href: "#contact",
        },
        {
          text: "Order Now",
          href: "#contact",
        },
      ]}
      buttonAnimation="none"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/attractive-happy-young-bearded-man-trendy-hat-texting-messages-via-social-networks-browsing-internet-using-free-wifi-his-electronic-device-coffee-break-restaurant_273609-1934.jpg",
          alt: "Isabella Rossi",
        },
        {
          src: "http://img.b2bpic.net/free-photo/bearded-man-smiling-pointing-side_53876-111335.jpg",
          alt: "Marco Bianchi",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-fashionable-blond-girl-with-blue-eyes-dressed-white-clothes_613910-2899.jpg",
          alt: "Sofia Ricci",
        },
        {
          src: "http://img.b2bpic.net/free-photo/mature-man-sitting-his-desk_23-2148465266.jpg",
          alt: "Giovanni Moretti",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-kitchen_23-2149631733.jpg",
          alt: "Elena Ferrara",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/spaghetti-bolognese-tomato-sesame-parmesan-pepper-top-view_141793-3193.jpg"
      imageAlt="Authentic Italian pasta dish"
      showDimOverlay={true}
      showBlur={true}
      textPosition="bottom"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="Our Heritage of Italian Mastery"
      description="At Maccheroni Republic, we honor generations of Italian culinary tradition. Our pasta is handmade daily, using only the finest durum wheat semolina and freshest local ingredients, ensuring an unparalleled taste experience with every bite."
      tagAnimation="none"
      buttonAnimation="none"
      bulletPoints={[
        {
          title: "Handmade Pasta Daily",
          description: "Each batch is crafted with care, following authentic Italian techniques passed down through generations.",
          icon: Award,
        },
        {
          title: "Premium Italian Ingredients",
          description: "We source the finest local produce and imported Italian essentials for genuine flavors.",
          icon: Leaf,
        },
        {
          title: "Time-Honored Recipes",
          description: "Our menu features classic dishes and regional specialties, all prepared with traditional methods.",
          icon: BookOpen,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-food-frame-with-copy-space_23-2148584851.jpg"
      imageAlt="Chef preparing handmade pasta in a traditional Italian kitchen"
      mediaAnimation="opacity"
    />
  </div>

  <div id="offerings" data-section="offerings">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Artisanal Pasta Varieties",
          subtitle: "Discover a diverse selection of fresh, handmade pasta shapes, each with a unique texture and flavor.",
          category: "Pasta",
          value: "Authentic",
        },
        {
          id: "f2",
          title: "Seasonal Ingredient Focus",
          subtitle: "Our menu evolves with the seasons, ensuring the freshest and most vibrant flavors in every dish.",
          category: "Ingredients",
          value: "Fresh",
        },
        {
          id: "f3",
          title: "Sommelier-Selected Wines",
          subtitle: "Elevate your meal with our curated list of Italian wines, expertly chosen to complement our cuisine.",
          category: "Wines",
          value: "Curated",
        },
        {
          id: "f4",
          title: "Desserts & Dolci",
          subtitle: "Indulge in classic Italian desserts like Tiramisu and Panna Cotta, crafted to perfection.",
          category: "Desserts",
          value: "Sweet",
        },
        {
          id: "f5",
          title: "Aperitivi & Cocktails",
          subtitle: "Start your dining experience with refreshing Italian aperitifs and expertly mixed cocktails.",
          category: "Drinks",
          value: "Refreshing",
        },
      ]}
      title="Our Signature Italian Offerings"
      description="From classic Roman dishes to regional specialties, explore a menu crafted with passion and authenticity. Every plate is a journey through Italy's rich culinary landscape."
      tagAnimation="none"
      buttonAnimation="none"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Maccheroni Republic",
          name: "Fresh Tagliatelle Pasta",
          price: "$12.00",
          rating: 5,
          reviewCount: "120 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-raw-italian-pasta-yellow-inside-little-basket-along-with-ropes-green-tissue-pink_140725-24433.jpg",
          imageAlt: "Pack of fresh tagliatelle pasta",
        },
        {
          id: "p2",
          brand: "Maccheroni Republic",
          name: "Homemade Basil Pesto",
          price: "$9.50",
          rating: 4.8,
          reviewCount: "95 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-pasta-dish_23-2148149123.jpg",
          imageAlt: "Jar of homemade basil pesto sauce",
        },
        {
          id: "p3",
          brand: "Maccheroni Republic",
          name: "White Truffle Infused Olive Oil",
          price: "$25.00",
          rating: 4.9,
          reviewCount: "60 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-raw-pastas-inside-outside-brown-bowl-red-stripped-towel-garlics-rice-round-wooden-board-rope-black-background_140725-159760.jpg",
          imageAlt: "Bottle of white truffle infused olive oil",
        },
        {
          id: "p4",
          brand: "Maccheroni Republic",
          name: "DIY Ravioli Kit (Spinach & Ricotta)",
          price: "$30.00",
          rating: 4.7,
          reviewCount: "75 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-delicious-meal-preparation_23-2149059161.jpg",
          imageAlt: "DIY Ravioli Kit with fresh ingredients",
        },
        {
          id: "p5",
          brand: "Maccheroni Republic",
          name: "Classic Tiramisu Dessert Mix",
          price: "$15.00",
          rating: 4.6,
          reviewCount: "88 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-food-arrangement_23-2149267292.jpg",
          imageAlt: "Box of classic tiramisu dessert mix",
        },
        {
          id: "p6",
          brand: "Maccheroni Republic",
          name: "Extra Virgin Olive Oil (500ml)",
          price: "$18.00",
          rating: 5,
          reviewCount: "150 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-raw-pasta-with-rice-red-tomatoes-dark-surface-pasta-dough-raw_140725-82556.jpg",
          imageAlt: "Bottle of premium extra virgin olive oil",
        },
      ]}
      title="Take Home a Taste of Italy"
      description="Discover our selection of artisanal pasta, sauces, and gourmet Italian ingredients, perfect for recreating the Maccheroni Republic experience at home or as a thoughtful gift."
      tagAnimation="none"
      buttonAnimation="none"
    />
  </div>

  <div id="our-story" data-section="our-story">
      <MetricCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "35+",
          title: "Years of Tradition",
          description: "Honoring generations of authentic Italian culinary heritage.",
          icon: Flame,
        },
        {
          id: "m2",
          value: "100%",
          title: "Handmade Pastas Daily",
          description: "Every single pasta dish crafted from scratch with fresh, premium ingredients.",
          icon: Heart,
        },
        {
          id: "m3",
          value: "5-Star",
          title: "Guest Satisfaction",
          description: "Consistently rated excellent by our cherished patrons for dining experience.",
          icon: Star,
        },
      ]}
      title="A Legacy of Culinary Excellence"
      description="Our passion for Italian food is reflected in every detail, from the farm-fresh ingredients to the hands-on preparation. Join us and become part of our story."
      tagAnimation="none"
      buttonAnimation="none"
    />
  </div>

  <div id="accolades" data-section="accolades">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Michelin Guide",
        "Food & Wine Magazine",
        "Eater National",
        "Zagat Survey",
        "The New York Times",
        "Local Gourmet Weekly",
        "Taste of Italy Blog",
        "Culinary Review Daily",
      ]}
      title="Recognized for Authentic Italian Taste"
      description="Proudly featured in leading culinary publications and trusted by food critics, our commitment to authentic Italian cuisine speaks for itself."
      tagAnimation="none"
      buttonAnimation="none"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sophia Moretti",
          date: "March 15, 2024",
          title: "Best pasta outside of Italy!",
          quote: "Every dish felt like a journey to Italy. The pasta was perfectly al dente, and the sauces were incredibly rich and flavorful. Highly recommend!",
          tag: "Dining Experience",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-woman-with-berry-necklace_23-2150539810.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/pasta-with-germany-sausage_1339-5599.jpg",
        },
        {
          id: "t2",
          name: "David Chen",
          date: "February 28, 2024",
          title: "An authentic Italian escape",
          quote: "From the moment we walked in, the ambiance was delightful. The staff were knowledgeable, and the food truly exceptional. A must-visit for Italian food lovers.",
          tag: "Ambiance & Service",
          avatarSrc: "http://img.b2bpic.net/free-photo/restaurant-chilling-out-classy-lifestyle-reserved-concept_53876-15896.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-delicious-thanksgiving-meal_23-2148629547.jpg",
        },
        {
          id: "t3",
          name: "Emily Rodriguez",
          date: "January 20, 2024",
          title: "My new favorite Italian spot!",
          quote: "The handmade gnocchi was divine! So soft and flavorful. I also tried their special artisanal olive oil, which was exquisite. Can't wait to come back.",
          tag: "Food & Products",
          avatarSrc: "http://img.b2bpic.net/free-photo/cheerful-woman-cooking-breakfast_23-2147767392.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-dessert-restaurant_23-2148018758.jpg",
        },
        {
          id: "t4",
          name: "Michael Kim",
          date: "December 10, 2023",
          title: "Perfect for a special occasion",
          quote: "We celebrated our anniversary here, and it was perfect. The romantic setting and incredible food made it a memorable night. Truly a premium experience.",
          tag: "Special Events",
          avatarSrc: "http://img.b2bpic.net/free-photo/american-diner-aesthetics_23-2151854444.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-with-smoothie-jar-caf_23-2148161560.jpg",
        },
        {
          id: "t5",
          name: "Sarah Johnson",
          date: "November 5, 2023",
          title: "Exceptional ingredients, superb taste",
          quote: "You can truly taste the quality of the ingredients. The fresh pasta makes all the difference. Their specialty products are also fantastic for home cooking.",
          tag: "Quality Ingredients",
          avatarSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-chef-posing_23-2148723256.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/chef-holding-uncooked-pasta-hands_23-2148360857.jpg",
        },
      ]}
      title="What Our Guests Say"
      description="Hear from our cherished patrons about their unforgettable dining experiences and the true taste of Italy they found at Maccheroni Republic."
      tagAnimation="none"
      buttonAnimation="none"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",
          title: "Do you offer vegetarian and vegan options?",
          content: "Yes, our menu includes a variety of vegetarian and vegan dishes, carefully crafted to cater to different dietary preferences without compromising on authentic Italian flavors. Please inform your server about any specific requirements.",
        },
        {
          id: "faq2",
          title: "Can I make a reservation online?",
          content: "Absolutely! We encourage online reservations through our website's 'Reserve Your Table' section. You can also call us directly during business hours to book your table.",
        },
        {
          id: "faq3",
          title: "Do you offer catering or private event services?",
          content: "Yes, Maccheroni Republic offers bespoke catering and private event services for special occasions. Please contact our events team to discuss your needs and customize a menu for your gathering.",
        },
        {
          id: "faq4",
          title: "What are your most popular dishes?",
          content: "Our signature Tagliatelle alla Bolognese, creamy Carbonara, and fresh seafood pastas are perennial favorites. We also recommend trying our seasonal specials for a unique culinary experience.",
        },
        {
          id: "faq5",
          title: "Are your artisanal pasta products available for purchase elsewhere?",
          content: "Currently, our artisanal pasta, sauces, and gourmet Italian ingredients are exclusively available for purchase directly from our restaurant or through our online store. We ensure freshness and quality with every product.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find answers to common inquiries about reservations, menu, events, and our artisanal products."
      tagAnimation="none"
      buttonAnimation="none"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Contact Us"
      tagAnimation="none"
      title="Reserve Your Table or Place an Order"
      description="Whether you're planning a special evening, a private event, or craving authentic Italian pasta at home, we're ready to serve you. Reach out to us!"
      buttons={[
        {
          text: "Make a Reservation",
          href: "#",
        },
        {
          text: "Order Online",
          href: "#",
        },
      ]}
      buttonAnimation="none"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Our Menu",
          items: [
            {
              label: "Fresh Pasta",
              href: "#offerings",
            },
            {
              label: "Aperitivi",
              href: "#offerings",
            },
            {
              label: "Dolci",
              href: "#offerings",
            },
            {
              label: "Wines",
              href: "#offerings",
            },
          ],
        },
        {
          title: "About Us",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Accolades",
              href: "#accolades",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Visit Us",
          items: [
            {
              label: "Location",
              href: "#contact",
            },
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Reservations",
              href: "#contact",
            },
            {
              label: "Private Events",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Maccheroni Republic. All rights reserved."
      bottomRightText="Crafted with passion in Italy."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
