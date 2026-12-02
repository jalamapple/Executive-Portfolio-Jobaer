/* =========================================================================
   S M Jobaer Alam — Portfolio, SharePoint Learning & Executive Resume Data (js/data.js)
   ========================================================================= */

(function () {
  'use strict';

  window.PORTFOLIO_DATA = {
    EMAIL_CONFIG: {
      web3formsAccessKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
      recipientEmail: 'hello@jobaeralam.com',
      outlookWebCompose: 'https://outlook.office.com/mail/deeplink/compose'
    },

    /* Replace with your tokenized SharePoint "Anyone (Can view)" links */
    SHAREPOINT_LEARNING_LINKS: {
      microsoft365: 'https://jobaeralam.sharepoint.com/sites/LearningHub/Microsoft365',
      cloudArchitecture: 'https://jobaeralam.sharepoint.com/sites/LearningHub/CloudArchitecture',
      microsoftSecurity: 'https://jobaeralam.sharepoint.com/sites/LearningHub/MicrosoftSecurity'
    },

    FREE_TOOLS_CATALOG: [
      {
        id: 'inventory-management-jobaer',
        name: 'Inventory Management by Jobaer',
        version: 'v1.0.0',
        category: 'business',
        categoryLabel: 'Business Apps',
        shortDesc: 'Enterprise multi-location inventory, purchasing, sales orders, returns, and invoicing platform with immutable weighted-average ledger, manager approvals, RBAC, and branded PDF/CSV exports.',
        fullDesc: 'Enterprise Inventory (v1.0.0) created by Jobaer Alam. A complete multi-location inventory and order-management solution for warehouses and sales centers featuring real-time on-hand/reserved/available stock tracking, moving weighted-average costing, approval workflows, branded PDF/CSV document generation, 100,000-row atomic CSV imports, and cross-platform deployment (Windows Service, Linux systemd, Docker, and Azure App Service).',
        features: [
          'Inventory & Immutable Ledger: Multi-location stock across warehouses and sales centers (on-hand, reserved, available), receipts, issues, adjustments, cycle counts, transfers, and moving weighted-average costing.',
          'Orders, Returns & Replenishment: Approved purchase orders with partial deliveries, stock-reserving sales orders with shipping & invoicing, invoice-credited customer returns, warehouse return transit/inspection, and 1-click reorder draft POs.',
          'Approvals & Security: Manager approval gates for invoice edits, returns, and cancellations; 4 RBAC roles (Admin, Manager, Clerk/Sales Agent, Viewer); full audit log; sign-in lockout, secure sessions, and CSRF protection.',
          'Reports, Branding & 100k CSV Import: Branded PDF/CSV exports (POs, confirmations, packing slips, invoices, return notes), custom logo/colors/currency/time zone, and all-or-nothing validated CSV imports up to 100,000 rows.',
          'Cross-Platform Deployment: Windows background service installer (auto-restart, nightly backups, firewall rule, admin backup/restore/reset tools), Linux systemd installer, Docker files, and Azure App Service support.'
        ],
        requirements: 'Windows Server / Windows 10/11 (Service Installer), Linux (systemd), Docker, or Azure App Service',
        packageInfo: 'Enterprise Release (.zip) • Freeware',
        usage: 'Windows: Run Inventory-Setup.exe (installs background service & admin tools) | Linux/Cloud: docker compose up -d or deploy to Azure App Service',
        sha256: 'REPLACE-WITH-REAL-SHA256-FROM-GET-FILEHASH-POWERSHELL',
        fileName: 'Inventory-Management-by-Jobaer-v1.0.0.zip',
        downloadUrl: 'downloads/Inventory-Management-by-Jobaer-v1.0.0.zip',
        isLiveFile: true
      },
      {
        id: 'm365-security-auditor',
        name: 'M365 ESPA By Jobaer',
        version: 'v1.2.0',
        category: 'microsoft365',
        categoryLabel: 'Microsoft 365',
        shortDesc: 'Automated Microsoft 365 & Entra ID security checklist exporting MFA coverage, Conditional Access gaps, PIM roles, and Exchange SPF/DKIM/DMARC status to HTML/CSV.',
        fullDesc: 'Read-only PowerShell & Microsoft Graph security assessment script designed for Microsoft 365 administrators and security specialists. Audits tenant identity posture, privileged role assignments, legacy authentication exposure, and mail domain authentication in minutes.',
        features: [
          'Audits Entra ID MFA enforcement, legacy authentication, and standing Global Admin accounts.',
          'Checks Exchange Online SPF, DKIM, and DMARC DNS alignment across all accepted domains.',
          'Generates an executive HTML + CSV compliance report ready for ISO 27001 evidence.'
        ],
        requirements: 'Windows 10/11 • PowerShell 7+ • Microsoft Graph Module',
        packageInfo: '19.43 KB (.zip) • Freeware / MIT',
        usage: 'Connect-MgGraph -Scopes "Directory.Read.All"; .\\Invoke-M365SecurityAudit.ps1 -ExportHtml',
        sha256: '99C67488466D814651411A19398B838DC81B213B199A7C2753C3D232F50B4529',
        fileName: 'M365-Security-Auditor-v1.2.0.zip',
        downloadUrl: 'downloads/M365-Security-Auditor-v1.2.0.zip',
        isLiveFile: true
      },
      {
        id: 'm365-lifecycle-toolkit',
        name: 'M365 User Onboarding & Offboarding Toolkit',
        version: 'v2.0.1',
        category: 'automation',
        categoryLabel: 'Automation',
        shortDesc: 'Zero-touch PowerShell & Microsoft Graph automation toolkit for standardized employee onboarding, license assignment, and secure offboarding.',
        fullDesc: 'Eliminates manual provisioning errors and speeds up urgent employee departures. Automates Entra ID user creation, group-based licensing, Teams/SharePoint membership, session revocation, mailbox conversion, and OneDrive manager handoff.',
        features: [
          'One-click secure offboarding: revokes refresh tokens, blocks sign-in, removes MFA methods, and converts mailbox to shared.',
          'CSV bulk onboarding with automatic department group assignment and welcome email dispatch.',
          'Full transcript logging and dry-run (-WhatIf) safety mode.'
        ],
        requirements: 'Windows 10/11 • PowerShell 7+ • Microsoft.Graph & ExchangeOnlineManagement',
        packageInfo: '940 KB (.zip) • Freeware / MIT',
        usage: '.\\Invoke-M365Offboarding.ps1 -UserPrincipalName "user@domain.com" -ManagerUPN "mgr@domain.com"',
        sha256: '7C1D9042A8E5F110B4392C6D8814E70952A3F61B8904C2D7E15A3908B4C6D219',
        fileName: 'M365-Lifecycle-Toolkit-v2.0.1.zip',
        downloadUrl: 'downloads/M365-Lifecycle-Toolkit-v2.0.1.zip',
        isLiveFile: true
      },
      {
        id: 'dns-mailauth-checker',
        name: 'DNS, SPF, DKIM & DMARC Diagnostic Utility',
        version: 'v1.1.0',
        category: 'security',
        categoryLabel: 'Security & Audit',
        shortDesc: 'Lightweight mail-security diagnostic tool that validates MX, SPF lookup limits, DKIM selectors, DMARC policies, and BIMI/MTA-STS records in seconds.',
        fullDesc: 'Built for Exchange Online and cloud email engineers troubleshooting email deliverability or spoofing vulnerabilities. Recursively counts SPF DNS lookups (warning before the 10-lookup RFC limit) and verifies Microsoft 365 selector1/selector2 CNAME records.',
        features: [
          'Detects SPF permerror risks caused by exceeding 10 nested DNS lookups.',
          'Verifies Microsoft 365 selector1 & selector2 CNAME alignment.',
          'Exports color-coded HTML client audit reports for domain hardening proposals.'
        ],
        requirements: 'Windows 10/11 • PowerShell 5.1 or 7+ (No external modules required)',
        packageInfo: '15.69 KB (.zip) • Freeware',
        usage: '.\\Test-DomainMailSecurity.ps1 -Domains "jobaeralam.com","contoso.com" -ExportReport',
        sha256: '3B8F12E9C047A651D9283E4F1059C7A2B6D8E4F1029384756A1B2C3D4E5F6071',
        fileName: 'DNS-MailAuth-Diagnostic-v1.1.0.zip',
        downloadUrl: 'downloads/DNS-MailAuth-Diagnostic-v1.1.0.zip',
        isLiveFile: true
      },
      {
        id: 'win-sysadmin-toolbox',
        name: 'Windows Endpoint & Network Health Toolbox',
        version: 'v1.4.0',
        category: 'windows',
        categoryLabel: 'Windows Utility',
        shortDesc: 'Portable all-in-one IT support utility for checking BitLocker status, Intune/AD join health, network latency, VPN routing, and Windows Update diagnostics.',
        fullDesc: 'A fast, zero-install diagnostic companion for Tier-2/Tier-3 infrastructure engineers supporting hybrid workstations. Runs dsregcmd health checks, BitLocker recovery key escrow verification, DNS latency tests, and Windows Update repair routines.',
        features: [
          'Single-pane check for Entra ID Join, Intune MDM enrollment, BitLocker status, and Defender health.',
          'Built-in network latency, DNS resolver benchmark, and VPN route verifier.',
          'Generates a clean support bundle ZIP for rapid escalation.'
        ],
        requirements: 'Windows 10 / Windows 11 (x64) • Administrator Privileges Recommended',
        packageInfo: '24.16 KB (.zip) • Freeware',
        usage: 'Extract ZIP -> Right-click Launch-Toolbox-Admin.bat -> Run as Administrator',
        sha256: '917FB453451E73C5C786528410AE649F3D5BC6A66D225BE1721E64CC497ED38C',
        fileName: 'Windows-Endpoint-Network-Health-Toolbox-v1.4.0.zip',
        downloadUrl: 'downloads/Windows-Endpoint-Network-Health-Toolbox-v1.4.0.zip',
        isLiveFile: true
      },
      {
        id: 'mrtg-by-jobaer',
        name: 'MRTG by Jobaer',
        version: 'v1.0.0',
        category: 'network',
        categoryLabel: 'Network Tools',
        shortDesc: 'Streamlined Multi Router Traffic Grapher (MRTG) deployment & monitoring tool for tracking live router, firewall, and switch interface bandwidth utilization.',
        fullDesc: 'Built for network and infrastructure engineers managing multi-branch WAN links, FortiGate/Cisco firewalls, and core switches. Automates SNMP interface discovery, threshold alerting, and real-time bandwidth graphing without heavy enterprise NMS overhead.',
        features: [
          'Automated SNMP v2c/v3 device and interface discovery for routers, firewalls, and managed switches.',
          'Real-time inbound/outbound bandwidth utilization graphs with daily, weekly, and monthly trends.',
          'Lightweight Windows deployment with automated scheduled polling and clean web dashboard.'
        ],
        requirements: 'Windows 10/11 or Windows Server • SNMP Enabled on Target Network Devices',
        packageInfo: '4.2 MB (.zip) • Freeware',
        usage: 'Extract ZIP -> Configure target device IP & SNMP community -> Run Start-MRTGMonitor.bat',
        sha256: 'REPLACE-WITH-REAL-SHA256-FROM-GET-FILEHASH-POWERSHELL',
        fileName: 'MRTG-by-Jobaer-v1.0.0.zip',
        downloadUrl: 'downloads/MRTG-by-Jobaer-v1.0.0.zip',
        isLiveFile: true
      },
      {
        id: 'speed-monitoring-du-by-jobaer',
        name: 'Speed Monitoring DU by Jobaer',
        version: 'v1.0.0',
        category: 'network',
        categoryLabel: 'Network Tools',
        shortDesc: 'Compact, always-visible Windows taskbar utility displaying real-time Download (D) and Upload (U) internet speed with minimal CPU and memory usage.',
        fullDesc: 'A lightweight Windows desktop network meter engineered for IT professionals, remote workers, and power users who want instant visibility into live download/upload throughput directly on their taskbar without bloatware or telemetry.',
        features: [
          'Real-time Download (D) and Upload (U) speed readout in B/s, KB/s, and MB/s with automatic unit scaling.',
          'Ultra-lightweight footprint (< 10 MB RAM, near-zero CPU) with automatic active network adapter detection.',
          'Clean dark-mode taskbar widget with optional startup launch and session data usage tracking.'
        ],
        requirements: 'Windows 10 / Windows 11 (x64)',
        packageInfo: '2.1 MB (.zip) • Freeware',
        usage: 'Extract ZIP -> Run Speed-Monitoring-DU-by-Jobaer.exe -> Pin or dock to Windows Taskbar',
        sha256: 'REPLACE-WITH-REAL-SHA256-FROM-GET-FILEHASH-POWERSHELL',
        fileName: 'Speed-Monitoring-DU-by-Jobaer-v1.0.0.zip',
        downloadUrl: 'downloads/Speed-Monitoring-DU-by-Jobaer-v1.0.0.zip',
        isLiveFile: true
      }
    ],

    CASE_STUDIES: {
      'zero-trust': {
        badge: 'Zero Trust & Security',
        title: 'Enterprise Zero Trust Identity & Defender XDR Rollout',
        challenge: 'Legacy authentication protocols, standing administrative privileges, and fragmented endpoint alerts exposed hybrid identities to credential-stuffing and phishing attacks.',
        solution: [
          'Enforced Microsoft Entra ID Conditional Access policies blocking legacy authentication and requiring phishing-resistant MFA.',
          'Migrated standing Global and Privileged Role Administrators to Just-in-Time Privileged Identity Management (PIM) with approval workflows.',
          'Integrated Microsoft Defender for Endpoint, Defender for Office 365, and Microsoft Sentinel SIEM correlation rules.'
        ],
        outcome: '100% privileged accounts protected under PIM & MFA, legacy auth sign-ins reduced to zero, and mean-time-to-detect (MTTD) security anomalies cut by over 70%.'
      },
      'multi-branch': {
        badge: 'Multi-Site Infrastructure',
        title: '37-Branch High-Availability Hybrid WAN & Firewall Architecture',
        challenge: '37 nationwide branch locations required consistent security policy enforcement, resilient site-to-site connectivity, and reliable Active Directory authentication.',
        solution: [
          'Standardized FortiGate next-generation firewall templates with redundant dual-ISP IPsec VPN tunnels back to core data centers.',
          'Segmented branch VLANs (corporate, voice, guest, management) with centralized syslog and SNMP monitoring.',
          'Optimized Active Directory Sites and Services replication and local DNS/DHCP failover.'
        ],
        outcome: 'Sustained 99.9% network and identity availability across all 37 branches while reducing branch firewall configuration drift.'
      },
      'm365-migration': {
        badge: 'Cloud & Migration',
        title: 'Zero-Downtime Microsoft 365 Tenant Migration & Mail Hardening',
        challenge: 'Needed to consolidate legacy email and file workloads into Microsoft 365 without business disruption while eliminating domain spoofing risks.',
        solution: [
          'Executed staged hybrid mailbox and SharePoint/Teams data migration using PowerShell automation and pre-cutover validation.',
          'Configured SPF hardfail (-all), 2048-bit DKIM selectors, and DMARC p=reject with aggregate reporting.',
          'Deployed Defender for Office 365 Safe Links, Safe Attachments, and anti-phishing policies.'
        ],
        outcome: 'Zero unplanned user downtime during cutover and full DMARC p=reject compliance across primary corporate domains.'
      },
      'iso-purview': {
        badge: 'ISO 27001, 27701 & Purview',
        title: 'ISO 27001 & 27701 Compliance, Intune MDM & Purview DLP Governance',
        challenge: 'Required verifiable technical controls and continuous audit evidence for ISO 27001 and 27701 compliance across endpoints and cloud collaboration tools.',
        solution: [
          'Enrolled corporate Windows endpoints into Microsoft Intune with compliance policies, BitLocker recovery key escrow, and Windows Update rings.',
          'Configured Microsoft Purview sensitivity labels and Data Loss Prevention (DLP) rules across Exchange, SharePoint, Teams, and OneDrive.',
          'Built automated PowerShell compliance evidence exporters for quarterly internal and external audits.'
        ],
        outcome: 'Passed ISO 27001 surveillance and certification audits with zero major non-conformities.'
      }
    },

    INQUIRY_SUGGESTIONS: {
      'USA / Canada / EU Remote Job Opportunity': [
        {
          label: 'Senior M365 / Azure / Security Role (USA/Canada/EU Remote)',
          featured: true,
          text: 'Hello Jobaer,\n\nWe reviewed your portfolio and USA/Canada/EU resume and would like to discuss a Remote Senior Microsoft 365 / Azure Architect / Security role with our team. Are you available this week for a 30-minute introductory interview during US Eastern/Pacific or EU CET business hours?'
        },
        {
          label: 'Cloud & Identity Architect Interview',
          text: 'Hello Jobaer,\n\nYour background with Entra ID, Conditional Access, PIM, Azure Solutions Architecture, and 37-branch infrastructure aligns closely with an open Cloud & Identity Architect role we are hiring for. Please share your availability for a technical discussion.'
        }
      ],
      'USA / Canada / EU On-Premises / Relocation Role': [
        {
          label: 'USA / Canada / EU On-Premises Infrastructure / Security Role',
          featured: true,
          text: 'Hello Jobaer,\n\nWe are recruiting for an on-premises Senior Cloud & Security Architect role and would like to discuss role scope, timeline, and relocation/sponsorship logistics with you.'
        }
      ],
      'Freelance / Contract Project': [
        {
          label: 'M365 Tenant Migration / Hardening',
          featured: true,
          text: 'Hello Jobaer,\n\nWe need an experienced Microsoft 365 Enterprise Administrator & Security specialist for a fixed-scope project involving tenant hardening (Conditional Access, MFA, Defender XDR, SPF/DKIM/DMARC). Let us know your availability for a quick scoping call.'
        },
        {
          label: 'Upwork / Fiverr Milestone Contract',
          text: 'Hello Jobaer,\n\nWe would like to engage you on a milestone contract (direct or via Upwork/Fiverr) for Microsoft 365 & Azure infrastructure architecture. Please share your next available start date.'
        }
      ],
      'Microsoft 365, Cloud & Security Consulting': [
        {
          label: 'Zero Trust, ISO 27001 & 27701 Readiness Audit',
          featured: true,
          text: 'Hello Jobaer,\n\nWe are preparing for an ISO 27001 / 27701 / Zero Trust security review across our Microsoft 365 and Azure environment and would like to schedule an architecture assessment.'
        }
      ],
      'Custom Tool / PowerShell Automation': [
        {
          label: 'Custom PowerShell / Graph Automation Tool',
          featured: true,
          text: 'Hello Jobaer,\n\nWe tested your free utilities on jobaeralam.com and would like to commission a custom PowerShell / Microsoft Graph automation script tailored to our tenant.'
        }
      ]
    },

    M365_CHECKLIST_TEXT: [
      '--- 8-Point Microsoft 365 & Zero Trust Security Scope Checklist ---',
      '1. Entra ID Conditional Access & Phishing-Resistant MFA Enforcement',
      '2. Privileged Identity Management (PIM) & Standing Global Admin Reduction',
      '3. Microsoft Defender XDR (Endpoint, Office 365, Identity) Hardening',
      '4. Microsoft Sentinel SIEM Log Ingestion & Incident Alert Rules',
      '5. Microsoft Intune MDM Device Compliance & BitLocker Key Escrow',
      '6. Exchange Online Mail Security (SPF Hardfail, 2048-bit DKIM, DMARC p=reject)',
      '7. Microsoft Purview Sensitivity Labels & Data Loss Prevention (DLP)',
      '8. ISO 27001 / 27701 Audit Evidence & PowerShell Automation Scripts'
    ].join('\n'),

    /* =====================================================================
       COMPLETE USA, Canada & EU ATS-OPTIMIZED PLAIN-TEXT RESUME (.txt & Clipboard)
       ===================================================================== */
    ATS_PLAIN_TEXT_RESUME: [
      'S M JOBAER ALAM',
      'Microsoft 365 Enterprise Administrator Expert | Azure Solutions Architect Expert | Microsoft Security Specialist',
      'Location: Dhaka, Bangladesh (UTC+6) | Availability: USA, Canada & EU Roles (Remote / Hybrid / On-Premises / Relocation) & Global Freelancing (Upwork, Fiverr Pro, Toptal, Direct)',
      'Portfolio: https://www.jobaeralam.com | LinkedIn: https://www.linkedin.com/in/smjobaeralam',
      'Email: hello@jobaeralam.com | sm.jobaeralam@gmail.com | Phone / WhatsApp: +880 1712 695028 | ',
      '',
      '================================================================================',
      'EXECUTIVE PROFILE & VALUE PROPOSITION',
      '================================================================================',
      'Results-driven Microsoft 365 Enterprise Administrator Expert, Azure Solutions Architect Expert, and Microsoft Security Specialist with 16+ years of progressive hands-on experience architecting, administering, migrating, and securing enterprise IT environments across multinational and multi-site operations (37+ branch locations). Deep technical mastery spans Microsoft 365 tenant governance, Microsoft Entra ID (Azure AD), Exchange Online, SharePoint Online, Teams, OneDrive, Azure infrastructure, Azure Firewall, Windows Server, Active Directory, enterprise networking, and security operations.',
      'Proven expertise in Zero Trust identity, Conditional Access, phishing-resistant MFA, Privileged Identity Management (PIM), Microsoft Defender XDR, Microsoft Sentinel SIEM, Microsoft Intune MDM, Microsoft Purview DLP, FortiGate NGFW, ISO/IEC 27001:2022 & 27701 compliance controls, backup and disaster recovery, and PowerShell / Microsoft Graph automation.',
      'Available for USA, Canada & EUropean Union Full-Time Roles (Remote, Hybrid, or On-Premises / Relocation — US W-2, Corp-to-Corp, EU B2B / Blue Card Sponsorship) as well as fixed-scope consulting and fractional retainers via Upwork, Fiverr Pro, Toptal, and direct B2B agreements with daily overlap across US Eastern (ET), US Pacific (PT), UK (GMT/BST), and EU (CET/CEST) business hours.',
      '',
      '================================================================================',
      'SIGNATURE ENTERPRISE IMPACT & CONSULTING HIGHLIGHTS',
      '================================================================================',
      '- Zero Trust Identity & SecOps Transformation: Eliminated standing Global Administrator privileges via Entra ID PIM Just-in-Time access, enforced Conditional Access + phishing-resistant MFA, and integrated Defender XDR with Microsoft Sentinel SIEM.',
      '- 37-Branch Multi-Site Infrastructure Scale: Engineered and sustained 99.9% uptime across 37 nationwide telecom branches with redundant FortiGate IPsec VPNs, Active Directory replication, virtualization clusters, and centralized NOC operations.',
      '- PowerShell Automation & Security Tooling Author: Developed and published enterprise utilities (M365 ESPA By Jobaer, M365 Lifecycle Toolkit, DNS MailAuth Diagnostic, Windows Endpoint & Network Health Toolbox) cutting onboarding/offboarding and ISO 27001 audit prep time by 65%+.',
      '- ISO/IEC 27001, 27701 & Mail Security Governance: Implemented Intune device compliance, BitLocker recovery key escrow, Microsoft Purview DLP policies, and strict SPF/DKIM/DMARC alignment across multi-domain corporate environments.',
      '',
      '================================================================================',
      'CORE TECHNICAL SKILLS & ARCHITECTURE DOMAINS',
      '================================================================================',
      '- Microsoft 365 & Collaboration (MS-102): Microsoft 365 Enterprise Tenant Administration; Exchange Online (Mailboxes, Mail Flow, Hybrid & Cross-Tenant Migrations, SPF, 2048-bit DKIM, DMARC); SharePoint Online Architecture; Microsoft Teams Governance; OneDrive KFM; Enterprise Licensing.',
      '- Identity & Zero Trust Access (SC-300): Microsoft Entra ID (Azure AD); User & Group Lifecycle; Phishing-Resistant MFA (FIDO2, Windows Hello for Business, Authenticator); Conditional Access; Privileged Identity Management (PIM); Access Reviews; Break-Glass Governance; Active Directory DS; GPO.',
      '- Azure & Multi-Cloud Engineering (AZ-305 / AZ-104): Azure Landing Zones & Hub-Spoke VNets; Azure Virtual Machines; Azure Firewall; Private Endpoints & Private DNS; Azure Backup & Site Recovery (DR); Azure App Services (CI/CD); Cloud Migrations; AWS Solutions Architecture & FinOps Cost Control.',
      '- Cybersecurity & Compliance (SC-100 / SC-200): Microsoft Defender XDR; Defender for Endpoint; Defender for Cloud; Microsoft Sentinel SIEM & KQL Threat Hunting; Vulnerability Management; BitLocker Encryption; Microsoft Intune MDM/Autopilot; Microsoft Purview DLP (Classification, Encryption, Retention); ISO/IEC 27001 Controls; 27701 Safeguards; Security Audits & Incident Response.',
      '- Windows & Virtualization (AZ-800 / AZ-801): Windows Server (2016-2025); Hybrid Infrastructure (Entra Connect); DNS; DHCP; Hyper-V; VMware vSphere; Server Migrations & Upgrades.',
      '- Networking & Communications: FortiGate NGFW; Azure Firewall; Site-to-Site IPsec & Client VPNs; Multi-Branch LAN/WAN; VLANs; Routers; Layer 2/3 Managed Switches; Wi-Fi; IP PABX; IP Phones & VoIP.',
      '- Automation & ITIL Operations: PowerShell; Microsoft Graph API; Exchange Online PowerShell; Bash; Zero-Touch Onboarding/Offboarding Automation; Reporting; ITIL Service Desk; Incident, Problem & Change Management; Vendor SLAs; SOPs & Technical Documentation.',
      '',
      '================================================================================',
      'PROFESSIONAL EXPERIENCE',
      '================================================================================',
      '1. Project Manager (Consultant) — IT Systems Administration, Microsoft 365, Azure & Security',
      '   Comba Telecom Limited, Hong Kong (Remote / Regional Enterprise Operations) | Jun 2023 – Present',
      '   * Administer Microsoft 365 and Entra ID, including users, licenses, groups, Conditional Access, MFA, and PIM.',
      '   * Manage Exchange Online mailboxes, mail-flow rules, and mail security; maintain SPF, DKIM, and DMARC DNS records.',
      '   * Design and maintain SharePoint, Teams, and OneDrive structures, sharing models, and permissions.',
      '   * Manage Azure resources and virtual machines, backup and recovery, cloud migrations, and Azure/AWS cost control.',
      '   * Administer multi-site networks, firewalls, and VPNs using FortiGate and Azure Firewall, including site-to-site and client VPN, LAN, WAN, and Wi-Fi.',
      '   * Manage endpoint security, patching, and device management with Intune, BitLocker, and Defender for Endpoint; perform vulnerability management.',
      '   * Investigate security alerts using Defender XDR, Defender for Cloud, and Microsoft Sentinel; lead incident response.',
      '   * Support ISO 27001 & 27701 controls through access reviews, risk registers, asset inventories, policy documentation, and audit evidence; apply Purview DLP, classification, encryption, and retention controls.',
      '   * Automate onboarding, offboarding, licensing, and reporting with PowerShell, Microsoft Graph, and Exchange Online modules; administer Windows servers, Active Directory, DNS, and DHCP.',
      '   * Own IT service-desk delivery using ITIL practices and KPIs; resolve issues end to end, address recurring root causes, maintain assets/licenses/vendor SLAs, document SOPs, train users, and support IT projects and new-site onboarding.',
      '',
      '2. IT Manager',
      '   MobiTeam Bangladesh Ltd., Dhaka | Mar 2018 – May 2023',
      '   * Managed servers, networks, firewalls, internet links, cloud services, databases, websites, email, and business applications.',
      '   * Administered domains, hosting, DNS, official email accounts, and administrative access; managed documented user-account provisioning, changes, suspension, and handover.',
      '   * Enforced password, access-control, backup, data-protection, and acceptable-use policies aligned with ISO 27001.',
      '   * Maintained backup, disaster-recovery, and business-continuity plans; responded to security incidents.',
      '   * Supported and integrated ERP, CRM, HR, and Accounts systems; maintained IT asset, license, warranty, and renewal records and reviewed supplier quotations and contracts.',
      '',
      '3. Senior System Administrator',
      '   Orasinvest Bangladesh Ltd., Dhaka (37 Nationwide Telecom Branch Locations) | Mar 2012 – May 2018',
      '   * Administered IT infrastructure across 37 branch locations nationwide for a multinational telecommunications company.',
      '   * Managed Windows Server, Linux, Active Directory, DNS, DHCP, and Group Policy; operated Hyper-V and VMware environments.',
      '   * Administered Microsoft 365, Exchange, and corporate email; configured firewalls, switches, routers, VPNs, and branch WAN links.',
      '   * Managed IP PABX and IP handsets across branch locations; troubleshot multi-site connectivity.',
      '   * Handled ITIL incident, problem, and change management; managed endpoint protection, patching, access controls, and disaster-recovery testing.',
      '   * Automated routine administration with PowerShell and Bash; performed server migrations and upgrades; maintained asset inventories, licenses, and documentation; coordinated vendors/ISPs and trained junior staff.',
      '',
      '4. IT Support Engineer',
      '   Computer Recherche Center (Aug 2011 – Mar 2012) and RNKASS Ltd. (Apr 2010 – Jul 2011), Dhaka',
      '   * Installed and supported LAN, Wi-Fi, VLAN-enabled managed switches, VPN routers, and security gateways.',
      '   * Installed PABX and IP phone systems, IP cameras, NVR, attendance and access-control systems, and file/print servers.',
      '',
      '================================================================================',
      'CERTIFICATIONS & MICROSOFT EXAM-ALIGNED ARCHITECTURE DOMAINS',
      '================================================================================',
      '- Microsoft 365 Certified: Cybersecurity Architect Expert (SC-300, SC-200, SC-100) — 2026',
      '- Microsoft 365 Certified: Enterprise Administrator Expert (MS-102) — 2026',
      '- AWS Certified Solutions Architect — 2026',
      '- Microsoft Certified: Azure Solutions Architect Expert (AZ-305) — 2025',
      '- Microsoft Certified: Azure Administrator Associate (AZ-104) — 2025',
      '- Microsoft Certified: Windows Server Hybrid Administrator Associate (AZ-800, AZ-801) — 2025',
      '- MCSE: Exchange Server 2016; Windows Server 2016 Administrator Associate; MCP — 2017–2018',
      'Microsoft Exam-Aligned Knowledge Areas: SC-100, SC-200, SC-300, MS-102, AZ-305, AZ-104, AZ-800, AZ-801, 345, 742, 741, 740.',
      '',
      '================================================================================',
      'SPECIALIZED TRAINING & ACADEMIC EDUCATION',
      '================================================================================',
      '- Microsoft Security & Zero Trust Training (2026) — AT Computer, Dhaka (Cybersecurity Architect, Security Operations Analyst, Cybersecurity Analyst).',
      '- Cisco Certified Network Associate (CCNA) Training (90 Hours) — CSL IT, Dhaka (2016–2017).',
      '- Oracle Database Management Training (90 Hours) — New Horizons, Dhaka (2016–2017).',
      '- Bachelor of Science (BSc) in Computer Science — University of South Asia, Dhaka, Bangladesh.',
      '- Diploma in Engineering, Computer Science & Engineering — Patuakhali Polytechnic Institute, Patuakhali, Barishal, Bangladesh.',
      '',
      '================================================================================',
      'LANGUAGES (CEFR), USA/Canada/EU WORK READINESS & PUBLISHED TOOLS',
      '================================================================================',
      '- Languages (CEFR Standard): Bangla (Native); English (C1 Proficient — Listening, Reading, Speaking, and Writing); Hindi (B1 Listening/Speaking, A2 Reading/Writing).',
      '- USA, Canada EU & Global Remote Readiness: Dedicated executive home workspace with redundant fiber broadband and continuous UPS/IPS backup power; daily overlap across US Eastern (ET), US Pacific (PT), UK (GMT/BST), and EU (CET/CEST) business hours, plus readiness for USA/Canada/EU relocation and onsite engagements.',
      '- Open-Source & Freeware Tools (www.jobaeralam.com): M365 ESPA By Jobaer, M365 User Onboarding & Offboarding Toolkit, DNS/SPF/DKIM/DMARC Diagnostic Utility, Windows Endpoint & Network Health Toolbox, Inventory Management by Jobaer, MRTG by Jobaer.',
      '- References available upon request.'
    ].join('\n')
  };
})();
