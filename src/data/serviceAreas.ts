import type { FAQItem } from "@/data/faqData";

import bothellHero from "@/assets/bothell-wa-hero.webp";
import kenmoreHero from "@/assets/kenmore-wa-hero.webp";
import woodinvilleHero from "@/assets/woodinville-wa-hero.webp";
import kirklandHero from "@/assets/kirkland-wa-hero.webp";
import millCreekHero from "@/assets/mill-creek-wa-hero.webp";
import everettHero from "@/assets/everett-wa-hero.webp";
import cottageLakeHero from "@/assets/cottage-lake-wa-hero.webp";
import bellevueHero from "@/assets/bellevue-wa-hero.webp";
import unionHillHero from "@/assets/union-hill-novelty-hill-wa-hero.webp";
import redmondHero from "@/assets/redmond-wa-hero.webp";
import clearviewHero from "@/assets/clearview-wa-hero.webp";
import lakeForestParkHero from "@/assets/lake-forest-park-wa-hero.webp";
import seattleHero from "@/assets/seattle-wa-hero.webp";
import kenmoreExterior from "@/assets/kenmore-exterior-house-painting.webp";
import kenmoreTrim from "@/assets/kenmore-peeling-trim-before-repair.webp";
import kenmoreDoor from "@/assets/kenmore-red-front-door-painting.webp";
import kenmoreSign from "@/assets/kenmore-arclight-yard-sign-exterior.webp";
import kenmoreAccentWall from "@/assets/kenmore-navy-accent-wall-interior-painting.webp";
import kenmoreStairwell from "@/assets/kenmore-stairwell-interior-painting.webp";
import kenmoreHallway from "@/assets/kenmore-hallway-interior-painting.webp";
import kirklandDeckStairs from "@/assets/kirkland-deck-stairs-railing-painting.webp";
import kirklandWhiteRailings from "@/assets/kirkland-white-deck-railings-painting.webp";
import kirklandFinishedDeck from "@/assets/kirkland-finished-deck-painting.webp";
import kirklandRailingsBelow from "@/assets/kirkland-deck-railings-from-below.webp";
import everettSign from "@/assets/everett-arclight-yard-sign-home.webp";
import everettRedDeck from "@/assets/everett-red-deck-staining.webp";
import everettDeckFull from "@/assets/everett-stained-deck-full.webp";
import everettDeckRailing from "@/assets/everett-stained-deck-railing.webp";
import everettVanity from "@/assets/everett-bathroom-vanity-painting.webp";
import everettBathroom from "@/assets/everett-bathroom-painting.webp";
import bellevuePatioCover from "@/assets/bellevue-patio-cover-painting.webp";
import bellevueCoveredPatio from "@/assets/bellevue-covered-patio-yard.webp";
import bellevuePatioProgress from "@/assets/bellevue-patio-cover-in-progress.webp";
import woodinvilleWindowTrim from "@/assets/woodinville-window-trim-exterior-painting.webp";
import woodinvilleBayWindow from "@/assets/woodinville-bay-window-gable-trim.webp";
import woodinvilleTrimSiding from "@/assets/woodinville-window-trim-siding.webp";
import woodinvilleTrimBrick from "@/assets/woodinville-window-trim-brick.webp";
import woodinvilleCommercialOffice from "@/assets/woodinville-commercial-office-painting.webp";
import woodinvilleOfficeWall from "@/assets/woodinville-office-wall-painting.webp";

export interface LocalProject {
  image: string;
  caption: string;
  alt: string;
  featured?: boolean;
  width: number;
  height: number;
}

export interface ServiceArea {
  name: string;
  slug: string;
  state: string;
  description: string;
  localFlavor: string;
  highlights: string[];
  metaDescription: string;
  heroImage: string;
  heroDescription: string;
  neighborhoods: string[];
  cityFaqs: FAQItem[];
  cityServiceHighlights?: string[];
  /** Blog slugs shown as "Painting Guides for {City} Homeowners"; the section hides when empty. */
  localGuides?: string[];
  localProjects?: LocalProject[];
}

export const serviceAreas: ServiceArea[] = [
  {
    name: "Bothell",
    slug: "bothell",
    state: "Washington",
    description:
      "As Bothell's trusted painting team, Arclight has been transforming homes and businesses throughout this vibrant community. From the charming downtown corridor to the beautiful neighborhoods along the Sammamish River, we understand the unique character of Bothell properties and deliver finishes that complement the Pacific Northwest aesthetic.",
    localFlavor:
      "Bothell is home for us — literally. We love grabbing a coffee at the Daily Grind on Bothell Way before heading to a job, or picking up donuts from Hillcrest Bakery for the crew. There's something special about painting homes in a town where we know the streets by heart, from the trails along the Sammamish River to the quirky shops downtown. When we finish a project in Bothell, we don't just drive away — we're still part of the neighborhood.",
    highlights: [
      "Serving residential and commercial properties across Bothell",
      "Experienced with Bothell's mix of historic and modern architecture",
      "Familiar with local HOA requirements and neighborhood standards",
    ],
    metaDescription:
      "Professional painting services in Bothell, WA. Interior, exterior, cabinet refinishing & more. Arclight Painting delivers quality craftsmanship with our Above & Beyond Blueprint™.",
    heroImage: bothellHero,
    heroDescription: "Bothell's hometown painting company — delivering meticulous craftsmanship to our own neighbors since day one.",
    localGuides: ["christmas-in-bothell-family-and-community", "fall-in-bothell-coming-home", "interior-painting-cost-bothell-wa", "exterior-painting-cost-bothell-wa"],
    cityServiceHighlights: [
      "Bothell homes range from 1970s cedar-sided split-levels in established neighborhoods to modern fiber-cement builds in Canyon Park. Each siding type demands different prep — cedar needs careful scraping and mildew treatment, while newer Hardie board needs proper primer adhesion. Our crew knows these homes because we live here and have painted hundreds of them.",
      "The Pacific Northwest climate hits Bothell hard — north-facing walls stay damp well into spring, and moss can take hold on trim and soffits within a single wet season. We use moisture-resistant primers and mildew-inhibiting topcoats specifically formulated for prolonged rain exposure, which is why our exterior work lasts longer than the industry average.",
      "Many Bothell neighborhoods like Canyon Park, Queensgate, and North Creek have HOA architectural guidelines governing exterior colors. We help homeowners navigate the approval process, recommend compliant palettes through our ColorConfidence™ consultation, and ensure the final result satisfies both the homeowner and the community standards.",
    ],
    neighborhoods: ["Canyon Park", "North Creek", "Queensgate", "Bothell Landing", "Brickyard", "Maltby"],
    cityFaqs: [
      {
        question: "Are you locally based in Bothell?",
        answer: "Yes. Arclight Painting is headquartered in Bothell. This is our home base — we live, work, and raise our families here. When you hire us, you are supporting a local, veteran-owned business right in your community.",
      },
      {
        question: "Do you work with Bothell HOAs?",
        answer: "Yes. We are familiar with the architectural guidelines in neighborhoods like Canyon Park, Queensgate, and North Creek. We can help navigate color approvals and community standards so your project goes smoothly.",
      },
      {
        question: "What types of homes do you paint in Bothell?",
        answer: "Bothell has a great mix — from 1970s and 1980s split-levels and ramblers in established neighborhoods to newer two-story homes in Canyon Park and North Creek. We handle all of them, including the prep challenges that come with older siding and trim.",
      },
      {
        question: "How does Bothell's climate affect exterior paint?",
        answer: "Bothell gets significant rain and humidity, especially in fall and winter. Moisture can cause peeling, mildew, and wood rot if surfaces are not properly prepared and coated. We use moisture-resistant primers and premium exterior paints designed for Pacific Northwest conditions.",
      },
      {
        question: "How much does house painting cost in Bothell?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "Do you offer free estimates in Bothell?",
        answer: "Yes. We provide free on-site estimates throughout Bothell and surrounding areas. Once you approve the scope, your estimate becomes a fixed-price agreement — no surprises.",
      },
      {
        question: "Do you stand behind your work in Bothell?",
        answer: "Yes. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan.",
      },
    ],
  },
  {
    name: "Kenmore",
    slug: "kenmore",
    state: "Washington",
    description:
      "Kenmore's lakeside location and growing downtown make it an exciting place to live — and Arclight is proud to help homeowners keep their properties looking fresh. From waterfront homes to the neighborhoods along the Burke-Gilman Trail, we paint Kenmore with precision.",
    localFlavor:
      "Kenmore sits right at the north tip of Lake Washington, and you can feel the lake everywhere you go. We love biking the Burke-Gilman Trail through town on our days off, and grabbing a bite at one of the spots in the growing Kenmore Village. The Lodge at St. Edward State Park is one of our favorite places — the old seminary turned hotel has this incredible atmosphere tucked into 326 acres of forest. Painting homes in Kenmore means working near beautiful water views, towering evergreens, and a community that genuinely cares about how their neighborhood looks.",
    highlights: [
      "Serving Kenmore homes near Lake Washington and the Sammamish River",
      "Moisture-smart coatings for lakeside and river-adjacent properties",
      "Quick, professional service for Kenmore's growing community",
    ],
    metaDescription:
      "Kenmore, WA house painters for lakeside and Northshore homes. Interior, exterior and cabinet painting, 4.9★ on Google, workmanship warranty. Free TrueQuote™.",
    heroImage: kenmoreHero,
    heroDescription: "Looking for house painters in Kenmore, WA? Arclight is just minutes from our Bothell headquarters, and Kenmore homeowners trust us for lakeside-tough painting that lasts.",
    localGuides: ["clogged-gutters-peeling-paint-kenmore-wa", "check-painting-contractor-license-insurance-kenmore-wa"],
    localProjects: [
      {
        image: kenmoreExterior,
        caption: "Exterior house painting in Kenmore: fresh siding, trim and a bold front door",
        alt: "Two-story Kenmore WA home after exterior house painting by Arclight Painting",
        featured: true,
        width: 1200, height: 1600,
      },
      {
        image: kenmoreTrim,
        caption: "Before: peeling trim, scraped, repaired and primed before new paint",
        alt: "Peeling exterior trim on a Kenmore WA home before repair and repainting",
        width: 1200, height: 1600,
      },
      {
        image: kenmoreDoor,
        caption: "Front door and trim painted in a rich red",
        alt: "Red front door and trim painted on a Kenmore WA house",
        width: 1200, height: 1600,
      },
      {
        image: kenmoreSign,
        caption: "Another Kenmore exterior finished by the Arclight crew",
        alt: "Arclight Painting yard sign and van outside a freshly painted home in Kenmore WA",
        width: 1200, height: 1600,
      },
      {
        image: kenmoreAccentWall,
        caption: "Interior painting in Kenmore: a navy accent wall with crisp white doors and trim",
        alt: "Navy blue accent wall with white doors and trim, interior painting in Kenmore WA",
        width: 1600, height: 1200,
      },
      {
        image: kenmoreStairwell,
        caption: "Stairwell walls and trim painted, with clean lines all the way up",
        alt: "Freshly painted stairwell walls and trim in a Kenmore WA home",
        width: 1200, height: 1600,
      },
      {
        image: kenmoreHallway,
        caption: "Warm, even color through the downstairs hallway",
        alt: "Painted hallway walls and white trim, interior painting project in Kenmore WA",
        width: 1600, height: 1200,
      },
    ],
    cityServiceHighlights: [
      "Kenmore's position at the north tip of Lake Washington creates a unique microclimate for exterior painting. Homes in Northshore and along the Burke-Gilman Trail face constant moisture from the lake, which accelerates mildew growth and paint adhesion failure on untreated surfaces. We use marine-grade primers and mildew-inhibiting topcoats designed for lakeside conditions.",
      "Many Kenmore homes are mid-century ramblers and split-levels built in the 1960s and 1970s with original cedar siding. These homes require careful scraping, wood repair, and proper priming before repainting. We inspect every surface for rot and moisture damage during the estimate so there are no surprises once the project starts.",
      "Kenmore Village and the growing downtown corridor are bringing new townhomes and mixed-use buildings to the area. These newer structures use modern materials like Hardie board and composite trim that need different prep and coating systems than traditional wood siding. We tailor our approach to each material for maximum durability.",
    ],
    neighborhoods: ["Kenmore Village", "Northshore", "Arrowhead", "Linwood", "St. Edward", "Burke-Gilman corridor"],
    cityFaqs: [
      {
        question: "Do you paint waterfront and lake-adjacent homes in Kenmore?",
        answer: "Yes. Kenmore's proximity to Lake Washington means higher moisture exposure, which demands proper prep, mildew-resistant primers, and coatings built for wet climates. We handle these projects regularly.",
      },
      {
        question: "What types of homes do you paint in Kenmore?",
        answer: "Kenmore has a wide range — mid-century ramblers near the lake, split-levels in Northshore, and newer townhomes near Kenmore Village. We have experience with all of them and tailor our prep and paint approach to each home's needs.",
      },
      {
        question: "Is Kenmore close to your service area?",
        answer: "Kenmore is right next door to our Bothell headquarters — just a few minutes away. We are in Kenmore frequently and can schedule your estimate quickly.",
      },
      {
        question: "How does lake moisture affect exterior painting in Kenmore?",
        answer: "Lake Washington and the Sammamish River create consistent moisture that can accelerate peeling, mildew growth, and wood deterioration. We use premium exterior systems with mildew inhibitors and ensure thorough surface prep to maximize paint life.",
      },
      {
        question: "How much does house painting cost in Kenmore?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "Do you stand behind your work in Kenmore?",
        answer: "Absolutely. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan. We verify results through a PCA™ Quality Inspection walkthrough before any job is considered complete.",
      },
    ],
  },
  {
    name: "Woodinville",
    slug: "woodinville",
    state: "Washington",
    description:
      "Woodinville's wine country charm extends to its beautifully maintained homes and estates. Arclight is the go-to painting company for Woodinville homeowners who want quality finishes that complement the area's relaxed yet refined lifestyle.",
    localFlavor:
      "Woodinville is wine country right in our backyard, and we love it. Chateau Ste. Michelle — Washington's founding winery since 1967 — has that gorgeous 87-acre estate with summer concerts on the lawn that our team looks forward to every year. There are over 100 wineries and tasting rooms in the area, and the Warehouse District is always a fun stop. But beyond the wine, Woodinville has beautiful estate-style homes, horse properties, and newer developments around Woodinville proper. The mix of rural elegance and suburban convenience makes it a unique place to paint, and the homeowners here appreciate craftsmanship that matches their surroundings.",
    highlights: [
      "Trusted by Woodinville homeowners in wine country and beyond",
      "Exterior painting that enhances Woodinville's estate-style properties",
      "Cabinet and interior painting to refresh Woodinville kitchens and living spaces",
    ],
    metaDescription:
      "Woodinville, WA house painters serving Hollywood Hill, Wellington and Bear Creek. Interior, exterior and cabinet painting. 4.9★ on Google. Free TrueQuote™.",
    heroImage: woodinvilleHero,
    heroDescription: "Wine country homes deserve refined craftsmanship from trusted house painters in Woodinville, WA — for estates, horse properties, and modern builds alike.",
    localGuides: ["holiday-interior-painting-woodinville-wa"],
    localProjects: [
      {
        image: woodinvilleWindowTrim,
        caption: "Exterior trim painting in Woodinville: window trim and siding refreshed",
        alt: "Painted window trim and siding on a Woodinville WA home",
        featured: true,
        width: 1200,
        height: 1600,
      },
      {
        image: woodinvilleBayWindow,
        caption: "Bay window and gable trim, painted to match",
        alt: "Bay window and gable trim after exterior painting in Woodinville WA",
        width: 758,
        height: 605,
      },
      {
        image: woodinvilleTrimSiding,
        caption: "Clean trim lines around every window",
        alt: "Freshly painted window trim on board-and-batten siding in Woodinville WA",
        width: 1200,
        height: 1600,
      },
      {
        image: woodinvilleTrimBrick,
        caption: "Window trim painted crisp against the brick",
        alt: "Painted window trim above brick on a Woodinville WA home",
        width: 1200,
        height: 1600,
      },
      {
        image: woodinvilleCommercialOffice,
        caption: "Commercial painting in Woodinville: an office refreshed in a modern gray",
        alt: "Office walls painted gray, commercial painting in Woodinville WA",
        width: 1200,
        height: 1600,
      },
      {
        image: woodinvilleOfficeWall,
        caption: "Smooth, even walls and clean baseboard lines",
        alt: "Painted office wall and window trim, commercial painting project in Woodinville WA",
        width: 1200,
        height: 1376,
      },
    ],
    cityServiceHighlights: [
      "Woodinville's estate-style properties on Hollywood Hill and surrounding areas feature large exterior surfaces — often 4,000 to 6,000+ square feet of paintable area. These homes demand crews sized for scale, careful staging on sloped lots, and premium coatings that protect the investment. We handle full estate exteriors efficiently without cutting corners on prep.",
      "The wine country aesthetic in Woodinville means homeowners often choose rich, earthy color palettes that complement the natural landscape. Our ColorConfidence™ consultation is especially popular here, helping homeowners select colors that work with stone accents, wood beams, and the surrounding evergreen and vineyard scenery.",
      "Many Woodinville properties feature extensive natural wood — cedar siding, exposed beams, wood shingles, and stained decks. The Pacific Northwest's rain and humidity break down unprotected wood quickly. We use UV-blocking stains and moisture-resistant clear coats specifically formulated for wood in wet climates, extending the life of these natural surfaces significantly.",
    ],
    neighborhoods: ["Hollywood Hill", "Woodinville Proper", "Wellington", "Cottage Lake area", "Warehouse District", "Bear Creek"],
    cityFaqs: [
      {
        question: "Do you paint larger estate-style homes in Woodinville?",
        answer: "Yes. Woodinville has many larger properties, including estate homes, horse properties, and homes on acreage. We are equipped for larger-scale exterior and interior projects and schedule accordingly.",
      },
      {
        question: "What home styles do you see most in Woodinville?",
        answer: "Woodinville has everything from custom-built estates on Hollywood Hill to newer construction in Wellington and established homes near Bear Creek. Each style has different prep and coating needs, and we tailor our approach accordingly.",
      },
      {
        question: "Do you handle exterior painting for homes with lots of natural wood in Woodinville?",
        answer: "Yes. Many Woodinville homes feature cedar siding, wood trim, and natural accents. We properly prepare and coat wood surfaces with products designed for the Pacific Northwest climate to protect against moisture, UV damage, and mildew.",
      },
      {
        question: "How far is Woodinville from your home base?",
        answer: "Woodinville borders Bothell — it is one of our closest service areas. We are in Woodinville regularly and can schedule estimates quickly.",
      },
      {
        question: "How much does house painting cost in Woodinville?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "Do you offer cabinet refinishing in Woodinville?",
        answer: "Yes. Cabinet refinishing is one of our most popular services in Woodinville. We deliver a factory-smooth finish that transforms dated cabinets for a fraction of the cost of replacement.",
      },
      {
        question: "Do you stand behind your work in Woodinville?",
        answer: "Yes. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan.",
      },
    ],
  },
  {
    name: "Kirkland",
    slug: "kirkland",
    state: "Washington",
    description:
      "Kirkland homeowners trust Arclight for painting that matches the waterfront city's high standards. Whether your home overlooks Lake Washington or sits in one of Kirkland's tree-lined neighborhoods, we deliver meticulous work that enhances curb appeal and interior comfort.",
    localFlavor:
      "We love working in Kirkland — there's nothing like finishing up a lakeside exterior and walking down to the Kirkland waterfront for dinner at Hearth Restaurant at the Heathman Hotel. The public art along the Marina Park trail always inspires us to bring that same attention to detail to every brushstroke. Kirkland's mix of charming craftsman homes and modern builds keeps our work interesting, and the views from the hillside neighborhoods never get old.",
    highlights: [
      "Expert painters serving Kirkland's lakeside and hillside homes",
      "Moisture-resistant exterior coatings suited to waterfront properties",
      "Cabinet refinishing that refreshes Kirkland kitchens beautifully",
    ],
    metaDescription:
      "Kirkland, WA house painters serving Juanita, Totem Lake, Houghton and Norkirk. Interior, exterior and cabinet painting. 4.9★ on Google. Free TrueQuote™.",
    heroImage: kirklandHero,
    heroDescription: "Waterfront-grade craftsmanship from house painters in Kirkland, WA — for craftsman homes, hillside properties, and modern builds.",
    localGuides: ["post-thanksgiving-wall-touch-ups-kirkland-wa", "cabinet-refinishing-timeline-kirkland-wa", "cabinet-refinishing-cost-kirkland-wa"],
    localProjects: [
      {
        image: kirklandDeckStairs,
        caption: "Deck and stair painting in Kirkland: red steps and bright white railings",
        alt: "Red painted steps and white railings after deck painting in Kirkland WA",
        featured: true,
        width: 1200, height: 1600,
      },
      {
        image: kirklandWhiteRailings,
        caption: "White railings repainted to stand up to Northwest rain",
        alt: "White deck railings freshly painted on a Kirkland WA home",
        width: 1200, height: 1600,
      },
      {
        image: kirklandFinishedDeck,
        caption: "A finished Kirkland deck, ready for summer",
        alt: "Finished deck with white railings, deck painting project in Kirkland WA",
        width: 1200, height: 1600,
      },
      {
        image: kirklandRailingsBelow,
        caption: "Deck railings and trim painted from top to bottom",
        alt: "Elevated deck with painted railings and trim on a Kirkland WA house",
        width: 1600, height: 1200,
      },
    ],
    cityServiceHighlights: [
      "Kirkland's housing stock is one of the most architecturally diverse on the Eastside — from early-1900s Craftsman bungalows in Norkirk and Houghton to modern luxury builds in Bridle Trails. Craftsman homes feature exposed rafters, detailed trim, and multiple paint surfaces that require precise masking and careful color transitions. We have deep experience with these homes and understand what makes them special.",
      "Homes near Lake Washington in Juanita and Moss Bay face elevated humidity and salt-air exposure that accelerates paint breakdown. We specify marine-grade primers and mildew-resistant exterior coatings for lakeside properties, and we pay particular attention to south- and west-facing walls that take the most UV and weather impact.",
      "Kirkland hillside homes present unique access challenges — steep lots, multi-story rear elevations, and limited staging areas. Our crew is experienced with tall-ladder and scaffolding work on these properties, and we carry the safety certifications and insurance coverage that Kirkland homeowners expect from a professional painting contractor.",
    ],
    neighborhoods: ["Juanita", "Houghton", "Totem Lake", "Bridle Trails", "Norkirk", "Moss Bay"],
    cityFaqs: [
      {
        question: "Do you paint craftsman-style homes in Kirkland?",
        answer: "Yes. Kirkland has beautiful craftsman homes throughout Norkirk, Houghton, and the downtown core. These homes have detailed trim, exposed rafters, and multiple paint surfaces that require careful prep and precise application.",
      },
      {
        question: "Do you work with Kirkland HOAs and architectural guidelines?",
        answer: "Yes. Many Kirkland neighborhoods, especially in areas like Bridle Trails and Totem Lake, have architectural committees or HOA color requirements. We can help navigate approvals and recommend compliant color palettes.",
      },
      {
        question: "How does the lake affect painting in Kirkland?",
        answer: "Homes near Lake Washington in neighborhoods like Juanita and Moss Bay face higher humidity and moisture exposure. We use mildew-resistant primers and premium coatings designed to hold up in wet, lakeside conditions.",
      },
      {
        question: "What services are most popular in Kirkland?",
        answer: "Interior repaints, full exterior refreshes, and cabinet refinishing are our most requested services in Kirkland. The area's mix of older craftsman homes and newer construction means varied prep needs, and we tailor our approach to each.",
      },
      {
        question: "How much does house painting cost in Kirkland?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "Can you handle steep lots and multi-story homes in Kirkland?",
        answer: "Yes. Many Kirkland homes sit on hillsides with challenging access. Our crew is experienced with tall ladders, staging, and the safety protocols needed for multi-story and steep-lot exteriors.",
      },
      {
        question: "Do you stand behind your work in Kirkland?",
        answer: "Yes. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan.",
      },
    ],
  },
  {
    name: "Mill Creek",
    slug: "mill-creek",
    state: "Washington",
    description:
      "Mill Creek's well-maintained neighborhoods and master-planned community deserve a painting team that meets its elevated standards. Arclight consistently delivers clean lines, quality materials, and attention to detail that Mill Creek homeowners expect.",
    localFlavor:
      "Mill Creek is one of the most beautifully maintained communities we work in. The Mill Creek Town Center is a great spot for lunch between jobs — it took over 10 years of community planning to bring it to life, and that kind of care shows. We also love the trail system that winds through the neighborhoods; there are over 15 miles of walking paths here. Mill Creek Sports Park and Freedom Field are always buzzing with families on weekends. Homeowners here take pride in their properties, and we match that energy with top-quality work.",
    highlights: [
      "Familiar with Mill Creek HOA and architectural guidelines",
      "Interior and exterior painting for the community's signature homes",
      "Color consultations to complement Mill Creek's cohesive aesthetic",
    ],
    metaDescription:
      "Mill Creek, WA painting experts. Arclight Painting offers residential painting, cabinet refinishing, and more. Quality craftsmanship backed by our guarantee.",
    heroImage: millCreekHero,
    heroDescription: "House painters in Mill Creek, WA who meet the community's elevated standards — HOA-savvy, detail-focused, and built to last.",
    localGuides: ["fall-exterior-checklist-mill-creek-wa"],
    cityServiceHighlights: [
      "Mill Creek is a master-planned community with some of the most detailed HOA architectural guidelines in the region. Exterior color changes require committee approval, and the palette options are specific to each neighborhood. We have navigated this process many times, helping homeowners select colors that satisfy HOA requirements while still reflecting personal taste.",
      "The homes in Mill Creek — particularly in Country Club, Heatherwood, and The Farm — are well-maintained two-story structures with complex rooflines, multiple gables, and detailed trim. These architectural features require precise masking, careful brush work on trim transitions, and consistent coverage across varied angles. Our crew excels at this level of detail.",
      "Mill Creek's 15+ miles of trails wind directly behind many homes, creating shaded rear elevations that stay damp longer than front-facing walls. These back walls are prone to mildew, algae, and premature paint failure. We treat these high-moisture zones with dedicated mildew-resistant primers and recommend more frequent maintenance cycles for trail-side surfaces.",
    ],
    neighborhoods: ["Country Club", "Heatherwood", "The Farm", "Thomas Lake", "Penny Creek", "Gateway"],
    cityFaqs: [
      {
        question: "Are you familiar with Mill Creek HOA requirements?",
        answer: "Yes. Mill Creek is a master-planned community with specific architectural guidelines for exterior colors. We help homeowners navigate the approval process, recommend compliant palettes, and submit color selections when needed.",
      },
      {
        question: "What types of homes do you typically paint in Mill Creek?",
        answer: "Mill Creek has well-maintained two-story homes, ramblers, and newer builds throughout neighborhoods like Country Club, Heatherwood, and The Farm. We are experienced with all of these and understand the community's expectations for quality.",
      },
      {
        question: "Do you offer color consultation for Mill Creek homes?",
        answer: "Yes. Our ColorConfidence™ Consultation is especially helpful in Mill Creek, where color choices need to work within HOA guidelines and complement the neighborhood's cohesive look. We help you find colors that stand out tastefully.",
      },
      {
        question: "How do you handle the trail-side homes in Mill Creek?",
        answer: "Homes backing up to Mill Creek's 15+ miles of trails often face more moisture and shade on their rear exteriors. We pay close attention to these exposures, using mildew-resistant products and ensuring thorough prep on shaded surfaces.",
      },
      {
        question: "How much does house painting cost in Mill Creek?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "Do you stand behind your work?",
        answer: "Yes. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan. We inspect every job using PCA™ Quality Standards before it is considered complete.",
      },
    ],
  },
  {
    name: "Everett",
    slug: "everett",
    state: "Washington",
    description:
      "From Everett's historic neighborhoods to its waterfront developments, Arclight brings reliable painting services to Snohomish County's largest city. We understand the range of architecture across Everett and tailor our approach to each project.",
    localFlavor:
      "Everett has been reinventing itself beautifully. The waterfront is thriving — we love grabbing lunch at Fisherman Jack's on the marina for their incredible Asian-seafood fusion after finishing a job nearby. The Jetty Bar & Grille at Hotel Indigo is another crew favorite with those marina views. From the historic homes in the Rucker Hill neighborhood to the newer waterfront condos at Millwright District, Everett has an incredible range of architecture. The Port of Everett marina area is one of the most exciting waterfronts in the region, and we're proud to paint homes throughout this revitalized city.",
    highlights: [
      "Serving all of Everett including downtown, waterfront, and suburban areas",
      "Experience with historic home restoration painting",
      "Commercial painting available for Everett businesses",
    ],
    metaDescription:
      "Everett, WA house painters for Rucker Hill, Bayside, Lowell and beyond. Residential and commercial painting, 4.9★ on Google. Get a free, itemized TrueQuote™.",
    heroImage: everettHero,
    heroDescription: "From Rucker Hill Victorians to waterfront condos — the go-to house painters in Everett, WA for every style of home.",
    localGuides: ["ceiling-painting-everett-wa"],
    localProjects: [
      {
        image: everettSign,
        caption: "Arclight on the job in Everett",
        alt: "Arclight Painting yard sign and van outside a home in Everett WA",
        featured: true,
        width: 1200, height: 1600,
      },
      {
        image: everettRedDeck,
        caption: "Deck staining in Everett: rich red stain on boards and railings",
        alt: "Red stained deck boards and railings after deck staining in Everett WA",
        width: 1200, height: 1600,
      },
      {
        image: everettDeckFull,
        caption: "Every board stained evenly, built for wet winters",
        alt: "Full view of a freshly stained red deck at an Everett WA home",
        width: 1200, height: 1600,
      },
      {
        image: everettDeckRailing,
        caption: "Railings stained to match the deck",
        alt: "Red stained deck railing, deck refinishing in Everett WA",
        width: 1200, height: 1600,
      },
      {
        image: everettVanity,
        caption: "Bathroom painting in Everett: clean walls and trim around a gray vanity",
        alt: "Freshly painted bathroom with gray vanity in Everett WA",
        width: 1200, height: 1600,
      },
      {
        image: everettBathroom,
        caption: "A bright, clean bathroom finish with sharp edges",
        alt: "Painted bathroom walls and trim, interior painting in Everett WA",
        width: 1200, height: 1600,
      },
    ],
    cityServiceHighlights: [
      "Everett's Rucker Hill neighborhood is home to some of the finest Victorian and Craftsman homes in Snohomish County, many dating to the early 1900s. These historic homes feature intricate millwork, decorative brackets, and multiple paint surfaces that require period-appropriate color palettes and meticulous hand-brushing on detailed trim. We have the patience and skill these homes demand.",
      "The Port of Everett marina area and Millwright District bring salt air, wind-driven rain, and coastal humidity that break down exterior coatings faster than inland locations. We specify marine-grade primers and elastomeric coatings for waterfront properties that flex with temperature changes and resist salt corrosion — a critical difference for long-lasting exterior paint in coastal Everett.",
      "Everett's growing commercial corridor — from downtown offices to the waterfront retail district — needs painting contractors who can work around business operations. We schedule commercial projects in phases, coordinate after-hours and weekend work, and minimize disruption to tenants and customers while delivering clean, professional results.",
    ],
    neighborhoods: ["Rucker Hill", "Bayside", "Boulevard Bluffs", "Glacier View", "Lowell", "Millwright District"],
    cityFaqs: [
      {
        question: "Do you have experience with historic homes in Everett?",
        answer: "Yes. Everett's Rucker Hill neighborhood and other historic areas feature Victorians, Craftsman bungalows, and early-1900s homes that need specialized prep — lead paint considerations, detailed woodwork, and period-appropriate color guidance. We handle all of it.",
      },
      {
        question: "Do you offer commercial painting in Everett?",
        answer: "Yes. We serve Everett businesses including offices, retail spaces, and the growing waterfront commercial district. We can schedule around business hours and handle multi-phase projects.",
      },
      {
        question: "How does Everett's coastal climate affect exterior paint?",
        answer: "Everett's proximity to Port Gardner Bay means salt air, wind, and rain exposure that can break down exterior coatings faster. We use marine-grade primers and premium paints formulated to withstand coastal conditions.",
      },
      {
        question: "What neighborhoods in Everett do you serve?",
        answer: "We serve all of Everett — Rucker Hill, Bayside, Boulevard Bluffs, Glacier View, Lowell, the Millwright District, and everywhere in between. We are in Everett frequently and know the area well.",
      },
      {
        question: "How much does house painting cost in Everett?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "How far is Everett from your home base?",
        answer: "Everett is a short drive north from our Bothell headquarters. We are in Everett regularly and can schedule your estimate quickly.",
      },
      {
        question: "Do you stand behind your work in Everett?",
        answer: "Yes. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan.",
      },
    ],
  },
  {
    name: "Cottage Lake",
    slug: "cottage-lake",
    state: "Washington",
    description:
      "The peaceful Cottage Lake community deserves painters who appreciate its rural charm. Arclight brings careful, detail-oriented craftsmanship to the larger properties and wooded lots that define this beautiful unincorporated area northeast of Woodinville.",
    localFlavor:
      "Cottage Lake is one of those hidden gems — quiet roads, tall trees, and homes with real character. We love the drive out past the rolling lots, and our crew has been known to take a detour to Cottage Lake Park to enjoy the waterfront during lunch. The fishing at Cottage Lake itself is legendary (Rainbow Trout and Cutthroat!), and the whole area has a peaceful, country feel that we respect by keeping our job sites tidy and our work unhurried but precise.",
    highlights: [
      "Experienced with larger rural properties around Cottage Lake",
      "Exterior painting that protects against the area's wooded, humid environment",
      "Respectful of the natural surroundings and peaceful neighborhood feel",
    ],
    metaDescription:
      "Painting services in Cottage Lake, WA. Arclight Painting offers interior, exterior, and cabinet refinishing for homes in the Cottage Lake area. Get a fast quote.",
    heroImage: cottageLakeHero,
    heroDescription: "Rural properties and wooded lots need paint that can handle the shade and moisture — that's the specialty of our house painters in Cottage Lake, WA.",
    cityServiceHighlights: [
      "Cottage Lake properties sit under heavy evergreen canopy that keeps exterior surfaces shaded and damp for much of the year. This persistent moisture creates ideal conditions for mildew, moss, and accelerated paint breakdown — especially on north-facing walls and lower siding courses. We prep these surfaces aggressively with mildew treatment, pressure washing, and thorough drying before any coating goes on.",
      "Homes in the Cottage Lake area tend to be larger than typical suburban properties, often sitting on half-acre to multi-acre lots with outbuildings, detached garages, and extensive deck and fence surfaces. We crew-size these projects appropriately and use PowerFlex™ scheduling to keep larger rural projects on track without sacrificing the detail work.",
      "Many Cottage Lake homes feature natural cedar siding and wood shingles that give the area its rustic character. These wood surfaces require specialized preparation — careful scraping without damaging the grain, targeted wood repair on rotted sections, and breathable stains or coatings that allow moisture to escape rather than trapping it beneath the surface.",
    ],
    neighborhoods: ["Cottage Lake", "Avondale", "Bear Creek area", "Redmond Ridge border", "Woodinville outskirts"],
    cityFaqs: [
      {
        question: "Do you handle larger properties in the Cottage Lake area?",
        answer: "Yes. Cottage Lake properties tend to be larger with more exterior surface area and often include outbuildings, decks, and fences. We are equipped for bigger projects and price them fairly.",
      },
      {
        question: "How does the wooded environment around Cottage Lake affect paint?",
        answer: "Shade from evergreens and leaf canopy keeps surfaces damp longer, which promotes mildew, moss, and moisture-related paint failure. We use mildew-resistant primers and premium coatings, and we prep surfaces thoroughly before painting.",
      },
      {
        question: "Do you paint cedar siding and natural wood homes?",
        answer: "Yes. Many Cottage Lake homes feature cedar siding, wood shingles, and natural wood accents. We properly prep and coat wood surfaces with products designed to protect against moisture, UV damage, and the area's humid environment.",
      },
      {
        question: "How far is Cottage Lake from your headquarters?",
        answer: "Cottage Lake is just northeast of our Bothell home base, bordering Woodinville. We are very close and can schedule your estimate quickly.",
      },
      {
        question: "How much does house painting cost in Cottage Lake?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "Are you respectful of the rural property feel?",
        answer: "Absolutely. We keep job sites clean, protect landscaping, and treat your property with care. Our crew understands the character of the Cottage Lake area and works accordingly.",
      },
      {
        question: "Do you stand behind your work in Cottage Lake?",
        answer: "Yes. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan.",
      },
    ],
  },
  {
    name: "Bellevue",
    slug: "bellevue",
    state: "Washington",
    description:
      "Bellevue's upscale homes and commercial spaces demand precision and premium materials. Arclight brings a meticulous eye to every Bellevue project, from luxury residences in West Bellevue to growing businesses in the Bel-Red corridor.",
    localFlavor:
      "Bellevue is where ambition meets beauty. We've painted homes with views of the Cascades and Lake Washington that take your breath away. When the crew needs a break, the 21-acre Bellevue Downtown Park — with its iconic 240-foot waterfall cascading into a reflecting pond — is the perfect spot to recharge. Bellevue Square is right around the corner for everything you need. From the luxury homes in Meydenbauer to the modern builds in Wilburton, Bellevue homeowners expect the best, and that's exactly what we bring.",
    highlights: [
      "Premium painting services for Bellevue's luxury residential market",
      "Commercial painting for Bellevue's thriving business district",
      "High-end cabinet refinishing and specialty finishes available",
    ],
    metaDescription:
      "Bellevue, WA house painters for West Bellevue, Bridle Trails and Crossroads homes. Interior, exterior and cabinet painting. 4.9★ on Google. Free TrueQuote™.",
    heroImage: bellevueHero,
    heroDescription: "House painters in Bellevue, WA for luxury homes and high-end properties — craftsmanship that matches the Eastside's highest standards.",
    localGuides: ["rotted-siding-before-painting-bellevue-wa", "prevent-mildew-interior-walls-bellevue-wa"],
    localProjects: [
      {
        image: bellevuePatioCover,
        caption: "Patio cover painting in Bellevue: beams and posts refreshed",
        alt: "Painted patio cover beams and posts at a Bellevue WA home",
        featured: true,
        width: 1200, height: 1600,
      },
      {
        image: bellevueCoveredPatio,
        caption: "A covered outdoor space, ready for year-round use",
        alt: "Covered patio with freshly painted wood frame in Bellevue WA",
        width: 1200, height: 1600,
      },
      {
        image: bellevuePatioProgress,
        caption: "Patio cover painted with furniture and plants protected",
        alt: "Patio cover painting project in progress in Bellevue WA, outdoor furniture protected",
        width: 1200, height: 1600,
      },
    ],
    cityServiceHighlights: [
      "Bellevue has the highest concentration of custom-built luxury homes on the Eastside. Properties in West Bellevue, Meydenbauer, and Bridle Trails feature complex trim profiles, 20-foot ceilings, specialty finishes, and premium materials that demand a painter with the skills to match. We bring precision taping, custom color matching, and premium products to every Bellevue project.",
      "The Bel-Red corridor and downtown Bellevue are home to a growing commercial market — offices, retail, and mixed-use buildings that need painting on tight schedules with minimal disruption. We offer after-hours and phased commercial painting, working around tenants and business operations so your space looks sharp without losing a day of revenue.",
      "Bellevue homeowners frequently invest in cabinet refinishing as part of kitchen and bathroom updates. The quality expectations here are high — factory-smooth finishes, clean lines, and durable coatings that hold up to daily use. Our cabinet refinishing process uses spray application with proper cure times to deliver results that rival (and often exceed) factory work.",
    ],
    neighborhoods: ["Meydenbauer", "West Bellevue", "Bridle Trails", "Wilburton", "Bel-Red", "Crossroads"],
    cityFaqs: [
      {
        question: "Do you serve luxury and high-end homes in Bellevue?",
        answer: "Yes. We regularly work on upscale homes in West Bellevue, Meydenbauer, and Bridle Trails. We understand the level of precision and premium materials these properties require, from custom color matching to specialty finishes.",
      },
      {
        question: "Do you handle commercial painting in Bellevue?",
        answer: "Yes. We serve Bellevue businesses in the Bel-Red corridor, downtown offices, and retail spaces. We can work around business hours and coordinate multi-phase projects to minimize disruption.",
      },
      {
        question: "What makes Bellevue homes different to paint?",
        answer: "Bellevue has a high concentration of newer, custom-built homes with complex trim details, tall ceilings, and premium materials. These homes demand careful prep, precise masking, and premium products — which is exactly how we approach every Bellevue project.",
      },
      {
        question: "Do you work with Bellevue HOAs?",
        answer: "Yes. Several Bellevue neighborhoods have architectural committees and HOA color requirements. We can help with color selection that meets guidelines and handle any approval paperwork.",
      },
      {
        question: "How much does house painting cost in Bellevue?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "Do you offer cabinet refinishing in Bellevue?",
        answer: "Yes. Cabinet refinishing is popular in Bellevue, especially for homeowners updating kitchens without a full remodel. We deliver factory-smooth finishes that transform dated cabinets at a fraction of replacement cost.",
      },
      {
        question: "Do you stand behind your work in Bellevue?",
        answer: "Yes. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan.",
      },
    ],
  },
  {
    name: "Union Hill-Novelty Hill",
    slug: "union-hill-novelty-hill",
    state: "Washington",
    description:
      "The spacious properties of Union Hill-Novelty Hill call for painters who can handle larger-scale projects with the same care as any home. Arclight is experienced with the area's newer construction and larger lots, delivering quality across every square foot.",
    localFlavor:
      "Union Hill-Novelty Hill is tucked between Redmond and the Snoqualmie Valley, and the properties out here are stunning — big lots, newer construction, and gorgeous views of the Cascades. We love the Redmond Ridge Trail system that winds through the area, connecting parks and neighborhoods through evergreen forest. Redmond Ridge Park is a great gathering spot, and the whole community has this polished, well-planned feel. The homes here are spacious and modern, which gives us the chance to do some of our best work on big, beautiful walls and tall ceilings.",
    highlights: [
      "Experienced with larger homes on Union Hill and Novelty Hill",
      "Equipped for the unique needs of newer-construction properties",
      "Full-service painting including exteriors, interiors, and cabinets",
    ],
    metaDescription:
      "Painting services in Union Hill-Novelty Hill, WA. Arclight Painting provides expert residential painting, cabinet refinishing, and drywall repair.",
    heroImage: unionHillHero,
    heroDescription: "Spacious homes and tall ceilings deserve a crew built for scale — trusted house painters in Union Hill-Novelty Hill, WA.",
    cityServiceHighlights: [
      "Union Hill and Novelty Hill homes are among the largest in our service area — many range from 3,000 to 5,000+ square feet with open floor plans, vaulted ceilings, and two-story great rooms. Interior painting in these homes requires specialized equipment for high walls, careful color planning across connected open spaces, and crews experienced with the scale of these projects.",
      "Most homes in Redmond Ridge and Trilogy were built in the 2000s and 2010s with builder-grade paint that is thinner and less durable than premium coatings. After 10-15 years, this paint shows wear — scuffs, fading, and uneven sheen. A professional repaint with premium products makes a dramatic difference in both appearance and longevity, and we see this transformation regularly in these communities.",
      "The Cascade foothills climate brings slightly more weather exposure than neighborhoods closer to Lake Washington. Homes at higher elevations on Novelty Hill face more wind, UV exposure, and temperature swings that stress exterior coatings. We select products with strong UV protection and flexibility to handle thermal cycling without cracking or peeling.",
    ],
    neighborhoods: ["Redmond Ridge", "Trilogy at Redmond Ridge", "Novelty Hill", "Union Hill", "Bear Creek area"],
    cityFaqs: [
      {
        question: "Do you handle the larger homes in Union Hill-Novelty Hill?",
        answer: "Yes. Homes in this area are often 3,000 to 5,000+ square feet with tall ceilings, open floor plans, and significant exterior surfaces. We crew-size appropriately and use PowerFlex™ Scheduling to keep larger projects on track.",
      },
      {
        question: "What is different about painting newer construction?",
        answer: "Newer homes may need different prep — builder-grade paint is thinner, drywall finish levels vary, and some surfaces may not have been primed properly the first time. We assess these factors during the estimate and adjust our approach.",
      },
      {
        question: "Do you work in Redmond Ridge and Trilogy?",
        answer: "Yes. We are familiar with both communities, including the HOA guidelines in Redmond Ridge and the specific needs of homes in the Trilogy 55+ community.",
      },
      {
        question: "How far are Union Hill and Novelty Hill from your home base?",
        answer: "The area is just east of Woodinville and Redmond — a short drive from our Bothell headquarters. We work in this area regularly.",
      },
      {
        question: "How much does house painting cost in Union Hill-Novelty Hill?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "Do you offer color consultation for these large open-floor-plan homes?",
        answer: "Yes. Open floor plans need careful color flow between spaces. Our ColorConfidence™ Consultation helps you choose a cohesive palette that works across connected rooms and under different lighting conditions.",
      },
      {
        question: "Do you stand behind your work in Union Hill-Novelty Hill?",
        answer: "Yes. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan.",
      },
    ],
  },
  {
    name: "Redmond",
    slug: "redmond",
    state: "Washington",
    description:
      "Redmond's fast-growing neighborhoods deserve a painting partner that keeps pace with quality. Arclight serves Redmond's tech-forward community with efficient scheduling, clean workmanship, and finishes that stand up to the region's weather patterns.",
    localFlavor:
      "Redmond has this incredible energy — you've got the Redmond Town Center for a lunch break, and the Marymoor Park trails right around the corner for an after-work reset. We've painted homes all over Education Hill, Grass Lawn, and the newer developments around Redmond Ridge. Our crew loves the Saturday Redmond Farmers Market and the growing downtown scene. It's a city that's always evolving, and we're proud to help Redmond homeowners keep their properties looking as sharp as the community around them.",
    highlights: [
      "Serving Redmond's established and new-construction neighborhoods",
      "Flexible scheduling to accommodate busy Redmond professionals",
      "Premium exterior coatings that withstand Pacific Northwest weather",
    ],
    metaDescription:
      "Professional painting services in Redmond, WA. Trusted by homeowners for interior painting, exterior painting, and cabinet refinishing. Get your free quote.",
    heroImage: redmondHero,
    heroDescription: "Efficient, premium house painters in Redmond, WA for busy professionals — flexible scheduling, clean work, lasting results.",
    localGuides: ["winter-storm-paint-damage-redmond-wa", "exterior-painting-cost-redmond-wa"],
    cityServiceHighlights: [
      "Redmond's established neighborhoods like Education Hill and Grass Lawn feature homes from the 1970s through 1990s with a mix of cedar siding, T1-11 panels, and early composite materials. Each siding type has different prep requirements — cedar needs mildew treatment and careful scraping, while T1-11 requires seam sealing and targeted repair at the base where moisture damage is most common.",
      "The tech-driven workforce in Redmond means many homeowners have demanding schedules and limited availability for project coordination. We designed PowerFlex™ scheduling specifically for this — flexible estimate times, clear daily updates via JobTrack™, and the ability to complete projects efficiently while homeowners are at work. You get premium results without rearranging your life.",
      "Redmond's newer developments around Overlake and Southeast Redmond include townhomes and condos with shared walls and HOA-governed exteriors. We work with property managers and HOA boards on color approvals, phased scheduling across multiple units, and coordinated access — so the entire community benefits from consistent, professional work.",
    ],
    neighborhoods: ["Education Hill", "Grass Lawn", "Overlake", "Southeast Redmond", "Idylwood", "Willows"],
    cityFaqs: [
      {
        question: "Do you offer flexible scheduling for busy Redmond professionals?",
        answer: "Yes. Many Redmond homeowners work demanding schedules. We offer flexible estimate times and use PowerFlex™ Scheduling to coordinate around your calendar, with clear timelines and daily updates so you always know what to expect.",
      },
      {
        question: "What neighborhoods in Redmond do you serve?",
        answer: "We serve all of Redmond — Education Hill, Grass Lawn, Overlake, Southeast Redmond, Idylwood, Willows, and the newer developments around Redmond Ridge. We are in Redmond frequently.",
      },
      {
        question: "Do you paint townhomes and condos in Redmond?",
        answer: "Yes. Redmond has many townhome and condo communities, especially around Overlake and the Redmond Town Center area. We work with HOAs on color approvals and can paint interiors, exteriors, or both.",
      },
      {
        question: "What about homes with builder-grade paint in newer Redmond developments?",
        answer: "Builder-grade paint is thinner and often applied with minimal prep. We see this frequently in newer Redmond developments. A proper repaint with premium paint and professional prep makes a dramatic difference in both appearance and durability.",
      },
      {
        question: "How much does house painting cost in Redmond?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "Do you stand behind your work?",
        answer: "Yes. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface, and is verified through a PCA™ Quality Inspection walkthrough. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan.",
      },
    ],
  },
  {
    name: "Clearview",
    slug: "clearview",
    state: "Washington",
    description:
      "Clearview's quiet, semi-rural setting deserves a painting company that values quality and respects properties. Arclight delivers reliable, professional painting for Clearview homes, handling everything from full exterior repaints to detailed interior refreshes.",
    localFlavor:
      "Clearview lives up to its name — wide open spaces, big skies, and that true rural feel that's hard to find this close to the city. The community out here is tight-knit, with families, farms, and wooded acres that make every property unique. We love the drive out Highway 9, and the Clearview Coffee stand is a crew favorite for a quick pick-me-up. There's a strong \"country living\" vibe here that the Clearview Community Council works hard to preserve, and we respect that by treating every home and property like it's our own.",
    highlights: [
      "Serving the greater Clearview and unincorporated Snohomish County area",
      "Durable exterior coatings for properties in rural settings",
      "Friendly, respectful crew that treats your home like our own",
    ],
    metaDescription:
      "Clearview, WA house painters. Arclight Painting offers professional interior and exterior painting, pressure washing, and cabinet refinishing near Clearview.",
    heroImage: clearviewHero,
    heroDescription: "Country properties, big lots, and rural charm — trusted house painters in Clearview, WA who treat your home like our own.",
    cityServiceHighlights: [
      "Clearview's unincorporated setting means larger lots, longer driveways, and properties that sit further from the road — often surrounded by mature trees and natural vegetation. These rural properties require extra care in staging, equipment positioning, and landscape protection. We treat every Clearview property with the same respect we would give our own home.",
      "The Highway 9 corridor and surrounding Clearview area include homes with outbuildings, barns, fences, and detached workshops that need painting or staining alongside the main residence. We can bundle these structures into a single project for better pricing and consistent color coordination across the entire property.",
      "Clearview's semi-rural environment means more exposure to wind, debris, and organic growth than suburban neighborhoods. Exterior surfaces accumulate pollen, sap, and moss faster, which must be thoroughly cleaned before painting. Our pressure washing and surface prep process is especially thorough on Clearview properties to ensure proper adhesion and a long-lasting finish.",
    ],
    neighborhoods: ["Clearview", "Maltby border", "Highway 9 corridor", "Cathcart", "unincorporated Snohomish County"],
    cityFaqs: [
      {
        question: "Do you serve the unincorporated Clearview area?",
        answer: "Yes. Clearview is unincorporated Snohomish County, and we serve the entire area including properties along Highway 9, near Maltby, and throughout the surrounding rural neighborhoods.",
      },
      {
        question: "How do rural properties in Clearview differ from suburban painting?",
        answer: "Clearview properties tend to be larger with more exterior surface, outbuildings, and exposure to weather. The rural setting means more shade from trees, which increases moisture and mildew concerns. We adjust our prep and product choices accordingly.",
      },
      {
        question: "Do you paint barns, outbuildings, and fences?",
        answer: "Yes. We can paint or stain outbuildings, sheds, barns, fences, and other structures as part of a larger project or as standalone work.",
      },
      {
        question: "How far is Clearview from your home base?",
        answer: "Clearview is just north of our Bothell headquarters along Highway 9. We drive through the area regularly and can schedule your estimate quickly.",
      },
      {
        question: "How much does house painting cost in Clearview?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "Do you stand behind your work?",
        answer: "Yes. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan. We inspect every job to PCA™ Quality Standards before it is considered complete.",
      },
    ],
  },
  {
    name: "Lake Forest Park",
    slug: "lake-forest-park",
    state: "Washington",
    description:
      "Lake Forest Park's tree-canopied streets and mid-century homes have a character worth preserving. Arclight specializes in painting that respects and enhances the unique architectural style of this charming, wooded community north of Seattle.",
    localFlavor:
      "Lake Forest Park is one of our favorite communities to work in. Third Place Books at the Town Center is legendary — a huge independent bookstore with a pub and community commons that hosts live music every Friday and Saturday night. The Lake Forest Park Farmers Market runs out of there too and is one of the best in the region. The homes here sit on beautiful, wooded lots under towering evergreens, and many have that classic mid-century character that you just don't see in newer developments. We take extra care prepping around mature landscaping and gardens, because those trees and rhododendrons are as much a part of the home's charm as the paint.",
    highlights: [
      "Familiar with Lake Forest Park's mid-century and craftsman-style homes",
      "Mildew-resistant coatings ideal for the area's shaded, wooded lots",
      "Careful prep work that protects mature landscaping and gardens",
    ],
    metaDescription:
      "Lake Forest Park, WA painters. Arclight Painting offers expert interior and exterior painting for this unique, tree-lined community. Schedule your quote today.",
    heroImage: lakeForestParkHero,
    heroDescription: "Mid-century charm under towering evergreens — house painters in Lake Forest Park, WA who protect and preserve the community's unique character.",
    localGuides: ["winter-interior-painting-lake-forest-park-wa"],
    cityServiceHighlights: [
      "Lake Forest Park's defining characteristic is its towering evergreen canopy. Homes here sit under 80- to 100-foot Douglas firs and western red cedars that keep surfaces shaded and damp year-round. This environment creates the most aggressive mildew and moss conditions in our service area. We use the strongest mildew-resistant primers and coatings available, and we prep these surfaces more thoroughly than typical suburban homes require.",
      "The mid-century homes that define Lake Forest Park — built primarily in the 1950s through 1970s — have unique architectural details that newer homes lack: original wood siding, large picture windows, low-slope rooflines, and integrated planters. Painting these homes requires understanding mid-century proportions and color sensibilities, not just slapping on a modern palette. We help homeowners choose colors that honor their home's era while protecting it for decades.",
      "Lake Forest Park's mature landscaping — established rhododendrons, Japanese maples, and native plantings — is as much a part of the property as the house itself. Our crew uses protective drop cloths, careful ladder placement, and manual staging techniques that avoid damaging root zones and delicate plantings. We've never had a homeowner complain about landscape damage, and we intend to keep it that way.",
    ],
    neighborhoods: ["Town Center", "Sheridan Beach", "Horizon View", "Brookside", "Burke-Gilman Trail area"],
    cityFaqs: [
      {
        question: "What is unique about painting homes in Lake Forest Park?",
        answer: "Lake Forest Park homes sit on heavily wooded lots under large evergreens. The shade and moisture create ideal conditions for mildew, moss, and accelerated paint breakdown. Proper prep — including cleaning, scraping, and mildew treatment — is essential before any coating goes on.",
      },
      {
        question: "Do you work on mid-century homes?",
        answer: "Yes. Lake Forest Park has many 1950s–1970s homes with unique architectural details, original wood siding, and large windows. We understand how to prep and paint these homes to preserve their character while protecting them from the elements.",
      },
      {
        question: "Do you protect mature landscaping during exterior painting?",
        answer: "Absolutely. Many Lake Forest Park properties have established gardens, mature rhododendrons, and towering trees. We use drop cloths, careful staging, and protective measures to keep landscaping safe during our work.",
      },
      {
        question: "How does the tree canopy affect exterior paint in Lake Forest Park?",
        answer: "Heavy tree cover keeps surfaces damp longer and promotes biological growth like mildew and algae. We use mildew-resistant primers and coatings formulated for shaded, humid conditions to ensure lasting results.",
      },
      {
        question: "How much does house painting cost in Lake Forest Park?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "How far is Lake Forest Park from your home base?",
        answer: "Lake Forest Park is just south of Kenmore and a short drive from our Bothell headquarters. We serve the area regularly and can schedule your estimate quickly.",
      },
      {
        question: "Do you stand behind your work in Lake Forest Park?",
        answer: "Yes. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan.",
      },
    ],
  },
  {
    name: "Seattle",
    slug: "seattle",
    state: "Washington",
    description:
      "Seattle's diverse neighborhoods — from Capitol Hill to Ballard to West Seattle — deserve a painting team that understands the city's eclectic architecture. Arclight brings premium craftsmanship to Seattle homes and businesses, whether it's a classic Craftsman bungalow or a modern condo.",
    localFlavor:
      "Seattle is where it all comes together — world-class food, incredible views, and neighborhoods that each have their own personality. We love grabbing Pike Place chowder before a downtown job, or coffee from Elm Coffee Roasters in Pioneer Square. From painting Craftsman homes in Wallingford to refreshing Victorians on Capitol Hill, every Seattle project has its own story. The views of the Space Needle, Mount Rainier on a clear day, and the Puget Sound from the waterfront never get old. Seattle homeowners care deeply about their homes, and we match that passion with meticulous work on every project.",
    highlights: [
      "Serving all Seattle neighborhoods from Ballard to Beacon Hill",
      "Experienced with Seattle's diverse architectural styles",
      "Moisture-resistant coatings built for Seattle's maritime climate",
    ],
    metaDescription:
      "Professional house painters in Seattle, WA. Arclight Painting offers interior and exterior painting, cabinet refinishing, and drywall repair. Get a fast, free quote.",
    heroImage: seattleHero,
    heroDescription: "From Ballard Craftsman bungalows to Capitol Hill Victorians — the go-to house painters in Seattle, WA for every neighborhood and style.",
    localGuides: ["asbestos-abatement-before-painting-seattle-wa"],
    cityServiceHighlights: [
      "Seattle's architectural diversity is unmatched — Craftsman bungalows in Wallingford, Queen Anne Victorians on Capitol Hill, Tudor-style homes in Montlake, and modern infill construction in Ballard and Fremont. Each style has different prep demands, color traditions, and material considerations. Our crew has painted them all and understands what makes each neighborhood's homes unique.",
      "Seattle's maritime climate delivers 150+ days of measurable rain per year, plus persistent overcast that limits UV curing of paint films. This means exterior coatings must be formulated for slow-cure conditions and high humidity resistance. We schedule Seattle exterior projects during optimal weather windows and use coatings specifically engineered for the Pacific Northwest's wet climate — not generic national-brand formulations.",
      "Older Seattle homes — particularly pre-1978 construction in neighborhoods like Capitol Hill, Ravenna, and the University District — may contain lead paint on exterior surfaces. We follow EPA RRP (Renovation, Repair, and Painting) lead-safe work practices on all qualifying homes, including proper containment, HEPA vacuuming, and certified disposal. Safety is non-negotiable on every Seattle project.",
    ],
    neighborhoods: ["Ballard", "Wallingford", "Fremont", "Capitol Hill", "Green Lake", "Ravenna", "University District", "West Seattle"],
    cityFaqs: [
      {
        question: "What Seattle neighborhoods do you serve?",
        answer: "We serve neighborhoods across Seattle including Ballard, Wallingford, Fremont, Capitol Hill, Green Lake, Ravenna, the University District, West Seattle, and more. Each neighborhood has its own architectural character, and we tailor our approach accordingly.",
      },
      {
        question: "Do you have experience with Seattle's older homes?",
        answer: "Yes. Seattle has a rich mix of Craftsman bungalows, Victorians, Tudor-style homes, and early-century builds. We understand the prep requirements for older homes — including lead paint considerations, wood repair, and period-appropriate color guidance.",
      },
      {
        question: "How does Seattle's climate affect exterior painting?",
        answer: "Seattle's maritime climate means rain, humidity, and limited sun exposure for much of the year. This accelerates moisture-related paint failure, mildew, and wood deterioration. We use moisture-resistant primers and premium exterior coatings built for these conditions.",
      },
      {
        question: "Do you paint condos and townhomes in Seattle?",
        answer: "Yes. We paint interiors for condo and townhome owners and can work with HOAs for exterior painting. We are experienced with the access and scheduling challenges that come with multi-unit properties.",
      },
      {
        question: "How much does house painting cost in Seattle?",
        answer: "Every TrueQuote™ is built around the true scope of your project, with clear, itemized pricing and no hidden fees. Visit our Pricing Page for more details. You can also get a fast quote online: a preliminary price with the labor hours and gallons behind it.",
      },
      {
        question: "Do you offer commercial painting in Seattle?",
        answer: "Yes. We serve Seattle businesses including offices, restaurants, retail spaces, and tenant improvements. We schedule around business operations and can handle after-hours and weekend work.",
      },
      {
        question: "Do you stand behind your work in Seattle?",
        answer: "Yes. Every project comes with our 100% Satisfaction Guarantee and a Workmanship Warranty of up to 10 years, depending on the surface. Projects of 40 or more labor hours also include our 5-Year FreshStart™ Touch-Up Plan.",
      },
    ],
  },
];
