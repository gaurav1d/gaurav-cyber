export const profile = {
  name: 'Gaurav Jadhav',
  role: 'Cyber Security Engineer',
  focus: 'SOC Platform Engineer · SIEM & SOAR',
  location: 'Mumbai, India',
  email: 'jadhavgaurav534@gmail.com',
  // Replace these with your real profile URLs before publishing.
  linkedin: 'https://www.linkedin.com/',
  github: 'https://github.com/',
  summary:
    'Cyber Security professional with hands-on experience in MSSP SOC operations, SIEM engineering and security monitoring across multiple client environments. Focused on detection engineering, threat hunting, incident response and SOAR-based response automation.',
}

export const skillGroups = [
  { title: 'SIEM & Detection', items: ['FortiSIEM', 'Splunk', 'Log source integration', 'Correlation searches', 'Detection engineering', 'Dashboards & reporting'] },
  { title: 'SOAR & Automation', items: ['FortiSOAR', 'IOC enrichment', 'IP / domain blocking', 'Hash-blocking playbooks', 'Python', 'Bash', 'JSON', 'Jinja'] },
  { title: 'Endpoint & Network Security', items: ['CrowdStrike', 'SentinelOne', 'Fortinet', 'Palo Alto', 'Sophos', 'Check Point', 'Wireshark', 'TCPdump'] },
  { title: 'Threat Intelligence & Cloud', items: ['MISP', 'Cyble', 'BrandSek', 'OSINT', 'AWS', 'Azure', 'GCP', 'Google Workspace'] },
  { title: 'Investigation & Frameworks', items: ['MITRE ATT&CK', 'Cyber Kill Chain', 'Windows', 'Linux', 'Active Directory', 'Malware analysis', 'Email analysis', 'RCA'] },
]

export const experience = [
  {
    role: 'Cyber Security Engineer – SOC Platform Engineer',
    company: 'Wysetek Systems Technologists Pvt. Ltd.',
    period: 'September 2025 – Present',
    points: [
      'Work across multiple MSSP client environments covering SIEM engineering, security monitoring, detection and incident response.',
      'Lead advanced incident response and root cause analysis, including client updates, escalation, reporting and recommendations.',
      'Deploy FortiSIEM collectors and Splunk Universal Forwarders; integrate security, network, endpoint, server and cloud sources.',
      'Create detection rules, correlation searches and dashboards; monitor ingestion and prepare audit and compliance reports.',
      'Implement SOAR playbooks for IOC validation, automated IP / domain blocking and hash blocking across firewall integrations.',
      'Perform SIEM / EDR threat hunting and investigate Windows, Linux and Active Directory attack indicators.',
      'Support AWS, Azure, GCP and Google Workspace monitoring; mentor L1 / L2 analysts on triage and investigation.',
    ],
  },
  {
    role: 'Cyber Security Analyst – SOC Analyst',
    company: 'Wysetek Systems Technologists Pvt. Ltd.',
    period: 'September 2024 – September 2025',
    points: [
      'Worked in a 24×7 MSSP SOC monitoring multiple clients with Splunk, FortiSIEM, CrowdStrike and FortiSOAR.',
      'Performed alert triage, validation and investigation, separating genuine incidents from false positives.',
      'Investigated brute-force attempts, suspicious authentication, malware indicators and anomalous activity.',
      'Mapped incidents to MITRE ATT&CK and prepared incident reports documenting evidence and impact.',
    ],
  },
  {
    role: 'Process Executive',
    company: 'Infosys BPM',
    period: 'September 2021 – January 2022',
    points: [
      'Processed customer transactions accurately and followed defined operational procedures.',
      'Handled high-volume data and provided process-improvement input to leadership.',
    ],
  },
]

export const projects = [
  {
    number: '01',
    title: 'Splunk Attack Detection Lab',
    category: 'SIEM LAB',
    status: 'Hands-on lab',
    description: 'A Windows-based detection lab using Splunk Enterprise and Universal Forwarder to collect endpoint telemetry and investigate suspicious activity.',
    details: ['Windows Event Logs and Sysmon collection', 'Universal Forwarder deployment', 'Failed-login / brute-force-style searches', 'Suspicious process monitoring, alerts and dashboards'],
    stack: ['Splunk Enterprise', 'Universal Forwarder', 'Windows', 'Sysmon'],
    icon: 'terminal',
    featured: true,
  },
  {
    number: '02',
    title: 'Automated IOC Blocking with SOAR',
    category: 'SOAR AUTOMATION',
    status: 'Professional experience case study',
    description: 'A documented response workflow that validates an IOC with threat intelligence and coordinates blocking through integrated firewall platforms.',
    details: ['IOC validation and enrichment', 'IP / domain blocking workflow', 'Firewall integrations across supported vendors', 'Analyst review, execution outcome and audit trail'],
    stack: ['FortiSOAR', 'Threat Intelligence', 'REST API', 'Firewalls'],
    icon: 'workflow',
    featured: true,
  },
  {
    number: '03',
    title: 'Centralised Threat Intelligence Workflow',
    category: 'THREAT INTELLIGENCE',
    status: 'Professional experience case study',
    description: 'A centralised workflow for collecting open-source threat intelligence, enriching indicators and making intelligence available to security operations.',
    details: ['IOC collection and normalisation', 'Threat intelligence enrichment', 'Centralised indicator handling', 'SOAR workflow integration'],
    stack: ['MISP', 'FortiSOAR', 'OSINT', 'IOC Enrichment'],
    icon: 'radar',
    featured: true,
  },
  {
    number: '04',
    title: 'Cloud Security Monitoring',
    category: 'CLOUD SECURITY',
    status: 'Professional experience',
    description: 'Cloud log ingestion and monitoring across cloud environments, with detection coverage for suspicious activity and configuration risks.',
    details: ['Cloud audit and activity log monitoring', 'Security event ingestion validation', 'Misconfiguration-focused detections', 'Investigation and reporting'],
    stack: ['AWS', 'Azure', 'GCP', 'Google Workspace'],
    icon: 'cloud',
    featured: false,
  },
  {
    number: '05',
    title: 'MITRE ATT&CK Detection Use Cases',
    category: 'DETECTION ENGINEERING',
    status: 'Knowledge / research track',
    description: 'A growing collection of detection ideas mapped to adversary tactics and techniques, with investigation notes and validation plans.',
    details: ['Technique mapping', 'Log-source requirements', 'Detection logic and tuning notes', 'False-positive considerations'],
    stack: ['MITRE ATT&CK', 'Splunk', 'FortiSIEM', 'Windows Logs'],
    icon: 'target',
    featured: false,
  },
  {
    number: '06',
    title: 'Endpoint IOC Investigation',
    category: 'EDR & INCIDENT RESPONSE',
    status: 'Professional experience case study',
    description: 'A sanitised walkthrough of endpoint investigation concepts, indicator validation and response coordination.',
    details: ['SHA1 / SHA256 hash validation', 'Endpoint evidence review', 'Containment decision points', 'Incident notes and lessons learned'],
    stack: ['CrowdStrike', 'SentinelOne', 'IOC Analysis', 'RCA'],
    icon: 'shield',
    featured: false,
  },
]

export const certifications = [
  'Certified Ethical Hacker (CEH v13) – EC-Council',
  'Fortinet NSE 6 – FortiSIEM Analyst',
  'Fortinet NSE 6 – FortiSOAR Administrator',
  'CyberOps Associate – Cisco',
  'Fortinet Certified Associate in Cybersecurity',
  'Cisco CCNA v7',
  'Cyble Certified Solutions Engineer',
  'Tenable Vulnerability Management Specialist',
  'Star Certified Ethical Hacking Expert (CEH)',
  'Cyber Security Course – TATA STRIVE',
  'Ant Walk SOC Analyst Program (Splunk, Jira)',
  'GSETCS001 – Cyber Security Certification Course, Gujarat Technological University',
]

export const education = [
  { degree: 'Master of Computer Application (MCA)', institute: 'DY Patil University, Kolhapur', period: 'November 2021 – November 2023' },
  { degree: 'Bachelor of Computer Application (BCA)', institute: 'Gopal Krishna Gokhale College, Kolhapur', period: 'June 2018 – April 2021' },
  { degree: 'HSC', institute: 'Maharashtra State Board', period: 'June 2016 – April 2018' },
  { degree: 'SSC', institute: 'Maharashtra State Board', period: 'June 2015 – April 2016' },
]

export const researchTopics = [
  { title: 'Building trust in AI-assisted SOC investigations', type: 'SOC / AI', note: 'A research direction exploring analyst validation, explainability and safe use of AI in alert investigation.' },
  { title: 'IOC enrichment: context, confidence and limitations', type: 'THREAT INTELLIGENCE', note: 'How reputation sources can enrich an indicator without treating a single score as proof of maliciousness.' },
  { title: 'Mapping practical detections to MITRE ATT&CK', type: 'DETECTION ENGINEERING', note: 'Connecting attack techniques, telemetry requirements, detection logic and investigation steps.' },
]
