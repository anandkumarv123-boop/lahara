import React from "react";
import { FaLinkedinIn, FaTwitter, FaTelegramPlane } from "react-icons/fa";
import "@/index.css";

interface TeamMember {
  name: string;
  role: string;
  desc: string;
  image: string;
}

interface Particle {
  id: number;
  top: string;
  left: string;
  size: string;
  opacity: number;
}

interface ProfileCardProps {
  member: TeamMember;
}

const teamMembers: TeamMember[] = [
  {
    name: "Libin Chacko",
    role: "Founder & Core Contributor",
    desc: "20+ years across blockchain infrastructure & digital trust",
    image: "/images/Libin-founder.png",
  },
  {
    name: "Saurabh Jain",
    role: "CLO & Director",
    desc: "Ensuring strategic governance",
    image: "/images/saurabh-clo-director.png",
  },
  {
    name: "Josin Titus",
    role: "Director, Real Estate Tokenization Research",
    desc: "Leading market intelligence & RWA research",
    image: "/images/josin-titus-Director.png",
  },
  {
    name: "Robert K",
    role: "Marketing — Executive Director",
    desc: "Developing global marketing strategy",
    image: "/images/robert-Marketing-ED.png",
  },
  {
    name: "Pavi Sanker",
    role: "Quantum Cryptography Architect",
    desc: "Author of the cPQC-Agg post-quantum research paper",
    image: "/images/sanker-crypto-architecture.png",
  },
  {
    name: "Sajin Saviyan",
    role: "IT Project Manager / Software Engineer",
    desc: "Software engineering, data science & generative AI",
    image: "/images/Sajin-lead-developer.png",
  },
  {
    name: "Anand Kumar V",
    role: "Marketing Head",
    desc: "Marketing, AI & automation across fintech & infrastructure",
    image: "/images/anand-digital-marketing.png",
  },
  {
    name: "Muthu Ram",
    role: "Marketing Executive",
    desc: "Supporting marketing initiatives",
    image: "/images/marketing exicutive.png",
  },
  {
    name: "Russo Jossy",
    role: "Design, Human-Centric AI & Cryptography",
    desc: "Making complex AI & cryptography human-centric",
    image: "/images/russo-jossy.png",
  },
];

const SocialLinks: React.FC = () => (
  <div className="social-links">
    <a href="#" className="social-icon" aria-label="LinkedIn">
      <FaLinkedinIn />
    </a>
    <a href="#" className="social-icon" aria-label="Twitter">
      <FaTwitter />
    </a>
    <a href="#" className="social-icon" aria-label="Telegram">
      <FaTelegramPlane />
    </a>
  </div>
);

const ProfileCard: React.FC<ProfileCardProps> = ({ member }) => {
  return (
    <div className="profile-card">
      <div className="image-container">
        <img src={member.image} alt={member.name} />
        <div className="sparkle" style={{ top: "10%", left: "15%" }}></div>
        <div className="sparkle" style={{ top: "50%", left: "80%" }}></div>
      </div>

      <div className="card-info">
        <h3 className="name">{member.name}</h3>
        <p className="role">{member.role}</p>
        <p className="description">{member.desc}</p>
        <SocialLinks />
      </div>
    </div>
  );
};

const TeamSection: React.FC = () => {
  const particles: Particle[] = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 5 + 2 + "px",
    opacity: Math.random() * 0.5 + 0.1,
  }));

  return (
    <section id="team" className="app-container">
      {/* Background graphics */}
      <div className="bg-graphics">
        <div className="bg-circle bg-circle-1"></div>
        <div className="bg-circle bg-circle-2"></div>
        <div className="bg-circle bg-circle-3"></div>

        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      <div className="container">
        <h1 className="title">
          Meet the Visionaries <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent">Behind Lahara</span>
        </h1>

        <p className="subtitle">
          A global team of innovators, technologists, and strategists building
          the future of decentralized infrastructure.
        </p>

        <div className="team-grid">
          <div className="team-row">
            {teamMembers.slice(0, 4).map((member, index) => (
              <ProfileCard key={index} member={member} />
            ))}
          </div>

          <div className="team-row">
            {teamMembers.slice(4, 8).map((member, index) => (
              <ProfileCard key={index} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;