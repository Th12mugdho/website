/* ============================================================
   knowledge.js — everything the site's question box knows about
   Tasneemul. ONE source of truth, used two ways:

   • AI mode (server.js): the whole list goes into Claude's system
     prompt. Claude may only state facts about Tasneemul that are
     written here, so keep it accurate and up to date.
   • Offline mode (rag.js, when the backend is unreachable): each
     entry is a searchable chunk; `keywords` boost matching.

   After editing, restart / redeploy server.js so the AI picks it up.
============================================================ */

window.KNOWLEDGE_BASE = [
  {
    id: "summary",
    category: "About",
    keywords: ["who", "about", "summary", "background", "intro", "engineer"],
    text: "Md. Tasneemul Hassan is a final-year Electrical and Electronic Engineering student at BRAC University in Dhaka, finishing in January 2027. Tasneemul works on robotics, embedded systems and simulation, is one of the five people building Payra, a delivery drone that never lands, and is President of the BRAC University Electrical and Electronic Club (BUEEC)."
  },
  {
    id: "testimonials",
    category: "Testimonials",
    keywords: ["testimonial", "recommendation", "reference", "review", "quote", "endorsement"],
    text: "For references or recommendations from Tasneemul's professors, mentors, and collaborators, or to discuss this work, the best route is reaching out via email (tasneemulhassan12@gmail.com) or LinkedIn."
  },
  {
    id: "education",
    category: "Education",
    keywords: ["education", "university", "degree", "school", "hsc", "ssc", "brac"],
    text: "Tasneemul is finishing a BSc in Electrical and Electronic Engineering at BRAC University, graduating in January 2027. Before that came HSC and SSC in Science at Rajshahi University School, both with 5.00 out of 5.00."
  },
  {
    id: "payra",
    category: "Robotics · FYDP",
    keywords: ["payra", "drone", "uav", "hexacopter", "delivery", "fydp", "final year", "px4", "pixhawk", "esp32", "ros2", "gazebo"],
    text: "Payra (পায়রা, Bangla for pigeon) is a delivery drone that never lands. It finds a printed ArUco marker, hovers above it and lowers the box on a rope. It is a five-person final-year project at BRAC University, and Tasneemul works on the simulation: the Gazebo world and the physics of the box on its rope. The team compared two boxes. One with stabilising fans swung 5 degrees in a simulated 4 m/s gust but left 8% battery. One with only fins swung 21 degrees and left 16%. They chose the fins because that box is lighter, cheaper, simpler and the only one to meet the 15% battery reserve. The real drone (ZD850 hexacopter, Pixhawk 6C Pro, 1.5 kg payload) has made its first flights. Code: https://github.com/Th12mugdho/Payra-Simulation Video: https://youtu.be/VV3mfUrWGZs"
  },
  {
    id: "mechahex",
    category: "Robotics",
    keywords: ["mechahex", "hexapod", "six-legged", "gait", "arduino", "walking robot"],
    text: "MechaHex is a six-legged walking robot with 20 servos, built by a team of three in 2024. Tasneemul led the mechanical and simulation side. It walks with a tripod gait, streams live video from a camera on a gimbal, and reads temperature, humidity and gas sensors. Video: https://youtu.be/S6IN6HmjT4M Project page: https://th12mugdho.github.io/MechaHex/ Code: https://github.com/Th12mugdho/Hexa-Pod"
  },
  {
    id: "surveillance",
    category: "Robotics · Embedded",
    keywords: ["surveillance", "raspberry pi", "flask", "camera", "streaming", "video"],
    text: "Tasneemul built a live surveillance node on a Raspberry Pi Zero 2W paired with a Flask-based web app for real-time video streaming and remote monitoring."
  },
  {
    id: "esp32-kit",
    category: "Electronics",
    keywords: ["esp32", "trainer", "kit", "embedded", "pcb", "oled", "esp-now", "joystick", "microcontroller"],
    text: "The ESP32 trainer kit is one board with five experiments, picked from a small screen with four buttons: sensor readings over Wi-Fi, LEDs that react to distance, motor speed control, waveform output and a wireless joystick. The working prototype is soldered by hand, and a custom circuit board has been designed for it. Parts cost about 6,630 taka. Code and board files: https://github.com/Th12mugdho/esp32-trainer-kit"
  },
  {
    id: "led-flasher",
    category: "Electronics",
    keywords: ["555", "flasher", "altium", "pcb", "led"],
    text: "The LED flasher board is a 555 timer circuit and its power supply, laid out in Altium for a course. Files: https://github.com/Th12mugdho/esp32-trainer-kit/tree/main/sub-projects/led-flasher-pcb"
  },
  {
    id: "human-detection",
    category: "Computer Vision",
    keywords: ["human detection", "person detection", "webcam", "hog", "opencv", "email", "alert", "aruco", "calibration"],
    text: "Tasneemul built a human detection app in Python. It watches a webcam with OpenCV's people detector, and pressing S while a person is in view takes four photos and emails them. Code: https://github.com/Th12mugdho/Human_Detection"
  },
  {
    id: "gnn-bert",
    category: "Machine Learning",
    keywords: ["gnn", "bert", "graph neural network", "music", "multimodal", "fma", "genre", "tagging", "cross-attention", "deep learning"],
    text: "With one classmate, for a neural networks course (CSE425 / EEE474 / CSE715), Tasneemul built GNN-BERT for Music Context Understanding, a model that predicts a song's tags. Each song is cut into 5-second pieces that form a graph read by GraphSAGE, DistilBERT reads the title, artist and album (genre and tags are left out so the answer can't leak), and cross-attention joins the two. It uses 2,570 Free Music Archive songs and 50 tags, with no artist in more than one split. Test macro-F1: text only 0.763, cross-attention 0.723, simple join 0.664, audio only 0.124. Cross-attention had the best AUC-PR (0.879). Code: https://github.com/Th12mugdho/gnn-bert-music-context"
  },
  {
    id: "churn",
    category: "Machine Learning",
    keywords: ["churn", "telco", "customer", "segmentation", "knn", "logistic regression", "k-means", "clustering", "data analysis"],
    text: "For EEE 472L (Artificial Intelligence Laboratory), Tasneemul worked in a team of three to predict which customers leave a phone company, using the Telco Customer Churn dataset (7,043 customers, 26.5% of whom left). The neural network did best, with 81% accuracy and 314 of 561 leavers caught in the test set. Logistic regression reached 78% accuracy and KNN 74%. K-Means split the customers into four groups. Code: https://github.com/Th12mugdho/telco-churn-prediction-analysis"
  },
  {
    id: "alarm-clock",
    category: "Digital Design",
    keywords: ["systemverilog", "verilog", "rtl", "alarm clock", "pwm", "testbench", "synthesis", "fpga", "digital design"],
    text: "For EEE411L (VLSI Design), Tasneemul worked in a group of five on a 24-hour digital alarm clock, taken from SystemVerilog code to a chip layout. It was simulated in Cadence Xcelium, synthesised with Genus (180 cells, about 419 square micrometres) and laid out in Innovus with no design rule violations. The alarm lasts one minute. Code: https://github.com/Th12mugdho/digital-alarm-clock"
  },
  {
    id: "sram-controller",
    category: "Digital Design",
    keywords: ["vhdl", "sram", "memory controller", "fsm", "state machine", "xilinx", "ise", "artix", "fpga", "eee413", "digital system design"],
    text: "For EEE413 (Digital System Design, Summer 2026), Tasneemul built a VHDL controller for an 8-word by 8-bit asynchronous SRAM. A four-state Moore machine (idle, read, write, done) sequences the active-low chip, output and write enables, holds the address and data steady, and drives the shared data bus only while writing; a read wins if both requests arrive together. A self-checking testbench passed 10 of 10 tests. Xilinx ISE 14.7 synthesised it for an Artix-7 with 15 registers and 14 LUTs and an estimated Fmax of about 655 MHz before place and route. Code: https://github.com/Th12mugdho/VHDL-SRAM-Controller"
  },
  {
    id: "bdsl",
    category: "Machine Learning",
    keywords: ["sign language", "bengali sign language", "bdsl", "ku-bdsl", "cnn", "squeeze-and-excitation", "se block", "swin", "transformer", "shap", "tflite", "tensorflow", "keras", "data leakage", "computer vision"],
    text: "Tasneemul re-implemented, in TensorFlow/Keras, the CNN with Squeeze-and-Excitation blocks from the 2024 Sensors paper Bengali-Sign (Raihan et al.). It recognises the 30 static hand signs of the Bengali Sign Language alphabet from one 36 by 36 photo, trained on the KU-BdSL dataset (1,500 photos, 50 per sign) with 10x augmentation. It has about 5.8 million parameters. It reached 100% validation accuracy (the paper reports 99.86%) and a pretrained Swin Transformer baseline reached 99.67%. Because two very different models both score near-perfect, Tasneemul argues the test is flawed: augmenting before splitting puts near-copies of each photo in both training and validation. The project adds a leak-free evaluation mode that splits first, SHAP explanations and TensorFlow Lite export for phones. Code: https://github.com/Th12mugdho/Bengali-Sign-Language-Recognition"
  },
  {
    id: "github",
    category: "GitHub",
    keywords: ["github", "repositories", "code", "repo", "source"],
    text: "Tasneemul's code is on GitHub at https://github.com/Th12mugdho, including the Payra simulation, the ESP32 trainer kit, MechaHex, human detection, the music genre model, the churn analysis, the Bengali sign language model, the SystemVerilog alarm clock and the VHDL SRAM controller."
  },
  {
    id: "filters",
    category: "Electronics",
    keywords: ["filter", "mfb", "twin-t", "bode", "analog", "eee308", "circuits"],
    text: "For EEE308 (Electronic Circuits II), Tasneemul worked on active filter design using Multiple Feedback (MFB) and Twin-T topologies, deriving transfer functions and Bode plots, with interactive Chart.js visualizations."
  },
  {
    id: "vlsi",
    category: "Electronics",
    keywords: ["cmos", "vlsi", "elmore", "delay", "transistor", "sizing", "kmap", "boolean"],
    text: "Tasneemul studied CMOS/VLSI digital circuit design, including Elmore delay modeling, transistor sizing for pull-up/pull-down networks, and Boolean minimization using Karnaugh maps."
  },
  {
    id: "signals",
    category: "Electronics",
    keywords: ["fourier", "laplace", "signals", "modulation", "vhdl", "am"],
    text: "Tasneemul has worked through signals-and-systems problem sets covering Fourier series/transforms, AM modulation-demodulation, Laplace transforms, and VHDL event-driven simulation with transport delays."
  },
  {
    id: "paper1",
    category: "Publications",
    keywords: ["biceptron", "publication", "paper", "ieee", "icict", "hebbian", "forward pass", "backpropagation"],
    text: "Tasneemul co-authored 'Biologically Inspired Network Design to Train Only Through Forward Pass' (IEEE ICICT 2024, Dhaka), introducing the Biceptron architecture, which integrates Hebbian learning and brain-criticality theory with a custom Connection Adjustment module and binary activation function to train neural networks without backpropagation. Published on IEEE Xplore: https://ieeexplore.ieee.org/document/10839663"
  },
  {
    id: "paper2",
    category: "Publications",
    keywords: ["g-buffer", "super-resolution", "rendering", "array", "elsevier", "fgsr", "film", "albedo"],
    text: "Tasneemul co-authored 'G-Buffer-Guided Feature Modulation for Lightweight Rendered Image Super-Resolution' with Md. Shahariar Hossain and Amirul Islam, published open access in Array (Elsevier), Volume 32, December 2026, article 101324 (https://www.sciencedirect.com/science/article/pii/S2590005626006478). It proposes a dual-image guided super-resolution framework for rendered frames that uses G-buffer albedo alongside the low-resolution color buffer, comparing convolution, attention, and FiLM-based designs. The FiLM-based FGSR-L model achieves the highest mean PSNR/SSIM across three scales and beats SwinIR by 1.82 dB at x4, and an 11,000-pair RGB-albedo dataset is released."
  },
  {
    id: "fabotronix",
    category: "Experience",
    keywords: ["fabotronix", "instructor", "teaching", "internship", "intern", "job", "work", "experience", "course", "ros"],
    text: "Tasneemul has been a Robotics Instructor (Intern) at FaboTronix in Dhaka since August 2026. Tasneemul designed a 16-class advanced robotics and artificial intelligence course and wrote the complete course material, teaches it through hands-on classes, and does research and development on robotics hardware and software."
  },
  {
    id: "bsrm",
    category: "Experience",
    keywords: ["bsrm", "industrial", "training", "trainee", "attachment", "steel", "plc", "scada", "siemens", "substation", "experience", "vfd"],
    text: "In August 2026 Tasneemul was an Industrial Trainee at the BSRM Steel Plant in Mirsharai, Chattogram, through the BSRM–BRAC University Experiential Learning Program. Tasneemul studied steel production and the operation of a 230 kV substation, including protection relays and solar power integration, examined industrial automation with Siemens PLCs, SCADA, motor starters and drives, and completed industrial safety training."
  },
  {
    id: "leadership-bueec",
    category: "Leadership",
    keywords: ["president", "bueec", "club", "leadership", "electrical electronics club"],
    text: "Tasneemul has been President of the BRAC University Electrical and Electronic Club (BUEEC) since February 2026, after serving as Assistant Director of Research and Development. Tasneemul directs research initiatives, managed the club's role in the BSRM School of Engineering inauguration ceremony 2025, led workshops on embedded systems and machine learning, directed Spectra 3.0, organized the Intra EEE Football Tournament 2026, organized a Robotics Outreach Program at KB School, Bangladesh Agricultural University, Mymensingh, coordinated an online seminar on satellite-based tracking of electricity access in Bangladesh with a University of Michigan keynote speaker, and represented the club at the Club Leadership Bootcamp 2026."
  },
  {
    id: "leadership-other",
    category: "Leadership",
    keywords: ["natural sciences club", "robotics club", "apprentice", "director", "event management"],
    text: "Tasneemul was Director of Event Management at the BRAC University Natural Sciences Club (Dec 2024–Dec 2025): co-managing its football team to runner-up in the BRAC University Football League Season 11, organizing outreach such as the 'Sunshine & Strength: Vitamin D Awareness Drive' (over 200 students) and increasing club engagement by 30%. Tasneemul was also Apprentice of Research and Project Management at the Robotics Club of BRAC University (Oct 2022–Feb 2026), teaching school students about line-follower and soccer robots at the Robobytes workshop (BRAC Hope Festival 2023) and organizing the national robotics competition Traction 2025. Tasneemul is a Bronze Standard Awardee of The Duke of Edinburgh's International Award (May 2023 – February 2024)."
  },
  {
    id: "achievements",
    category: "Achievements",
    keywords: ["award", "honor", "champion", "runner-up", "finalist", "competition", "nhspc", "olympiad", "orion", "bcsir"],
    text: "Tasneemul's honors include 7th-rank Finalist at the National High School Programming Contest (2020), with selection for the national camp; 1st Runner-up in the House of Physics at the Orion International Summit (2020); Finalist at the National Physics Olympiad (2020); Champion at the BCSIR Science Fest (2020); and Student of the Year at Rajshahi University School (2018)."
  },
  {
    id: "cocurricular",
    category: "Co-curricular",
    keywords: ["duke of edinburgh", "mun", "cricket", "editor", "delegate", "volunteer", "certificate", "certification", "training", "course"],
    text: "Tasneemul earned the Bronze Standard of The Duke of Edinburgh's International Award (2024), was Volunteer Lead at the inauguration of the BSRM School of Engineering at BRAC University, was Editor-in-Chief of Tigers Cricket, a digital sports desk (2020–2022), represented Sudan (WHO) and Uganda (UNICEF) as a delegate at International MUN (2021), and was a School Ambassador for Pen Science (2020–2021). Training and certificates include the BRAC University Club Leadership Bootcamp (2026), Basics of Computer Vision for Robotics from LASSET (2024), UAVBUZZ: Practical Approach to Building UAV from the IEEE Aerospace and Electronic Systems Society (2023), Google's Introduction to Generative AI and Introduction to Responsible AI (2025), and Speak Bold from the BRAC University Communication and Language Club (2024)."
  },
  {
    id: "skills",
    category: "Skills",
    keywords: ["skills", "toolchain", "stack", "programming", "languages", "tools", "matrix", "proficiency"],
    text: "Tasneemul's toolchain spans C++, Python & NumPy, ROS2 and Gazebo, PX4 Autopilot, Arduino/ESP32, SPICE/PCB design, CMOS/VLSI, and applied machine learning. They fall into three groups: Embedded & Firmware (Arduino/ESP32, Pixhawk/PX4, Raspberry Pi — applied in projects), Simulation & Hardware Design (ROS2/Gazebo applied in projects; SPICE, PCB design, and CMOS/VLSI from coursework and labs), and Software & ML (C++ and Python/NumPy applied in projects, machine learning applied in research). Languages: English, Bengali and Spanish."
  },
  {
    id: "contact",
    category: "Contact",
    keywords: ["contact", "email", "linkedin", "github", "reach", "hire", "connect"],
    text: "You can reach Tasneemul at tasneemulhassan12@gmail.com, on LinkedIn at https://www.linkedin.com/in/tasneemulhassan12/ or on GitHub at https://github.com/Th12mugdho. Tasneemul is looking for work in robotics, embedded systems or research."
  }
];
