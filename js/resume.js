/* =========================================================================
   S M Jobaer Alam — Resume (js/resume.js)
   Single source of truth. The website pop-up, the /resume page, printing and
   the Word / HTML / text downloads are all generated from RESUME below.
   After editing, regenerate downloads/S_M_Jobaer_Alam_Resume.pdf
   (open /resume, Print, "Save as PDF").
   ========================================================================= */

(function () {
  'use strict';

  var FILE_BASE = 'S_M_Jobaer_Alam_Resume';
  var PDF_URL = 'downloads/' + FILE_BASE + '.pdf';

  var RESUME = {
    name: 'S M JOBAER ALAM',
    headline: 'Microsoft 365 Enterprise Administrator Expert | Azure Solutions Architect Expert | Microsoft Security Specialist',
    contact: [
      'Dhaka, Bangladesh (UTC+6) | +880 1712 695028 | jalam@jobaeralam.com',
      'www.jobaeralam.com | linkedin.com/in/smjobaeralam'
    ],
    availability: 'Open to remote, on-site and relocation roles in the USA, Canada and EU, and to freelance and contract projects.',
    summary: 'Microsoft cloud and security professional with 16+ years in enterprise IT, including infrastructure across 37 branch locations. Hands-on in Microsoft 365, Entra ID, Azure, Zero Trust security, hybrid Windows Server, networking and PowerShell automation, with ISO/IEC 27001 and 27701 control support and ITIL service delivery.',
    achievements: [
      ['Zero Trust identity', 'Removed standing Global Administrator access with PIM, enforced Conditional Access and phishing-resistant MFA, and connected Defender XDR with Microsoft Sentinel.'],
      ['Multi-site scale', 'Sustained 99.9% infrastructure availability across 37 telecom branches with FortiGate IPsec VPNs, Active Directory replication and virtualization.'],
      ['Automation', 'Published PowerShell and Microsoft Graph tools that cut onboarding, offboarding and ISO 27001 audit preparation time by 65%+.'],
      ['Compliance and mail security', 'Implemented Intune compliance, BitLocker key escrow, Purview DLP and SPF, DKIM and DMARC alignment across corporate domains.']
    ],
    skills: [
      ['Microsoft 365', 'Tenant administration, Exchange Online, SharePoint Online, Teams, OneDrive, cross-tenant and hybrid migrations, licensing, SPF/DKIM/DMARC'],
      ['Identity and security', 'Entra ID, Conditional Access, phishing-resistant MFA, PIM, Defender XDR, Microsoft Sentinel and KQL, Intune and Autopilot, Purview DLP'],
      ['Azure and cloud', 'Landing zones, hub-spoke networking, virtual machines, Azure Firewall, Private Endpoints, Backup and Site Recovery, App Services, AWS, FinOps'],
      ['Infrastructure', 'Windows Server 2016–2025, Active Directory, Entra Connect, DNS, DHCP, Hyper-V, VMware, Linux'],
      ['Networking', 'FortiGate NGFW, site-to-site and client VPN, LAN, WAN, VLAN, Wi-Fi, IP PABX and VoIP'],
      ['Automation and process', 'PowerShell, Microsoft Graph API, Bash, ITIL incident, problem and change management, SOPs, vendor SLAs']
    ],
    experience: [
      {
        title: 'Project Manager (Consultant) — IT Systems, Microsoft 365, Azure & Security',
        dates: 'Jun 2023 – Present',
        org: 'Comba Telecom Limited, Hong Kong',
        points: [
          'Administer Microsoft 365 and Entra ID: users, licenses, groups, Conditional Access, phishing-resistant MFA and Privileged Identity Management.',
          'Manage Exchange Online mail flow and security, with SPF, DKIM and DMARC alignment across corporate domains.',
          'Design SharePoint Online, Teams and OneDrive structure, external sharing and role-based permissions.',
          'Manage Azure resources, backup and disaster recovery, cloud migrations and Azure/AWS cost governance.',
          'Investigate alerts in Defender XDR, Defender for Cloud and Microsoft Sentinel; lead incident response and root-cause remediation.',
          'Manage endpoints with Intune, BitLocker and Defender for Endpoint, and administer FortiGate and Azure Firewall networks and VPNs.',
          'Support ISO 27001 and 27701 controls through access reviews, risk registers, asset inventories and audit evidence.',
          'Automate onboarding, offboarding, licensing and reporting with PowerShell and Microsoft Graph; lead IT projects and ITIL service desk delivery.'
        ]
      },
      {
        title: 'IT Manager',
        dates: 'Mar 2018 – May 2023',
        org: 'MobiTeam Bangladesh Ltd., Dhaka',
        points: [
          'Managed servers, networks, firewalls, cloud services, databases, websites, email and business applications.',
          'Enforced access control, backup, data protection and acceptable use policies aligned with ISO 27001.',
          'Maintained backup, disaster recovery and business continuity plans; led security incident response.',
          'Supported and integrated ERP, CRM, HR and accounts systems; managed IT assets, licenses and vendor contracts.'
        ]
      },
      {
        title: 'Senior System Administrator',
        dates: 'Mar 2012 – May 2018',
        org: 'Orasinvest Bangladesh Ltd., Dhaka (37 nationwide telecom branches)',
        points: [
          'Administered Windows Server, Linux, Active Directory, Group Policy, Hyper-V and VMware for a multinational telecommunications organization.',
          'Managed Microsoft 365 and Exchange email, firewalls, switches, routers, IPsec VPNs and branch WAN links.',
          'Deployed IP PABX and IP telephony across all 37 branches and resolved multi-site connectivity issues.',
          'Automated administration with PowerShell and Bash, delivered server migrations and mentored junior staff.'
        ]
      },
      {
        title: 'IT Support Engineer',
        dates: 'Apr 2010 – Mar 2012',
        org: 'Computer Recherche Center and RNKASS Ltd., Dhaka',
        points: [
          'Installed and supported LAN, Wi-Fi, managed switches, VPN routers, IP telephony, surveillance, access control and Windows servers.'
        ]
      }
    ],
    certifications: [
      'Microsoft 365 Certified: Cybersecurity Architect Expert (SC-100, SC-200, SC-300) — 2026',
      'Microsoft 365 Certified: Enterprise Administrator Expert (MS-102) — 2026',
      'AWS Certified Solutions Architect — 2026',
      'Microsoft Certified: Azure Solutions Architect Expert (AZ-305) — 2025',
      'Microsoft Certified: Azure Administrator Associate (AZ-104) — 2025',
      'Microsoft Certified: Windows Server Hybrid Administrator Associate (AZ-800, AZ-801) — 2025',
      'MCSE: Exchange Server 2016; Windows Server 2016 Administrator Associate; MCP — 2017–2018'
    ],
    education: [
      'BSc in Computer Science — University of South Asia, Dhaka',
      'Diploma in Engineering, Computer Science & Engineering — Patuakhali Polytechnic Institute',
      'Training: Microsoft Security and Zero Trust (AT Computer, 2026); CCNA, 90 hours (CSL IT, 2016–2017); Oracle Database, 90 hours (New Horizons, 2016–2017)'
    ],
    extras: [
      ['Languages', 'English (C1), Bangla (native), Hindi (B1 spoken, A2 written)'],
      ['Remote setup', 'Dedicated home office, redundant fiber internet and backup power; overlap with US, Canada, UK and EU business hours'],
      ['Published tools', 'Microsoft 365 security audit, user lifecycle, mail DNS diagnostic and Windows health utilities at www.jobaeralam.com/tools']
    ]
  };

  /* Resume typography and layout (shared by screen, print and HTML download) */
  var CSS = [
    '.ats-sheet{background:#FFFFFF;color:#1E293B;border-radius:12px;padding:32px 36px;font-family:"Segoe UI",-apple-system,BlinkMacSystemFont,Roboto,Helvetica,Arial,sans-serif;font-size:10pt;line-height:1.4;text-align:left}',
    '.ats-sheet .ats-header-block{border-bottom:2px solid #0F172A;padding-bottom:9px;margin-bottom:4px}',
    '.ats-sheet h2{margin:0 0 2px;font-size:19pt;font-weight:700;line-height:1.2;letter-spacing:.02em;color:#0F172A}',
    '.ats-sheet .ats-sub{font-size:10.5pt;font-weight:600;color:#0369A1;margin-bottom:4px}',
    '.ats-sheet .ats-contact{font-size:9.5pt;color:#334155}',
    '.ats-sheet .ats-open{margin-top:4px;font-size:9.5pt;font-weight:600;color:#0F172A}',
    '.ats-sheet h3{margin:11px 0 5px;font-size:10.5pt;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:#0F172A;border-bottom:1px solid #CBD5E1;padding-bottom:2px;break-after:avoid;page-break-after:avoid}',
    '.ats-sheet p{margin:0 0 4px;font-size:10pt;color:#1E293B;text-align:left}',
    '.ats-sheet ul{margin:2px 0 0;padding-left:17px}',
    '.ats-sheet li{font-size:10pt;margin-bottom:2px;break-inside:avoid;page-break-inside:avoid}',
    '.ats-sheet .ats-role-block{margin-bottom:8px}',
    '.ats-sheet .ats-role-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;column-gap:10px;margin:0;color:#0F172A;break-after:avoid;page-break-after:avoid}',
    '.ats-sheet .ats-dates{font-size:9.5pt;font-weight:600;color:#0369A1;white-space:nowrap}',
    '.ats-sheet .ats-role-org{font-size:9.5pt;font-weight:600;font-style:italic;color:#475569;margin:0;break-after:avoid;page-break-after:avoid}',
    '@media print{.ats-sheet{padding:0!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important}}'
  ].join('\n');

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function list(items) {
    return '<ul>' + items.map(function (i) {
      return Array.isArray(i) ? '<li><strong>' + esc(i[0]) + ':</strong> ' + esc(i[1]) + '</li>' : '<li>' + esc(i) + '</li>';
    }).join('') + '</ul>';
  }

  function pairs(items) {
    return items.map(function (i) { return '<p><strong>' + esc(i[0]) + ':</strong> ' + esc(i[1]) + '</p>'; }).join('');
  }

  function toHtml() {
    var r = RESUME;
    return '<div class="ats-sheet">' +
      '<div class="ats-header-block"><h2>' + esc(r.name) + '</h2>' +
      '<div class="ats-sub">' + esc(r.headline) + '</div>' +
      '<div class="ats-contact">' + r.contact.map(esc).join('<br>') + '</div>' +
      '<div class="ats-open">' + esc(r.availability) + '</div></div>' +
      '<h3>Professional Summary</h3><p>' + esc(r.summary) + '</p>' +
      '<h3>Key Achievements</h3>' + list(r.achievements) +
      '<h3>Core Skills</h3>' + pairs(r.skills) +
      '<h3>Professional Experience</h3>' + r.experience.map(function (x) {
        return '<div class="ats-role-block"><p class="ats-role-head"><strong>' + esc(x.title) + '</strong> <span class="ats-dates">' + esc(x.dates) + '</span></p>' +
          '<p class="ats-role-org">' + esc(x.org) + '</p>' + list(x.points) + '</div>';
      }).join('') +
      '<h3>Certifications</h3>' + list(r.certifications) +
      '<h3>Education &amp; Training</h3>' + list(r.education) +
      '<h3>Additional Information</h3>' + pairs(r.extras) +
      '</div>';
  }

  function toText() {
    var r = RESUME;
    var out = [r.name, r.headline].concat(r.contact, [r.availability]);
    function head(t) { out.push('', t.toUpperCase(), new Array(t.length + 1).join('-')); }
    function bullets(items) {
      items.forEach(function (i) { out.push('- ' + (Array.isArray(i) ? i[0] + ': ' + i[1] : i)); });
    }
    head('Professional Summary'); out.push(r.summary);
    head('Key Achievements'); bullets(r.achievements);
    head('Core Skills'); bullets(r.skills);
    head('Professional Experience');
    r.experience.forEach(function (x, n) {
      if (n) out.push('');
      out.push(x.title, x.org + ' | ' + x.dates);
      bullets(x.points);
    });
    head('Certifications'); bullets(r.certifications);
    head('Education & Training'); bullets(r.education);
    head('Additional Information'); bullets(r.extras);
    return out.join('\n');
  }

  function save(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', filename);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 4000);
    return filename;
  }

  function downloadWord() {
    var wordCss = CSS.replace(/@media print\{.*\}$/, '') +
      '\n.ats-sheet{padding:0}.ats-sheet .ats-role-head{margin-top:6pt}';
    var doc = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
      '<head><meta charset="utf-8"><title>' + esc(RESUME.name) + ' - Resume</title><style>' + wordCss + '</style></head><body>' + toHtml() + '</body></html>';
    return save(new Blob(['﻿', doc], { type: 'application/msword;charset=utf-8' }), FILE_BASE + '.doc');
  }

  function downloadHtml() {
    var doc = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>' + esc(RESUME.name) + ' - Resume</title>' +
      '<style>body{margin:0 auto;max-width:880px;padding:24px 16px;background:#F1F5F9}@page{margin:11mm 13mm}@media print{body{max-width:none;padding:0;background:#FFF}}\n' + CSS + '</style></head><body>' + toHtml() + '</body></html>';
    return save(new Blob([doc], { type: 'text/html;charset=utf-8' }), FILE_BASE + '.html');
  }

  function downloadText() {
    return save(new Blob([toText()], { type: 'text/plain;charset=utf-8' }), FILE_BASE + '.txt');
  }

  // Pages opened as local files cannot fetch(), so load the PDF copy as a script
  function getLocalPdf() {
    function toBlob() {
      var raw = window.atob(window.RESUME_PDF_BASE64);
      var bytes = new Uint8Array(raw.length);
      for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
      return new Blob([bytes], { type: 'application/pdf' });
    }
    return new Promise(function (resolve, reject) {
      if (window.RESUME_PDF_BASE64) return resolve(toBlob());
      var script = document.createElement('script');
      script.src = 'js/resume-pdf.js';
      script.onload = function () { resolve(toBlob()); };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  /* Ask where to save the PDF. Edge and Chrome show a "Save As" window; other
     browsers download it the same way as the Word file. Calls done(filename)
     after saving; nothing happens if the visitor cancels. */
  function downloadPdf(done) {
    var name = FILE_BASE + '.pdf';
    function getPdf() {
      if (window.location.protocol === 'file:') return getLocalPdf();
      return fetch(PDF_URL).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.blob();
      });
    }
    function plainDownload() {
      getPdf().then(function (blob) { done(save(blob, name)); }, function () { window.location.href = PDF_URL; });
    }
    if (!window.showSaveFilePicker) return plainDownload();
    // The picker must open straight from the click, before the file is fetched
    window.showSaveFilePicker({
      suggestedName: name,
      types: [{ description: 'PDF document', accept: { 'application/pdf': ['.pdf'] } }]
    }).then(function (handle) {
      return getPdf().then(function (blob) {
        return handle.createWritable().then(function (out) {
          return out.write(blob).then(function () { return out.close(); });
        });
      }).then(function () { done(handle.name); });
    }).catch(function (err) {
      if (!err || err.name !== 'AbortError') plainDownload();
    });
  }

  var style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  function mount() {
    var area = document.getElementById('printable-resume-area');
    if (area) area.innerHTML = toHtml();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();

  window.RESUME_KIT = {
    pdfUrl: PDF_URL,
    html: toHtml,
    text: toText,
    downloadPdf: downloadPdf,
    downloadWord: downloadWord,
    downloadHtml: downloadHtml,
    downloadText: downloadText
  };
})();
