import express from "express";
const router = express.Router();

// ======================================
// 🔥 MASTER RECOMMENDATION ENGINE
// ======================================

const recommendations = {
  Programming: {
    "12th": {
      title: "Software Developer / Web Developer",
      description:
        "Since you are interested in Programming and have completed 12th, you can start with foundational coding languages like C, Python, and JavaScript. Next, move toward Web Development or App Development. You can take online courses (YouTube, Udemy, Coursera) and build small projects—calculator, portfolio website, basic apps, etc. After gaining confidence, learn frameworks like React, Node.js, Django, or Flutter. These skills will help you get internships and later full-time developer roles."
    },
    "Graduation": {
      title: "Full Stack Developer / Backend Engineer",
      description:
        "With your interest in Programming and a Graduation degree, you are an excellent fit for Full-Stack Development or Backend Engineering. Start mastering Data Structures & Algorithms, Git/GitHub, and advanced frameworks like React, Node.js, Express, Django, or Java Spring Boot. Work on real-world projects—e-commerce site, blogging platform, API system—to strengthen your resume. Aim for internships in IT companies to gain industry exposure."
    },
    "Post Graduation": {
      title: "Software Architect / AI-ML Engineer",
      description:
        "Your PG qualification with interest in Programming makes you suitable for advanced roles like Software Architect, Data Engineer, or AI-ML Engineer. Learn system design, cloud technologies (AWS/Azure/GCP), microservices, and machine learning frameworks such as TensorFlow or PyTorch. Work on complex projects—chatbots, recommendation systems, SaaS applications— to strengthen your professional profile."
    }
  },

  "Digital Marketing": {
    "12th": {
      title: "Digital Marketing Executive",
      description:
        "With 12th and interest in Digital Marketing, start with basics like SEO, Social Media Marketing, and Content Writing. Learn tools like Canva, Google Analytics, and Meta Ads. Create sample marketing posts, blogs, and run small ad campaigns to gain experience."
    },
    "Graduation": {
      title: "Digital Marketing Specialist",
      description:
        "Your graduation plus interest in Digital Marketing aligns with roles like SEO Specialist, Social Media Strategist, and Google Ads Expert. Learn advanced SEO, paid advertising, Google Search Console, SEMRush, and campaign optimization."
    },
    "Post Graduation": {
      title: "Marketing Manager / Brand Strategist",
      description:
        "A PG qualification makes you suitable for handling large-scale digital campaigns, brand strategy, and analytics-based decision making. Learn Marketing Analytics, Automation tools, CRM systems, and lead-generation strategies."
    }
  },

  Designing: {
    "12th": {
      title: "Graphic Designer",
      description:
        "If you love Designing after 12th, begin with Photoshop, Illustrator, Canva, and Figma. Start by creating logos, posters, banners, and UI mockups. Build a portfolio to attract freelance or internship opportunities."
    },
    "Graduation": {
      title: "UI/UX Designer",
      description:
        "Graduates can pursue UI/UX Design roles. Learn Figma, Adobe XD, prototyping, user research, wireframing, and usability testing. Work on app and website redesign projects to build a strong portfolio."
    },
    "Post Graduation": {
      title: "Creative Director / Product Designer",
      description:
        "A PG qualification allows you to aim for senior design roles. Learn advanced UI/UX patterns, design systems, human-computer interaction, and product thinking. You can lead design teams or work as a product strategist."
    }
  },

  Finance: {
    "12th": {
      title: "Junior Accountant / Finance Assistant",
      description:
        "Start with Tally, Excel, and basic accounting principles. You can work as an assistant accountant or billing executive and later pursue advanced finance courses."
    },
    Graduation: {
      title: "Accountant / Financial Analyst",
      description:
        "Graduates can go for roles like Financial Analyst, Accountant, or Tax Consultant. Learn Excel, GST filing, Financial Reporting, and investment basics."
    },
    "Post Graduation": {
      title: "Investment Banker / Finance Manager",
      description:
        "With PG, you can pursue high-level finance roles. Learn corporate finance, stock markets, analytics, SAP, and strategic decision-making."
    }
  },

  "Cyber Security": {
    "12th": {
      title: "Cyber Security Technician",
      description:
        "Start learning networking, Linux basics, and security fundamentals. Work on labs like TryHackMe or HackTheBox to build skills."
    },
    Graduation: {
      title: "Cyber Security Analyst / Ethical Hacker",
      description:
        "Graduates can specialize in Ethical Hacking, Penetration Testing, and Vulnerability Assessment. Learn tools like Burp Suite, Nmap, Wireshark."
    },
    "Post Graduation": {
      title: "Security Architect / SOC Manager",
      description:
        "PG candidates can lead security teams and design system-wide security architecture. Learn cloud security, IAM, SIEM, and incident management."
    }
  }
};

// ======================================
// 🎯 MAIN API — CAREER SUGGESTION ENGINE
// ======================================
router.post("/career-suggestion", (req, res) => {
  const { interest, education } = req.body;

  if (!interest || !education) {
    return res.status(400).json({
      message: "Interest and Education fields are required."
    });
  }

  const interestCategory = recommendations[interest];

  if (!interestCategory) {
    return res.status(404).json({
      message: "No suggestions found for this interest."
    });
  }

  const result = interestCategory[education];

  if (!result) {
    return res.status(404).json({
      message: "No suggestions found for this education level."
    });
  }

  // SUCCESS RESPONSE  
  res.json({
    interest,
    education,
    recommendation: result
  });
});

export default router;
