import fs from 'fs'
import path from 'path'

const domain = 'https://purpleheartskarachi.site'

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${domain}/</loc><priority>1.0</priority></url>
  <url><loc>${domain}/about</loc><priority>0.8</priority></url>
  <url><loc>${domain}/services</loc><priority>0.8</priority></url>
  <url><loc>${domain}/work</loc><priority>0.8</priority></url>
  <url><loc>${domain}/talent</loc><priority>0.8</priority></url>
  <url><loc>${domain}/karachi</loc><priority>0.7</priority></url>
  <url><loc>${domain}/contact</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs</loc><priority>0.9</priority></url>
  <url><loc>${domain}/blogs#complete-guide-to-hotel-outcalls-karachi</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#vip-companionship-dha-and-clifton-karachi</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#discretion-and-verification-standards-karachi</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#gulshan-e-iqbal-and-nazimabad-vip-escort-services</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#transparent-rates-and-packages-for-karachi-call-girls</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#guide-to-hotel-outcalls-karachi</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#discretion-and-privacy-verified-companions</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#vip-companionship-dha-clifton-bahria-town</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#transparent-rates-booking-call-girls-karachi</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#demand-for-call-girls-in-karachi-trends</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#independent-vs-agency-based-call-girls-karachi</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#premium-karachi-escorts-hospitality-standard</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#karachi-escorts-near-me-safe-search-guide</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#escorts-in-clifton-karachi-coastal-guide</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#escorts-in-dha-karachi-phases-1-to-8</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#karachi-escorts-in-gulshan-e-iqbal-guide</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#vip-karachi-escorts-in-pc-hotel-guide</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#call-girls-in-karachi-hotels-checklist</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#student-call-girls-in-karachi-realistic-guide</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#elite-and-vip-call-girls-karachi-comparison</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#celebrity-escorts-in-karachi-authenticity-guide</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#marriott-hotel-karachi-vip-outcall-protocol</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#clifton-and-dha-overnight-companionship-planning</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#short-notice-karachi-escorts-near-me-tips</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#etiquette-and-mutual-respect-premium-karachi-escorts</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#gulshan-pechs-bahadurabad-evening-outcalls</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#pc-hotel-and-club-road-corporate-hospitality</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#student-and-independent-profiles-verification-standards</loc><priority>0.7</priority></url>
  <url><loc>${domain}/blogs#peak-demand-for-call-girls-in-karachi-booking-strategy</loc><priority>0.7</priority></url>
</urlset>`

const robots = `User-agent: *
Allow: /

Sitemap: ${domain}/sitemap.xml`

const publicDir = path.join(process.cwd(), 'public')

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true })
}

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robots)

console.log('SEO files generated in /public')
