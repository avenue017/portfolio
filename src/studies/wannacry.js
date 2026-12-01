export default {
  id: "wannacry-2017",
  title: "WannaCry Ransomware (2017): A Cybersecurity Incident Analysis",
  category: "Cyber Incident Analysis",
  status: "Educational draft · Pending personal review",
  cover: "assets/reports/wannacry-network.svg",
  coverAlt:
    "Conceptual illustration of connected systems divided by a network boundary.",
  summary:
    "In May 2017, WannaCry encrypted files and spread between vulnerable Windows computers. In England, the disruption reached hospital appointments and emergency care. What could an IT team have checked before a security update became a patient-care issue?",
  background:
    "On 12 May 2017, hospitals, businesses and government organisations around the world faced a ransomware outbreak. An infected computer could spread the infection across a network. Microsoft had released a Windows security update on 14 March, almost two months earlier. [1, 2, 3]",
  issue:
    "Server Message Block (SMB) lets computers share resources such as files. A flaw in how certain Windows systems handled messages in the older SMBv1 protocol could allow another computer to make them run unauthorised code. CVE-2017-0144 identifies one such flaw. MS17-010 is the bulletin for the update that addressed it and related flaws. [2]",
  rootCause:
    "An available update protects a device only after someone installs it. The UK National Audit Office found that infected NHS organisations used unpatched or unsupported Windows systems. Alerts had gone out, but the department lacked a formal way to confirm local compliance. Older infrastructure needs a named owner, a replacement plan and protection while it remains in use. Segmentation matters for a different reason: limiting which systems can communicate reduces the reach of an infection. That is a defensive lesson, rather than a finding that every affected organisation had the same network design. [3, 4]",
  impact:
    "At least 81 of England’s 236 NHS trusts experienced disruption. Some organisations lost access to services they shared with others. Thousands of appointments and operations were cancelled, and five areas diverted emergency patients. A hospital could therefore experience real harm without every device being infected. For businesses and public institutions, unavailable files also interrupted day-to-day work. The figures here describe England’s NHS, not worldwide losses. [1, 3]",
  mitigation: [
    "Maintain a device inventory. Assign owners to critical updates, set deadlines and verify installation. Record exceptions and revisit them.",
    "Retire unnecessary legacy protocols, including SMBv1, after checking which services depend on them. Track remaining legacy systems until they can be replaced.",
    "Separate essential services from ordinary workstations. Permit the connections each service needs and review those boundaries as systems change.",
    "Keep endpoint protection current and give someone responsibility for reviewing its alerts.",
    "Protect backup copies from changes on the live network and practise restoring a service from a known-good copy.",
    "Rehearse the response with service owners. Agree who makes isolation and recovery decisions and how teams communicate when email is unavailable. [2, 3, 4]",
  ],
  findings: [
    "Patch coverage needs evidence from individual devices. Sending an advisory does not establish that every device received the fix.",
    "Service dependencies can widen disruption beyond the machines that were infected.",
    "A successful restore exercise gives a team better evidence of recovery readiness than a backup completion message alone.",
  ],
  lessons: [
    "Review objective: explain the difference between a vulnerability identifier, a security update and a ransomware incident.",
    "Review objective: use the NHS example to distinguish an infected device from a disrupted service.",
    "Review objective: explain which controls prevent infection, limit spread and support recovery.",
  ],
  conclusion:
    "The most useful question before an incident is concrete: which essential service still depends on a vulnerable system, and who can show that it can be restored? Answering it connects vulnerability management to the people who depend on the service.",
  sources: [
    {
      label: "Microsoft — Lessons from the May 2017 cyberattack",
      url: "https://blogs.microsoft.com/on-the-issues/2017/05/14/need-urgent-collective-action-keep-people-safe-online-lessons-last-weeks-cyberattack/",
    },
    {
      label: "Microsoft — Security bulletin MS17-010",
      url: "https://learn.microsoft.com/en-us/security-updates/securitybulletins/2017/ms17-010",
    },
    {
      label:
        "UK National Audit Office — Investigation into WannaCry and the NHS",
      url: "https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/",
    },
    {
      label:
        "UK National Cyber Security Centre — Mitigating malware and ransomware attacks",
      url: "https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks",
    },
  ],
};
