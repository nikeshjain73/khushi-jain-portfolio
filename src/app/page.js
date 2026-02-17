"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Home() {
  const [selectedWork, setSelectedWork] = useState(null);
  const workExperience = [
    { 
      client: "SIP N SNAP", 
      industry: "MOCKTAIL BRAND", 
      services: "Social media management and content creation", 
      result: "30% follower growth, 20% higher engagement, and a 10% boost in online sales", 
      duration: "6 months", 
      icon: "bi-cup-hot",
      overview: "I managed Instagram for Sip N Snap, a premium mocktail brand. My role included creating aesthetic drink content, planning monthly calendars, designing colourful creatives, and producing trendy reels that highlight flavours, ingredients, and freshness. The goal was brand visibility and engagement growth achieved through consistent posting, premium visuals, and trend-based mocktail reels." 
    },
    { 
      client: "REO BUS",
      industry: "Fitness & Wellness",
      services: "Social media strategy and content creation",
      result: "Noticeable improvements in engagement, profile reach, and customer interaction",
      duration: "Ongoing",
      icon: "bi-bus-front",
      overview: "I managed Instagram content for REO Bus, focusing on building a premium and professional travel brand identity. I created route highlights, luxury comfort reels, and aesthetic travel visuals that showcased their services, interiors, and travel experience. The goal was to attract more passengers by presenting the brand as reliable, modern, and customer-friendly through consistent and high-quality content."
    },
    { 
      client: "Neeta Tours and Travels",
      industry: "Travel Agency",
      services: "Content creation and analytics reporting", 
      result: "50% follower growth, 30% higher engagement, and an 18% increase in online inquiries",
      duration: "1 year",
      icon: "bi-airplane",
      overview: "I handled Instagram management for Neeta Travels, creating route-based content, filmy travel reels, and consistent monthly calendars. The focus was on improving brand visibility, showcasing comfort and services, and building a strong travel-focused digital identity through engaging and informative content." 
    },
    { 
      client: "SHREENATHJI GROUP", 
      industry: "CEMENT AND STEEL INDUSTRY", 
      services: "Social media management and strategy development", 
      result: "Strong improvements in engagement, profile reach, and customer inquiries", 
      duration: "Ongoing",
      icon: "bi-building",
      overview: "I handled Instagram content for Shreenathji Group, one of the leading suppliers of cement and steel across Gujarat. My focus was to create informative, trust-building, and industry-specific content that highlighted their top brands, product quality, delivery reliability, and large-scale supply capabilities. I developed educational posts, product highlights, and construction-focused reels to strengthen their digital credibility and attract contractors, builders, and industrial clients." 
    },
    { 
      client: "Lumineonz", 
      industry: "Event Organizer", 
      services: "Social media management and strategy development", 
      result: "Strong audience attention, higher engagement, and boost in BookMyShow ticket sales", 
      duration: "2 months", 
      icon: "bi-calendar-event",
      overview: "I handled the social media promotion for Lumineonz's New Year's Eve 31st Party, focusing on creating high-energy reels, trendy visuals, and attention-grabbing posts to drive ticket sales on BookMyShow. The goal was to create hype, showcase the event experience, and push maximum conversions within a short 2-month campaign." 
    },
    { 
      client: "Pureshadow Clinic And Interntional Institute", 
      industry: "Cosmetology / Aesthetic medicine", 
      services: "Social media management and strategy development", 
      result: "Increased customer inquiries and higher student enrollment interest", 
      duration: "Ongoing",
      icon: "bi-heart-pulse",
      overview: "I managed social media content for PureShadow Clinic & International Institute with a dual focus: attracting new customers for clinical services and increasing student enrollments for their professional courses. The content highlighted treatments, results, student success stories, and course benefits through clean, trustworthy, and educational posts and reels." 
    },
    { 
      client: "Microtechquite", 
      industry: "IT industry", 
      services: "Social media management and strategy development", 
      result: "Increased customer inquiries and higher student enrollment interest", 
      duration: "Ongoing",
      icon: "bi-laptop",
      overview: "I managed social media content for PureShadow Clinic & International Institute with a dual focus: attracting new customers for clinical services and increasing student enrollments for their professional courses. The content highlighted treatments, results, student success stories, and course benefits through clean, trustworthy, and educational posts and reels." 
    },
    { 
      client: "Sudama Bus", 
      industry: "Travel Agency", 
      services: "Social media management and strategy development", 
      result: "Improved engagement, increased passenger inquiries, and stronger route visibility", 
      duration: "Ongoing",
      icon: "bi-bus-front-fill",
      overview: "I managed social media content for Sudama Bus, creating filmy-style travel reels, route based posts, and engaging visuals to highlight comfort, safety, and multiple daily routes. The goal was to build a strong digital identity and attract more passengers through creative and informative travel content." 
    },
    { 
      client: "Blades & Scissors", 
      industry: "Unisex Salon", 
      services: "Social media management and strategy development", 
      result: "Higher appointment inquiries, better engagement, and stronger brand visibility", 
      duration: "Ongoing",
      icon: "bi-scissors",
      overview: "I managed social media content for Blade & Scissors, focusing on showcasing their unisex grooming services, bridal looks, hair styling, skincare treatments, and makeover transformations. The goal was to attract new clients by creating premium visuals, before–after posts, and trendy beauty reels that highlight quality and expertise." 
    },
    { 
      client: "Shivamastu", 
      industry: "Ayurveda", 
      services: "Social media management and strategy development", 
      result: "Strong awareness, higher reach, and better audience engagement", 
      duration: "Ongoing",
      icon: "bi-leaf",
      overview: "I managed social media content for Shivamastu with the goal of spreading awareness about Ayurveda, natural healing, and lifestyle wellness. The content focused on educational posts, Ayurvedic tips, remedy-based reels, and simple explanations of treatments to help people understand the value of Ayurveda in daily life." 
    }
];

  const skills = [
    { name: 'Social Media Management', icon: 'bi-phone' },
    { name: 'Content Creation', icon: 'bi-camera-reels' },
    { name: 'Graphic Design (Canva)', icon: 'bi-palette' },
    { name: 'Copywriting', icon: 'bi-pencil' },
    { name: 'Video Editing', icon: 'bi-film' },
    { name: 'Social Media Strategy', icon: 'bi-graph-up-arrow' },
    { name: 'Paid Advertising', icon: 'bi-megaphone' },
    { name: 'Analytics & Reporting', icon: 'bi-bar-chart' },
    { name: 'SEO & Hashtag Research', icon: 'bi-hash' },
    { name: 'Influencer Outreach', icon: 'bi-people' }
  ];

  const services = [
    {
      title: "Social Media Management",
      icon: "bi-phone",
      description: "Comprehensive management of social media platforms, including content scheduling, audience engagement, and account growth."
    },
    {
      title: "Content Creation",
      icon: "bi-camera-reels",
      description: "Crafting high-quality visual and written content aligned with your brand's tone, including graphics, videos, and social posts designed to engage your target audience."
    },
    {
      title: "Strategy Development",
      icon: "bi-diagram-3",
      description: "Custom social media strategies tailored to your business goals, incorporating audience analysis, competitor insights, and long-term growth planning."
    },
    {
      title: "Analytics & Reporting",
      icon: "bi-graph-up",
      description: "Detailed performance reports tracking engagement, growth, and ROI, allowing for continual optimization of your social media efforts."
    }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openModal = (work) => {
    setSelectedWork(work);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedWork(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className="portfolio-container text-white min-vh-100" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* 1. STICKY GLASSMORPHIC NAVBAR */}
      <nav className="navbar sticky-top border-bottom" 
           style={{ backdropFilter: 'blur(20px)', backgroundColor: 'rgba(0, 0, 0, 0.8)', zIndex: 1000, borderColor: 'rgba(139, 92, 246, 0.3)' }}>
        <div className="container py-3">
          <span className="navbar-brand fw-bold text-white letter-spacing-2 fs-4">
            <i className="bi bi-stars text-primary me-2"></i>
            KHUSHI<span className="text-primary">.</span>JAIN
          </span>
          <div className="d-flex gap-3 align-items-center flex-wrap">
            <button 
              onClick={() => scrollToSection('about')} 
              className="btn btn-link text-white text-decoration-none"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('work')} 
              className="btn btn-link text-white text-decoration-none"
            >
              Work
            </button>
            <button 
              onClick={() => scrollToSection('services')} 
              className="btn btn-link text-white text-decoration-none"
            >
              Services
            </button>
            <a 
              href="mailto:khushidigital8696@gmail.com" 
              className="btn btn-primary btn-sm px-4 rounded-pill"
            >
              <i className="bi bi-envelope me-2"></i>Hire Me
            </a>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <header className="container py-5 mt-5" id="home">
        <div className="row align-items-center min-vh-75">
          <div className="col-lg-6">
            <h6 className="text-uppercase text-primary fw-bold mb-3 tracking-widest d-flex align-items-center gap-2">
              <i className="bi bi-circle-fill" style={{ fontSize: '8px' }}></i>
              Available for Freelance
            </h6>
            <h1 className="display-2 fw-bolder mb-4">
              Crafting <span className="text-gradient">Digital Stories</span> That Convert.
            </h1>
            <p className="lead text-secondary mb-5">
              I help brands dominate Instagram through data-driven content strategy and aesthetic storytelling. 
              <br />
              <span className="text-primary fw-bold">1.5+ years</span> of scaling businesses across diverse industries.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <button 
                onClick={() => scrollToSection('work')} 
                className="btn btn-primary btn-lg px-5 rounded-3"
              >
                <i className="bi bi-briefcase me-2"></i>View My Work
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="btn btn-dark btn-lg px-5 rounded-3"
              >
                <i className="bi bi-chat-dots me-2"></i>Get in Touch
              </button>
            </div>
            <div className="mt-5 d-flex gap-4">
              <div>
                <div className="h3 fw-bold text-primary">10+</div>
                <div className="text-secondary small">Clients Served</div>
              </div>
              <div>
                <div className="h3 fw-bold text-primary">1.5+</div>
                <div className="text-secondary small">Years Experience</div>
              </div>
              <div>
                <div className="h3 fw-bold text-primary">100%</div>
                <div className="text-secondary small">Client Satisfaction</div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 text-center mt-5 mt-lg-0">
            <div className="position-relative" style={{ borderRadius: '20px', overflow: 'hidden' }}>
              {/* 
                TO ADD YOUR IMAGE:
                1. Place your image in the /public folder (e.g., /public/khushi.jpg)
                2. Uncomment the Image component below and update the src path
                3. Remove or comment out the placeholder div
              */}
              
              {/* Uncomment this when you add your image: */}
              {/* <Image 
                src="/khushi.jpg" 
                alt="Khushi Jain - Digital Marketing Specialist" 
                width={500} 
                height={600}
                className="rounded-4 w-100 h-auto"
                style={{ objectFit: 'cover' }}
                priority
              /> */}
              
              {/* Placeholder - Remove this when you add your image */}
              <div 
                className="bg-gradient border rounded-4 d-flex align-items-center justify-content-center"
                style={{ 
                  minHeight: '500px',
                  background: 'linear-gradient(135deg, rgba(30, 30, 30, 0.5) 0%, rgba(50, 50, 50, 0.5) 100%)',
                  borderColor: 'rgba(139, 92, 246, 0.3)'
                }}
              >
                <div className="text-center p-5">
                  <i className="bi bi-person-circle" style={{ fontSize: '200px', color: 'rgba(139, 92, 246, 0.3)' }}></i>
                  <p className="text-secondary mt-3">
                    <small>Add your image to /public folder and uncomment Image component above</small>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 3. ABOUT ME SECTION */}
      <section className="py-5 border-top section-alt" id="about">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <h2 className="fw-bold h1 d-flex align-items-center gap-3 mb-4">
                <i className="bi bi-person-badge text-primary"></i>
                About Me
              </h2>
              <p className="lead text-secondary mb-4">
                I am a dedicated digital marketing professional with a background in commerce and digital marketing. My expertise lies in Instagram content strategy, SEO, social media management, and campaign planning.
              </p>
              <p className="text-secondary mb-4">
                With a keen eye for creativity and analytics, I craft engaging content that drives brand growth and audience engagement. I have worked on diverse projects, ranging from branding to social media strategy for various industries.
              </p>
              <p className="text-secondary">
                My goal is to help brands stand out in the digital world with innovative marketing solutions.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="card card-theme p-4">
                <h4 className="fw-bold mb-4 d-flex align-items-center text-white gap-2">
                  <i className="bi bi-mortarboard text-primary"></i>
                  Education
                </h4>
                <div className="mb-4">
                  <div className="d-flex align-items-start gap-3 mb-3">
                    <i className="bi bi-check-circle-fill text-primary mt-1"></i>
                    <div>
                      <h6 className="fw-bold mb-1 text-secondary" >Bachelor of Commerce</h6>
                      <p className="text-secondary small mb-0">S.P. College, Sirohi</p>
                      <p className="text-secondary small">2023</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-start gap-3">
                    <i className="bi bi-award-fill text-primary mt-1"></i>
                    <div>
                      <h6 className="fw-bold mb-1 text-secondary">Digital Marketing Certification</h6>
                      <p className="text-secondary small">2024</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SKILLS SECTION */}
      <section className="py-5 border-top">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold h1 d-flex align-items-center justify-content-center gap-3 mb-3">
              <i className="bi bi-star-fill text-primary"></i>
              Skills
            </h2>
            <p className="text-secondary">Comprehensive digital marketing expertise</p>
          </div>
          <div className="row g-3">
            {skills.map((skill) => (
              <div key={skill.name} className="col-6 col-md-4 col-lg-3">
                <div className="card card-theme p-4 text-center hover-lift h-100 d-flex flex-column align-items-center justify-content-center">
                  <i className={`bi ${skill.icon} text-primary fs-3 mb-2`}></i>
                  <div className="small fw-bold text-secondary">{skill.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SERVICES SECTION */}
      <section className="py-5 border-top section-alt" id="services">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold h1 d-flex align-items-center justify-content-center gap-3 mb-3">
              <i className="bi bi-briefcase text-primary"></i>
              Services Offered
            </h2>
            <p className="text-secondary">Comprehensive digital marketing solutions</p>
          </div>
          <div className="row g-6">
            {services.map((service, i) => (
              <div key={i} className="col-md-6">
                <div className="card card-theme h-100 p-4 hover-lift">
                  <div className="d-flex align-items-start gap-3">
                    <div className="icon-bg rounded-circle p-3">
                      <i className={`bi ${service.icon} fs-4`}></i>
                    </div>
                    <div>
                      <h5 className="fw-bold mb-3 text-white">{service.title}</h5>
                      <p className="text-secondary small mb-0">{service.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WORK EXPERIENCE SECTION */}
      <section className="container py-5" id="work">
        <div className="text-center mb-5">
          <h2 className="fw-bold h1 d-flex align-items-center justify-content-center gap-3 mb-3">
            <i className="bi bi-briefcase-fill text-primary"></i>
            Work Experience
          </h2>
          <p className="text-secondary">Proven results across diverse industries</p>
        </div>

        <div className="row g-4">
          {workExperience.map((exp, i) => (
            <div className="col-md-6 col-lg-4" key={i}>
              <div 
                className="work-card card p-4 hover-lift h-100" 
                onClick={() => openModal(exp)}
                style={{ cursor: 'pointer' }}
              >
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="work-icon-wrapper rounded-circle p-3 mb-3">
                    <i className={`bi ${exp.icon} fs-4`}></i>
                  </div>
                  <i className="bi bi-arrow-up-right fs-5"></i>
                </div>
                <h4 className="fw-bold mb-3 text-white">{exp.client}</h4>
                <div className="badge rounded-pill px-3 py-2 mb-3">
                  {exp.industry}
                </div>
                <p className="small mb-3 text-secondary" style={{ minHeight: '60px' }}>
                  {exp.result}
                </p>
                <div className="d-flex align-items-center text-primary small fw-bold">
                  <span>View Details</span>
                  <i className="bi bi-arrow-right ms-2"></i>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MODAL */}
        {selectedWork && (
          <div 
            className="modal-overlay"
            onClick={closeModal}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}
          >
            <div 
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: '#1a1a1a',
                borderRadius: '20px',
                padding: '40px',
                maxWidth: '800px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                border: '2px solid rgba(139, 92, 246, 0.4)',
                boxShadow: '0 20px 60px rgba(139, 92, 246, 0.3)'
              }}
            >
              <div className="d-flex justify-content-between align-items-start mb-4">
                <div className="d-flex align-items-center gap-3">
                  <div className="work-icon-wrapper rounded-circle p-3">
                    <i className={`bi ${selectedWork.icon} fs-3`}></i>
                  </div>
                  <div>
                    <h2 className="fw-bold mb-1">{selectedWork.client}</h2>
                    <div className="badge rounded-pill px-3 py-2">
                      {selectedWork.industry}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={closeModal}
                  className="btn-close-modal"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#fff',
                    fontSize: '24px',
                    cursor: 'pointer',
                    padding: '5px 10px'
                  }}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>

              <div className="mb-4">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <i className="bi bi-clock text-primary"></i>
                  <span className="small">{selectedWork.duration}</span>
                </div>
              </div>

              <div className="mb-4">
                <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                  <i className="bi bi-gear text-primary"></i>
                  Services Provided
                </h5>
                <p>{selectedWork.services}</p>
              </div>

              <div className="mb-4">
                <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                  <i className="bi bi-graph-up-arrow text-primary"></i>
                  Results
                </h5>
                <p className="lead">{selectedWork.result}</p>
              </div>

              <div>
                <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                  <i className="bi bi-file-text text-primary"></i>
                  Overview
                </h5>
                <p>{selectedWork.overview}</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 7. CONTACT SECTION */}
      <section className="container py-5" id="contact">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <h2 className="fw-bold h1 mb-4 d-flex align-items-center justify-content-center gap-3">
              <i className="bi bi-envelope-heart text-primary"></i>
              Let's Work Together
            </h2>
            <p className="text-secondary lead mb-5">
              Ready to scale your brand on Instagram? Let's create something amazing together.
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <a 
                href="mailto:khushidigital8696@gmail.com" 
                className="btn btn-primary btn-lg px-5 rounded-3"
              >
                <i className="bi bi-envelope me-2"></i>Email Me
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-dark btn-lg px-5 rounded-3"
              >
                <i className="bi bi-instagram me-2"></i>Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="border-top py-4 mt-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="text-secondary small mb-0">
                © {new Date().getFullYear()} Khushi Jain. All rights reserved. 
                Designed and developed by <a href="https://nikesh-jain-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-secondary fw-bold">Nikesh Jain</a>.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <div className="d-flex gap-3 justify-content-md-end justify-content-start mt-3 mt-md-0">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-secondary">
                  <i className="bi bi-instagram fs-5"></i>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-secondary">
                  <i className="bi bi-linkedin fs-5"></i>
                </a>
                <a href="mailto:khushidigital8696@gmail.com" className="text-secondary">
                  <i className="bi bi-envelope fs-5"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .portfolio-container {
          background: #0a0a0a;
          background-image: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%);
          background-attachment: fixed;
        }
        .text-gradient {
          background: linear-gradient(135deg, #8B5CF6, #A78BFA, #7C3AED);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .section-alt {
          background: rgba(20, 20, 20, 0.5);
          border-color: rgba(139, 92, 246, 0.2) !important;
        }
        .card-theme {
          background: rgba(30, 30, 30, 0.8) !important;
          border: 1px solid rgba(139, 92, 246, 0.3) !important;
          backdrop-filter: blur(10px);
        }
        .work-card {
          background: rgba(30, 30, 30, 0.8) !important;
          border: 1px solid rgba(139, 92, 246, 0.3) !important;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }
        .work-card:hover {
          background: rgba(40, 40, 40, 0.9) !important;
          border-color: rgba(139, 92, 246, 0.6) !important;
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(139, 92, 246, 0.3);
        }
        .work-icon-wrapper {
          background: linear-gradient(135deg, #8B5CF6, #7C3AED);
          color: white;
        }
        .icon-bg {
          background: rgba(139, 92, 246, 0.2);
          color: #A78BFA;
        }
        .badge {
          background: rgba(30, 30, 30, 0.8) !important;
          border: 1px solid rgba(139, 92, 246, 0.4) !important;
          color: #A78BFA !important;
        }
        .hover-lift {
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }
        .hover-lift:hover {
          transform: translateY(-10px);
          border-color: #8B5CF6 !important;
          box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);
        }
        .letter-spacing-2 { 
          letter-spacing: 2px; 
        }
        .tracking-widest {
          letter-spacing: 4px;
        }
        .min-vh-75 {
          min-height: 75vh;
        }
        .btn-link {
          color: rgba(200, 200, 200, 0.8) !important;
        }
        .btn-link:hover {
          color: #8B5CF6 !important;
        }
        .text-primary {
          color: #8B5CF6 !important;
        }
        .text-secondary {
          color: rgba(180, 180, 180, 0.8) !important;
        }
        .border-top {
          border-color: rgba(139, 92, 246, 0.2) !important;
        }
        .border-bottom {
          border-color: rgba(139, 92, 246, 0.2) !important;
        }
        .btn-primary {
          background: #8B5CF6 !important;
          border: none !important;
          color: white !important;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-primary:hover {
          background: #7C3AED !important;
          box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
          transform: translateY(-2px);
        }
        .btn-dark {
          background: rgba(30, 30, 30, 0.8) !important;
          border: 1px solid rgba(139, 92, 246, 0.4) !important;
          color: #A78BFA !important;
        }
        .btn-dark:hover {
          background: rgba(40, 40, 40, 0.9) !important;
          border-color: #8B5CF6 !important;
          color: white !important;
        }
        .modal-content::-webkit-scrollbar {
          width: 8px;
        }
        .modal-content::-webkit-scrollbar-track {
          background: rgba(20, 20, 20, 0.5);
          border-radius: 10px;
        }
        .modal-content::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #8B5CF6, #7C3AED);
          border-radius: 10px;
        }
        .btn-close-modal:hover {
          color: #8B5CF6 !important;
          transform: rotate(90deg);
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  );
}