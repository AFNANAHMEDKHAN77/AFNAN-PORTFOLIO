import campusNavImg from '@/assets/projects/campus-nav.jpg'
import smartVisitorImg from '@/assets/projects/smart-visitor-counter.jpg'
import veloraImg from '@/assets/projects/velora.jpg'
import iplAnalyticsImg from '@/assets/projects/ipl-analytics.png'
import costThresholdImg from '@/assets/projects/cost-threshold-alarm.png'
import downloadVerifierImg from '@/assets/projects/download-verifier.jpg'
import smartParkingImg from '@/assets/projects/smart-parking.jpg'

export const PROJECTS_DATA = {
  eyebrow: '03 / Projects',
  heading: 'SELECTED WORK',
  subtitle:
    'Ideas transformed into practical applications through experimentation, engineering and continuous learning.',
  featuredLabel: 'Featured Projects',
  additionalLabel: 'Additional Projects',
}

export const FEATURED_PROJECTS = [
  {
    id: 'campus-nav',
    index: '01',
    tier: 'featured',
    title: 'Smart Campus Navigation & Student Tracking System',
    status: 'Live Web App · PWA',
    isSimulated: false,
    role: 'Individual Developer',
    demoUrl: 'https://sru-campus-nav.onrender.com',
    repoStatus: 'Private repository',
    image: campusNavImg,
    imageAlt:
      'SR University Smart Campus Navigation interface showing campus search, quick-access landmarks, and satellite map view',
    description:
      'A campus navigation and safety platform featuring interactive maps, Dijkstra shortest-path routing, turn-by-turn directions, consent-based student location sharing and an administrative safety dashboard.',
    problemSolved:
      'Large university campuses can be difficult to navigate for students and visitors while also making safety coordination challenging. This platform brings interactive routing and opt-in location visibility into a single installable web application.',
    keyFeatures: [
      'Interactive campus map built with Leaflet.js',
      'Dijkstra shortest-path routing with turn-by-turn directions',
      'Consent-based student location sharing',
      'Administrative safety dashboard backed by MongoDB Atlas',
      'Progressive Web App (PWA) support for convenient mobile access',
    ],
    technologies: [
      'Node.js',
      'Express.js',
      'Leaflet.js',
      'MongoDB Atlas',
      'JavaScript',
      'PWA',
    ],
  },
  {
    id: 'smart-visitor-counter',
    index: '02',
    tier: 'featured',
    title: 'Smart Visitor Counter',
    status: 'Cloud Prototype · Simulated',
    isSimulated: true,
    disclosure:
      'Simulation disclosure: Visitor events are simulated in software and no physical ESP32 hardware is connected.',
    role: 'Individual Developer',
    demoUrl: null,
    repoStatus: 'Private repository',
    image: smartVisitorImg,
    imageAlt:
      'SmartCounter cloud monitoring dashboard showing total recorded count of 95 and AWS-connected control center',
    description:
      'A cloud-connected visitor counting prototype that processes simulated visitor events through AWS IoT Core, Lambda and DynamoDB, displaying persistent counts on a web dashboard.',
    problemSolved:
      'Demonstrates how event-driven serverless cloud pipelines can ingest, process, persist and surface real-time-style counting data without managing dedicated backend servers or requiring physical hardware during prototyping.',
    keyFeatures: [
      'Simulated visitor event ingestion through AWS IoT Core',
      'Serverless event processing with AWS Lambda',
      'Persistent count storage in Amazon DynamoDB',
      'REST API integration via AWS API Gateway',
      'Static web dashboard hosted on Amazon S3',
    ],
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'AWS S3',
      'API Gateway',
      'Lambda',
      'IoT Core',
      'DynamoDB',
    ],
  },
  {
    id: 'velora',
    index: '03',
    tier: 'featured',
    title: 'Velora — Luxury Global Travel Platform',
    status: 'Full-Stack Web App',
    isSimulated: false,
    role: 'Individual Developer',
    demoUrl: null,
    repoStatus: 'Private repository',
    image: veloraImg,
    imageAlt:
      'Velora luxury travel platform showing destination filtering, Kyoto feature card, and interactive satellite map',
    description:
      'An interactive luxury travel discovery platform featuring 80 curated destinations, hotel discovery, interactive maps, destination filtering and three-day travel itineraries.',
    problemSolved:
      'Brings destination inspiration, geographic context, accommodation discovery and structured three-day itineraries together in one browsable experience instead of scattering travel research across separate tools.',
    keyFeatures: [
      '80 curated global destinations with structured discovery views',
      'Interactive map exploration powered by Leaflet.js',
      'Destination filtering and browsing workflows',
      'Hotel discovery paired with each destination',
      'Structured three-day travel itineraries served via Python Flask',
    ],
    technologies: ['Python Flask', 'JavaScript', 'Leaflet.js', 'HTML', 'CSS'],
  },
  {
    id: 'staywise',
    index: '04',
    tier: 'featured',
    title: 'Staywise — Hotel Operations Dashboard',
    status: 'Full-Stack Web App',
    isSimulated: false,
    role: 'Individual Developer',
    demoUrl: null,
    repoStatus: 'Private repository',
    image: null,
    description:
      'A hotel operations management application with room inventory, occupancy monitoring, reservations, guest records, check-in workflows and housekeeping management.',
    problemSolved:
      'Consolidates day-to-day front-desk and operations workflows—from room availability and reservations to check-ins and housekeeping tracking—inside a relational database-backed dashboard.',
    keyFeatures: [
      'Room inventory and live occupancy status views',
      'Reservation creation and management workflows',
      'Guest record management backed by MySQL',
      'Structured guest check-in workflows',
      'Housekeeping status tracking across rooms',
    ],
    technologies: ['React', 'Vite', 'Node.js', 'Express.js', 'MySQL'],
  },
]

export const ADDITIONAL_PROJECTS = [
  {
    id: 'ipl-analytics',
    index: '05',
    tier: 'additional',
    title: 'IPL Performance Analytics',
    status: 'Data Analytics',
    isSimulated: false,
    role: 'Individual Developer',
    demoUrl: null,
    repoStatus: 'Private repository',
    image: iplAnalyticsImg,
    imageAlt:
      'IPL Batter Performance Power BI dashboard showing season filters, top 10 run scorers, and runs vs strike rate scatter plot',
    description:
      'Historical IPL ball-by-ball data analysis, data cleaning, player and team performance comparisons, season trends and interactive dashboards.',
    problemSolved:
      'Transforms raw ball-by-ball historical cricket datasets into cleaned, structured insights and visual comparisons across seasons, teams and individual players.',
    keyFeatures: [
      'Ball-by-ball data cleaning and preparation with Pandas',
      'Player and team performance comparisons',
      'Multi-season trend analysis',
      'Interactive visualizations built with Plotly and Power BI',
    ],
    technologies: ['Python', 'Pandas', 'Plotly', 'Power BI'],
  },
  {
    id: 'cost-threshold-alarm',
    index: '06',
    tier: 'additional',
    title: 'Cost Threshold Alarm',
    status: 'Cloud Prototype · Simulated',
    isSimulated: true,
    disclosure:
      'Simulation disclosure: This prototype uses simulated spending inputs, not live bank transactions.',
    role: 'Individual Developer',
    demoUrl: null,
    repoStatus: 'Private repository',
    image: costThresholdImg,
    imageAlt:
      'Cost Threshold Alarm interface showing simulated spend of 600 INR against 500 INR daily budget with threshold alert triggered',
    description:
      'A cloud-based budget monitoring prototype that calculates remaining budget and triggers browser audio alerts when simulated spending exceeds a configured threshold.',
    problemSolved:
      'Explores proactive serverless threshold monitoring by computing budget deltas in the cloud and immediately surfacing audio alert feedback when spending crosses a user-defined limit.',
    keyFeatures: [
      'Configurable spending threshold and remaining budget calculation',
      'Serverless evaluation via AWS API Gateway and Lambda',
      'Browser audio alert when simulated spending exceeds limits',
      'Frontend hosted on Amazon S3',
    ],
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'AWS S3',
      'API Gateway',
      'AWS Lambda',
    ],
  },
  {
    id: 'download-verifier',
    index: '07',
    tier: 'additional',
    title: 'Software Download Corruption Verifier',
    status: 'Utility Tool',
    isSimulated: false,
    role: 'Individual Developer',
    demoUrl: null,
    repoStatus: 'Private repository',
    image: downloadVerifierImg,
    imageAlt:
      'Software Download Corruption Verifier Streamlit interface showing sender and receiver file inputs and backend binary bitstream conversion',
    description:
      'A file integrity verification application that compares CRC-32 checksums of original and downloaded files, showing whether the files match.',
    problemSolved:
      'Helps detect accidental corruption or incomplete downloads quickly by automating CRC-32 checksum calculation and side-by-side comparison in an approachable interface.',
    keyFeatures: [
      'CRC-32 checksum computation using Python zlib',
      'Side-by-side comparison of original and downloaded files',
      'Clear match / mismatch verification result',
      'CSV export or logging workflow built in Streamlit',
    ],
    technologies: ['Python', 'Streamlit', 'zlib', 'CSV'],
  },
  {
    id: 'smart-parking',
    index: '08',
    tier: 'additional',
    title: 'Smart Parking Slot Allocation System',
    status: 'Simulation',
    isSimulated: true,
    disclosure:
      'Simulation disclosure: Demonstrates concurrent allocation logic in software using threads, mutex locks and semaphores.',
    role: 'Individual Developer',
    demoUrl: null,
    repoStatus: 'Private repository',
    image: smartParkingImg,
    imageAlt:
      'Smart Parking Slot Allocation System Streamlit simulator showing active mutex lock, counting semaphore permits, and waiting gate threads',
    description:
      'A concurrent parking allocation simulation using mutex locks and counting semaphores to prevent duplicate slot assignments and enforce parking capacity.',
    problemSolved:
      'Illustrates classic operating-system concurrency synchronization challenges by preventing race conditions, double-booking and capacity overflow under parallel allocation requests.',
    keyFeatures: [
      'Mutex lock protection against duplicate slot assignments',
      'Counting semaphore enforcing overall parking capacity',
      'Concurrent worker simulation via ThreadPoolExecutor',
      'Interactive Streamlit interface for observing allocation flow',
    ],
    technologies: [
      'Python',
      'Streamlit',
      'threading',
      'Mutex',
      'Semaphore',
      'ThreadPoolExecutor',
    ],
  },
]

export const ALL_PROJECTS = [...FEATURED_PROJECTS, ...ADDITIONAL_PROJECTS]
