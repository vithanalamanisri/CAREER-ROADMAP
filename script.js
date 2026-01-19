// All branches roadmap data
const branches = {
  cse: {
  name: "Computer Science Engineering",
  description: "A detailed year-wise roadmap covering subjects, skills, tools, projects, internships, certifications, and career outcomes for CSE students.",
  years: {
    1: {
      title: "First Year (Foundation)",
      subtitle: "Core Engineering & Programming Basics",
      focus: "Logical thinking, mathematics, and basic programming",

      subjects: [
        "Engineering Mathematics – I & II",
        "Engineering Physics",
        "Engineering Chemistry",
        "Programming Fundamentals (C/Python)",
        "Basic Electrical & Electronics",
        "Engineering Graphics",
        "Environmental Science"
      ],

      skills: [
        { name: "C / Python Programming", level: "beginner" },
        { name: "Problem Solving", level: "beginner" },
        { name: "Mathematical Reasoning", level: "beginner" },
        { name: "Logical Thinking", level: "beginner" },
        { name: "Basic Computer Usage", level: "beginner" }
      ],

      tools: [
        "GCC / Python IDE",
        "VS Code",
        "Linux Basics",
        "MS Excel & PowerPoint"
      ],

      projects: [
        { name: "Simple Calculator", type: "academic" },
        { name: "Student Record Management System", type: "academic" },
        { name: "Personal Portfolio Website (HTML/CSS)", type: "personal" }
      ],

      internships: [
        "Basic Programming Internship",
        "Campus-based Technical Training",
        "Online Coding Bootcamps"
      ],

      certifications: [
        "C Programming Certification",
        "Python for Beginners",
        "Introduction to Computers"
      ],

      careerAwareness: [
        "Software Engineer",
        "Web Developer",
        "Data Analyst (Entry-Level)"
      ]
    },

    2: {
      title: "Second Year (Core Development)",
      subtitle: "Strong Programming & System Knowledge",
      focus: "Data structures, object-oriented thinking, and system-level understanding",

      subjects: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (Java/Python)",
        "Discrete Mathematics",
        "Computer Organization & Architecture",
        "Operating Systems",
        "Database Management Systems"
      ],

      skills: [
        { name: "DSA", level: "intermediate" },
        { name: "Java / Python", level: "intermediate" },
        { name: "Object-Oriented Design", level: "intermediate" },
        { name: "SQL & Databases", level: "intermediate" },
        { name: "Problem Solving (Competitive Coding)", level: "intermediate" }
      ],

      tools: [
        "Git & GitHub",
        "MySQL / PostgreSQL",
        "Eclipse / IntelliJ",
        "Linux Commands"
      ],

      projects: [
        { name: "Library Management System", type: "academic" },
        { name: "Online Quiz Application", type: "personal" },
        { name: "Algorithm Visualizer", type: "collaborative" }
      ],

      internships: [
        "Software Development Internship",
        "Web Development Internship",
        "Open-Source Contribution Programs"
      ],

      certifications: [
        "Data Structures Certification",
        "Java Programming",
        "SQL & Database Fundamentals"
      ],

      careerPaths: [
        "Junior Software Developer",
        "Backend Developer",
        "System Support Engineer"
      ]
    },

    3: {
      title: "Third Year (Specialization & Industry Exposure)",
      subtitle: "Advanced Concepts & Real-World Applications",
      focus: "Industry-ready skills, specialization, and real projects",

      subjects: [
        "Computer Networks",
        "Software Engineering",
        "Web Technologies",
        "Machine Learning",
        "Cloud Computing",
        "Elective Subjects (AI, Cyber Security, IoT)"
      ],

      skills: [
        { name: "Full-Stack Development", level: "advanced" },
        { name: "Machine Learning Fundamentals", level: "advanced" },
        { name: "Software Development Lifecycle", level: "advanced" },
        { name: "System Design Basics", level: "advanced" },
        { name: "API Development", level: "advanced" }
      ],

      tools: [
        "React / Angular",
        "Node.js / Django / Flask",
        "Docker Basics",
        "AWS / Azure (Basics)"
      ],

      projects: [
        { name: "E-Commerce Website", type: "personal" },
        { name: "ML-Based Prediction System", type: "collaborative" },
        { name: "Chat Application / REST API", type: "academic" }
      ],

      internships: [
        "Product-Based Company Internship",
        "Startup Internship",
        "Research Internship"
      ],

      certifications: [
        "Full Stack Development",
        "Machine Learning",
        "Cloud Fundamentals"
      ],

      careerPaths: [
        "Software Engineer",
        "Full Stack Developer",
        "Data Engineer",
        "Cloud Engineer (Junior)"
      ]
    },

    4: {
      title: "Fourth Year (Professional Readiness)",
      subtitle: "Placement, Research & Advanced Projects",
      focus: "Industry readiness, placements, and specialization mastery",

      subjects: [
        "Distributed Systems",
        "Advanced Machine Learning / AI",
        "Cyber Security",
        "Big Data Analytics",
        "Final Year Project"
      ],

      skills: [
        { name: "System Design", level: "expert" },
        { name: "Advanced DSA", level: "expert" },
        { name: "Team Collaboration", level: "expert" },
        { name: "Problem Solving for Interviews", level: "expert" }
      ],

      projects: [
        { name: "Industry-Level Final Year Project", type: "academic" },
        { name: "Open Source Contribution", type: "professional" },
        { name: "Startup/Product Prototype", type: "personal" }
      ],

      careerOutcomes: [
        "Software Engineer",
        "Data Scientist",
        "ML Engineer",
        "DevOps Engineer",
        "Higher Studies (MTech/MS/MBA)"
      ]
    }
  }
},
ece: {
  name: "Electronics and Communication Engineering",
  description: "A complete year-wise roadmap covering core electronics, communication systems, programming, tools, projects, and career paths for ECE students.",
  years: {
    1: {
      title: "First Year (Foundation)",
      subtitle: "Engineering Basics & Core Sciences",
      focus: "Strong fundamentals in mathematics, physics, and basic electronics",

      subjects: [
        "Engineering Mathematics – I & II",
        "Engineering Physics",
        "Engineering Chemistry",
        "Basic Electrical Engineering",
        "Engineering Graphics",
        "Programming Fundamentals (C/Python)",
        "Environmental Science"
      ],

      skills: [
        { name: "Basic Programming (C/Python)", level: "beginner" },
        { name: "Electrical & Electronics Basics", level: "beginner" },
        { name: "Problem Solving", level: "beginner" },
        { name: "Mathematical Analysis", level: "beginner" }
      ],

      tools: [
        "Multimeter",
        "Breadboard",
        "VS Code",
        "MATLAB (Basics)"
      ],

      projects: [
        { name: "LED Blinking Circuit", type: "academic" },
        { name: "Basic Calculator using C", type: "academic" },
        { name: "Voltage Level Indicator", type: "personal" }
      ],

      internships: [
        "Electronics Workshop Training",
        "Basic Embedded Systems Training"
      ],

      certifications: [
        "Basic Electronics",
        "C Programming for Engineers"
      ],

      careerAwareness: [
        "Electronics Engineer",
        "Service Engineer",
        "Embedded Systems Trainee"
      ]
    },

    2: {
      title: "Second Year (Core Electronics)",
      subtitle: "Signals, Circuits & Core Hardware",
      focus: "Understanding electronic devices, signals, and circuit behavior",

      subjects: [
        "Electronic Devices & Circuits",
        "Network Analysis",
        "Signals & Systems",
        "Digital Electronics",
        "Probability & Random Processes",
        "Data Structures (Basic)"
      ],

      skills: [
        { name: "Analog Circuit Analysis", level: "intermediate" },
        { name: "Digital Logic Design", level: "intermediate" },
        { name: "Signal Analysis", level: "intermediate" },
        { name: "MATLAB Simulation", level: "intermediate" }
      ],

      tools: [
        "MATLAB",
        "Proteus",
        "Multisim",
        "LTspice"
      ],

      projects: [
        { name: "Digital Clock using ICs", type: "academic" },
        { name: "Audio Amplifier Circuit", type: "academic" },
        { name: "Traffic Light Controller", type: "personal" }
      ],

      internships: [
        "Core Electronics Internship",
        "PCB Design Internship"
      ],

      certifications: [
        "Digital Electronics",
        "MATLAB for Signal Processing"
      ],

      careerPaths: [
        "Electronics Design Engineer (Junior)",
        "Test & Validation Engineer",
        "Hardware Support Engineer"
      ]
    },

    3: {
      title: "Third Year (Communication & Embedded Systems)",
      subtitle: "Advanced Electronics & Industry Skills",
      focus: "Communication systems, embedded platforms, and real-world applications",

      subjects: [
        "Analog Communication",
        "Digital Communication",
        "Microprocessors & Microcontrollers",
        "Control Systems",
        "VLSI Design",
        "Embedded Systems"
      ],

      skills: [
        { name: "Embedded C Programming", level: "advanced" },
        { name: "Communication System Analysis", level: "advanced" },
        { name: "Microcontroller Interfacing", level: "advanced" },
        { name: "VLSI Basics", level: "advanced" }
      ],

      tools: [
        "Arduino / Raspberry Pi",
        "Keil µVision",
        "Xilinx / Vivado",
        "ModelSim"
      ],

      projects: [
        { name: "Smart Home Automation System", type: "personal" },
        { name: "Wireless Communication System", type: "academic" },
        { name: "IoT-Based Monitoring System", type: "collaborative" }
      ],

      internships: [
        "Embedded Systems Internship",
        "IoT Internship",
        "Telecom Internship"
      ],

      certifications: [
        "Embedded Systems",
        "IoT using Arduino",
        "VLSI Design Fundamentals"
      ],

      careerPaths: [
        "Embedded Systems Engineer",
        "Communication Engineer",
        "IoT Engineer"
      ]
    },

    4: {
      title: "Fourth Year (Industry & Research Readiness)",
      subtitle: "Advanced Specialization & Career Preparation",
      focus: "Industry-level projects, research, and placements",

      subjects: [
        "Wireless & Mobile Communication",
        "Digital Signal Processing",
        "RF & Microwave Engineering",
        "Optical Communication",
        "Final Year Project"
      ],

      skills: [
        { name: "DSP Algorithms", level: "expert" },
        { name: "RF System Design", level: "expert" },
        { name: "Research & Technical Documentation", level: "expert" },
        { name: "Team-Based Project Development", level: "expert" }
      ],

      projects: [
        { name: "5G Communication Simulation", type: "academic" },
        { name: "Advanced IoT System", type: "professional" },
        { name: "VLSI-Based System Design", type: "academic" }
      ],

      careerOutcomes: [
        "VLSI Design Engineer",
        "RF Engineer",
        "Embedded Systems Engineer",
        "Telecom Engineer",
        "Higher Studies (MTech/MS/PhD)"
      ]
    }
  }
},
mech: {
  name: "Mechanical Engineering",
  description: "A complete year-wise roadmap covering core mechanical subjects, design, manufacturing, tools, projects, internships, and career paths for Mechanical Engineering students.",
  years: {
    1: {
      title: "First Year (Foundation)",
      subtitle: "Engineering Basics & Core Sciences",
      focus: "Strong foundation in mathematics, physics, and basic mechanical concepts",

      subjects: [
        "Engineering Mathematics – I & II",
        "Engineering Physics",
        "Engineering Chemistry",
        "Engineering Mechanics",
        "Basic Electrical Engineering",
        "Engineering Graphics",
        "Environmental Science"
      ],

      skills: [
        { name: "Engineering Drawing", level: "beginner" },
        { name: "Basic Mechanics", level: "beginner" },
        { name: "Problem Solving", level: "beginner" },
        { name: "Workshop Practices", level: "beginner" }
      ],

      tools: [
        "AutoCAD (Basics)",
        "Vernier Caliper",
        "Micrometer",
        "MS Excel"
      ],

      projects: [
        { name: "Simple Mechanical Model", type: "academic" },
        { name: "Hydraulic Jack Model", type: "academic" },
        { name: "Windmill Mini Project", type: "personal" }
      ],

      internships: [
        "Workshop Training",
        "Industrial Orientation Program"
      ],

      certifications: [
        "Engineering Drawing",
        "Basic Mechanical Engineering"
      ],

      careerAwareness: [
        "Mechanical Engineer",
        "Maintenance Engineer",
        "Production Trainee"
      ]
    },

    2: {
      title: "Second Year (Core Mechanical Engineering)",
      subtitle: "Mechanics, Materials & Manufacturing",
      focus: "Understanding machines, materials, and manufacturing processes",

      subjects: [
        "Strength of Materials",
        "Thermodynamics",
        "Manufacturing Processes",
        "Kinematics of Machines",
        "Fluid Mechanics",
        "Material Science & Metallurgy"
      ],

      skills: [
        { name: "Stress & Strain Analysis", level: "intermediate" },
        { name: "Thermodynamic Calculations", level: "intermediate" },
        { name: "Manufacturing Knowledge", level: "intermediate" },
        { name: "Mechanical Problem Solving", level: "intermediate" }
      ],

      tools: [
        "SolidWorks",
        "ANSYS (Basics)",
        "AutoCAD (Advanced)",
        "MATLAB (Basics)"
      ],

      projects: [
        { name: "Heat Exchanger Model", type: "academic" },
        { name: "Gear Train Mechanism", type: "academic" },
        { name: "Pneumatic System Design", type: "personal" }
      ],

      internships: [
        "Manufacturing Industry Internship",
        "Thermal Systems Internship"
      ],

      certifications: [
        "SolidWorks Certification",
        "Thermodynamics"
      ],

      careerPaths: [
        "Design Engineer (Junior)",
        "Production Engineer",
        "Quality Control Engineer"
      ]
    },

    3: {
      title: "Third Year (Design, Thermal & Automation)",
      subtitle: "Advanced Mechanical Systems & Industry Tools",
      focus: "Design analysis, thermal systems, and automation",

      subjects: [
        "Design of Machine Elements",
        "Heat Transfer",
        "Dynamics of Machines",
        "Fluid Machinery",
        "CAD/CAM",
        "Mechatronics"
      ],

      skills: [
        { name: "Machine Design", level: "advanced" },
        { name: "Thermal System Analysis", level: "advanced" },
        { name: "Automation & Control Basics", level: "advanced" },
        { name: "Finite Element Analysis", level: "advanced" }
      ],

      tools: [
        "ANSYS",
        "CATIA",
        "Creo",
        "PLC Programming (Basics)"
      ],

      projects: [
        { name: "Automated Conveyor System", type: "collaborative" },
        { name: "HVAC System Design", type: "academic" },
        { name: "Robotic Arm Prototype", type: "personal" }
      ],

      internships: [
        "Design Engineering Internship",
        "Automation Internship",
        "Automobile Industry Internship"
      ],

      certifications: [
        "ANSYS Structural Analysis",
        "CAD/CAM Professional"
      ],

      careerPaths: [
        "Mechanical Design Engineer",
        "Thermal Engineer",
        "Automation Engineer"
      ]
    },

    4: {
      title: "Fourth Year (Industry & Professional Readiness)",
      subtitle: "Advanced Applications & Career Preparation",
      focus: "Industry exposure, final projects, and placements",

      subjects: [
        "Finite Element Methods",
        "Advanced Manufacturing Systems",
        "Industrial Engineering & Management",
        "Renewable Energy Systems",
        "Final Year Project"
      ],

      skills: [
        { name: "System-Level Design", level: "expert" },
        { name: "Project Management", level: "expert" },
        { name: "Research & Documentation", level: "expert" },
        { name: "Industry Problem Solving", level: "expert" }
      ],

      projects: [
        { name: "Industry-Oriented Final Year Project", type: "academic" },
        { name: "Electric Vehicle Component Design", type: "professional" },
        { name: "Energy Optimization System", type: "personal" }
      ],

      careerOutcomes: [
        "Mechanical Design Engineer",
        "Automobile Engineer",
        "Energy Engineer",
        "Manufacturing Engineer",
        "Higher Studies (MTech/MS/MBA)"
      ]
    }
  }
},
civil: {
  name: "Civil Engineering",
  description: "A complete year-wise roadmap covering construction, structural design, geotechnical, transportation, environmental engineering, tools, projects, internships, and career paths for Civil Engineering students.",
  years: {
    1: {
      title: "First Year (Foundation)",
      subtitle: "Engineering Basics & Construction Awareness",
      focus: "Strong fundamentals in mathematics, mechanics, and basic civil concepts",

      subjects: [
        "Engineering Mathematics – I & II",
        "Engineering Physics",
        "Engineering Chemistry",
        "Engineering Mechanics",
        "Engineering Graphics",
        "Basic Electrical & Mechanical Engineering",
        "Environmental Science"
      ],

      skills: [
        { name: "Engineering Drawing", level: "beginner" },
        { name: "Basic Construction Knowledge", level: "beginner" },
        { name: "Surveying Basics", level: "beginner" },
        { name: "Problem Solving", level: "beginner" }
      ],

      tools: [
        "AutoCAD (Basics)",
        "Measuring Tape",
        "Dumpy Level",
        "MS Excel"
      ],

      projects: [
        { name: "Simple Building Plan Drawing", type: "academic" },
        { name: "Model of Residential Building", type: "academic" },
        { name: "Rainwater Harvesting Model", type: "personal" }
      ],

      internships: [
        "Site Orientation Training",
        "Basic Survey Camp"
      ],

      certifications: [
        "AutoCAD for Civil Engineering",
        "Basic Construction Practices"
      ],

      careerAwareness: [
        "Site Engineer",
        "Junior Civil Engineer",
        "Construction Supervisor"
      ]
    },

    2: {
      title: "Second Year (Core Civil Engineering)",
      subtitle: "Materials, Structures & Soil",
      focus: "Understanding materials, structural behavior, and soil mechanics",

      subjects: [
        "Strength of Materials",
        "Building Materials & Construction",
        "Structural Analysis – I",
        "Geotechnical Engineering – I",
        "Surveying",
        "Fluid Mechanics"
      ],

      skills: [
        { name: "Structural Analysis Basics", level: "intermediate" },
        { name: "Soil Testing & Analysis", level: "intermediate" },
        { name: "Quantity Estimation", level: "intermediate" },
        { name: "Construction Methods", level: "intermediate" }
      ],

      tools: [
        "AutoCAD",
        "STAAD (Basics)",
        "Excel for Estimation",
        "Total Station (Basics)"
      ],

      projects: [
        { name: "Residential Building Estimation", type: "academic" },
        { name: "Soil Classification Study", type: "academic" },
        { name: "Small Bridge Model", type: "personal" }
      ],

      internships: [
        "Construction Site Internship",
        "Surveying Internship"
      ],

      certifications: [
        "STAAD Basics",
        "Quantity Surveying"
      ],

      careerPaths: [
        "Site Engineer",
        "Planning Engineer (Junior)",
        "Quality Control Engineer"
      ]
    },

    3: {
      title: "Third Year (Structural, Transportation & Environmental)",
      subtitle: "Design, Analysis & Infrastructure Systems",
      focus: "Advanced structural design and infrastructure engineering",

      subjects: [
        "Reinforced Cement Concrete (RCC)",
        "Steel Structure Design",
        "Geotechnical Engineering – II",
        "Transportation Engineering",
        "Environmental Engineering – I & II",
        "Hydrology & Irrigation Engineering"
      ],

      skills: [
        { name: "Structural Design (RCC & Steel)", level: "advanced" },
        { name: "Foundation Design", level: "advanced" },
        { name: "Traffic & Pavement Analysis", level: "advanced" },
        { name: "Water & Wastewater Treatment Design", level: "advanced" }
      ],

      tools: [
        "ETABS",
        "SAFE",
        "STAAD Pro",
        "HEC-RAS"
      ],

      projects: [
        { name: "RCC Building Design", type: "academic" },
        { name: "Highway Pavement Design", type: "academic" },
        { name: "Water Treatment Plant Design", type: "collaborative" }
      ],

      internships: [
        "Structural Design Internship",
        "Government Department Internship (PWD/Irrigation)"
      ],

      certifications: [
        "ETABS Professional",
        "Structural Design Basics"
      ],

      careerPaths: [
        "Structural Engineer (Junior)",
        "Transportation Engineer",
        "Environmental Engineer"
      ]
    },

    4: {
      title: "Fourth Year (Professional Practice & Career Readiness)",
      subtitle: "Industry Exposure, Management & Final Project",
      focus: "Real-world application, project management, and placements",

      subjects: [
        "Construction Planning & Management",
        "Advanced Foundation Engineering",
        "Remote Sensing & GIS",
        "Earthquake Engineering",
        "Final Year Project"
      ],

      skills: [
        { name: "Project Planning & Scheduling", level: "expert" },
        { name: "Structural Safety Analysis", level: "expert" },
        { name: "Research & Technical Documentation", level: "expert" },
        { name: "Site & Team Management", level: "expert" }
      ],

      projects: [
        { name: "Industry-Based Final Year Project", type: "academic" },
        { name: "Earthquake-Resistant Building Design", type: "professional" },
        { name: "Smart City Infrastructure Model", type: "personal" }
      ],

      careerOutcomes: [
        "Civil Engineer",
        "Structural Consultant",
        "Project Manager",
        "Government Jobs (ESE, GATE, PSC)",
        "Higher Studies (MTech/MS/MBA)"
      ]
    }
  }
},
eee: {
  name: "Electrical and Electronics Engineering",
  description: "A complete year-wise roadmap covering electrical systems, power engineering, machines, control systems, tools, projects, internships, and career paths for EEE students.",
  years: {
    1: {
      title: "First Year (Foundation)",
      subtitle: "Engineering Basics & Electrical Awareness",
      focus: "Strong fundamentals in mathematics, physics, and basic electrical concepts",

      subjects: [
        "Engineering Mathematics – I & II",
        "Engineering Physics",
        "Engineering Chemistry",
        "Basic Electrical Engineering",
        "Engineering Mechanics",
        "Engineering Graphics",
        "Environmental Science"
      ],

      skills: [
        { name: "Electrical Circuit Basics", level: "beginner" },
        { name: "Problem Solving", level: "beginner" },
        { name: "Engineering Drawing", level: "beginner" },
        { name: "Basic Safety Practices", level: "beginner" }
      ],

      tools: [
        "Multimeter",
        "AutoCAD Electrical (Basics)",
        "MS Excel",
        "MATLAB (Intro)"
      ],

      projects: [
        { name: "Series & Parallel Circuit Analysis", type: "academic" },
        { name: "Automatic Street Light", type: "academic" },
        { name: "Battery Level Indicator", type: "personal" }
      ],

      internships: [
        "Electrical Workshop Training",
        "Substation Visit Program"
      ],

      certifications: [
        "Basic Electrical Engineering",
        "Electrical Safety Training"
      ],

      careerAwareness: [
        "Electrical Engineer",
        "Maintenance Engineer",
        "Power Technician"
      ]
    },

    2: {
      title: "Second Year (Core Electrical Engineering)",
      subtitle: "Circuits, Machines & Power Fundamentals",
      focus: "Understanding machines, circuits, and power systems",

      subjects: [
        "Network Theory",
        "Electrical Machines – I",
        "Electromagnetic Fields",
        "Analog Electronics",
        "Measurements & Instrumentation",
        "Digital Electronics"
      ],

      skills: [
        { name: "Circuit Analysis", level: "intermediate" },
        { name: "Electrical Machines Knowledge", level: "intermediate" },
        { name: "Measurement Techniques", level: "intermediate" },
        { name: "Electromagnetic Analysis", level: "intermediate" }
      ],

      tools: [
        "MATLAB / Simulink",
        "PSIM",
        "Multisim",
        "LabVIEW (Basics)"
      ],

      projects: [
        { name: "Speed Control of DC Motor", type: "academic" },
        { name: "Energy Meter Using Microcontroller", type: "academic" },
        { name: "Transformer Testing Project", type: "personal" }
      ],

      internships: [
        "Electrical Machines Internship",
        "Power Utility Internship"
      ],

      certifications: [
        "Electrical Machines",
        "MATLAB for Electrical Engineering"
      ],

      careerPaths: [
        "Electrical Design Engineer (Junior)",
        "Testing Engineer",
        "Maintenance Engineer"
      ]
    },

    3: {
      title: "Third Year (Power, Control & Electronics)",
      subtitle: "Advanced Electrical Systems & Automation",
      focus: "Power systems, control engineering, and power electronics",

      subjects: [
        "Power Systems – I & II",
        "Electrical Machines – II",
        "Power Electronics",
        "Control Systems",
        "Microprocessors & Microcontrollers",
        "Renewable Energy Systems"
      ],

      skills: [
        { name: "Power System Analysis", level: "advanced" },
        { name: "Power Electronics Design", level: "advanced" },
        { name: "Control System Modeling", level: "advanced" },
        { name: "Embedded Systems Basics", level: "advanced" }
      ],

      tools: [
        "ETAP",
        "PSCAD",
        "MATLAB / Simulink",
        "Arduino"
      ],

      projects: [
        { name: "Solar Power Generation System", type: "academic" },
        { name: "Automatic Power Factor Correction", type: "academic" },
        { name: "Smart Energy Meter", type: "collaborative" }
      ],

      internships: [
        "Power Systems Internship",
        "Renewable Energy Internship",
        "Automation Internship"
      ],

      certifications: [
        "Power Systems Engineering",
        "Solar PV Design"
      ],

      careerPaths: [
        "Power Engineer",
        "Control Systems Engineer",
        "Renewable Energy Engineer"
      ]
    },

    4: {
      title: "Fourth Year (Industry & Career Readiness)",
      subtitle: "Advanced Applications & Professional Practice",
      focus: "Industry projects, management, and placements",

      subjects: [
        "High Voltage Engineering",
        "Smart Grid Technology",
        "Electric Vehicles & Drives",
        "Power Quality & FACTS",
        "Final Year Project"
      ],

      skills: [
        { name: "Smart Grid Analysis", level: "expert" },
        { name: "EV Systems Design", level: "expert" },
        { name: "Power System Protection", level: "expert" },
        { name: "Project & Team Management", level: "expert" }
      ],

      projects: [
        { name: "Smart Grid Monitoring System", type: "academic" },
        { name: "Electric Vehicle Drive System", type: "professional" },
        { name: "High Voltage Testing Project", type: "academic" }
      ],

      careerOutcomes: [
        "Electrical Engineer",
        "Power Systems Engineer",
        "EV Engineer",
        "Automation Engineer",
        "Government Jobs (GATE, PSU, ESE)",
        "Higher Studies (MTech/MS/MBA)"
      ]
    }
  }
},
it: {
  name: "Information Technology",
  description: "A complete year-wise roadmap focusing on software development, databases, networking, cloud, cybersecurity, and industry-ready IT skills.",
  years: {
    1: {
      title: "First Year (Foundation)",
      subtitle: "Programming Basics & IT Fundamentals",
      focus: "Building logical thinking, programming foundations, and computer awareness",

      subjects: [
        "Engineering Mathematics – I & II",
        "Engineering Physics",
        "Programming Fundamentals (C/Python)",
        "Basic Electrical & Electronics",
        "Engineering Graphics",
        "Introduction to IT Systems",
        "Environmental Science"
      ],

      skills: [
        { name: "C / Python Programming", level: "beginner" },
        { name: "Logical Thinking", level: "beginner" },
        { name: "Basic Computer Networks", level: "beginner" },
        { name: "Problem Solving", level: "beginner" }
      ],

      tools: [
        "VS Code",
        "Linux Basics",
        "MS Excel & PowerPoint",
        "Git (Intro)"
      ],

      projects: [
        { name: "Simple Calculator Program", type: "academic" },
        { name: "Student Information System", type: "academic" },
        { name: "Personal Portfolio Website", type: "personal" }
      ],

      internships: [
        "Basic Programming Internship",
        "IT Support Training"
      ],

      certifications: [
        "Python for Beginners",
        "Fundamentals of IT"
      ],

      careerAwareness: [
        "IT Support Engineer",
        "Junior Software Developer",
        "System Administrator (Trainee)"
      ]
    },

    2: {
      title: "Second Year (Core IT Skills)",
      subtitle: "Programming, Databases & Networking",
      focus: "Strengthening coding skills and understanding IT infrastructure",

      subjects: [
        "Data Structures",
        "Object-Oriented Programming (Java/Python)",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
        "Discrete Mathematics"
      ],

      skills: [
        { name: "DSA", level: "intermediate" },
        { name: "Java / Python", level: "intermediate" },
        { name: "SQL & Database Design", level: "intermediate" },
        { name: "Networking Fundamentals", level: "intermediate" }
      ],

      tools: [
        "MySQL / PostgreSQL",
        "Git & GitHub",
        "Linux Commands",
        "Wireshark (Basics)"
      ],

      projects: [
        { name: "Library Management System", type: "academic" },
        { name: "Online Examination System", type: "academic" },
        { name: "Network Monitoring Tool (Basic)", type: "personal" }
      ],

      internships: [
        "Web Development Internship",
        "Database Management Internship"
      ],

      certifications: [
        "Data Structures & Algorithms",
        "SQL & Database Fundamentals"
      ],

      careerPaths: [
        "Junior Software Engineer",
        "Database Administrator (Junior)",
        "Network Support Engineer"
      ]
    },

    3: {
      title: "Third Year (Advanced IT & Specialization)",
      subtitle: "Web, Cloud, Security & Data",
      focus: "Industry tools, real-world applications, and specialization tracks",

      subjects: [
        "Web Technologies",
        "Software Engineering",
        "Cloud Computing",
        "Cyber Security",
        "Data Warehousing & Mining",
        "Artificial Intelligence Basics"
      ],

      skills: [
        { name: "Full-Stack Development", level: "advanced" },
        { name: "Cloud Computing (AWS/Azure)", level: "advanced" },
        { name: "Cyber Security Fundamentals", level: "advanced" },
        { name: "Data Analysis Basics", level: "advanced" }
      ],

      tools: [
        "React / Angular",
        "Node.js / Django",
        "Docker (Basics)",
        "AWS / Azure (Fundamentals)"
      ],

      projects: [
        { name: "Cloud-Based Web Application", type: "personal" },
        { name: "Cyber Security Monitoring Tool", type: "academic" },
        { name: "Data Analytics Dashboard", type: "collaborative" }
      ],

      internships: [
        "Cloud Computing Internship",
        "Cyber Security Internship",
        "Software Development Internship"
      ],

      certifications: [
        "Full Stack Web Development",
        "Cloud Practitioner Certification",
        "Cyber Security Fundamentals"
      ],

      careerPaths: [
        "Software Engineer",
        "Cloud Engineer (Junior)",
        "Cyber Security Analyst"
      ]
    },

    4: {
      title: "Fourth Year (Professional Readiness)",
      subtitle: "Industry Projects & Career Preparation",
      focus: "Placements, research, and enterprise-level IT systems",

      subjects: [
        "Big Data Technologies",
        "DevOps",
        "Mobile Application Development",
        "Advanced Cyber Security",
        "Final Year Project"
      ],

      skills: [
        { name: "System Design", level: "expert" },
        { name: "DevOps & CI/CD", level: "expert" },
        { name: "Enterprise IT Solutions", level: "expert" },
        { name: "Interview & Placement Readiness", level: "expert" }
      ],

      projects: [
        { name: "Enterprise IT Management System", type: "academic" },
        { name: "DevOps Automation Pipeline", type: "professional" },
        { name: "Mobile App with Cloud Backend", type: "personal" }
      ],

      careerOutcomes: [
        "IT Engineer",
        "DevOps Engineer",
        "Cloud Architect (Junior)",
        "Cyber Security Engineer",
        "Higher Studies (MTech/MS/MBA)"
      ]
    }
  }
},
aiml: {
  name: "Artificial Intelligence & Machine Learning",
  description: "A complete year-wise roadmap focusing on mathematics, programming, data science, machine learning, deep learning, and AI-driven real-world applications.",
  years: {
    1: {
      title: "First Year (Foundation)",
      subtitle: "Mathematics, Programming & AI Awareness",
      focus: "Strong base in mathematics, logical thinking, and basic programming",

      subjects: [
        "Engineering Mathematics – I & II",
        "Engineering Physics",
        "Programming Fundamentals (Python/C)",
        "Basic Electrical & Electronics",
        "Engineering Graphics",
        "Introduction to AI",
        "Environmental Science"
      ],

      skills: [
        { name: "Python Programming", level: "beginner" },
        { name: "Logical Thinking", level: "beginner" },
        { name: "Mathematical Foundations", level: "beginner" },
        { name: "Problem Solving", level: "beginner" }
      ],

      tools: [
        "Python",
        "VS Code / PyCharm",
        "Jupyter Notebook",
        "NumPy (Basics)"
      ],

      projects: [
        { name: "Basic Python Automation Script", type: "academic" },
        { name: "Simple Chatbot (Rule-Based)", type: "academic" },
        { name: "Student Marks Analyzer", type: "personal" }
      ],

      internships: [
        "Python Programming Internship",
        "AI Awareness Bootcamp"
      ],

      certifications: [
        "Python for Data Science",
        "Introduction to Artificial Intelligence"
      ],

      careerAwareness: [
        "AI Engineer (Trainee)",
        "Data Analyst (Entry-Level)",
        "Software Engineer"
      ]
    },

    2: {
      title: "Second Year (Core AIML)",
      subtitle: "Data, Algorithms & Machine Learning",
      focus: "Building strong ML foundations and data-handling skills",

      subjects: [
        "Data Structures & Algorithms",
        "Probability & Statistics",
        "Linear Algebra",
        "Database Management Systems",
        "Machine Learning",
        "Object-Oriented Programming"
      ],

      skills: [
        { name: "Data Handling & Preprocessing", level: "intermediate" },
        { name: "Machine Learning Algorithms", level: "intermediate" },
        { name: "Statistical Analysis", level: "intermediate" },
        { name: "Python Libraries (Pandas, NumPy)", level: "intermediate" }
      ],

      tools: [
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Scikit-learn",
        "MySQL"
      ],

      projects: [
        { name: "House Price Prediction", type: "academic" },
        { name: "Spam Email Classifier", type: "academic" },
        { name: "Student Performance Prediction", type: "personal" }
      ],

      internships: [
        "Data Science Internship",
        "Machine Learning Internship"
      ],

      certifications: [
        "Machine Learning with Python",
        "Statistics for Data Science"
      ],

      careerPaths: [
        "Data Analyst",
        "Machine Learning Engineer (Junior)",
        "AI Developer"
      ]
    },

    3: {
      title: "Third Year (Advanced AI & Deep Learning)",
      subtitle: "Neural Networks, NLP & Computer Vision",
      focus: "Advanced AI models and real-world intelligent systems",

      subjects: [
        "Deep Learning",
        "Natural Language Processing",
        "Computer Vision",
        "Big Data Analytics",
        "Cloud Computing",
        "AI Ethics & Governance"
      ],

      skills: [
        { name: "Neural Networks & CNNs", level: "advanced" },
        { name: "NLP Techniques", level: "advanced" },
        { name: "Computer Vision", level: "advanced" },
        { name: "Model Deployment", level: "advanced" }
      ],

      tools: [
        "TensorFlow",
        "PyTorch",
        "OpenCV",
        "NLTK / spaCy",
        "AWS / Azure (AI Services)"
      ],

      projects: [
        { name: "Face Recognition System", type: "academic" },
        { name: "Sentiment Analysis Tool", type: "personal" },
        { name: "Recommendation System", type: "collaborative" }
      ],

      internships: [
        "AI Research Internship",
        "Deep Learning Internship",
        "AI Startup Internship"
      ],

      certifications: [
        "Deep Learning Specialization",
        "NLP with Python"
      ],

      careerPaths: [
        "AI Engineer",
        "Machine Learning Engineer",
        "Data Scientist"
      ]
    },

    4: {
      title: "Fourth Year (Industry & Research Readiness)",
      subtitle: "Advanced AI Systems & Career Preparation",
      focus: "Scalable AI solutions, research, and placements",

      subjects: [
        "Reinforcement Learning",
        "Advanced Computer Vision",
        "AI in Healthcare / Finance / Robotics",
        "MLOps",
        "Final Year Project"
      ],

      skills: [
        { name: "Model Optimization & Scaling", level: "expert" },
        { name: "MLOps & Deployment", level: "expert" },
        { name: "Research & Technical Writing", level: "expert" },
        { name: "AI System Design", level: "expert" }
      ],

      projects: [
        { name: "Industry-Level AI Final Year Project", type: "academic" },
        { name: "Real-Time AI Application", type: "professional" },
        { name: "AI-Based Decision Support System", type: "personal" }
      ],

      careerOutcomes: [
        "AI Engineer",
        "Machine Learning Engineer",
        "Data Scientist",
        "Research Engineer",
        "Higher Studies (MTech/MS/PhD)"
      ]
    }
  }
},
aids: {
  name: "Artificial Intelligence & Data Science",
  description: "A complete year-wise roadmap focusing on data engineering, analytics, machine learning, artificial intelligence, and data-driven decision-making for industry applications.",
  years: {
    1: {
      title: "First Year (Foundation)",
      subtitle: "Mathematics, Programming & Data Awareness",
      focus: "Building strong foundations in mathematics, statistics, and programming",

      subjects: [
        "Engineering Mathematics – I & II",
        "Engineering Physics",
        "Programming Fundamentals (Python/C)",
        "Basic Electrical & Electronics",
        "Engineering Graphics",
        "Introduction to Data Science",
        "Environmental Science"
      ],

      skills: [
        { name: "Python Programming", level: "beginner" },
        { name: "Mathematics & Statistics Basics", level: "beginner" },
        { name: "Logical Reasoning", level: "beginner" },
        { name: "Problem Solving", level: "beginner" }
      ],

      tools: [
        "Python",
        "VS Code / PyCharm",
        "Jupyter Notebook",
        "Excel (Data Basics)"
      ],

      projects: [
        { name: "Student Data Analysis using Python", type: "academic" },
        { name: "Basic Data Visualization Project", type: "academic" },
        { name: "Personal Expense Tracker", type: "personal" }
      ],

      internships: [
        "Python Programming Internship",
        "Data Basics Bootcamp"
      ],

      certifications: [
        "Python for Data Science",
        "Introduction to Data Analytics"
      ],

      careerAwareness: [
        "Data Analyst (Trainee)",
        "Business Analyst (Entry-Level)",
        "Software Engineer"
      ]
    },

    2: {
      title: "Second Year (Core Data Science)",
      subtitle: "Statistics, Databases & Machine Learning",
      focus: "Understanding data pipelines, analysis, and machine learning basics",

      subjects: [
        "Data Structures & Algorithms",
        "Probability & Statistics",
        "Linear Algebra",
        "Database Management Systems",
        "Machine Learning",
        "Data Visualization Techniques"
      ],

      skills: [
        { name: "Data Cleaning & Preprocessing", level: "intermediate" },
        { name: "Statistical Modeling", level: "intermediate" },
        { name: "Machine Learning Algorithms", level: "intermediate" },
        { name: "SQL & Database Design", level: "intermediate" }
      ],

      tools: [
        "Pandas",
        "NumPy",
        "Matplotlib / Seaborn",
        "Scikit-learn",
        "MySQL / PostgreSQL"
      ],

      projects: [
        { name: "Customer Churn Prediction", type: "academic" },
        { name: "Sales Data Analysis Dashboard", type: "academic" },
        { name: "Movie Recommendation System", type: "personal" }
      ],

      internships: [
        "Data Analyst Internship",
        "Machine Learning Internship"
      ],

      certifications: [
        "Statistics for Data Science",
        "Machine Learning with Python"
      ],

      careerPaths: [
        "Data Analyst",
        "Business Intelligence Analyst",
        "Machine Learning Engineer (Junior)"
      ]
    },

    3: {
      title: "Third Year (Advanced Data Science & AI)",
      subtitle: "Big Data, AI Models & Real-World Systems",
      focus: "Scalable data systems and advanced AI techniques",

      subjects: [
        "Big Data Analytics",
        "Deep Learning",
        "Natural Language Processing",
        "Cloud Computing",
        "Data Warehousing",
        "AI Ethics & Governance"
      ],

      skills: [
        { name: "Big Data Processing", level: "advanced" },
        { name: "Deep Learning Models", level: "advanced" },
        { name: "NLP & Text Analytics", level: "advanced" },
        { name: "Cloud-Based Data Solutions", level: "advanced" }
      ],

      tools: [
        "Apache Hadoop",
        "Apache Spark",
        "TensorFlow / PyTorch",
        "AWS / Azure (Data Services)"
      ],

      projects: [
        { name: "Big Data Analytics Platform", type: "academic" },
        { name: "Sentiment Analysis System", type: "collaborative" },
        { name: "Fraud Detection Model", type: "personal" }
      ],

      internships: [
        "Big Data Internship",
        "AI & Data Science Internship",
        "Research Internship"
      ],

      certifications: [
        "Big Data Analytics",
        "Deep Learning Specialization"
      ],

      careerPaths: [
        "Data Scientist",
        "Big Data Engineer",
        "AI Engineer"
      ]
    },

    4: {
      title: "Fourth Year (Industry & Research Readiness)",
      subtitle: "Advanced Analytics & Career Preparation",
      focus: "Enterprise-scale data systems, research, and placements",

      subjects: [
        "Advanced Machine Learning",
        "MLOps",
        "Data Engineering",
        "Domain-Specific Analytics (Healthcare, Finance, IoT)",
        "Final Year Project"
      ],

      skills: [
        { name: "End-to-End Data Pipelines", level: "expert" },
        { name: "MLOps & Model Deployment", level: "expert" },
        { name: "Data-Driven Decision Making", level: "expert" },
        { name: "Research & Technical Documentation", level: "expert" }
      ],

      projects: [
        { name: "Industry-Oriented Data Science Project", type: "academic" },
        { name: "Real-Time Analytics System", type: "professional" },
        { name: "AI-Based Business Intelligence Tool", type: "personal" }
      ],

      careerOutcomes: [
        "Data Scientist",
        "Data Engineer",
        "Machine Learning Engineer",
        "AI Engineer",
        "Business Analytics Consultant",
        "Higher Studies (MTech/MS/PhD/MBA)"
      ]
    }
  }
}

};
// [PASTE YOUR BRANCHES DATA HERE]

let selectedBranchKey = null;

function init() {
  const branchGrid = document.getElementById('branch-grid');
  for (const key in branches) {
    const card = document.createElement('div');
    card.className = 'branch-card';
    card.innerHTML = `
      <h3>${key.toUpperCase()}</h3>
      <p>${branches[key].name}</p>
    `;
    card.onclick = () => {
      selectedBranchKey = key;
      document.getElementById('display-branch-name').innerText = branches[key].name;
      showScreen('screen-year');
    };
    branchGrid.appendChild(card);
  }
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById(screenId).classList.remove('hidden');
  window.scrollTo(0, 0);
}

function selectYear(yearNum) {
  const y = branches[selectedBranchKey].years[yearNum];
  const container = document.getElementById('roadmap-details');
  
  // This helper function creates a section only if data exists
  const createSection = (title, items, isTag = true) => {
    if (!items || items.length === 0) return '';
    
    let content = '';
    if (isTag) {
      // For Subjects, Skills, Tools, Certifications
      content = `<div>${items.map(item => {
        const val = typeof item === 'object' ? `${item.name} (${item.level})` : item;
        return `<span class="tag">${val}</span>`;
      }).join('')}</div>`;
    } else {
      // For Projects and Career (Lists)
      content = `<ul>${items.map(item => {
        const val = typeof item === 'object' ? `<b>${item.name}</b> [${item.type}]` : item;
        return `<li style="margin-left:20px; margin-bottom:5px;">${val}</li>`;
      }).join('')}</ul>`;
    }

    return `
      <div class="info-block" style="margin-bottom: 25px;">
        <h4 style="color:#1a73e8; margin-bottom:10px; border-left: 4px solid #1a73e8; padding-left:10px;">${title}</h4>
        ${content}
      </div>
    `;
  };

  container.innerHTML = `
    <h2 style="color:#202124; font-size: 2.2rem; margin-bottom:5px;">${y.title}</h2>
    <p style="color:#1a73e8; font-weight:600; font-size: 1.2rem; margin-bottom: 10px;">${y.subtitle}</p>
    <p style="background:#e8f0fe; padding:15px; border-radius:8px; margin-bottom:30px;"><strong>Focus:</strong> ${y.focus}</p>
    
    ${createSection('📚 Core Subjects', y.subjects)}
    ${createSection('💡 Technical Skills', y.skills)}
    ${createSection('🛠 Tools & Software', y.tools)}
    ${createSection('🚀 Projects', y.projects, false)}
    ${createSection('🏢 Internships', y.internships, false)}
    ${createSection('📜 Certifications', y.certifications)}
    ${createSection('💼 Career Path', y.careerPaths || y.careerOutcomes || y.careerAwareness, false)}
  `;

  showScreen('screen-info');
}

init();