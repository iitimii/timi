export interface LinkItem {
  label: string;
  href: string;
}

export interface TimelineItem {
  role: string;
  org: string;
  location: string;
  period: string;
  bullets?: string[];
  description?: string;
  photos?: { src: string; alt: string; caption: string; width: number; height: number }[];
  image?: string;
  imageAlt?: string;
  monogram?: string;
  organizationUrl?: string;
  supervisor?: { name: string; href: string; affiliation: string; affiliationHref: string };
}

export interface PortfolioProject {
  name: string;
  titleLink?: string;
  kind: string;
  period: string;
  description: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  video?: string;
  collaborators: PublicationAuthor[];
  links: LinkItem[];
}

export interface PublicationAuthor {
  name: string;
  href?: string;
  self?: boolean;
}

export interface Publication {
  title: string;
  titleLink?: string;
  venue: string;
  venuePrefix?: string;
  year: string;
  description: string;
  authors: PublicationAuthor[];
  links: LinkItem[];
  image?: string;
  imageAlt?: string;
  video?: string;
  videoLabel?: string;
}

export interface NewsItem {
  date: string;
  academic?: boolean;
  content?: (string | LinkItem)[];
  before?: string;
  link?: LinkItem;
  after?: string;
}

export interface Writing {
  title: string;
  date: string;
  description: string;
  tags: string[];
  readingTime: string;
  href: string;
  image?: string;
}

export const profile = {
  name: "Timi Owolabi",
  shortName: "Timi Owolabi",
  role: "ML Systems Engineer",
  location: "Waterloo, ON, Canada",
  email: "timi.owolabi@uwaterloo.ca",
  github: "https://github.com/iitimii",
  linkedin: "https://www.linkedin.com/in/timi-owolabi/",
  x: "https://x.com/iitiimii",
  scholar: "https://scholar.google.com/citations?user=mJOLhAcAAAAJ&hl=en",
  avatar: "/timi.jpg",
  cv: "/timi-owolabi-cv.pdf",
  cvTitle: "Timi Owolabi's CV",
  tagline:
    "I like to think of my work as an ML sandwich. The bottom bread is the runtime infrastructure that models run on, things like inference engines and kernels. The middle, whether that's PB&J, chicken, or whatever filling you like, is the model research, architecting, data prep, and training. The top bread is the cloud infrastructure that monitors and serves those models to millions of people, using tools like Google Cloud, AWS, and Kubernetes. In short, I'm interested in building smart ML models and making them go vroom!",
} as const;

export const skillGroups = [
  { label: "Languages & Systems", items: ["Python", "C++", "SQL", "Linux", "Git"] },
  {
    label: "Machine Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "JAX",
      "Hugging Face",
      "MLflow",
      "W&B",
      "LangChain",
      "FastAPI",
      "LLM Inference",
      "Model Compression",
      "llama.cpp",
    ],
  },
  {
    label: "Robotics & Control",
    items: [
      "Reinforcement Learning",
      "Control Theory",
      "Computer Vision",
      "ROS 2",
      "MuJoCo",
      "CasADi",
      "Simulation",
      "Gymnasium",
      "Stable-Baselines3",
    ],
  },
  {
    label: "Cloud & MLOps",
    items: [
      "AWS",
      "Google Cloud",
      "Amazon SageMaker",
      "Vertex AI",
      "Docker",
      "Kubernetes",
      "Helm",
      "Terraform",
      "GitHub Actions",
      "Argo CD",
      "GitOps",
      "Karpenter",
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
    ],
  },
];

export const experience: TimelineItem[] = [
  {
    role: "Platform Engineer (Graduate Trainee)",
    org: "Quidax Technologies",
    location: "Lagos, Nigeria",
    period: "Jan 2026 - Nov 2026",
    bullets: [
      "Optimized AWS EKS autoscaling with Karpenter, increasing CPU utilization from 20% to 50% and memory utilization from 30% to 70%, reducing infrastructure costs by 8% while maintaining reliability.",
      "Modernized legacy manual Kargo deployment workflows by migrating Node, Python, Go, and Java services to reusable GitHub Actions and Argo CD pipelines, helping achieve 98% automated deployment/failover coverage across 1,099 jobs.",
      "Led the engineering track of QuidaxOS, an AI agent that supports Engineering, Product, and Design teams from product discovery to deployment, reducing handoff friction and aligning execution with company objectives.",
    ],
  },
  {
    role: "Founding Machine Learning Engineer",
    org: "Trotta Technologies, Inc",
    location: "San Francisco, California · Remote",
    period: "Jan 2026 - Feb 2026",
    bullets: [
      "Founding engineer and ML team lead on a short-term contract, building the company's AI infrastructure on Google Cloud Vertex AI and shipping a production multi-agent defense system for phishing, deepfake audio, and synthetic video detection.",
      "Developed a self-improving AI threat detection system using LangSmith-hosted agents and anomaly detection neural networks on Google Cloud Run, reducing malicious email and phone call verification time from about 1 hour to under 20 seconds while enabling continuous self-supervised model retraining from production signals.",
    ],
  },
  {
    role: "Lead Machine Learning Engineer",
    org: "Scrella Technologies",
    location: "Lagos, Nigeria",
    period: "Jul 2024 - Dec 2024",
    bullets: [
      "Led a three-person ML team and built the company's AI infrastructure on AWS SageMaker, architecting the full MLOps lifecycle from data collection through production deployment.",
      "Designed and deployed an AI-powered phone inspection pipeline using fine-tuned YOLOv11, CLAHE, spectral analysis, and Google PaliGemma to detect device imperfections from user videos, eliminating manual approval and reducing onboarding review time from 5 minutes to 18 seconds.",
    ],
  },
  {
    role: "Sustainability Intern",
    org: "Schneider Electric",
    location: "Lagos, Nigeria",
    period: "Aug 2023 - Oct 2023",
    organizationUrl: "https://www.se.com/",
    bullets: [
      "Conducted robotics workshops for young students on building a self-driving car.",
      "Partnered with NGOs to deliver STEM tutoring aligned with Schneider Electric's global initiative to empower 1 million youths.",
    ],
  },
];

export const projects: PortfolioProject[] = [
  {
    name: "Spatial Engine",
    titleLink: "https://github.com/iitimii/spatial",
    kind: "Spatial-temporal world engine",
    period: "2026 - Present",
    description:
      "A native runtime being built from scratch in C++20 and Metal for spatial-temporal world models, unifying spatial understanding and generation so anyone can reconstruct and explore physical reality or imagination from edge devices to datacenters.",
    tags: ["C++20", "Metal", "World Models", "Spatial AI"],
    image: "/projects/spatial-engine.webp",
    imageAlt:
      "A sculpted miniature landscape reconstructing from a sparse spatial lattice into solid ivory terrain across translucent temporal slices.",
    collaborators: [{ name: "Timi Owolabi", self: true }],
    links: [{ label: "Code", href: "https://github.com/iitimii/spatial" }],
  },
  {
    name: "LLM Inference Engine",
    titleLink: "https://github.com/iitimii/llm-engine",
    kind: "LLM inference",
    period: "2026 - Present",
    description:
      "An LLM inference engine being built from scratch in C++20, starting with zero-copy tensor views, stride-based reshape, transpose and slicing, aligned storage, and arena allocation.",
    tags: ["C++20", "LLM Inference", "Tensors", "Memory Management"],
    image: "/projects/llm-engine-arena.gif",
    imageAlt: "Arena memory allocation and reset in the C++ inference engine",
    collaborators: [{ name: "Timi Owolabi", self: true }],
    links: [{ label: "Code", href: "https://github.com/iitimii/llm-engine" }],
  },
  {
    name: "Muta",
    titleLink: "https://muta-iq.vercel.app/",
    kind: "Offline AI tutor",
    period: "2026",
    description:
      "Built an offline, personalized AI tutor for CPU-only laptops, optimizing local LLM inference through quantization-aware training and pruning. Used by 200 students and won 3rd place ($5,000) in the 2026 Africa Deep Tech Challenge.",
    tags: ["Python", "C++", "Hugging Face", "llama.cpp"],
    image: "/projects/muta.svg",
    imageAlt: "Muta wordmark",
    collaborators: [{ name: "Timi Owolabi", self: true }],
    links: [{ label: "Website", href: "https://muta-iq.vercel.app/" }],
  },
  {
    name: "Coordinated Control of Multi-Quadrotor Swarms",
    titleLink: "https://github.com/iitimii/Coordinated-Control-of-Multi-Quadrotor-Swarms",
    kind: "Classical and learning-based control",
    period: "2025",
    description:
      "Quadrotor dynamics, trajectory planning, formation control, and collision avoidance evaluated across PID, LQR, MRAC, PPO, and MPC controllers in gym-pybullet-drones.",
    tags: ["Python", "PyTorch", "JAX", "PyBullet", "MPC"],
    image: "/research/quadrotor-swarms.png",
    imageAlt: "Multi-quadrotor swarm control simulation",
    video: "/videos/multi-quadrotor.mp4",
    collaborators: [
      { name: "Timi Owolabi", self: true },
      {
        name: "Chukwudumebi Chukwuma",
        href: "https://ng.linkedin.com/in/chukwudumebi-chukwuma-b481bb275",
      },
      { name: "Oladele Omogboyega", href: "https://github.com/oladele-19" },
      {
        name: "Ayokunle Awelewa",
        href: "https://scholar.google.com/citations?user=gU5hEtMAAAAJ&hl=en",
      },
    ],
    links: [
      {
        label: "Code",
        href: "https://github.com/iitimii/Coordinated-Control-of-Multi-Quadrotor-Swarms",
      },
    ],
  },
  {
    name: "Autonomous Quadcopter",
    titleLink: "https://github.com/iitimii/Autonomous-Drone",
    kind: "Embedded flight control",
    period: "2025",
    description:
      "An ESP32 flight controller with modular sensor drivers, cascaded attitude/rate PID control, motor mixing, receiver decoding, telemetry, and GPS/barometer/IMU/compass sensor fusion.",
    tags: ["C++", "ESP32", "PlatformIO", "PID Control", "Sensor Fusion"],
    image: "/projects/autonomous-drone.jpg",
    imageAlt: "Autonomous quadcopter platform",
    video: "/videos/autonomous-drone.mp4",
    collaborators: [{ name: "Timi Owolabi", self: true }],
    links: [{ label: "Code", href: "https://github.com/iitimii/Autonomous-Drone" }],
  },
  {
    name: "ALOHA Replication with OpenVLA-OFT",
    titleLink: "https://github.com/iitimii/aloha-vla",
    kind: "Bimanual manipulation",
    period: "2025",
    description:
      "A simulation replication of Stanford's ALOHA work, integrating OpenVLA-OFT as the vision-language-action policy for bimanual robotic manipulation.",
    tags: ["Python", "PyTorch", "MuJoCo", "VLA", "Robotics"],
    image: "/projects/aloha-vla.png",
    imageAlt: "Bimanual robot manipulation in simulation",
    video: "/videos/aloha-replication.mp4",
    collaborators: [
      { name: "Timi Owolabi", self: true },
      { name: "Jesse-Paul Osemeke", href: "https://jesse-paul.me/" },
      {
        name: "Omeyimi Mustapha",
        href: "https://ng.linkedin.com/in/omeyimi-mustapha-7b9202289",
      },
    ],
    links: [{ label: "Code", href: "https://github.com/iitimii/aloha-vla" }],
  },
  {
    name: "Affordable 3D-Printed Manipulator",
    titleLink: "https://github.com/iitimii/Affordable-3D-Printed-Manipulator",
    kind: "Accessible robotics",
    period: "2025",
    description:
      "A fully open-source 6-DOF arm designed to match the reach, repeatability, and payload handling of a WidowX 250 S at approximately 2.5% of its cost.",
    tags: ["Python", "ROS 2", "Control Theory", "3D Printing"],
    image: "/projects/manipulator.jpg",
    imageAlt: "Low-cost six-axis 3D-printed robot arm",
    video: "/videos/printed-manipulator.mp4",
    collaborators: [
      { name: "Timi Owolabi", self: true },
      { name: "Victor Oduopara" },
      { name: "Ayotomiwa Oyewumi", href: "https://github.com/PontentialProgrammer" },
      { name: "Isaac Odejimi" },
      {
        name: "Omeyimi Mustapha",
        href: "https://ng.linkedin.com/in/omeyimi-mustapha-7b9202289",
      },
      {
        name: "Queendolin Etta",
        href: "https://www.millenniumfellows.org/fellow/2024/covenant/queendolin-effa-emmanuel-etta",
      },
      {
        name: "Chukwudumebi Chukwuma",
        href: "https://ng.linkedin.com/in/chukwudumebi-chukwuma-b481bb275",
      },
      { name: "Jomiloju Olubosi", href: "https://github.com/Jojumiloju" },
      { name: "Duru Somtochukwu", href: "https://github.com/MobileGamer-hq" },
    ],
    links: [
      {
        label: "Code",
        href: "https://github.com/iitimii/Affordable-3D-Printed-Manipulator",
      },
    ],
  },
  {
    name: "VisionPick",
    titleLink: "https://github.com/iitimii/robot_arm",
    kind: "Vision-based pick and place",
    period: "2025",
    description:
      "Custom MuJoCo and Gymnasium environments with staged PPO policies for reaching, grasping, and lifting, trained in JAX with reward shaping and randomized evaluation.",
    tags: ["Python", "JAX", "MuJoCo", "Gymnasium", "PPO"],
    image: "/projects/visionpick.png",
    imageAlt: "Robot arm learning a pick-and-place task",
    collaborators: [
      { name: "Timi Owolabi", self: true },
      {
        name: "Omeyimi Mustapha",
        href: "https://ng.linkedin.com/in/omeyimi-mustapha-7b9202289",
      },
      { name: "Ayotomiwa Oyewumi", href: "https://github.com/PontentialProgrammer" },
      { name: "Jomiloju Olubosi", href: "https://github.com/Jojumiloju" },
      { name: "Duru Somtochukwu", href: "https://github.com/MobileGamer-hq" },
    ],
    links: [{ label: "Code", href: "https://github.com/iitimii/robot_arm" }],
  },
  {
    name: "TurtleBot",
    titleLink: "https://github.com/iitimii/ROS2-AutonomousRobotCar",
    kind: "Mobile robot localization",
    period: "2024",
    description:
      "A TurtleBot simulated in Gazebo with PID motion control and Extended Kalman Filter localization, built on the ROS 2 ecosystem.",
    tags: ["Python", "ROS 2", "Gazebo", "PID", "EKF"],
    image: "/projects/turtlebot.png",
    imageAlt: "TurtleBot mobile robot simulation",
    collaborators: [{ name: "Timi Owolabi", self: true }],
    links: [{ label: "Code", href: "https://github.com/iitimii/ROS2-AutonomousRobotCar" }],
  },
  {
    name: "CamAI",
    titleLink: "https://github.com/iitimii/Cam-Ai",
    kind: "Real-time action recognition",
    period: "2023",
    description:
      "An AI-powered camera system that tracks people, recognizes actions in real time, and sends emergency alerts for safety, security, and agricultural applications.",
    tags: ["Python", "Computer Vision", "Deep Learning", "OpenCV"],
    image: "/projects/camai.png",
    imageAlt: "CamAI person tracking and action recognition",
    video: "/videos/camai.mp4",
    collaborators: [
      { name: "Timi Owolabi", self: true },
      { name: "Nelson Elijah", href: "https://www.nelsonelijah.com/" },
      { name: "Jesse-Paul Osemeke", href: "https://jesse-paul.me/" },
    ],
    links: [{ label: "Code", href: "https://github.com/iitimii/Cam-Ai" }],
  },
  {
    name: "3D Brain Tumor Segmentation",
    titleLink: "https://github.com/iitimii/Brain-Tumour-Segmentation-with-UNet",
    kind: "Medical computer vision",
    period: "2023",
    description:
      "A U-Net application for segmenting necrotic, edema, and enhancing tumor regions in 3D MRI scans, served through FastAPI and Streamlit with 95% accuracy.",
    tags: ["Python", "TensorFlow", "U-Net", "FastAPI", "Streamlit"],
    image: "/projects/brain-tumor.png",
    imageAlt: "Brain MRI tumor segmentation output",
    collaborators: [
      { name: "Timi Owolabi", self: true },
      {
        name: "Collins Olawale",
        href: "https://www.linkedin.com/in/collins-olawale-210b1a125/",
      },
      {
        name: "Ikeoluwa Ibitoye",
        href: "https://ng.linkedin.com/in/ikeoluwa-ibitoye-04b561268",
      },
    ],
    links: [
      {
        label: "Code",
        href: "https://github.com/iitimii/Brain-Tumour-Segmentation-with-UNet",
      },
      {
        label: "Writing",
        href: "https://medium.com/@timiiowolabi/early-brain-tumor-detection-and-classification-with-computer-vision-638a593267b2",
      },
    ],
  },
  {
    name: "ClothSegNet",
    titleLink: "https://github.com/iitimii/Semantic-Segmentation-for-Clothing",
    kind: "Semantic segmentation",
    period: "2023",
    description:
      "A U-Net model that identifies garment boundaries and segments clothing items from photographs of people.",
    tags: ["Python", "TensorFlow", "U-Net", "OpenCV"],
    image: "/projects/clothsegnet.jpg",
    imageAlt: "Clothing semantic-segmentation example",
    collaborators: [{ name: "Timi Owolabi", self: true }],
    links: [
      {
        label: "Code",
        href: "https://github.com/iitimii/Semantic-Segmentation-for-Clothing",
      },
    ],
  },
];

export const researchExperience: TimelineItem[] = [
  {
    role: "Embodied AI Research Group Lead",
    org: "ML Collective",
    location: "Global · Remote",
    period: "Jun 2026 - Present",
    bullets: [
      "Led a four-author research collaboration, formulating hypotheses, designing experiments, and investigating which components of pretrained video world models are necessary for robot control.",
      "Developed SmolWAM, a 0.88B-parameter world-action model distilled from NVIDIA's Cosmos Policy, using single-frame visual latents, cached language features, 12 of 28 transformer blocks, and one-step action and future-latent prediction.",
      "Achieved 95.5% success across 400 LIBERO episodes after 3.6 GPU-hours of training, with 11× faster inference (624 to 57 ms), 18.5× fewer FLOPs, and 3.2× lower peak GPU memory.",
    ],
  },
  {
    role: "Research Assistant",
    org: "WaySense",
    location: "Oxford, United Kingdom · Remote",
    period: "Mar 2024 - Sep 2024",
    supervisor: {
      name: "Dr. Daniel Omeiza",
      href: "https://danielomeiza.github.io/",
      affiliation: "Oxford Robotics Institute",
      affiliationHref: "https://ori.ox.ac.uk/",
    },
    bullets: [
      "Pioneered the adaptation of the Fast Generalized Subset Scan algorithm to Graph Neural Networks and graph-convolutions, deriving empirical p-values and tail tests to detect anomalous vehicle groups and interpret autonomous-driving decisions.",
      "Modeled autonomous-driving scenes from the Lyft Level 5 dataset as vehicle-interaction graphs, analyzing agent positions, velocities, and lane-change behaviors to improve decision explainability.",
    ],
  },
];

export const publications: Publication[] = [
  {
    title: "SmolWAM: A Latent World-Action Model for Robotic Manipulation on Edge Devices",
    titleLink: "https://smolwam.vercel.app/",
    venue:
      "NeurIPS 2026 Workshop on Robot Learning with World Models: Capabilities, Frontiers, and Challenges; CoRL 2026 Workshop on The Action Gap: Large Generative Models Learn Rich Knowledge; and CoRL 2026 Workshop on Do Robots Need World Models?",
    year: "2026",
    description:
      "SmolWAM is a compact latent world-action model for robotic manipulation, achieving 95.5% success on LIBERO while running 11× faster and using 3.2× less GPU memory than its Cosmos Policy teacher, while retaining future-scene prediction.",
    authors: [
      { name: "Timi Owolabi", self: true },
      { name: "Hikmah Olawore", href: "https://iqmaa.vercel.app/" },
      { name: "Frances Adelakun", href: "https://ng.linkedin.com/in/francesadelakun" },
      {
        name: "Ayotomiwa Oyewumi",
        href: "https://ng.linkedin.com/in/ayotomiwa-oyewumi-300b45285",
      },
    ],
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2610.13740" },
      { label: "Code", href: "https://github.com/iitimii/SmolWAM" },
      { label: "Model", href: "https://huggingface.co/timiiowolabi/SmolWAM" },
      { label: "Website", href: "https://smolwam.vercel.app/" },
      { label: "Talk", href: "https://youtu.be/2TUbTEJ1drY" },
      { label: "Poster", href: "/talks/smolwam-action-gap-poster.pdf" },
    ],
    image: "/research/thumbnails/smolwam-panda-mujoco.webp",
    imageAlt:
      "A locally rendered MuJoCo scene with a Franka Panda arm reaching toward a red cube in a tabletop tray.",
    video: "/videos/smolwam-vs-cosmos.mp4",
    videoLabel: "SmolWAM and Cosmos Policy side-by-side comparison across four LIBERO tasks",
  },
  {
    title:
      "Practical Trade-offs in Neural Network Optimization: Brute Force Search and Gradient Descent",
    titleLink: "https://iopscience.iop.org/article/10.1088/2631-8695/adc5de/meta",
    venue: "Engineering Research Express",
    year: "2025",
    description:
      "A comparison of brute-force and gradient-descent optimization showing complementary trade-offs in accuracy, memory use, and convergence speed.",
    authors: [
      {
        name: "Tobiloba Emmanuel Somefun",
        href: "https://scholar.google.com/citations?user=O3zFs20AAAAJ&hl=en",
      },
      { name: "Timilehin Owolabi", self: true },
      {
        name: "Omowunmi Mary Longe",
        href: "https://www.uj.ac.za/members/dr-omowunmi-mary-longe/",
      },
    ],
    links: [
      {
        label: "Paper",
        href: "https://iopscience.iop.org/article/10.1088/2631-8695/adc5de/pdf",
      },
      {
        label: "Code",
        href: "https://github.com/iitimii/Brute-Force-Optimization-for-Neural-Networks",
      },
    ],
    image: "/research/thumbnails/nn-optimization.webp",
    imageAlt:
      "Copper sampling pins and a sparse white descent path across a sculpted optimization landscape.",
  },
  {
    title: "Fuzzy-PID Controller for Liquid Level Control of Tank Systems",
    titleLink:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=mJOLhAcAAAAJ&authuser=1&citation_for_view=mJOLhAcAAAAJ:2osOgNQ5qMEC",
    venue: "NIPES-Journal of Science and Technology",
    year: "2025",
    description:
      "A Fuzzy-PID controller for single- and double-tank systems that improves handling of nonlinearity, uncertainty, and multivariable disturbances over conventional PID control.",
    authors: [
      {
        name: "Ayokunle Awelewa",
        href: "https://scholar.google.com/citations?user=gU5hEtMAAAAJ&hl=en",
      },
      {
        name: "Kayode Ojo",
        href: "https://scholar.google.com/citations?user=2EfkhzQAAAAJ&hl=en",
      },
      {
        name: "Toluwa Abimbola-Oladejo",
        href: "https://www.linkedin.com/in/toluwa-abimbola-oladejo-9b350b162/",
      },
      { name: "Timilehin Owolabi", self: true },
    ],
    links: [
      {
        label: "Paper",
        href: "https://journals.nipes.org/index.php/jstrissue/article/download/2506/1612",
      },
    ],
    image: "/research/thumbnails/fuzzy-pid.webp",
    imageAlt:
      "Two coupled turquoise water tanks with fuzzy membership curves and a damped control response.",
  },
  {
    title:
      "Enhancing Radiological Imaging for Better Healthcare Outcomes Through High Performance Hybrid Approach",
    titleLink: "https://asric.africa/sites/default/files/2025-02/10%20ES%20Vol.%205%202024.pdf",
    venue: "ASRIC Journal on Engineering Sciences",
    year: "2024",
    description:
      "A hybrid radiological image enhancement method combining unsharp masking, logarithmic transformation, and adaptive histogram equalization.",
    authors: [
      {
        name: "Olumayowa Idowu",
        href: "https://ng.linkedin.com/in/olumayowa-idowu-ba80b644",
      },
      { name: "Haoji Hu", href: "https://person.zju.edu.cn/en/huhaoji" },
      {
        name: "Amusa Akinwale",
        href: "https://funaab.edu.ng/staff/amusa-kamoli-akinwale/",
      },
      {
        name: "Abolaji Ilori",
        href: "https://scholar.google.com/citations?user=BpJKdbAAAAAJ&hl=en",
      },
      { name: "Zou Xingze" },
      { name: "Yubin Wang" },
      { name: "Aiyedun Rasheed", href: "https://www.linkedin.com/in/rasheedaiyedun/" },
      { name: "Timilehin Owolabi", self: true },
    ],
    links: [
      {
        label: "Paper",
        href: "https://asric.africa/sites/default/files/2025-02/10%20ES%20Vol.%205%202024.pdf",
      },
    ],
    image: "/research/thumbnails/radiological-imaging.webp",
    imageAlt:
      "An X-ray-style hand revealed with increasing clarity across layered image-processing planes.",
  },
  {
    title: "Energy Optimization Algorithm for Reducing Energy Consumption in a Smart Home",
    titleLink: "https://ieeexplore.ieee.org/abstract/document/10379321/",
    venue: "IEEE ICMEAS",
    year: "2023",
    description:
      "A smart-home automation algorithm combining appliance scheduling with environmental sensing, achieving up to 68% energy savings in simulation.",
    authors: [
      {
        name: "Tobiloba Somefun",
        href: "https://scholar.google.com/citations?user=O3zFs20AAAAJ&hl=en",
      },
      { name: "Nelson Elijah", href: "https://www.nelsonelijah.com/" },
      { name: "Adrian Egbewe Igho-Orere", href: "https://ng.linkedin.com/in/adrian-igho-orere" },
      { name: "Timilehin Owolabi", self: true },
      {
        name: "Comfort Somefun",
        href: "https://ace.covenantuniversity.edu.ng/ra-student.php?user=42",
      },
      {
        name: "Samson Ongbali",
        href: "https://scholar.google.com/citations?user=lDAAR6wAAAAJ&hl=en",
      },
    ],
    links: [
      {
        label: "Paper",
        href: "https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=10379321",
      },
    ],
    image: "/research/thumbnails/energy-optimization.webp",
    imageAlt:
      "A miniature smart home with an illuminated occupied room, dim unused room, and timed appliance circuits.",
  },
];

export const impact: TimelineItem[] = [
  {
    org: "CoRL 2026 Workshops",
    role: "Reviewer",
    location: "Global · Remote",
    period: "2026",
    description:
      "Served as a peer reviewer for the CoRL 2026 workshops “Pretrain to Adapt” and “Do Robots Need World Models?”",
    monogram: "CR",
  },
  {
    org: "The Classroom Project",
    role: "Founder",
    location: "Lagos and Abuja, Nigeria",
    period: "2026 - Present",
    description:
      "Provide mentorship, learning resources, and hands-on STEM support to underserved secondary schools in Lagos and children at the Durumi IDP camp in Abuja.",
    photos: [
      {
        src: "/impact/classroom-project.jpg",
        alt: "The Classroom Project team with children and donated desks at the Durumi IDP camp.",
        caption: "Durumi IDP camp, Abuja",
        width: 1280,
        height: 960,
      },
      {
        src: "/impact/classroom-project-2.jpg",
        alt: "The Classroom Project team with learning resources outside Okun Ajah Community Senior Secondary School.",
        caption: "Okun Ajah, Lagos",
        width: 2000,
        height: 1500,
      },
    ],
    image: "/organizations/classroom-project.webp",
    imageAlt: "The Classroom Project logo",
    organizationUrl: "https://www.linkedin.com/company/113221087",
  },
  {
    org: "Robotics Research Team, Google Developer Groups on Campus",
    role: "Founder & Lead",
    location: "Ogun, Nigeria",
    period: "2024 - 2025",
    description:
      "Founded and led the campus robotics research team, working on reinforcement learning, vision-language-action models, and low-cost robotic systems.",
    image: "/organizations/covenant.png",
    imageAlt: "Covenant University logo",
  },
  {
    org: "Association of Electrical and Information Engineering Students",
    role: "President",
    location: "Ogun, Nigeria",
    period: "Sep 2024 - Aug 2025",
    description:
      "Led a 20-member executive team serving 2,000+ engineering students and founded a mentorship program pairing junior students with seniors for academic and career guidance.",
    image: "/organizations/covenant.png",
    imageAlt: "Covenant University logo",
    organizationUrl: "https://www.instagram.com/aeies_cu/",
  },
  {
    org: "Machine Learning Education",
    role: "Volunteer",
    location: "Lagos, Nigeria",
    period: "Aug 2023 - Present",
    description:
      "Taught and mentored students in machine learning and robotics through the Association of Professional Women Engineers of Nigeria, Project Cage Technologies, Google Developer Groups, the Robotics and Artificial Intelligence Innovators Network, and the National Centre for Artificial Intelligence and Robotics.",
    monogram: "ML",
  },
  {
    org: "Enactus",
    role: "Member (National Champions)",
    location: "Ogun, Nigeria",
    period: "May 2021 - May 2023",
    description:
      "Contributed to the national champion team's sustainability projects, developing a soil-nutrient sensor and supporting recycled road tiles and reusable food packaging.",
    image: "/organizations/enactus.webp",
    organizationUrl: "https://enactus.org/",
  },
];

export const writings: Writing[] = [
  {
    title: "Tensors Are Just Lenses",
    date: "Oct 5, 2026",
    description:
      "Building the tensor foundations of a C++ LLM inference engine: shared storage, strides, zero-copy views, and memory allocation, explained through animated examples.",
    tags: ["C++", "Tensors", "LLM Inference", "Memory Management"],
    readingTime: "9 min read",
    href: "https://medium.com/@timiowolabi/tensors-are-just-lenses-881df81ceea8",
    image: "/writings/tensors-are-just-lenses.gif",
  },
];

export const news: NewsItem[] = [
  {
    date: "Jan 2027",
    academic: true,
    content: [
      "Started my Master of Engineering in Electrical and Computer Engineering at the ",
      { label: "University of Waterloo", href: "https://uwaterloo.ca/" },
      ".",
    ],
  },
  {
    date: "Dec 2026",
    academic: true,
    content: [
      "I gave the talk ",
      {
        label: "SmolWAM: Making World-Action Models Fast Enough for Real-Time Control",
        href: "https://docs.google.com/presentation/d/1I4jxBVgeT726-y67OGHU0SUh3bxmXZwSpCRrwak4ido/edit?usp=sharing",
      },
      " at the ML Lagos Technical Session.",
    ],
  },
  {
    date: "Nov 2026",
    academic: true,
    content: [
      "I presented SmolWAM as a ",
      { label: "poster", href: "/talks/smolwam-action-gap-poster.pdf" },
      " at ",
      { label: "The Action Gap workshop", href: "https://actiongapworkshop.github.io/" },
      " at CoRL.",
    ],
  },
  {
    date: "Nov 2026",
    academic: true,
    before:
      "SmolWAM was also accepted to the CoRL 2026 workshops “Do Robots Need World Models?” and “The Action Gap: Large Generative Models Learn Rich Knowledge”.",
  },
  {
    date: "Oct 2026",
    academic: true,
    before: "I presented Muta at Moonshot by TechCabal.",
  },
  {
    date: "Oct 2026",
    academic: true,
    before:
      "Muta finished as second runner-up in the Africa Deep Tech Challenge (ADTC) and won $5,000.",
  },
  {
    date: "Oct 2026",
    academic: true,
    before:
      "Our paper “SmolWAM: A Latent World-Action Model for Robotic Manipulation on Edge Devices” was accepted to the NeurIPS 2026 Workshop on Robot Learning with World Models: Capabilities, Frontiers, and Challenges.",
  },
  {
    date: "Sept 2026",
    academic: true,
    before: "Muta reached the finals of the Africa Deep Tech Challenge.",
  },
  {
    date: "Jul 2026",
    academic: true,
    before: "The State of Robotics in Africa (SORA) report was released. Check it out ",
    link: { label: "here ↗", href: "https://afrob.org/report/" },
  },
  {
    date: "Nov 2025",
    academic: true,
    before: "Our paper ",
    link: {
      label: "Fuzzy-PID Controller for Liquid Level Control of Tank Systems ↗",
      href: "https://journals.nipes.org/index.php/jstrissue/article/download/2506/1612",
    },
    after: " was published in the NIPES-Journal of Science and Technology.",
  },
  { date: "Aug 2025", academic: true, before: "Graduated with First Class Honours." },
  {
    date: "Aug 2025",
    before:
      "Gave the talk “From Campus to Career: Navigating the Engineering Journey” to the Redeemer's University Electrical Engineering Students Association.",
  },
  {
    date: "Mar 2025",
    academic: true,
    before: "Our paper ",
    link: {
      label:
        "Practical Trade-offs in Neural Network Optimization: Brute Force Search and Gradient Descent ↗",
      href: "https://iopscience.iop.org/article/10.1088/2631-8695/adc5de/meta",
    },
    after: " was accepted and published in Engineering Research Express.",
  },
  {
    date: "Oct 2024",
    academic: true,
    before: "Our paper ",
    link: {
      label:
        "Enhancing Radiological Imaging for Better Healthcare Outcomes Through High Performance Hybrid Approach ↗",
      href: "https://asric.africa/sites/default/files/2025-02/10%20ES%20Vol.%205%202024.pdf",
    },
    after: " was published in the ASRIC Journal on Engineering Sciences.",
  },
  {
    date: "Aug 2024",
    academic: true,
    before: "Gave the talk ",
    link: {
      label: "AI: Our Current Reality and Future Trajectory ↗",
      href: "/talks/nse-abeokuta-ai-training.pdf",
    },
    after: " to the Nigerian Society of Engineers.",
  },
  {
    date: "Jul 2024",
    academic: true,
    before: "Received a finalist award in the Pan-African Robotics Competition.",
  },
  {
    date: "Apr 2024",
    academic: true,
    before: "Gave the talk ",
    link: {
      label: "Deep Learning: Neural Networks ↗",
      href: "/talks/deep-learning-neural-networks.pdf",
    },
    after: " to the Association of Professional Women Engineers of Nigeria.",
  },
  {
    date: "Dec 2023",
    academic: true,
    before: "Our paper ",
    link: {
      label: "Energy Optimization Algorithm for Reducing Energy Consumption in a Smart Home ↗",
      href: "https://ieeexplore.ieee.org/abstract/document/10379321/",
    },
    after: " was published at IEEE ICMEAS.",
  },
  {
    date: "Oct 2021",
    before: "Received the Founder's Award for Best WASSCE Result at Wellspring College.",
  },
  {
    date: "Oct 2020",
    before: "Graduated as valedictorian of the Department of Science at Wellspring College.",
  },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "writings", label: "Writings" },
  { id: "talks", label: "Talks" },
  { id: "impact", label: "Impact" },
  { id: "news", label: "News" },
] as const;

export const education: TimelineItem[] = [
  {
    role: "Master of Engineering, Electrical and Computer Engineering",
    org: "University of Waterloo",
    location: "Waterloo, ON, Canada",
    period: "Jan 2027 - Present",
  },
  {
    role: "Bachelor of Engineering, Electrical and Electronics Engineering",
    org: "Covenant University",
    location: "Ogun, Nigeria",
    period: "Sep 2020 - Aug 2025",
    bullets: [
      "First Class Honours · GPA: 4.85/5.0 · Top 2% in Department.",
      "Thesis: Coordinated Control of Quadrotor Swarms: Classical, Adaptive, and Learning-Based Methods.",
    ],
  },
];

export const talks = [
  {
    title: "SmolWAM: Making World-Action Models Fast Enough for Real-Time Control",
    organization: "ML Lagos Technical Session",
    date: "Dec 2026",
    href: "https://docs.google.com/presentation/d/1I4jxBVgeT726-y67OGHU0SUh3bxmXZwSpCRrwak4ido/edit?usp=sharing",
    links: [
      { label: "Video", href: "https://youtu.be/2TUbTEJ1drY" },
      {
        label: "Slides",
        href: "https://docs.google.com/presentation/d/1I4jxBVgeT726-y67OGHU0SUh3bxmXZwSpCRrwak4ido/edit?usp=sharing",
      },
    ],
  },
  {
    title: "SmolWAM: A Latent World-Action Model for Robotic Manipulation on Edge Devices",
    organization: "The Action Gap Workshop, CoRL",
    date: "Nov 2026",
    href: "/talks/smolwam-action-gap-poster.pdf",
  },
  {
    title: "Muta: An Offline AI Tutor for African Students",
    organization: "Moonshot by TechCabal",
    date: "Oct 2026",
  },
  {
    title: "Neural Networks",
    organization: "TRI AI",
    date: "Aug 2026",
  },
  {
    title: "From Campus to Career: Navigating the Engineering Journey",
    organization: "Redeemer’s University Electrical Engineering Students Association",
    date: "Aug 2025",
  },
  {
    title: "Fuzzy-PID Controller for Liquid Level Control of Tank Systems",
    organization:
      "International Conference on Science, Engineering and Business for Driving Sustainable Development Goals (SEB4SDG)",
    date: "Jul 2025",
  },
  {
    title: "AI: Our Current Reality and Future Trajectory",
    organization: "Nigerian Society of Engineers",
    date: "Aug 2024",
    href: "/talks/nse-abeokuta-ai-training.pdf",
  },
  {
    title: "Deep Learning: Neural Networks",
    organization: "Association of Professional Women Engineers of Nigeria",
    date: "Apr 2024",
    href: "/talks/deep-learning-neural-networks.pdf",
  },
];
