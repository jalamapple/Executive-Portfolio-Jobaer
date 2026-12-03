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

    /* Learning section. Set SHOW_LEARNING_SECTION to false to hide it.
       Set LEARNING_ACCESS_OPEN to true once the SharePoint links below open for a
       visitor who is NOT signed in; until then visitors get "Request Access". */
    SHOW_LEARNING_SECTION: true,
    LEARNING_ACCESS_OPEN: false,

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
        requirements: 'Node.js 22.13+ • Windows 10/11 or Server 2019+ (Service Installer), Linux (systemd), Docker, or Azure App Service',
        packageInfo: '0.97 MB (.zip) • Freeware',
        usage: 'Windows: Extract ZIP -> double-click Install.bat (installs background service & admin tools) | Linux/Cloud: docker compose up -d or deploy to Azure App Service',
        sha256: 'D6C09EC83D0D715ACF1497342B82B3D36365335104050206C5B05208802ADE0E',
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
        packageInfo: '19.03 KB (.zip) • Freeware / MIT',
        usage: 'Connect-MgGraph -Scopes "Directory.Read.All"; .\\Invoke-M365SecurityAudit.ps1 -ExportHtml',
        sha256: 'A58C4C5088E7B955E910ED70E2C88038468A4A316FCD3E73394995ED067D323D',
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
        packageInfo: '20.61 KB (.zip) • Freeware / MIT',
        usage: '.\\Start-M365Lifecycle.ps1 -Action Offboard -UserPrincipalName "user@domain.com" -ManagerUPN "mgr@domain.com" -DelegateToManager -WhatIf',
        sha256: '54D645E3F16046FE0925EA7441068C6F07AFCE2AB5242F2B159A072F46A0766A',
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
        packageInfo: '15.86 KB (.zip) • Freeware',
        usage: '.\\Test-MailAuthDNS.ps1 -Domain "jobaeralam.com","contoso.com" -CheckM365Selectors -ExportHtml -OpenReport',
        sha256: 'FCB1E3F17353A208E1596CD345CF838E57694381283585EDC430F03B86248CE9',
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
        packageInfo: '24.41 KB (.zip) • Freeware',
        usage: 'Extract ZIP -> Right-click Launch-Toolbox-Admin.bat -> Run as Administrator',
        sha256: 'ADE8D8697FC6A129CFDE9DD768694A4714D81E84ABDCEB4A40FEBB872C163006',
        fileName: 'Windows-SysAdmin-Toolbox-v1.4.0.zip',
        downloadUrl: 'downloads/Windows-SysAdmin-Toolbox-v1.4.0.zip',
        isLiveFile: true
      },
      {
        id: 'mrtg-by-jobaer',
        name: 'MRTG by Jobaer',
        version: 'v2.2.2',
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
        packageInfo: '2.86 MB (.zip) • Freeware',
        usage: 'Extract ZIP -> Run MRTG-By-Jobaer.exe (or Start-MRTG-LAN.cmd for LAN access) -> Open http://127.0.0.1:18976',
        sha256: '908F7BE40D42F67ADAAE94BE6A9272FA7905F75871230E14665D3FEBE3F1C4BD',
        fileName: 'MRTG-by-Jobaer-v1.0.0.zip',
        downloadUrl: 'downloads/MRTG-by-Jobaer-v1.0.0.zip',
        isLiveFile: true
      },
      {
        id: 'speed-monitoring-du-by-jobaer',
        name: 'Speed Monitoring DU by Jobaer',
        version: 'v1.2',
        category: 'network',
        categoryLabel: 'Network Tools',
        shortDesc: 'Compact, always-visible Windows taskbar utility displaying real-time Download (D) and Upload (U) internet speed with a compact, unobtrusive design.',
        fullDesc: 'A lightweight Windows desktop network meter engineered for IT professionals, remote workers, and power users who want instant visibility into live download/upload throughput directly on their taskbar without bloatware or telemetry.',
        features: [
          'Real-time Download (D) and Upload (U) speed readout in B/s, KB/s, and MB/s with automatic unit scaling.',
          'Compact taskbar overlay with automatic active network adapter detection.',
          'Clean dark-mode taskbar widget with optional startup launch and session data usage tracking.'
        ],
        requirements: 'Windows 10 / Windows 11 • .NET Framework 4.x (builds from included C# source)',
        packageInfo: '37.28 KB (.zip) • Freeware',
        usage: 'Extract ZIP -> Double-click BUILD_AND_RUN.bat to compile and launch -> Afterwards open "DU by Jobaer.exe"',
        sha256: '6B3B3898561BC1DAAF05E6A826BFE47777DC205BBCFBE8F5A44B637613BC4F33',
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
          label: 'Remote Interview Request',
          desc: 'Invite me to a first interview for a remote role',
          text: 'Hello Jobaer,\n\nWe would like to invite you to an introductory interview for a remote role.\n\nJob title:\nCompany and time zone:\nEmployment type (employee / contractor):\nPreferred interview times:'
        },
        {
          label: 'Microsoft 365 / Security Engineer',
          desc: 'Administration, identity and security operations',
          text: 'Hello Jobaer,\n\nWe are hiring a remote Microsoft 365 / Security Engineer (Entra ID, Intune, Defender XDR, Sentinel) and your background looks relevant.\n\nKey responsibilities:\nRequired working hours:\nSalary or rate range:\n\nPlease share your availability for a call.'
        },
        {
          label: 'Azure / Cloud Architect',
          desc: 'Azure architecture and hybrid infrastructure',
          text: 'Hello Jobaer,\n\nWe have a remote Azure / Cloud Architect opening covering landing zones, hybrid identity, networking and disaster recovery.\n\nProject or team overview:\nSalary or rate range:\nExpected start date:\n\nCan we arrange a technical discussion?'
        }
      ],
      'USA / Canada / EU On-Premises / Relocation Role': [
        {
          label: 'On-Site Role with Relocation',
          desc: 'Relocation and visa sponsorship discussion',
          text: 'Hello Jobaer,\n\nWe are recruiting for an on-site role and would like to discuss relocation.\n\nJob title:\nCountry and city:\nVisa sponsorship offered (yes / no):\nRelocation support:\nTarget start date:'
        },
        {
          label: 'Infrastructure / Systems Lead',
          desc: 'Servers, networks and multi-site operations',
          text: 'Hello Jobaer,\n\nWe need an on-site Infrastructure / Systems Lead for Windows Server, virtualization, networking and Microsoft 365.\n\nLocation:\nNumber of sites and users:\nSalary range:\n\nPlease let us know your interest and availability.'
        },
        {
          label: 'Security / Compliance Role',
          desc: 'Zero Trust, ISO 27001 and Microsoft security',
          text: 'Hello Jobaer,\n\nWe have an on-site security role focused on Zero Trust, Microsoft Defender and Sentinel, and ISO 27001 / 27701 compliance.\n\nLocation:\nSalary range:\nSponsorship and relocation terms:\n\nCan we schedule a conversation?'
        }
      ],
      'Freelance / Contract Project': [
        {
          label: 'Fixed-Price Project',
          desc: 'Defined scope, deliverables and deadline',
          text: 'Hello Jobaer,\n\nWe have a fixed-price project and would like a quote.\n\nScope:\nDeliverables:\nNumber of users / devices:\nDeadline:\nBudget range:'
        },
        {
          label: 'Hourly / Monthly Contract',
          desc: 'Ongoing support or extra engineering capacity',
          text: 'Hello Jobaer,\n\nWe are looking for a contractor for ongoing Microsoft 365 and Azure work.\n\nHours per week:\nContract length:\nTime zone:\nRate range:\nStart date:'
        },
        {
          label: 'Upwork / Fiverr Milestone',
          desc: 'Hire through a freelance platform',
          text: 'Hello Jobaer,\n\nWe would like to hire you on a milestone contract through a freelance platform.\n\nPlatform:\nJob post link:\nFirst milestone:\nBudget:\n\nPlease confirm your next available start date.'
        }
      ],
      'Microsoft 365 & Security Consulting': [
        {
          label: 'Tenant Security Assessment',
          desc: 'Review Entra ID, MFA, admin roles and mail security',
          text: 'Hello Jobaer,\n\nWe would like a security assessment of our Microsoft 365 tenant, including Conditional Access, MFA, admin roles and email protection.\n\nNumber of users:\nLicense type:\nMain concerns:'
        },
        {
          label: 'Tenant / Mailbox Migration',
          desc: 'Move mail, files and Teams with a planned cutover',
          text: 'Hello Jobaer,\n\nWe are planning a Microsoft 365 migration.\n\nCurrent platform:\nNumber of mailboxes:\nSharePoint / OneDrive data size:\nTarget cutover date:'
        },
        {
          label: 'Email Security (SPF, DKIM, DMARC)',
          desc: 'Stop spoofing and improve mail delivery',
          text: 'Hello Jobaer,\n\nWe need help securing our email domains with SPF, DKIM and DMARC and Defender for Office 365.\n\nNumber of domains:\nCurrent DMARC policy:\nCurrent delivery or spoofing problems:'
        }
      ],
      'Cloud & Security Consulting': [
        {
          label: 'Azure Architecture Review',
          desc: 'Landing zone, network, identity and backup check',
          text: 'Hello Jobaer,\n\nWe would like a review of our Azure environment covering architecture, networking, identity security and backup / disaster recovery.\n\nNumber of subscriptions:\nMain workloads:\nKnown issues:'
        },
        {
          label: 'Cloud Migration Planning',
          desc: 'Plan the move of servers and applications',
          text: 'Hello Jobaer,\n\nWe are planning a cloud migration and need help with design, security controls and cutover.\n\nCurrent environment:\nServers / applications to move:\nTarget timeline:'
        },
        {
          label: 'Cloud Cost Optimization',
          desc: 'Reduce Azure or AWS spending safely',
          text: 'Hello Jobaer,\n\nWe want to reduce our cloud costs without affecting performance or security.\n\nCloud platform (Azure / AWS):\nApproximate monthly spend:\nBiggest cost areas:'
        }
      ],
      'Custom Tool / PowerShell Automation': [
        {
          label: 'User Onboarding / Offboarding',
          desc: 'Automate accounts, licenses and access',
          text: 'Hello Jobaer,\n\nWe want to automate user onboarding and offboarding with PowerShell and Microsoft Graph.\n\nUsers per month:\nSystems involved:\nCurrent manual steps:'
        },
        {
          label: 'Reports and Audit Scripts',
          desc: 'Scheduled reports for licenses, security and compliance',
          text: 'Hello Jobaer,\n\nWe need automated reports from our Microsoft 365 environment.\n\nData required:\nFrequency:\nOutput format (HTML / CSV / email):'
        },
        {
          label: 'Customize a Free Tool',
          desc: 'Adapt one of your utilities to our environment',
          text: 'Hello Jobaer,\n\nWe tried one of your free tools and would like a customized version.\n\nTool name:\nChanges needed:\nTarget timeline:'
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
    ].join('\n')
  };
})();
