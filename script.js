/* =========================================================
   EduNexa AI — Application Logic & Rule-Based Gap Engine
   Beginner-friendly, modular Vanilla JavaScript (no external deps)
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "edunexa_ai_state_v1";

  // -------------------------------------------------------
  // 1. SUBJECTS, FUNDAMENTAL CONCEPTS & QUESTION BANK
  // -------------------------------------------------------
  const SUBJECT_CATALOG = {
    mathematics: {
      id: "mathematics",
      name: "Mathematics",
      icon: "📐",
      description: "Core algebra, proportional reasoning, geometry, and probability foundations.",
      concepts: {
        fractions_ratios: {
          id: "fractions_ratios",
          name: "Fractions, Ratios & Proportions",
          foundationLevel: 1, // 1 = Foundational Core, 2 = Intermediate, 3 = Applied
          foundationLabel: "Level 1 • Foundational Core",
          prereqFor: ["probability_stats", "linear_algebra"],
          revisionTopics: [
            "Equivalent fractions and cross-multiplication",
            "Simplifying ratios and unit rate conversions",
            "Translating percentage and proportion word problems"
          ],
          resources: [
            "Interactive Visual Guide: Fractions as Parts of a Whole (15 min)",
            "Worked Examples: Ratio & Proportion Word Problems (10 min)"
          ],
          drill: {
            prompt: "Quick Practice: If a recipe uses 2 cups of flour for 5 servings, how many cups are needed for 15 servings?",
            options: ["4 cups", "6 cups", "7.5 cups", "10 cups"],
            correctIndex: 1,
            explanation: "15 servings is 3× larger than 5 servings, so multiply 2 cups × 3 = 6 cups."
          }
        },
        linear_algebra: {
          id: "linear_algebra",
          name: "Linear Equations & Algebra",
          foundationLevel: 1,
          foundationLabel: "Level 1 • Foundational Core",
          prereqFor: ["geometry_mensuration"],
          revisionTopics: [
            "Balancing both sides of an equation",
            "Isolating variables in two-step linear equations",
            "Slope-intercept form (y = mx + c)"
          ],
          resources: [
            "Step-by-Step Guide: Solving Linear Equations Visually (12 min)",
            "Practice Sheet: 10 Two-Step Algebra Warmups (15 min)"
          ],
          drill: {
            prompt: "Quick Practice: Solve for x when 3x - 5 = 16.",
            options: ["x = 5", "x = 7", "x = 9", "x = 11"],
            correctIndex: 1,
            explanation: "Add 5 to both sides (3x = 21), then divide by 3 to get x = 7."
          }
        },
        geometry_mensuration: {
          id: "geometry_mensuration",
          name: "Geometry & Mensuration",
          foundationLevel: 2,
          foundationLabel: "Level 2 • Intermediate",
          prereqFor: [],
          revisionTopics: [
            "Angle sum property of triangles and polygons",
            "Perimeter vs. area vs. volume formulas",
            "Pythagorean theorem applications"
          ],
          resources: [
            "Formula Cheat-Sheet: 2D & 3D Shapes Explained (10 min)",
            "Visual Lab: Right Triangles & Area Decomposition (15 min)"
          ],
          drill: {
            prompt: "Quick Practice: What is the area of a triangle with base 10 cm and height 6 cm?",
            options: ["16 cm²", "30 cm²", "60 cm²", "32 cm²"],
            correctIndex: 1,
            explanation: "Area of a triangle = ½ × base × height = ½ × 10 × 6 = 30 cm²."
          }
        },
        probability_stats: {
          id: "probability_stats",
          name: "Probability & Statistics",
          foundationLevel: 3,
          foundationLabel: "Level 3 • Applied",
          prereqFor: [],
          revisionTopics: [
            "Favorable outcomes over total possible outcomes",
            "Mean, median, and mode comparisons",
            "Independent event probability rules"
          ],
          resources: [
            "Beginner Walkthrough: Probability Using Fractions & Ratios (12 min)",
            "Data Mini-Lab: Interpreting Mean vs. Median (10 min)"
          ],
          drill: {
            prompt: "Quick Practice: A fair 6-sided die is rolled once. What is the probability of rolling an even number?",
            options: ["1/6", "1/3", "1/2", "2/3"],
            correctIndex: 2,
            explanation: "There are 3 even numbers (2, 4, 6) out of 6 total outcomes: 3/6 = 1/2."
          }
        }
      },
      questions: [
        {
          id: "m1",
          conceptId: "fractions_ratios",
          prompt: "A class has 12 boys and 18 girls. What is the simplified ratio of boys to total students?",
          options: ["2 : 3", "2 : 5", "3 : 5", "4 : 5"],
          correctIndex: 1
        },
        {
          id: "m2",
          conceptId: "fractions_ratios",
          prompt: "If 3/4 of a water tank holds 45 liters, what is the full capacity of the tank?",
          options: ["55 liters", "60 liters", "65 liters", "75 liters"],
          correctIndex: 1
        },
        {
          id: "m3",
          conceptId: "linear_algebra",
          prompt: "Solve for x: 4x + 7 = 27",
          options: ["x = 4", "x = 5", "x = 6", "x = 8"],
          correctIndex: 1
        },
        {
          id: "m4",
          conceptId: "linear_algebra",
          prompt: "Which point lies on the line y = 2x + 3?",
          options: ["(1, 4)", "(2, 7)", "(3, 8)", "(0, 2)"],
          correctIndex: 1
        },
        {
          id: "m5",
          conceptId: "geometry_mensuration",
          prompt: "Two interior angles of a triangle are 55° and 65°. What is the third angle?",
          options: ["50°", "60°", "70°", "80°"],
          correctIndex: 1
        },
        {
          id: "m6",
          conceptId: "geometry_mensuration",
          prompt: "A rectangle has length 9 m and width 4 m. What is its perimeter?",
          options: ["13 m", "26 m", "36 m", "18 m"],
          correctIndex: 1
        },
        {
          id: "m7",
          conceptId: "probability_stats",
          prompt: "A bag contains 3 red balls and 5 blue balls. What is the probability of picking a red ball?",
          options: ["3/5", "5/8", "3/8", "1/3"],
          correctIndex: 2
        },
        {
          id: "m8",
          conceptId: "probability_stats",
          prompt: "Find the mean (average) of the dataset: 10, 14, 16, 20.",
          options: ["14", "15", "16", "17"],
          correctIndex: 1
        }
      ]
    },

    physics: {
      id: "physics",
      name: "Physics",
      icon: "⚛️",
      description: "Kinematics, Newton's laws of motion, energy conservation, and basic circuits.",
      concepts: {
        units_kinematics: {
          id: "units_kinematics",
          name: "Units, Vectors & Kinematics",
          foundationLevel: 1,
          foundationLabel: "Level 1 • Foundational Core",
          prereqFor: ["newtons_laws", "work_energy"],
          revisionTopics: [
            "SI units and scalar vs. vector quantities",
            "Speed, velocity, and acceleration formulas",
            "Reading velocity-time graphs"
          ],
          resources: [
            "Concept Refresher: Scalar vs. Vector Quantities (10 min)",
            "Kinematics Cheat Sheet: Distance, Velocity & Acceleration (15 min)"
          ],
          drill: {
            prompt: "Quick Practice: A car accelerates uniformly from 0 to 20 m/s in 4 seconds. What is its acceleration?",
            options: ["4 m/s²", "5 m/s²", "16 m/s²", "80 m/s²"],
            correctIndex: 1,
            explanation: "Acceleration = (v - u) / t = (20 - 0) / 4 = 5 m/s²."
          }
        },
        newtons_laws: {
          id: "newtons_laws",
          name: "Newton's Laws & Dynamics",
          foundationLevel: 1,
          foundationLabel: "Level 1 • Foundational Core",
          prereqFor: ["work_energy"],
          revisionTopics: [
            "Inertia and Newton's First Law",
            "Applying F = m × a with proper SI units",
            "Action-reaction force pairs"
          ],
          resources: [
            "Interactive Free-Body Diagrams Guide (15 min)",
            "Solved Problems: Using F = ma Correctly (12 min)"
          ],
          drill: {
            prompt: "Quick Practice: What net force is needed to accelerate a 4 kg box at 3 m/s²?",
            options: ["0.75 N", "7 N", "12 N", "1.33 N"],
            correctIndex: 2,
            explanation: "By Newton's Second Law, F = m × a = 4 kg × 3 m/s² = 12 N."
          }
        },
        work_energy: {
          id: "work_energy",
          name: "Work, Energy & Power",
          foundationLevel: 2,
          foundationLabel: "Level 2 • Intermediate",
          prereqFor: [],
          revisionTopics: [
            "Work done = Force × Displacement",
            "Kinetic vs. Potential energy conversions",
            "Power as rate of energy transfer (Watts)"
          ],
          resources: [
            "Visual Simulation Summary: Conservation of Mechanical Energy (12 min)",
            "Practice Set: Work & Power Calculations (10 min)"
          ],
          drill: {
            prompt: "Quick Practice: How much work is done pushing a box with 15 N of force over 4 meters in the direction of force?",
            options: ["19 J", "3.75 J", "60 J", "30 J"],
            correctIndex: 2,
            explanation: "Work = Force × Distance = 15 N × 4 m = 60 Joules."
          }
        },
        electricity_circuits: {
          id: "electricity_circuits",
          name: "Electricity & Circuits",
          foundationLevel: 3,
          foundationLabel: "Level 3 • Applied",
          prereqFor: [],
          revisionTopics: [
            "Ohm's Law (V = I × R)",
            "Series vs. parallel resistor behavior",
            "Units of voltage, current, and resistance"
          ],
          resources: [
            "Beginner Circuit Lab: Voltage, Current & Resistance Analogies (12 min)",
            "Ohm's Law Practice Problems (10 min)"
          ],
          drill: {
            prompt: "Quick Practice: A 12 V battery is connected across a 4 Ω resistor. What is the current?",
            options: ["3 A", "48 A", "0.33 A", "8 A"],
            correctIndex: 0,
            explanation: "Using Ohm's Law, I = V / R = 12 V / 4 Ω = 3 A."
          }
        }
      },
      questions: [
        {
          id: "p1",
          conceptId: "units_kinematics",
          prompt: "Which of the following is a vector quantity (has both magnitude and direction)?",
          options: ["Mass", "Temperature", "Velocity", "Time"],
          correctIndex: 2
        },
        {
          id: "p2",
          conceptId: "units_kinematics",
          prompt: "An object travels 120 meters in 8 seconds at constant speed. What is its speed?",
          options: ["12 m/s", "15 m/s", "18 m/s", "960 m/s"],
          correctIndex: 1
        },
        {
          id: "p3",
          conceptId: "newtons_laws",
          prompt: "Which law explains why passengers lurch forward when a moving bus stops suddenly?",
          options: [
            "Newton's First Law (Inertia)",
            "Newton's Second Law",
            "Law of Universal Gravitation",
            "Ohm's Law"
          ],
          correctIndex: 0
        },
        {
          id: "p4",
          conceptId: "newtons_laws",
          prompt: "A net force of 30 N acts on a 5 kg object. What is its acceleration?",
          options: ["5 m/s²", "6 m/s²", "25 m/s²", "150 m/s²"],
          correctIndex: 1
        },
        {
          id: "p5",
          conceptId: "work_energy",
          prompt: "What is the SI unit of energy and work?",
          options: ["Watt", "Newton", "Joule", "Volt"],
          correctIndex: 2
        },
        {
          id: "p6",
          conceptId: "work_energy",
          prompt: "A 2 kg ball is lifted 5 m high (g = 10 m/s²). What is its gravitational potential energy?",
          options: ["10 J", "25 J", "50 J", "100 J"],
          correctIndex: 3
        },
        {
          id: "p7",
          conceptId: "electricity_circuits",
          prompt: "According to Ohm's Law, if resistance doubles while voltage stays constant, current will:",
          options: ["Double", "Stay the same", "Be cut in half", "Become zero"],
          correctIndex: 2
        },
        {
          id: "p8",
          conceptId: "electricity_circuits",
          prompt: "Two resistors of 3 Ω and 6 Ω are connected in series. What is the total resistance?",
          options: ["2 Ω", "4.5 Ω", "9 Ω", "18 Ω"],
          correctIndex: 2
        }
      ]
    },

    networking: {
      id: "networking",
      name: "Computer Networking",
      icon: "🌐",
      description: "OSI & TCP/IP layers, IP addressing, routing, switching, and web protocols.",
      concepts: {
        osi_tcpip: {
          id: "osi_tcpip",
          name: "OSI & TCP/IP Models",
          foundationLevel: 1,
          foundationLabel: "Level 1 • Foundational Core",
          prereqFor: ["routing_switching", "app_security"],
          revisionTopics: [
            "Roles of the 7 OSI layers (Physical to Application)",
            "TCP vs. UDP reliability and speed trade-offs",
            "Encapsulation across Data Link, Network & Transport layers"
          ],
          resources: [
            "Visual Poster: OSI 7 Layers & Real Protocols Mapped (10 min)",
            "Comparison Guide: When to Use TCP vs. UDP (12 min)"
          ],
          drill: {
            prompt: "Quick Practice: Which OSI layer is responsible for end-to-end reliable delivery using TCP?",
            options: ["Network Layer", "Transport Layer", "Data Link Layer", "Session Layer"],
            correctIndex: 1,
            explanation: "The Transport Layer (Layer 4) handles TCP/UDP segmentation and reliable delivery."
          }
        },
        ip_subnetting: {
          id: "ip_subnetting",
          name: "IP Addressing & Subnetting",
          foundationLevel: 1,
          foundationLabel: "Level 1 • Foundational Core",
          prereqFor: ["routing_switching"],
          revisionTopics: [
            "IPv4 structure (32 bits / 4 octets) & private IP ranges",
            "Subnet masks (/24, /16) and host count calculation",
            "CIDR notation basics"
          ],
          resources: [
            "Step-by-Step Workshop: Binary & /24 Subnetting Made Easy (18 min)",
            "Cheat Sheet: Private vs. Public IPv4 Address Blocks (8 min)"
          ],
          drill: {
            prompt: "Quick Practice: How many usable host IP addresses are in a standard /24 IPv4 subnet?",
            options: ["256", "254", "128", "64"],
            correctIndex: 1,
            explanation: "A /24 subnet has 2^8 = 256 addresses minus network & broadcast = 254 usable hosts."
          }
        },
        routing_switching: {
          id: "routing_switching",
          name: "Routing & Switching",
          foundationLevel: 2,
          foundationLabel: "Level 2 • Intermediate",
          prereqFor: [],
          revisionTopics: [
            "MAC address tables in Layer 2 switches",
            "IP routing tables and default gateways",
            "Difference between LAN switching and WAN routing"
          ],
          resources: [
            "Packet Journey Walkthrough: Switch vs. Router Decisions (14 min)",
            "Mini-Exercise: Tracing a Default Gateway Hop (10 min)"
          ],
          drill: {
            prompt: "Quick Practice: Which device forwards frames within the same local network using MAC addresses?",
            options: ["Hub", "Layer 2 Switch", "Router", "DNS Server"],
            correctIndex: 1,
            explanation: "A Layer 2 Switch inspects MAC addresses to forward Ethernet frames inside a LAN."
          }
        },
        app_security: {
          id: "app_security",
          name: "Application Protocols & Security",
          foundationLevel: 3,
          foundationLabel: "Level 3 • Applied",
          prereqFor: [],
          revisionTopics: [
            "DNS name resolution and HTTP/HTTPS ports",
            "How TLS/HTTPS encrypts data in transit",
            "Role of firewalls in filtering traffic"
          ],
          resources: [
            "Explainer: What Happens When You Type a URL (DNS + HTTPS) (10 min)",
            "Common Ports Flashcards: 80, 443, 53, 22 (8 min)"
          ],
          drill: {
            prompt: "Quick Practice: Which protocol translates human-readable domain names into IP addresses?",
            options: ["DHCP", "DNS", "ARP", "SMTP"],
            correctIndex: 1,
            explanation: "DNS (Domain Name System) resolves domain names like example.com to IP addresses."
          }
        }
      },
      questions: [
        {
          id: "n1",
          conceptId: "osi_tcpip",
          prompt: "Which OSI layer handles logical IP addressing and packet routing between networks?",
          options: ["Data Link (Layer 2)", "Network (Layer 3)", "Transport (Layer 4)", "Presentation (Layer 6)"],
          correctIndex: 1
        },
        {
          id: "n2",
          conceptId: "osi_tcpip",
          prompt: "Which transport protocol is connectionless and prioritizes low latency for live video or gaming?",
          options: ["TCP", "UDP", "FTP", "HTTPS"],
          correctIndex: 1
        },
        {
          id: "n3",
          conceptId: "ip_subnetting",
          prompt: "How many bits are in a standard IPv4 address?",
          options: ["16 bits", "32 bits", "64 bits", "128 bits"],
          correctIndex: 1
        },
        {
          id: "n4",
          conceptId: "ip_subnetting",
          prompt: "Which subnet mask corresponds to CIDR notation /24?",
          options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.128"],
          correctIndex: 2
        },
        {
          id: "n5",
          conceptId: "routing_switching",
          prompt: "When a computer sends data to an IP outside its own subnet, where does it send the packet first?",
          options: ["DNS Server", "Default Gateway (Router)", "Broadcast Address", "DHCP Relay"],
          correctIndex: 1
        },
        {
          id: "n6",
          conceptId: "routing_switching",
          prompt: "Which address type does a Layer 2 Ethernet switch use to make forwarding decisions?",
          options: ["IPv4 Address", "MAC Address", "Port Number", "URL Hostname"],
          correctIndex: 1
        },
        {
          id: "n7",
          conceptId: "app_security",
          prompt: "What is the default TCP port number for encrypted HTTPS web traffic?",
          options: ["22", "53", "80", "443"],
          correctIndex: 3
        },
        {
          id: "n8",
          conceptId: "app_security",
          prompt: "Which protocol automatically assigns IP addresses to devices joining a network?",
          options: ["DHCP", "ICMP", "SSH", "SNMP"],
          correctIndex: 0
        }
      ]
    },

    ai_concepts: {
      id: "ai_concepts",
      name: "AI Concepts and Techniques",
      icon: "🤖",
      description: "Search algorithms, supervised learning, overfitting/evaluation, and neural ethics.",
      concepts: {
        search_problem_solving: {
          id: "search_problem_solving",
          name: "Search & Problem Solving",
          foundationLevel: 1,
          foundationLabel: "Level 1 • Foundational Core",
          prereqFor: ["supervised_learning"],
          revisionTopics: [
            "Uninformed search: BFS vs. DFS",
            "Heuristic search and A* algorithm",
            "State space, goal test, and path cost"
          ],
          resources: [
            "Visual Walkthrough: BFS vs. DFS vs. A* Search (15 min)",
            "Glossary: States, Actions & Heuristics in AI (10 min)"
          ],
          drill: {
            prompt: "Quick Practice: Which uninformed search strategy explores all nodes at the current depth before going deeper?",
            options: ["Depth-First Search (DFS)", "Breadth-First Search (BFS)", "Hill Climbing", "Random Walk"],
            correctIndex: 1,
            explanation: "Breadth-First Search (BFS) explores level by level, guaranteeing the shortest unweighted path."
          }
        },
        supervised_learning: {
          id: "supervised_learning",
          name: "Supervised Learning Basics",
          foundationLevel: 1,
          foundationLabel: "Level 1 • Foundational Core",
          prereqFor: ["model_evaluation"],
          revisionTopics: [
            "Labeled training data vs. unsupervised clustering",
            "Classification (discrete labels) vs. Regression (continuous values)",
            "Features (inputs) and targets (outputs)"
          ],
          resources: [
            "Beginner Guide: Classification vs. Regression with Examples (12 min)",
            "Concept Card: Supervised vs. Unsupervised Learning (8 min)"
          ],
          drill: {
            prompt: "Quick Practice: Predicting a student's exact exam score (0–100) from study hours is an example of:",
            options: ["Classification", "Regression", "Clustering", "Reinforcement Search"],
            correctIndex: 1,
            explanation: "Predicting a continuous numerical value is a Regression task."
          }
        },
        model_evaluation: {
          id: "model_evaluation",
          name: "Model Evaluation & Overfitting",
          foundationLevel: 2,
          foundationLabel: "Level 2 • Intermediate",
          prereqFor: [],
          revisionTopics: [
            "Train / Validation / Test dataset splitting",
            "Detecting overfitting vs. underfitting",
            "Accuracy, Precision, and Recall metrics"
          ],
          resources: [
            "Visual Guide: Why Overfitting Fails on Unseen Data (12 min)",
            "Checklist: Confusion Matrix & Precision/Recall Basics (10 min)"
          ],
          drill: {
            prompt: "Quick Practice: A model gets 99% accuracy on training data but 54% on test data. What is happening?",
            options: ["Underfitting", "Overfitting", "Zero Variance", "Data Leakage Free"],
            correctIndex: 1,
            explanation: "Memorizing training noise and failing to generalize to test data is Overfitting."
          }
        },
        neural_ethics: {
          id: "neural_ethics",
          name: "Neural Networks & Ethics",
          foundationLevel: 3,
          foundationLabel: "Level 3 • Applied",
          prereqFor: [],
          revisionTopics: [
            "Perceptrons, weights, bias, and activation functions",
            "Dataset bias and fairness in educational AI",
            "Why transparency & explainability matter in student tools"
          ],
          resources: [
            "Interactive Intuition: How a Single Neuron Computes Output (10 min)",
            "Case Study: Responsible & Fair AI in Education (12 min)"
          ],
          drill: {
            prompt: "Quick Practice: Why is dataset bias risky in an AI grading or recommendation system?",
            options: [
              "It makes files larger",
              "It can unfairly disadvantage underrepresented student groups",
              "It slows down CSS rendering",
              "It eliminates the need for test sets"
            ],
            correctIndex: 1,
            explanation: "Biased historical data causes models to reproduce or amplify unfair outcomes."
          }
        }
      },
      questions: [
        {
          id: "a1",
          conceptId: "search_problem_solving",
          prompt: "In AI search algorithms, what is a heuristic function h(n)?",
          options: [
            "A random password generator",
            "An estimate of the cost from node n to the goal",
            "A database backup rule",
            "The total number of training epochs"
          ],
          correctIndex: 1
        },
        {
          id: "a2",
          conceptId: "search_problem_solving",
          prompt: "Which search algorithm uses a queue (FIFO) to guarantee finding the shortest path in an unweighted graph?",
          options: ["Breadth-First Search (BFS)", "Depth-First Search (DFS)", "Greedy Search", "Minimax"],
          correctIndex: 0
        },
        {
          id: "a3",
          conceptId: "supervised_learning",
          prompt: "Which task requires labeled input-output training pairs?",
          options: ["K-Means Clustering", "Supervised Learning", "Dimensionality Reduction", "Random Sampling"],
          correctIndex: 1
        },
        {
          id: "a4",
          conceptId: "supervised_learning",
          prompt: "Classifying emails into 'Spam' or 'Not Spam' is an example of:",
          options: ["Binary Classification", "Linear Regression", "Clustering", "Association Rules"],
          correctIndex: 0
        },
        {
          id: "a5",
          conceptId: "model_evaluation",
          prompt: "Why do we keep a separate test set that the model never sees during training?",
          options: [
            "To measure how well the model generalizes to unseen data",
            "To increase the training loss deliberately",
            "To remove all input features",
            "To skip data cleaning"
          ],
          correctIndex: 0
        },
        {
          id: "a6",
          conceptId: "model_evaluation",
          prompt: "When a model is too simple to capture the underlying pattern in even the training data, it suffers from:",
          options: ["Overfitting", "Underfitting", "Gradient Explosion", "Perfect Generalization"],
          correctIndex: 1
        },
        {
          id: "a7",
          conceptId: "neural_ethics",
          prompt: "In an artificial neuron, what is the role of an activation function (such as ReLU or Sigmoid)?",
          options: [
            "Delete all weights after training",
            "Introduce non-linearity so the network can learn complex patterns",
            "Convert HTML into SQL",
            "Encrypt the training dataset"
          ],
          correctIndex: 1
        },
        {
          id: "a8",
          conceptId: "neural_ethics",
          prompt: "Which principle ensures students and teachers can understand why an AI system made a recommendation?",
          options: ["Explainability & Transparency", "Data Obfuscation", "Overparameterization", "Closed Black-Box Logging"],
          correctIndex: 0
        }
      ]
    }
  };

  // Sample institution cohort data for Admin / Institution View
  const COHORT_BASE_STUDENTS = [
    { name: "Meera Krishnan", subject: "Mathematics", score: 48, weakConcept: "Fractions, Ratios & Proportions", status: "Critical", action: "Assign Foundation Module + Mentor Check-in" },
    { name: "Rohan Verma", subject: "Computer Networking", score: 52, weakConcept: "IP Addressing & Subnetting", status: "Critical", action: "Schedule Subnetting Guided Lab" },
    { name: "Ananya Patel", subject: "Physics", score: 62, weakConcept: "Newton's Laws & Dynamics", status: "Needs Improvement", action: "Assign Free-Body Diagram Practice" },
    { name: "Kabir Singh", subject: "AI Concepts and Techniques", score: 50, weakConcept: "Model Evaluation & Overfitting", status: "Critical", action: "Assign Train/Test Split Walkthrough" },
    { name: "Zoya Khan", subject: "Physics", score: 68, weakConcept: "Electricity & Circuits", status: "Needs Improvement", action: "Recommend Ohm's Law Drill Set" },
    { name: "Devansh Joshi", subject: "Mathematics", score: 65, weakConcept: "Probability & Statistics", status: "Needs Improvement", action: "Assign Ratio-to-Probability Bridge Quiz" }
  ];

  // -------------------------------------------------------
  // 2. RULE-BASED AI-INSPIRED LEARNING GAP ENGINE (PROTOTYPE)
  // -------------------------------------------------------
  /**
   * Evaluates student responses and runs deterministic rule-based diagnostics.
   * Note: This is a transparent prototype engine—not a trained ML model.
   */
  function analyzeAssessment(subjectId, selectedAnswers) {
    const subject = SUBJECT_CATALOG[subjectId];
    if (!subject) return null;

    const conceptStats = {};
    Object.values(subject.concepts).forEach((concept) => {
      conceptStats[concept.id] = {
        conceptId: concept.id,
        conceptName: concept.name,
        foundationLevel: concept.foundationLevel,
        foundationLabel: concept.foundationLabel,
        prereqFor: concept.prereqFor,
        correct: 0,
        total: 0,
        accuracy: 0,
        status: "Strong",
        priorityScore: 0,
        rootCauseNote: ""
      };
    });

    let totalCorrect = 0;
    const questionReview = subject.questions.map((q, idx) => {
      const userAnswer = selectedAnswers[idx];
      const isCorrect = userAnswer === q.correctIndex;
      if (isCorrect) totalCorrect += 1;

      const stat = conceptStats[q.conceptId];
      stat.total += 1;
      if (isCorrect) stat.correct += 1;

      return {
        questionId: q.id,
        conceptId: q.conceptId,
        isCorrect,
        userAnswer,
        correctIndex: q.correctIndex
      };
    });

    const overallScore = Math.round((totalCorrect / subject.questions.length) * 100);

    // Categorize each concept and assign foundational priority score
    const multiplierByLevel = { 1: 1.5, 2: 1.25, 3: 1.0 };

    const conceptResults = Object.values(conceptStats).map((stat) => {
      const accuracy = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
      let status = "Strong";
      if (accuracy < 40) {
        status = "Critical";
      } else if (accuracy < 75) {
        status = "Needs Improvement";
      }

      const multiplier = multiplierByLevel[stat.foundationLevel] || 1.0;
      const priorityScore = status === "Strong" ? 0 : Math.round((100 - accuracy) * multiplier);

      return {
        ...stat,
        accuracy,
        status,
        priorityScore
      };
    });

    // Cross-concept prerequisite rule check:
    // If a Level 1 foundational concept is weak AND a dependent concept is also weak,
    // highlight the foundational concept as a root-cause unlock.
    const statusMap = {};
    conceptResults.forEach((c) => {
      statusMap[c.conceptId] = c;
    });

    conceptResults.forEach((c) => {
      if (c.status === "Strong") {
        c.rootCauseNote = "Mastered! Continue periodic light review to keep retention high.";
        return;
      }

      const affectedDependents = (c.prereqFor || [])
        .map((depId) => statusMap[depId])
        .filter((dep) => dep && dep.status !== "Strong")
        .map((dep) => dep.conceptName);

      if (c.foundationLevel === 1 && affectedDependents.length > 0) {
        c.rootCauseNote = `High-leverage foundational gap: strengthening this concept directly unlocks ${affectedDependents.join(" & ")}.`;
      } else if (c.status === "Critical") {
        c.rootCauseNote = "Immediate revision recommended before advancing to harder problem sets.";
      } else {
        c.rootCauseNote = "Partial understanding detected. Targeted practice drills will stabilize mastery.";
      }
    });

    // Sort concepts: Critical/Needs Improvement highest priority first, then Strong
    conceptResults.sort((a, b) => b.priorityScore - a.priorityScore || a.foundationLevel - b.foundationLevel);

    const attentionConcepts = conceptResults.filter((c) => c.status !== "Strong");

    return {
      subjectId,
      subjectName: subject.name,
      overallScore,
      totalCorrect,
      totalQuestions: subject.questions.length,
      conceptResults,
      attentionCount: attentionConcepts.length,
      questionReview
    };
  }

  // -------------------------------------------------------
  // 3. DEMO DATA & LOCALSTORAGE PERSISTENCE
  // -------------------------------------------------------
  function buildDefaultDemoState() {
    // Baseline & current demo attempts for Aarav Sharma showing Strong, Moderate, and Critical concepts
    const mathBaselineAnswers = [0, 0, 1, 0, 1, 0, 2, 0]; // 3/8 = 38% baseline
    const mathLatestAnswers = [0, 0, 1, 1, 1, 1, 2, 0]; // 5/8 = 63% (Fractions 0% Critical, Linear 100% Strong, Geometry 100% Strong, Prob 50% Needs Improvement)
    const netLatestAnswers = [1, 1, 0, 0, 1, 0, 3, 0]; // 5/8 = 63% (OSI 100% Strong, IP Subnetting 0% Critical, Routing 50% Needs Improvement, App Security 100% Strong)

    const mathBaselineAnalysis = analyzeAssessment("mathematics", mathBaselineAnswers);
    const mathLatestAnalysis = analyzeAssessment("mathematics", mathLatestAnswers);
    const netLatestAnalysis = analyzeAssessment("networking", netLatestAnswers);

    const attempts = [
      {
        id: "att_demo_1",
        subjectId: "mathematics",
        subjectName: "Mathematics",
        date: "2026-12-01",
        label: "Math #1",
        analysis: mathBaselineAnalysis
      },
      {
        id: "att_demo_2",
        subjectId: "networking",
        subjectName: "Computer Networking",
        date: "2026-12-03",
        label: "Net #1",
        analysis: netLatestAnalysis
      },
      {
        id: "att_demo_3",
        subjectId: "mathematics",
        subjectName: "Mathematics",
        date: "2026-12-05",
        label: "Math #2",
        analysis: mathLatestAnalysis
      }
    ];

    const activities = [
      {
        id: "act_demo_1",
        subjectId: "mathematics",
        conceptId: "linear_algebra",
        title: "Master Two-Step Linear Equations",
        description: "Completed foundational algebra refresher & 5 practice problems.",
        priority: "Strong",
        completed: true
      },
      {
        id: "act_demo_2",
        subjectId: "mathematics",
        conceptId: "fractions_ratios",
        title: "Revise Fractions, Ratios & Proportions",
        description: "Priority #1 Critical Gap — Complete visual ratio guide and mini-drill.",
        priority: "Critical",
        completed: false
      },
      {
        id: "act_demo_3",
        subjectId: "networking",
        conceptId: "ip_subnetting",
        title: "Practice IPv4 & /24 Subnetting",
        description: "Priority #1 Critical Gap — Master 32-bit octets and usable host calculations.",
        priority: "Critical",
        completed: false
      },
      {
        id: "act_demo_4",
        subjectId: "mathematics",
        conceptId: "probability_stats",
        title: "Strengthen Probability & Mean Calculations",
        description: "Moderate Gap — Practice favorable/total fraction probability setups.",
        priority: "Needs Improvement",
        completed: false
      },
      {
        id: "act_demo_5",
        subjectId: "networking",
        conceptId: "routing_switching",
        title: "Review Switch MAC Tables vs. Default Gateways",
        description: "Moderate Gap — Trace Layer 2 vs. Layer 3 packet forwarding.",
        priority: "Needs Improvement",
        completed: true
      }
    ];

    return {
      student: {
        name: "Aarav Sharma",
        grade: "Grade 11 • STEM",
        initials: "AS",
        isDemo: true
      },
      activeTab: "dashboard",
      selectedGapSubject: "mathematics",
      attempts,
      activities,
      assignedSupportNames: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return buildDefaultDemoState();
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.student || !Array.isArray(parsed.attempts)) {
        return buildDefaultDemoState();
      }
      return parsed;
    } catch (err) {
      return buildDefaultDemoState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (err) {
      // Ignore storage quota errors cleanly
    }
  }

  let appState = loadState();

  // Quiz runtime state (not persisted mid-quiz)
  let quizState = {
    subjectId: null,
    currentIndex: 0,
    answers: []
  };

  // -------------------------------------------------------
  // 4. DOM REFERENCES & NAVIGATION HELPERS
  // -------------------------------------------------------
  const landingView = document.getElementById("landing-view");
  const appShell = document.getElementById("app-shell");
  const loginModal = document.getElementById("login-modal");
  const sidebar = document.getElementById("app-sidebar");
  const sidebarOverlay = document.getElementById("sidebar-overlay");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 3000);
  }

  function getInitials(name) {
    const parts = String(name || "Student").trim().split(/\s+/);
    return parts.slice(0, 2).map((p) => p[0].toUpperCase()).join("") || "ST";
  }

  function statusClass(status) {
    if (status === "Strong") return "status-strong";
    if (status === "Needs Improvement") return "status-improve";
    return "status-critical";
  }

  function fillClass(status) {
    if (status === "Strong") return "fill-strong";
    if (status === "Needs Improvement") return "fill-improve";
    return "fill-critical";
  }

  function openLanding() {
    appShell.classList.add("hidden");
    landingView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openApp(tabName) {
    landingView.classList.add("hidden");
    appShell.classList.remove("hidden");
    switchTab(tabName || appState.activeTab || "dashboard");
  }

  function openLoginModal() {
    loginModal.classList.remove("hidden");
  }

  function closeLoginModal() {
    loginModal.classList.add("hidden");
  }

  function closeMobileSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.add("hidden");
  }

  const TAB_META = {
    dashboard: {
      title: "Student Learning Dashboard",
      subtitle: "Track mastery, detect foundational gaps, and follow your study plan."
    },
    assessment: {
      title: "Diagnostic Assessment",
      subtitle: "Select a subject and answer 8 concept-tagged questions."
    },
    gaps: {
      title: "AI-Inspired Gap Analysis & Study Plan",
      subtitle: "Rule-based foundational diagnostics and prioritized recommendations."
    },
    progress: {
      title: "Progress Tracking",
      subtitle: "Monitor improvement percentage, score history, and completed activities."
    },
    institution: {
      title: "Institution & Educator View",
      subtitle: "Cohort-wide learning gaps, subject performance, and student support alerts."
    }
  };

  function switchTab(tabName) {
    if (!TAB_META[tabName]) tabName = "dashboard";
    appState.activeTab = tabName;
    saveState();

    document.querySelectorAll(".tab-panel").forEach((el) => el.classList.add("hidden"));
    const targetPanel = document.getElementById(`tab-${tabName}`);
    if (targetPanel) targetPanel.classList.remove("hidden");

    document.querySelectorAll(".sidebar-link").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });

    document.getElementById("topbar-title").textContent = TAB_META[tabName].title;
    document.getElementById("topbar-subtitle").textContent = TAB_META[tabName].subtitle;

    closeMobileSidebar();
    renderAllViews();
  }

  // -------------------------------------------------------
  // 5. METRICS & AGGREGATION HELPERS
  // -------------------------------------------------------
  function getLatestAttemptsBySubject() {
    const map = {};
    appState.attempts.forEach((att) => {
      map[att.subjectId] = att;
    });
    return map;
  }

  function calculateStudentMetrics() {
    const attempts = appState.attempts;
    const latestBySubject = getLatestAttemptsBySubject();
    const latestList = Object.values(latestBySubject);

    const avgLatestScore = latestList.length
      ? Math.round(latestList.reduce((sum, a) => sum + a.analysis.overallScore, 0) / latestList.length)
      : 0;

    // Improvement percentage: compare earliest attempt vs latest attempt
    // (or baseline vs latest same-subject attempt if multiple exist, plus activity bonus)
    let improvementPct = 0;
    if (attempts.length >= 2) {
      const baseline = attempts[0].analysis.overallScore;
      const latest = attempts[attempts.length - 1].analysis.overallScore;
      improvementPct = latest - baseline;
    }

    const allLatestConcepts = [];
    latestList.forEach((att) => {
      att.analysis.conceptResults.forEach((c) => {
        allLatestConcepts.push({
          ...c,
          subjectId: att.subjectId,
          subjectName: att.subjectName
        });
      });
    });

    const criticalCount = allLatestConcepts.filter((c) => c.status === "Critical").length;
    const improveCount = allLatestConcepts.filter((c) => c.status === "Needs Improvement").length;
    const strongCount = allLatestConcepts.filter((c) => c.status === "Strong").length;

    const totalActivities = appState.activities.length;
    const completedActivities = appState.activities.filter((a) => a.completed).length;
    const activityRatio = totalActivities > 0 ? completedActivities / totalActivities : 0;

    // Overall learning progress blends subject mastery and recovery activity completion
    const overallProgress = attempts.length
      ? Math.min(100, Math.round(avgLatestScore * 0.7 + activityRatio * 30))
      : Math.round(activityRatio * 100);

    return {
      avgLatestScore,
      improvementPct,
      criticalCount,
      improveCount,
      strongCount,
      totalActivities,
      completedActivities,
      overallProgress,
      allLatestConcepts,
      latestBySubject
    };
  }

  // -------------------------------------------------------
  // 6. RENDERING: PROFILE, DASHBOARD, ASSESSMENT, GAPS, PROGRESS, ADMIN
  // -------------------------------------------------------
  function renderProfileHeader() {
    document.getElementById("sidebar-student-name").textContent = appState.student.name;
    document.getElementById("sidebar-student-grade").textContent = appState.student.grade;
    document.getElementById("sidebar-avatar").textContent = appState.student.initials || getInitials(appState.student.name);
  }

  function renderDashboard() {
    const m = calculateStudentMetrics();
    const kpiGrid = document.getElementById("student-kpi-grid");

    const improvementDisplay = m.improvementPct >= 0 ? `+${m.improvementPct}%` : `${m.improvementPct}%`;

    kpiGrid.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Overall Learning Progress</div>
        <div class="kpi-value kpi-accent-blue">${m.overallProgress}%</div>
        <div class="kpi-sub">${m.completedActivities} of ${m.totalActivities} recovery activities done</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Avg. Diagnostic Score</div>
        <div class="kpi-value">${m.avgLatestScore}%</div>
        <div class="kpi-sub">Across ${Object.keys(m.latestBySubject).length} of 4 subjects assessed</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Identified Learning Gaps</div>
        <div class="kpi-value kpi-accent-red">${m.criticalCount + m.improveCount}</div>
        <div class="kpi-sub">${m.criticalCount} Critical • ${m.improveCount} Needs Improvement</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Score Improvement</div>
        <div class="kpi-value kpi-accent-green">${improvementDisplay}</div>
        <div class="kpi-sub">Baseline vs. latest diagnostic attempt</div>
      </div>
    `;

    // Identified Gaps (top 4 prioritized across latest assessments)
    const gapsList = document.getElementById("dashboard-gaps-list");
    const prioritizedGaps = m.allLatestConcepts
      .filter((c) => c.status !== "Strong")
      .sort((a, b) => b.priorityScore - a.priorityScore)
      .slice(0, 4);

    if (prioritizedGaps.length === 0) {
      gapsList.innerHTML = `
        <div class="list-item-card">
          <div>
            <h4>No active critical gaps detected!</h4>
            <p>Take another subject diagnostic to verify mastery across all 4 subjects.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-goto-tab="assessment">Take Quiz</button>
        </div>
      `;
    } else {
      gapsList.innerHTML = prioritizedGaps
        .map(
          (g) => `
          <div class="list-item-card">
            <div>
              <h4>${g.conceptName}</h4>
              <p>${g.subjectName} • Accuracy: ${g.accuracy}% (${g.correct}/${g.total})</p>
            </div>
            <span class="status-pill ${statusClass(g.status)}">${g.status}</span>
          </div>
        `
        )
        .join("");
    }

    // Recommended Next Activities (pending first)
    const recsList = document.getElementById("dashboard-recommendations-list");
    const pendingRecs = appState.activities.filter((a) => !a.completed).slice(0, 4);
    if (pendingRecs.length === 0) {
      recsList.innerHTML = `
        <div class="list-item-card">
          <div>
            <h4>All current activities completed!</h4>
            <p>Great momentum. Attempt a new diagnostic assessment to unlock fresh insights.</p>
          </div>
          <span class="status-pill status-strong">On Track</span>
        </div>
      `;
    } else {
      recsList.innerHTML = pendingRecs
        .map(
          (act) => `
          <div class="list-item-card">
            <div>
              <h4>${act.title}</h4>
              <p>${act.description}</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-complete-activity="${act.id}">Mark Done</button>
          </div>
        `
        )
        .join("");
    }

    // Subject Readiness Cards
    const subjectsGrid = document.getElementById("dashboard-subjects-grid");
    subjectsGrid.innerHTML = Object.values(SUBJECT_CATALOG)
      .map((subj) => {
        const latest = m.latestBySubject[subj.id];
        const badgeHtml = latest
          ? `<span class="badge badge-blue">Latest: ${latest.analysis.overallScore}%</span>`
          : `<span class="badge badge-purple">Not Attempted</span>`;
        return `
          <div class="subject-card">
            <div>
              <div class="subject-card-top">
                <span class="subject-icon">${subj.icon}</span>
                ${badgeHtml}
              </div>
              <h3>${subj.name}</h3>
              <p>${subj.description}</p>
            </div>
            <div class="filter-controls">
              <button type="button" class="btn btn-primary btn-sm" data-start-quiz="${subj.id}">
                ${latest ? "Retake Diagnostic" : "Start Diagnostic"}
              </button>
              ${
                latest
                  ? `<button type="button" class="btn btn-secondary btn-sm" data-view-gap="${subj.id}">View Gaps</button>`
                  : ""
              }
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderAssessmentSelection() {
    const latestBySubject = getLatestAttemptsBySubject();
    const container = document.getElementById("subject-cards-container");

    container.innerHTML = Object.values(SUBJECT_CATALOG)
      .map((subj) => {
        const latest = latestBySubject[subj.id];
        const conceptChips = Object.values(subj.concepts)
          .map((c) => `<span class="concept-chip">${c.name}</span>`)
          .join("");

        return `
          <article class="subject-card">
            <div>
              <div class="subject-card-top">
                <span class="subject-icon">${subj.icon}</span>
                <span class="badge ${latest ? "badge-blue" : "badge-purple"}">
                  ${latest ? `Last Score: ${latest.analysis.overallScore}%` : "8 Questions • ~2 min"}
                </span>
              </div>
              <h3>${subj.name}</h3>
              <p>${subj.description}</p>
              <div class="concept-chip-row" style="margin-top:12px;">${conceptChips}</div>
            </div>
            <button type="button" class="btn btn-primary btn-block" data-start-quiz="${subj.id}">
              Start ${subj.name} Diagnostic →
            </button>
          </article>
        `;
      })
      .join("");
  }

  function startQuiz(subjectId) {
    const subject = SUBJECT_CATALOG[subjectId];
    if (!subject) return;

    quizState = {
      subjectId,
      currentIndex: 0,
      answers: new Array(subject.questions.length).fill(null)
    };

    switchTab("assessment");
    document.getElementById("assessment-select-stage").classList.add("hidden");
    document.getElementById("assessment-quiz-stage").classList.remove("hidden");
    renderQuizQuestion();
  }

  function exitQuizToSubjectList() {
    quizState.subjectId = null;
    document.getElementById("assessment-quiz-stage").classList.add("hidden");
    document.getElementById("assessment-select-stage").classList.remove("hidden");
    renderAssessmentSelection();
  }

  function renderQuizQuestion() {
    const subject = SUBJECT_CATALOG[quizState.subjectId];
    if (!subject) return;

    const total = subject.questions.length;
    const idx = quizState.currentIndex;
    const question = subject.questions[idx];
    const concept = subject.concepts[question.conceptId];
    const answeredCount = quizState.answers.filter((a) => a !== null).length;

    document.getElementById("quiz-subject-badge").textContent = `${subject.icon} ${subject.name}`;
    document.getElementById("quiz-title").textContent = `${subject.name} Diagnostic Assessment`;
    document.getElementById("quiz-concept-tag").textContent = `Testing Concept: ${concept.name} (${concept.foundationLabel})`;
    document.getElementById("quiz-progress-text").textContent = `Question ${idx + 1} of ${total}`;
    document.getElementById("quiz-answered-count").textContent = `${answeredCount} / ${total} answered`;
    document.getElementById("quiz-progress-bar").style.width = `${((idx + 1) / total) * 100}%`;

    const dotsEl = document.getElementById("question-dots");
    dotsEl.innerHTML = subject.questions
      .map((_, qIdx) => {
        const cls = [
          "q-dot",
          quizState.answers[qIdx] !== null ? "answered" : "",
          qIdx === idx ? "current" : ""
        ]
          .filter(Boolean)
          .join(" ");
        return `<button type="button" class="${cls}" data-jump-q="${qIdx}">${qIdx + 1}</button>`;
      })
      .join("");

    document.getElementById("question-prompt").textContent = `${idx + 1}. ${question.prompt}`;
    const letters = ["A", "B", "C", "D"];
    document.getElementById("question-options").innerHTML = question.options
      .map((opt, optIdx) => {
        const selected = quizState.answers[idx] === optIdx ? "selected" : "";
        return `
          <button type="button" class="option-btn ${selected}" data-choose-opt="${optIdx}">
            <span class="option-letter">${letters[optIdx]}</span>
            <span>${opt}</span>
          </button>
        `;
      })
      .join("");

    document.getElementById("prev-question-btn").disabled = idx === 0;
    document.getElementById("next-question-btn").classList.toggle("hidden", idx === total - 1);
  }

  function submitCurrentQuiz() {
    const subject = SUBJECT_CATALOG[quizState.subjectId];
    if (!subject) return;

    const firstUnanswered = quizState.answers.findIndex((a) => a === null);
    if (firstUnanswered !== -1) {
      quizState.currentIndex = firstUnanswered;
      renderQuizQuestion();
      showToast(`Please answer Question ${firstUnanswered + 1} before submitting.`);
      return;
    }

    const analysis = analyzeAssessment(subject.id, quizState.answers);
    const today = new Date().toISOString().slice(0, 10);
    const sameSubjectCount = appState.attempts.filter((a) => a.subjectId === subject.id).length + 1;
    const shortName = subject.name.split(" ")[0];

    appState.attempts.push({
      id: `att_${Date.now()}`,
      subjectId: subject.id,
      subjectName: subject.name,
      date: today,
      label: `${shortName} #${sameSubjectCount}`,
      analysis
    });

    // Generate or refresh personalized learning activities for non-Strong concepts
    analysis.conceptResults.forEach((c) => {
      if (c.status === "Strong") return;
      const existing = appState.activities.find(
        (act) => act.subjectId === subject.id && act.conceptId === c.conceptId
      );
      const priorityDesc =
        c.status === "Critical"
          ? `Priority Critical Gap (${c.accuracy}%) — ${c.rootCauseNote}`
          : `Needs Improvement (${c.accuracy}%) — ${c.rootCauseNote}`;

      if (existing) {
        existing.priority = c.status;
        existing.description = priorityDesc;
        existing.completed = false;
      } else {
        appState.activities.unshift({
          id: `act_${subject.id}_${c.conceptId}_${Date.now()}`,
          subjectId: subject.id,
          conceptId: c.conceptId,
          title: `Master ${c.conceptName}`,
          description: priorityDesc,
          priority: c.status,
          completed: false
        });
      }
    });

    appState.selectedGapSubject = subject.id;
    quizState.subjectId = null;
    document.getElementById("assessment-quiz-stage").classList.add("hidden");
    document.getElementById("assessment-select-stage").classList.remove("hidden");

    saveState();
    showToast(`Assessment analyzed! Score: ${analysis.overallScore}% (${analysis.attentionCount} concept gaps found)`);
    switchTab("gaps");
  }

  function renderGapAnalysis() {
    const latestBySubject = getLatestAttemptsBySubject();
    const filterSelect = document.getElementById("gap-subject-filter");
    const assessedSubjects = Object.keys(latestBySubject);

    if (assessedSubjects.length === 0) {
      filterSelect.innerHTML = `<option value="">No assessments yet</option>`;
      document.getElementById("gap-summary-banner").innerHTML = `
        <div>
          <strong>No diagnostic attempts recorded yet for ${appState.student.name}.</strong>
          <p style="margin:4px 0 0;color:var(--text-muted);">Take a diagnostic assessment in any subject to unlock your concept breakdown.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-goto-tab="assessment">Start First Diagnostic →</button>
      `;
      document.getElementById("gap-concepts-grid").innerHTML = "";
      document.getElementById("personalized-plan-list").innerHTML = "";
      return;
    }

    if (!latestBySubject[appState.selectedGapSubject]) {
      appState.selectedGapSubject = assessedSubjects[assessedSubjects.length - 1];
    }

    filterSelect.innerHTML = assessedSubjects
      .map((id) => {
        const subj = SUBJECT_CATALOG[id];
        return `<option value="${id}" ${id === appState.selectedGapSubject ? "selected" : ""}>${subj.name}</option>`;
      })
      .join("");

    const activeAttempt = latestBySubject[appState.selectedGapSubject];
    const analysis = activeAttempt.analysis;
    const subject = SUBJECT_CATALOG[analysis.subjectId];

    document.getElementById("gap-report-subtitle").textContent =
      `Latest ${analysis.subjectName} diagnostic (${activeAttempt.date}) • ${analysis.totalCorrect}/${analysis.totalQuestions} questions correct`;

    const strongCount = analysis.conceptResults.filter((c) => c.status === "Strong").length;
    const improveCount = analysis.conceptResults.filter((c) => c.status === "Needs Improvement").length;
    const criticalCount = analysis.conceptResults.filter((c) => c.status === "Critical").length;

    document.getElementById("gap-summary-banner").innerHTML = `
      <div>
        <strong style="font-size:1.05rem;">${analysis.subjectName} Score: ${analysis.overallScore}%</strong>
        <p style="margin:3px 0 0;color:var(--text-muted);font-size:0.88rem;">
          Detected ${criticalCount} Critical gap(s), ${improveCount} Needs Improvement, and ${strongCount} Strong concept(s).
        </p>
      </div>
      <div class="filter-controls">
        <span class="status-pill status-critical">${criticalCount} Critical</span>
        <span class="status-pill status-improve">${improveCount} Needs Improvement</span>
        <span class="status-pill status-strong">${strongCount} Strong</span>
      </div>
    `;

    document.getElementById("gap-concepts-grid").innerHTML = analysis.conceptResults
      .map(
        (c) => `
        <article class="concept-card">
          <div class="concept-card-head">
            <div>
              <h3>${c.conceptName}</h3>
              <span class="foundation-tag">${c.foundationLabel}</span>
            </div>
            <span class="status-pill ${statusClass(c.status)}">${c.status} • ${c.accuracy}%</span>
          </div>
          <div class="mini-bar">
            <div class="mini-fill ${fillClass(c.status)}" style="width:${Math.max(c.accuracy, 8)}%"></div>
          </div>
          <p class="concept-card-desc">${c.rootCauseNote} (${c.correct}/${c.total} questions correct)</p>
        </article>
      `
      )
      .join("");

    // Personalized Recovery Plan (only non-Strong concepts, sorted by priority)
    const weakConcepts = analysis.conceptResults.filter((c) => c.status !== "Strong");
    const planEl = document.getElementById("personalized-plan-list");

    if (weakConcepts.length === 0) {
      planEl.innerHTML = `
        <div class="plan-card">
          <h3>🎉 Full Concept Mastery in ${analysis.subjectName}!</h3>
          <p style="margin:6px 0 0;color:var(--text-muted);">
            Every fundamental concept scored Strong. Challenge yourself with another subject assessment!
          </p>
        </div>
      `;
      return;
    }

    planEl.innerHTML = weakConcepts
      .map((c, idx) => {
        const meta = subject.concepts[c.conceptId];
        const cardCls = c.status === "Critical" ? "priority-critical" : "priority-improve";
        const actRecord = appState.activities.find(
          (a) => a.subjectId === subject.id && a.conceptId === c.conceptId
        );
        const isDone = actRecord ? actRecord.completed : false;

        return `
          <article class="plan-card ${cardCls}">
            <div class="plan-card-top">
              <div>
                <span class="badge ${c.status === "Critical" ? "badge-purple" : "badge-blue"}">
                  Priority #${idx + 1} • ${meta.foundationLabel}
                </span>
                <h3 style="margin:8px 0 2px;">${c.conceptName}</h3>
                <p style="margin:0;font-size:0.86rem;color:var(--text-muted);">${c.rootCauseNote}</p>
              </div>
              <span class="status-pill ${statusClass(c.status)}">${c.status} (${c.accuracy}%)</span>
            </div>

            <div class="plan-meta-grid">
              <div class="plan-box">
                <strong>Topics to Revise</strong>
                <ul style="margin:6px 0 0;padding-left:18px;color:var(--text-muted);">
                  ${meta.revisionTopics.map((t) => `<li>${t}</li>`).join("")}
                </ul>
              </div>
              <div class="plan-box">
                <strong>Recommended Learning Resources</strong>
                <ul style="margin:6px 0 0;padding-left:18px;color:var(--text-muted);">
                  ${meta.resources.map((r) => `<li>${r}</li>`).join("")}
                </ul>
              </div>
            </div>

            <div class="practice-drill" data-drill-concept="${c.conceptId}">
              <strong>Targeted Practice Check</strong>
              <p style="margin:4px 0 0;font-size:0.9rem;">${meta.drill.prompt}</p>
              <div class="practice-drill-options">
                ${meta.drill.options
                  .map(
                    (opt, oIdx) => `
                    <button type="button" class="drill-opt-btn"
                      data-drill-subject="${subject.id}"
                      data-drill-cid="${c.conceptId}"
                      data-drill-choice="${oIdx}">
                      ${opt}
                    </button>
                  `
                  )
                  .join("")}
              </div>
              <div class="drill-feedback" id="drill-feedback-${subject.id}-${c.conceptId}">
                ${isDone ? "✓ Activity marked completed in your Progress Tracker." : ""}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderProgressTracking() {
    const m = calculateStudentMetrics();
    const kpiGrid = document.getElementById("progress-kpi-grid");
    const baselineScore = appState.attempts.length ? appState.attempts[0].analysis.overallScore : 0;
    const latestScore = appState.attempts.length
      ? appState.attempts[appState.attempts.length - 1].analysis.overallScore
      : 0;
    const improvementDisplay = m.improvementPct >= 0 ? `+${m.improvementPct}%` : `${m.improvementPct}%`;

    kpiGrid.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Baseline Diagnostic Score</div>
        <div class="kpi-value">${baselineScore}%</div>
        <div class="kpi-sub">First recorded attempt</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Latest Diagnostic Score</div>
        <div class="kpi-value kpi-accent-blue">${latestScore}%</div>
        <div class="kpi-sub">Most recent submission</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Improvement Percentage</div>
        <div class="kpi-value kpi-accent-green">${improvementDisplay}</div>
        <div class="kpi-sub">Net score change over time</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Recovery Activities Done</div>
        <div class="kpi-value kpi-accent-purple">${m.completedActivities} / ${m.totalActivities}</div>
        <div class="kpi-sub">${m.totalActivities - m.completedActivities} pending tasks</div>
      </div>
    `;

    // Render SVG Trajectory Chart
    const chartEl = document.getElementById("score-trend-chart");
    if (appState.attempts.length === 0) {
      chartEl.innerHTML = `<p style="color:var(--text-muted);">Complete an assessment to view your score trend chart.</p>`;
    } else {
      chartEl.innerHTML = buildSvgLineChart(appState.attempts);
    }

    // Subject Mastery Bars
    const masteryEl = document.getElementById("subject-mastery-chart");
    masteryEl.innerHTML = Object.values(SUBJECT_CATALOG)
      .map((subj) => {
        const latest = m.latestBySubject[subj.id];
        const score = latest ? latest.analysis.overallScore : 0;
        return `
          <div>
            <div class="mastery-item-head">
              <span>${subj.icon} ${subj.name}</span>
              <span>${latest ? `${score}%` : "Not assessed"}</span>
            </div>
            <div class="mastery-track">
              <div class="mastery-fill" style="width:${score}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    // Learning Activities Checklist
    document.getElementById("activities-progress-badge").textContent = `${m.completedActivities} / ${m.totalActivities} done`;
    const checklistEl = document.getElementById("activities-checklist");
    if (appState.activities.length === 0) {
      checklistEl.innerHTML = `<p style="color:var(--text-muted);">No activities queued yet.</p>`;
    } else {
      checklistEl.innerHTML = appState.activities
        .map(
          (act) => `
          <div class="list-item-card">
            <div>
              <h4 style="${act.completed ? "text-decoration:line-through;color:var(--text-light);" : ""}">${act.title}</h4>
              <p>${act.description}</p>
            </div>
            <button type="button" class="btn btn-sm ${act.completed ? "btn-secondary" : "btn-primary"}" data-toggle-activity="${act.id}">
              ${act.completed ? "✓ Completed" : "Complete"}
            </button>
          </div>
        `
        )
        .join("");
    }

    // Assessment History
    const historyEl = document.getElementById("assessment-history-list");
    if (appState.attempts.length === 0) {
      historyEl.innerHTML = `<p style="color:var(--text-muted);">No attempts saved yet.</p>`;
    } else {
      historyEl.innerHTML = [...appState.attempts]
        .reverse()
        .map(
          (att) => `
          <div class="list-item-card">
            <div>
              <h4>${att.subjectName} (${att.label})</h4>
              <p>${att.date} • ${att.analysis.totalCorrect}/${att.analysis.totalQuestions} correct • ${att.analysis.attentionCount} concepts flagged</p>
            </div>
            <div class="filter-controls">
              <span class="badge badge-blue">${att.analysis.overallScore}%</span>
              <button type="button" class="btn btn-outline btn-sm" data-view-gap="${att.subjectId}">Inspect</button>
            </div>
          </div>
        `
        )
        .join("");
    }
  }

  function buildSvgLineChart(attempts) {
    const width = 520;
    const height = 210;
    const padX = 44;
    const padY = 26;
    const plotW = width - padX * 2;
    const plotH = height - padY * 2;

    const points = attempts.map((att, idx) => {
      const x = attempts.length === 1 ? padX + plotW / 2 : padX + (idx / (attempts.length - 1)) * plotW;
      const y = padY + ((100 - att.analysis.overallScore) / 100) * plotH;
      return { x, y, score: att.analysis.overallScore, label: att.label };
    });

    const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
    const gridLines = [0, 25, 50, 75, 100]
      .map((val) => {
        const y = padY + ((100 - val) / 100) * plotH;
        return `
          <line x1="${padX}" y1="${y}" x2="${width - padX}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="3 3" />
          <text x="${padX - 10}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${val}%</text>
        `;
      })
      .join("");

    const dots = points
      .map(
        (p) => `
        <circle cx="${p.x}" cy="${p.y}" r="6" fill="#7c3aed" stroke="#ffffff" stroke-width="2" />
        <text x="${p.x}" y="${p.y - 11}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${p.score}%</text>
        <text x="${p.x}" y="${height - 4}" text-anchor="middle" font-size="11" fill="#475569">${p.label}</text>
      `
      )
      .join("");

    return `
      <svg viewBox="0 0 ${width} ${height}" width="100%" height="210" role="img" aria-label="Assessment score trajectory chart">
        ${gridLines}
        ${points.length > 1 ? `<polyline fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${polylinePoints}" />` : ""}
        ${dots}
      </svg>
    `;
  }

  function renderInstitutionView() {
    const m = calculateStudentMetrics();
    const activeWeakest = m.allLatestConcepts
      .filter((c) => c.status !== "Strong")
      .sort((a, b) => b.priorityScore - a.priorityScore)[0];

    const dynamicStudentRows = [...COHORT_BASE_STUDENTS];
    if (activeWeakest) {
      dynamicStudentRows.unshift({
        name: `${appState.student.name} (Active)`,
        subject: activeWeakest.subjectName,
        score: m.avgLatestScore,
        weakConcept: activeWeakest.conceptName,
        status: activeWeakest.status,
        action: "Personalized Recovery Plan Active"
      });
    }

    const criticalStudents = dynamicStudentRows.filter((s) => s.status === "Critical").length;
    const totalStudents = 127 + (appState.student.isDemo ? 1 : 2);
    const cohortAvg = Math.round((71 * 5 + m.avgLatestScore) / 6);

    document.getElementById("institution-kpi-grid").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Total Enrolled Students</div>
        <div class="kpi-value kpi-accent-blue">${totalStudents}</div>
        <div class="kpi-sub">Across 4 STEM &amp; Computing tracks</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Overall Institution Score</div>
        <div class="kpi-value">${cohortAvg}%</div>
        <div class="kpi-sub">+6% improvement after gap intervention</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Common Critical Gaps</div>
        <div class="kpi-value kpi-accent-purple">4</div>
        <div class="kpi-sub">Top bottleneck: IP Subnetting &amp; Ratios</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Students Needing Support</div>
        <div class="kpi-value kpi-accent-red">${16 + criticalStudents}</div>
        <div class="kpi-sub">${criticalStudents} high-priority alerts in sample list</div>
      </div>
    `;

    const commonGaps = [
      { label: "IP Addressing & Subnetting (Networking)", pct: 44 },
      { label: "Fractions, Ratios & Proportions (Math)", pct: 39 },
      { label: "Model Evaluation & Overfitting (AI)", pct: 34 },
      { label: "Newton's Laws & Dynamics (Physics)", pct: 29 }
    ];

    document.getElementById("institution-common-gaps").innerHTML = commonGaps
      .map(
        (g) => `
        <div>
          <div class="mastery-item-head">
            <span>${g.label}</span>
            <span>${g.pct}% of students</span>
          </div>
          <div class="mastery-track">
            <div class="mastery-fill" style="width:${g.pct}%;background:linear-gradient(90deg,#ef4444,#f59e0b);"></div>
          </div>
        </div>
      `
      )
      .join("");

    const subjectPerf = [
      { name: "Mathematics", avg: 72, topGap: "Fractions & Ratios" },
      { name: "Physics", avg: 68, topGap: "Newton's Laws & Dynamics" },
      { name: "Computer Networking", avg: 66, topGap: "IP Addressing & Subnetting" },
      { name: "AI Concepts and Techniques", avg: 75, topGap: "Model Evaluation & Overfitting" }
    ];

    document.getElementById("institution-subject-performance").innerHTML = subjectPerf
      .map(
        (s) => `
        <div class="list-item-card">
          <div>
            <h4>${s.name}</h4>
            <p>Most frequent gap: ${s.topGap}</p>
          </div>
          <span class="badge badge-blue">Avg: ${s.avg}%</span>
        </div>
      `
      )
      .join("");

    // Filterable Support Table
    const searchQ = (document.getElementById("institution-search-input").value || "").toLowerCase().trim();
    const statusFilter = document.getElementById("institution-status-filter").value;

    const filteredRows = dynamicStudentRows.filter((row) => {
      const matchesStatus = statusFilter === "all" || row.status === statusFilter;
      const matchesText =
        !searchQ ||
        row.name.toLowerCase().includes(searchQ) ||
        row.subject.toLowerCase().includes(searchQ) ||
        row.weakConcept.toLowerCase().includes(searchQ);
      return matchesStatus && matchesText;
    });

    const tbody = document.getElementById("institution-support-tbody");
    if (filteredRows.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);">No matching students found.</td></tr>`;
    } else {
      tbody.innerHTML = filteredRows
        .map((row) => {
          const isAssigned = appState.assignedSupportNames.includes(row.name);
          return `
            <tr>
              <td><strong>${row.name}</strong></td>
              <td>${row.subject}</td>
              <td>${row.score}%</td>
              <td>${row.weakConcept}</td>
              <td><span class="status-pill ${statusClass(row.status)}">${row.status}</span></td>
              <td>
                <button type="button" class="btn btn-sm ${isAssigned ? "btn-secondary" : "btn-outline"}" data-assign-support="${row.name}">
                  ${isAssigned ? "✓ Plan Assigned" : "Assign Support"}
                </button>
              </td>
            </tr>
          `;
        })
        .join("");
    }
  }

  function renderAllViews() {
    renderProfileHeader();
    renderDashboard();
    if (!quizState.subjectId) {
      renderAssessmentSelection();
    }
    renderGapAnalysis();
    renderProgressTracking();
    renderInstitutionView();
  }

  // -------------------------------------------------------
  // 7. EVENT LISTENERS & USER JOURNEY WIRING
  // -------------------------------------------------------
  // Landing page mobile nav
  const landingMenuBtn = document.getElementById("landing-menu-btn");
  const landingNavLinks = document.getElementById("landing-nav-links");
  landingMenuBtn.addEventListener("click", () => {
    const isOpen = landingNavLinks.classList.toggle("open");
    landingMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Landing CTA buttons
  document.getElementById("nav-get-started-btn").addEventListener("click", () => openApp("dashboard"));
  document.getElementById("hero-get-started-btn").addEventListener("click", () => openApp("dashboard"));
  document.getElementById("cta-get-started-btn").addEventListener("click", () => openApp("dashboard"));
  document.getElementById("hero-demo-quiz-btn").addEventListener("click", () => openApp("assessment"));
  document.getElementById("nav-institution-btn").addEventListener("click", () => openApp("institution"));
  document.getElementById("nav-login-btn").addEventListener("click", openLoginModal);

  // Modal controls
  document.getElementById("close-login-modal").addEventListener("click", closeLoginModal);
  loginModal.addEventListener("click", (e) => {
    if (e.target === loginModal) closeLoginModal();
  });

  document.getElementById("login-demo-student-btn").addEventListener("click", () => {
    if (!appState.student || !appState.student.isDemo) {
      appState = buildDefaultDemoState();
      saveState();
    }
    closeLoginModal();
    openApp("dashboard");
    showToast("Signed in as Demo Student: Aarav Sharma");
  });

  document.getElementById("login-admin-btn").addEventListener("click", () => {
    closeLoginModal();
    openApp("institution");
    showToast("Opened Institution / Educator Analytics View");
  });

  document.getElementById("custom-student-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("student-name-input").value.trim();
    const gradeInput = document.getElementById("student-grade-input").value.trim();
    if (!nameInput) return;

    appState = {
      student: {
        name: nameInput,
        grade: gradeInput || "Student Track",
        initials: getInitials(nameInput),
        isDemo: false
      },
      activeTab: "assessment",
      selectedGapSubject: "",
      attempts: [],
      activities: [],
      assignedSupportNames: []
    };
    saveState();
    closeLoginModal();
    openApp("assessment");
    showToast(`Welcome ${nameInput}! Select a subject to run your first diagnostic.`);
  });

  // Sidebar & Mobile Drawer
  document.querySelectorAll(".sidebar-link").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("mobile-sidebar-btn").addEventListener("click", () => {
    sidebar.classList.add("open");
    sidebarOverlay.classList.remove("hidden");
  });

  document.getElementById("sidebar-close-btn").addEventListener("click", closeMobileSidebar);
  sidebarOverlay.addEventListener("click", closeMobileSidebar);

  document.getElementById("topbar-take-quiz-btn").addEventListener("click", () => {
    exitQuizToSubjectList();
    switchTab("assessment");
  });

  document.getElementById("switch-profile-btn").addEventListener("click", openLoginModal);
  document.getElementById("back-to-home-btn").addEventListener("click", openLanding);
  document.getElementById("sidebar-landing-btn").addEventListener("click", (e) => {
    e.preventDefault();
    openLanding();
  });

  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    appState = buildDefaultDemoState();
    quizState.subjectId = null;
    document.getElementById("assessment-quiz-stage").classList.add("hidden");
    document.getElementById("assessment-select-stage").classList.remove("hidden");
    saveState();
    renderAllViews();
    showToast("Demo student data restored.");
  });

  // Quiz Navigation Buttons
  document.getElementById("quiz-exit-btn").addEventListener("click", exitQuizToSubjectList);

  document.getElementById("prev-question-btn").addEventListener("click", () => {
    if (quizState.currentIndex > 0) {
      quizState.currentIndex -= 1;
      renderQuizQuestion();
    }
  });

  document.getElementById("next-question-btn").addEventListener("click", () => {
    const subject = SUBJECT_CATALOG[quizState.subjectId];
    if (subject && quizState.currentIndex < subject.questions.length - 1) {
      quizState.currentIndex += 1;
      renderQuizQuestion();
    }
  });

  document.getElementById("submit-quiz-btn").addEventListener("click", submitCurrentQuiz);

  // Gap Analysis Controls
  document.getElementById("gap-subject-filter").addEventListener("change", (e) => {
    appState.selectedGapSubject = e.target.value;
    saveState();
    renderGapAnalysis();
  });

  document.getElementById("retake-subject-btn").addEventListener("click", () => {
    if (appState.selectedGapSubject) {
      startQuiz(appState.selectedGapSubject);
    } else {
      switchTab("assessment");
    }
  });

  // Institution Filters
  document.getElementById("institution-search-input").addEventListener("input", renderInstitutionView);
  document.getElementById("institution-status-filter").addEventListener("change", renderInstitutionView);

  // Event delegation for dynamic buttons inside panels
  document.body.addEventListener("click", (e) => {
    const gotoBtn = e.target.closest("[data-goto-tab]");
    if (gotoBtn) {
      switchTab(gotoBtn.dataset.gotoTab);
      return;
    }

    const startQuizBtn = e.target.closest("[data-start-quiz]");
    if (startQuizBtn) {
      startQuiz(startQuizBtn.dataset.startQuiz);
      return;
    }

    const viewGapBtn = e.target.closest("[data-view-gap]");
    if (viewGapBtn) {
      appState.selectedGapSubject = viewGapBtn.dataset.viewGap;
      saveState();
      switchTab("gaps");
      return;
    }

    const optBtn = e.target.closest("[data-choose-opt]");
    if (optBtn) {
      quizState.answers[quizState.currentIndex] = Number(optBtn.dataset.chooseOpt);
      renderQuizQuestion();
      return;
    }

    const jumpBtn = e.target.closest("[data-jump-q]");
    if (jumpBtn) {
      quizState.currentIndex = Number(jumpBtn.dataset.jumpQ);
      renderQuizQuestion();
      return;
    }

    const completeActBtn = e.target.closest("[data-complete-activity], [data-toggle-activity]");
    if (completeActBtn) {
      const actId = completeActBtn.dataset.completeActivity || completeActBtn.dataset.toggleActivity;
      const targetAct = appState.activities.find((a) => a.id === actId);
      if (targetAct) {
        targetAct.completed = completeActBtn.dataset.completeActivity ? true : !targetAct.completed;
        saveState();
        renderAllViews();
        showToast(targetAct.completed ? "Activity marked completed!" : "Activity moved back to pending.");
      }
      return;
    }

    const drillBtn = e.target.closest("[data-drill-choice]");
    if (drillBtn) {
      const sId = drillBtn.dataset.drillSubject;
      const cId = drillBtn.dataset.drillCid;
      const choice = Number(drillBtn.dataset.drillChoice);
      const concept = SUBJECT_CATALOG[sId].concepts[cId];
      const feedbackEl = document.getElementById(`drill-feedback-${sId}-${cId}`);

      if (choice === concept.drill.correctIndex) {
        feedbackEl.style.color = "var(--strong-text)";
        feedbackEl.textContent = `✓ Correct! ${concept.drill.explanation} Activity marked complete.`;
        const act = appState.activities.find((a) => a.subjectId === sId && a.conceptId === cId);
        if (act && !act.completed) {
          act.completed = true;
          saveState();
          renderDashboard();
          renderProgressTracking();
        }
      } else {
        feedbackEl.style.color = "var(--critical-text)";
        feedbackEl.textContent = `✕ Not quite. ${concept.drill.explanation}`;
      }
      return;
    }

    const assignBtn = e.target.closest("[data-assign-support]");
    if (assignBtn) {
      const studentName = assignBtn.dataset.assignSupport;
      if (!appState.assignedSupportNames.includes(studentName)) {
        appState.assignedSupportNames.push(studentName);
        saveState();
        renderInstitutionView();
        showToast(`Academic support plan assigned to ${studentName}.`);
      }
    }
  });

  // Initial render
  renderAllViews();
})();
