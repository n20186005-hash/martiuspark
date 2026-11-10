import type { GuidePageData } from './guide-config';

const CHECKED = '30 October 2026';

export const diningPages: GuidePageData[] = [
  {
    slug: 'restaurants-near-campus-martius',
    category: 'dining',
    title: 'Restaurants Near Campus Martius Park | Detroit Guide',
    description: 'Where to eat near Campus Martius Park in downtown Detroit: the verified restaurant on the square and how to check menus, hours, budgets and bookings.',
    h1: 'Restaurants near Campus Martius Park',
    kicker: 'Detroit · dining guide',
    intro: 'Campus Martius Park is surrounded by independently run restaurants, cafés and seasonal food outlets. This guide explains which venue information it has verified and how to check the rest.',
    sections: [
      {
        heading: 'On the square',
        body: 'Parc’s own hours and location page confirms 800 Woodward Ave — the same published address as the park — with lunch, dinner and weekend brunch periods. That is the one restaurant address this guide has verified. Confirm its current service times, menus and reservation terms on its own page rather than relying on a third-party listing.'
      },
      {
        heading: 'Around the square',
        body: 'Downtown Detroit has other restaurants and cafés within the surrounding blocks, but this guide does not publish a ranked list, walking times or prices for them. A business can change its hours, close, or operate a different branch. Search the map for the exact cuisine and date you want, then confirm the address, menu and opening notice with that business.'
      },
      {
        heading: 'Seasonal food is a separate category',
        body: 'Chalet 313, Cadillac Lodge, summer beach-side food and food trucks operate on their own seasonal announcements. At the 30 October 2026 check, Chalet 313’s 2026/27 details were still pending, while Cadillac Lodge had a published season at 60 Campus Martius. A summer announcement is not evidence of winter service.'
      },
      {
        heading: 'A checklist before you rely on a table',
        body: 'For any venue, check the street address and entrance, the service period for your specific date, the current menu and price range, reservation terms, and whether a holiday or event changes hours. Then plan the walk and return journey. This guide does not promise availability, a particular budget or a late-night option.'
      }
    ],
    facts: [
      ['Verified address', 'Parc, 800 Woodward Ave, Detroit, MI 48226'],
      ['Parc enquiries', '313-922-7272 (the restaurant, not this guide)'],
      ['Seasonal venues', 'Chalet 313, Cadillac Lodge, beach-side outlets'],
      ['Prices and budgets', 'Not published by this guide — check each menu'],
      ['Reservations', 'Set by each business'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Is there a restaurant inside Campus Martius Park?', 'Parc’s own page confirms an address at 800 Woodward Ave on the square. Confirm its entrance and current service directly.'],
      ['Which restaurants are closest?', 'This guide does not publish distance rankings. Use the map button and confirm each business’s own address for your chosen date.'],
      ['Are there cheap eats nearby?', 'Budget information is not verified here. Check current menus from the businesses themselves rather than relying on an old price list.'],
      ['Do restaurants open when the park is open?', 'No. Park hours, restaurant hours and seasonal venue hours are separate arrangements.'],
      ['Can I walk to dinner after skating?', 'Many downtown venues are in the surrounding blocks, but this guide does not promise a walking time or a table. Check the venue and the weather.'],
      ['Are food trucks always there?', 'No. Seasonal food truck activity is announced for specific periods. Check the current programme before planning around it.']
    ],
    related: [
      { href: '/dining/', label: 'Dining hub' },
      { href: '/parc-restaurant/', label: 'Parc Restaurant in detail' },
      { href: '/coffee-near-campus-martius/', label: 'Coffee near the park' },
      { href: '/cadillac-square-food-trucks/', label: 'Cadillac Square food trucks' }
    ],
    mapsQuery: 'restaurants near Campus Martius Park Detroit',
    checked: CHECKED
  },
  {
    slug: 'parc-restaurant',
    category: 'dining',
    title: 'Parc Restaurant Detroit | Location, Menus & Reservations',
    description: 'Parc Restaurant at 800 Woodward Ave: its verified address, published meal periods, contact number and what to confirm before booking a table.',
    h1: 'Parc Restaurant, Detroit',
    kicker: 'Detroit · restaurant guide',
    intro: 'Parc is the restaurant whose location this guide has verified on Campus Martius Park. It is an independent business, not part of the park or of this guide.',
    sections: [
      {
        heading: 'Verified location',
        body: 'Parc’s own hours and location page lists 800 Woodward Ave, the published address of Campus Martius Park. Its page also describes lunch, dinner and weekend brunch periods. The exact service times, closing times and which entrance to use should be read on that page for the date of your visit.'
      },
      {
        heading: 'Menus, prices and booking',
        body: 'This guide does not reproduce Parc’s menus, price range or reservation policy because they change. Use the restaurant’s current page for the menu, booking terms and any holiday or event adjustments. Contact the restaurant directly at 313-922-7272; that number does not belong to this independent guide.'
      },
      {
        heading: 'Relationship to the park',
        body: 'Sharing the park’s published address does not make the restaurant a park facility. Park opening hours do not describe restaurant hours, and a park event does not guarantee a table. Check the restaurant and the park separately when planning a combined visit.'
      },
      {
        heading: 'Arrival and nearby alternatives',
        body: 'Parc’s own arrival information identifies a public garage beneath One Kennedy Square on Griswold Street. That is a location lead, not a checked vacancy or price. See the parking guide for operator links, and the nearby restaurants guide for how to evaluate other options.'
      }
    ],
    facts: [
      ['Address', '800 Woodward Ave, Detroit, MI 48226 (from the restaurant’s own page)'],
      ['Published meal periods', 'Lunch, dinner and weekend brunch'],
      ['Contact', '313-922-7272 (the restaurant)'],
      ['Exact hours and menus', 'Not reproduced here — see the restaurant’s page'],
      ['Reservations', 'Set by the restaurant'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Where is Parc Restaurant?', 'Its own page lists 800 Woodward Ave, on Campus Martius Park in downtown Detroit.'],
      ['Does Parc serve brunch?', 'The restaurant publishes a weekend brunch period. Confirm the current times on its own page.'],
      ['What are Parc’s hours?', 'This guide does not reproduce exact daily hours. Check the restaurant’s current hours and location page.'],
      ['Do I need a reservation?', 'Reservation terms are set by the restaurant. Use its own booking information or call 313-922-7272.'],
      ['Is Parc part of Campus Martius Park?', 'No. It is an independent business at the park’s published address with its own hours and admission.'],
      ['Is there parking for the restaurant?', 'The restaurant’s arrival information names a nearby public garage. Availability and price are not verified by this guide.']
    ],
    related: [
      { href: '/restaurants-near-campus-martius/', label: 'Nearby restaurants guide' },
      { href: '/breakfast-near-campus-martius/', label: 'Breakfast and brunch' },
      { href: '/dining/', label: 'Dining hub' },
      { href: '/parking-near-campus-martius/', label: 'Parking options compared' }
    ],
    mapsQuery: 'Parc Restaurant 800 Woodward Ave Detroit',
    checked: CHECKED
  },
  {
    slug: 'coffee-near-campus-martius',
    category: 'dining',
    title: 'Coffee Near Campus Martius Park | Downtown Detroit Cafés',
    description: 'How to find coffee near Campus Martius Park, including seasonal outlets, what to check before relying on a café and combining a stop with a park visit.',
    h1: 'Coffee near Campus Martius Park',
    kicker: 'Detroit · coffee guide',
    intro: 'A coffee stop is one of the easiest additions to a park visit, but café hours and seasonal kiosks change. This guide focuses on how to check rather than on an unverified list of names.',
    sections: [
      {
        heading: 'Start with the date, not a list',
        body: 'Cafés around downtown Detroit are independent businesses with their own opening times. A café that opens early on a weekday may not open at all on a holiday or during a special event. Use the map button for current results near the park, then confirm the individual business’s own page.'
      },
      {
        heading: 'Seasonal and event outlets',
        body: 'Winter lounges and summer beach-side outlets sometimes offer drinks, but they are seasonal and separately announced. Chalet 313’s 2026/27 details were pending at the 30 October 2026 check, and older summer Cabana schedules are not evidence of current service. Do not plan a coffee stop around an outlet without a dated announcement.'
      },
      {
        heading: 'What to verify before you go',
        body: 'Check the exact address, today’s opening hours, whether indoor seating is available, and whether a park event changes access. If you need accessible entry or a specific dietary option, ask the business. This guide does not publish prices, ratings or claims about a café’s atmosphere.'
      },
      {
        heading: 'Combining coffee with a walk',
        body: 'A coffee stop pairs naturally with a short route around the square and nearby landmarks. Confirm your route, the weather and daylight, and treat nearby buildings as separate destinations with their own entry rules. See the one-hour itinerary for a route structure.'
      }
    ],
    facts: [
      ['Park address', '800 Woodward Ave, Detroit, MI 48226'],
      ['Verified café list', 'None published by this guide'],
      ['Seasonal outlets', 'Hours depend on dated operator announcements'],
      ['Prices and ratings', 'Not published by this guide'],
      ['Best check', 'The business’s own page on your visit date'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Is there a café inside the park?', 'Seasonal outlets have operated at the park, but this guide has not verified a year-round café. Check current operator announcements.'],
      ['Where can I find coffee nearby?', 'Use the map button for current results around 800 Woodward Ave, then confirm the business’s own hours.'],
      ['Are coffee shops open early?', 'Hours are set by each business and can change on holidays. Check directly rather than assuming.'],
      ['Is coffee available at the winter lounges?', 'Chalet 313 and Cadillac Lodge have separate seasonal announcements. Confirm their current offerings.'],
      ['Do you list prices?', 'No. Prices and menus change; this guide does not reproduce them without verification.'],
      ['Can I work from a café near the park?', 'Seating, Wi-Fi and time limits are set by each business. Ask the venue directly.']
    ],
    related: [
      { href: '/restaurants-near-campus-martius/', label: 'Nearby restaurants guide' },
      { href: '/breakfast-near-campus-martius/', label: 'Breakfast and brunch' },
      { href: '/one-hour-itinerary/', label: 'One-hour itinerary' },
      { href: '/dining/', label: 'Dining hub' }
    ],
    mapsQuery: 'coffee near Campus Martius Park Detroit',
    checked: CHECKED
  },
  {
    slug: 'breakfast-near-campus-martius',
    category: 'dining',
    title: 'Breakfast & Brunch Near Campus Martius Park | Detroit Guide',
    description: 'Breakfast and weekend brunch near Campus Martius Park: the verified brunch option on the square, how to check morning hours and what changes on event days.',
    h1: 'Breakfast and brunch near Campus Martius',
    kicker: 'Detroit · morning dining guide',
    intro: 'Morning dining around the square depends on the day of the week and each business’s own schedule. This guide separates the one verified brunch option from everything that needs checking.',
    sections: [
      {
        heading: 'A verified brunch option',
        body: 'Parc’s own page publishes a weekend brunch period at 800 Woodward Ave. This guide has verified the address and the existence of that meal period, not a specific start time, menu or table availability. Read the restaurant’s current page before planning a weekend morning.'
      },
      {
        heading: 'Weekday mornings',
        body: 'Weekday breakfast availability around downtown Detroit is set by individual cafés and restaurants. This guide does not publish a list of breakfast venues or their opening times. Search the map for the exact date and confirm the business’s own morning hours, especially if you need to eat before an early meeting or event.'
      },
      {
        heading: 'Weekends, holidays and events',
        body: 'A park event, a holiday or a winter opening weekend can shift both opening times and demand. Confirm the venue’s service period for that date and check whether a reservation is required. Park hours do not indicate when a restaurant starts serving.'
      },
      {
        heading: 'Making a morning of it',
        body: 'Combine a confirmed meal with a short walk around the square and a nearby landmark. Check the weather, the route and the return journey. Nearby buildings have their own entry rules and are not part of the park.'
      }
    ],
    facts: [
      ['Verified brunch venue', 'Parc, 800 Woodward Ave'],
      ['Weekend brunch', 'Published as a meal period; times not reproduced'],
      ['Weekday breakfast', 'Not verified by this guide'],
      ['Reservations', 'Set by each business'],
      ['Event-day hours', 'Check the venue for the specific date'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Where can I get brunch on the square?', 'Parc publishes a weekend brunch period at 800 Woodward Ave. Confirm current times on its own page.'],
      ['Is breakfast served in the park?', 'The park is public space; food service comes from separate businesses and seasonal outlets. Verify each one.'],
      ['What time does brunch start?', 'This guide does not reproduce exact service times. Check the restaurant’s current hours and location page.'],
      ['Are cafés open early on weekdays?', 'Hours vary by business and day. Check the individual café before travelling.'],
      ['Do I need a booking?', 'Reservation terms are set by the restaurant. Check directly, particularly on weekends and holidays.'],
      ['Can I eat before the rink opens?', 'Rink hours and restaurant hours are separate. Check both for your chosen date.']
    ],
    related: [
      { href: '/parc-restaurant/', label: 'Parc Restaurant in detail' },
      { href: '/coffee-near-campus-martius/', label: 'Coffee near the park' },
      { href: '/restaurants-near-campus-martius/', label: 'Nearby restaurants guide' },
      { href: '/best-time-to-visit/', label: 'Best time to visit' }
    ],
    mapsQuery: 'breakfast near Campus Martius Park Detroit',
    checked: CHECKED
  },
  {
    slug: 'family-friendly-restaurants',
    category: 'dining',
    title: 'Family Restaurants Near Campus Martius Park | Detroit',
    description: 'A checklist for eating out with children near Campus Martius Park: menus, seating, toilets, access and seasonal outlets to verify before you go.',
    h1: 'Family-friendly restaurants near Campus Martius',
    kicker: 'Detroit · family dining guide',
    intro: 'Rather than labelling businesses as family-friendly without evidence, this guide lists the questions that determine whether a venue will work for your group.',
    sections: [
      {
        heading: 'Check the menu first',
        body: 'Ask whether a current children’s menu exists, whether it is available at the time of day you plan to visit, and how dietary requirements are handled. Menus and price ranges change, so use the business’s own page rather than an old review.'
      },
      {
        heading: 'Seating, space and facilities',
        body: 'Confirm table availability, whether a pushchair can be accommodated, and the location of toilets and baby-changing facilities. These details are not verified for any downtown venue by this guide. Maps marks an accessible entrance to the park, but that says nothing about an individual restaurant’s layout.'
      },
      {
        heading: 'Timing around park activities',
        body: 'A skating session or a holiday event can make nearby venues busier. Confirm the activity’s own hours, book a table if the restaurant offers it, and allow time for queues. Park hours do not describe restaurant service periods.'
      },
      {
        heading: 'Seasonal options and backups',
        body: 'Seasonal lounges and summer food outlets only operate during their announced seasons and are not reliable year-round backups. Identify a second option nearby and check its hours too. This guide does not promise that any venue has high chairs, a children’s menu or space for a large group.'
      }
    ],
    facts: [
      ['Verified family facilities', 'None published by this guide'],
      ['Verified address on the square', 'Parc, 800 Woodward Ave'],
      ['Seasonal outlets', 'Not a year-round option'],
      ['Accessible park entrance', 'Marked on Maps; full route not audited'],
      ['Best check', 'Ask the individual business'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Which restaurants have kids’ menus?', 'This guide does not verify children’s menus. Check the current menu of the business you are considering.'],
      ['Are there high chairs?', 'Ask the venue. Seating and equipment are not verified here.'],
      ['Is the park accessible with a pushchair?', 'Maps marks an accessible park entrance, but the complete route has not been audited. Confirm with the operator.'],
      ['Can we eat after skating?', 'Yes in principle, but restaurant and rink hours are separate. Check the venue for that date and time.'],
      ['Are seasonal lounges suitable for children?', 'Admission and age policies belong to each venue. Check its dated announcement.'],
      ['Do you rank family-friendly venues?', 'No. Rankings would require current first-hand checks this guide has not performed.']
    ],
    related: [
      { href: '/restaurants-near-campus-martius/', label: 'Nearby restaurants guide' },
      { href: '/ice-skating-guide/', label: 'First-time skating with children' },
      { href: '/campus-martius-accessibility/', label: 'Accessibility guide' },
      { href: '/dining/', label: 'Dining hub' }
    ],
    mapsQuery: 'family restaurants near Campus Martius Park Detroit',
    checked: CHECKED
  },
  {
    slug: 'cadillac-square-food-trucks',
    category: 'dining',
    title: 'Cadillac Square Food Trucks | Seasonal Detroit Guide',
    description: 'What to know about seasonal food truck activity around Cadillac Square and Woodward Esplanade near Campus Martius Park, and how to confirm dates before you go.',
    h1: 'Cadillac Square food trucks',
    kicker: 'Detroit · seasonal food guide',
    intro: 'Cadillac Square and Woodward Esplanade are used for seasonal food truck programming near Campus Martius Park. Activity depends on a dated programme, not on the park being open.',
    sections: [
      {
        heading: 'A seasonal programme, not a daily market',
        body: 'Food truck activity in the downtown parks is announced for specific periods. This guide has not verified a current roster, operating months, vendors or prices for 2026/27. Check the operator’s dated programme before travelling; an old schedule is not evidence of service today.'
      },
      {
        heading: 'Where the activity happens',
        body: 'Cadillac Square and Woodward Esplanade are separate public spaces near Campus Martius Park, with their own event arrangements. They are not park amenities. Use the map button to locate the space you intend to visit and confirm which entrance and street are in use for that date.'
      },
      {
        heading: 'What to check on the day',
        body: 'Confirm that the programme is running, which vendors are attending, service times, payment methods and whether weather has changed the plan. Seasonal events can be cancelled or shortened. This guide does not publish vendor names, menus or prices without a dated source.'
      },
      {
        heading: 'Alternatives nearby',
        body: 'If the seasonal programme is not running, restaurants and cafés around the square are separate businesses with their own hours. Parc at 800 Woodward Ave is the address this guide has verified. Check any venue directly before relying on it.'
      }
    ],
    facts: [
      ['Areas', 'Cadillac Square and Woodward Esplanade, downtown Detroit'],
      ['Operating months', 'Seasonal — not verified by this guide'],
      ['Vendor roster', 'Not published by this guide'],
      ['Prices and payment', 'Check the dated programme'],
      ['Relation to the park', 'Separate spaces with separate event arrangements'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Are food trucks there every day?', 'No. Activity is seasonal and programme-dependent. Check the dated operator announcement.'],
      ['What months do the food trucks run?', 'This guide has not verified the 2026/27 months. Confirm with the current programme rather than assuming a season.'],
      ['Which vendors attend?', 'Vendor rosters change and are not reproduced here. Check the dated programme for the day of your visit.'],
      ['Is Cadillac Square part of Campus Martius Park?', 'It is a separate nearby public space with its own arrangements.'],
      ['Is the food free?', 'Food is sold by individual vendors. Prices and payment methods should be checked on the day.'],
      ['What if the programme is cancelled?', 'Check nearby restaurants and cafés directly; each sets its own hours.']
    ],
    related: [
      { href: '/restaurants-near-campus-martius/', label: 'Nearby restaurants guide' },
      { href: '/summer-dining/', label: 'Summer outdoor dining' },
      { href: '/nearby/cadillac-square/', label: 'Cadillac Square guide' },
      { href: '/dining/', label: 'Dining hub' }
    ],
    mapsQuery: 'Cadillac Square Detroit',
    checked: CHECKED
  },
  {
    slug: 'summer-dining',
    category: 'dining',
    title: 'Summer Dining at Campus Martius Park | Outdoor Food & Drink',
    description: 'How summer outdoor food and drink works at Campus Martius Park: seasonal beach-side service, why old schedules mislead and what to confirm.',
    h1: 'Summer dining at Campus Martius Park',
    kicker: 'Detroit · seasonal dining guide',
    intro: 'The park’s summer programme has included outdoor food and drink alongside the seasonal beach. Those outlets are seasonal, and this guide does not treat a past summer as current evidence.',
    sections: [
      {
        heading: 'Seasonal by definition',
        body: 'The operator describes seasonal outdoor programming at the park, including summer food-and-drink offers. This guide has not verified the current season’s outlets, months or hours. An older Cabana schedule is not proof of service in late October, winter or any particular future summer.'
      },
      {
        heading: 'Check the exact outlet',
        body: 'A beach-side kiosk, a seasonal lounge and a year-round restaurant are different things with different operators, hours and payment arrangements. Confirm the specific outlet, its location within the park and its dates before making it part of your plan.'
      },
      {
        heading: 'Weather and events',
        body: 'Outdoor service is sensitive to weather, event setup and temporary restrictions. Recheck on the day and have an indoor alternative. This guide does not publish menus, prices or a guarantee of seating or shade.'
      },
      {
        heading: 'Combining food with a summer visit',
        body: 'A summer visit often pairs the lawn and outdoor programming with a walk to nearby landmarks. Plan around daylight, confirm your route, and treat nearby buildings as separate destinations with their own entry rules.'
      }
    ],
    facts: [
      ['Setting', 'Campus Martius Park, 800 Woodward Ave, Detroit'],
      ['Current outlets and hours', 'Not verified by this guide'],
      ['Past summer schedules', 'Not evidence of current service'],
      ['Menu and prices', 'Not published by this guide'],
      ['Year-round alternative', 'Parc at 800 Woodward Ave (address verified)'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Is summer food service running now?', 'This guide does not publish live availability. Check the operator’s dated summer announcement.'],
      ['What are the summer dining hours?', 'Hours belong to each seasonal outlet and are not verified here. Confirm the exact outlet and date.'],
      ['Can I eat at the beach?', 'Beach-side food has been offered seasonally. Verify the current season’s offer before relying on it.'],
      ['Are the prices published?', 'No. Menus and prices change; check the outlet on the day.'],
      ['Is there dining in winter too?', 'Winter has separate seasonal venues and the rink. See the Christmas and winter guides.'],
      ['Is Parc open in summer?', 'Parc is a separate business; check its own current hours and location page.']
    ],
    related: [
      { href: '/summer-at-campus-martius/', label: 'Summer at Campus Martius' },
      { href: '/cadillac-square-food-trucks/', label: 'Cadillac Square food trucks' },
      { href: '/restaurants-near-campus-martius/', label: 'Nearby restaurants guide' },
      { href: '/dining/', label: 'Dining hub' }
    ],
    heroImage: '/images/campus-martius-lawn.jpg',
    mapsQuery: 'Campus Martius Park Detroit',
    checked: CHECKED
  }
];
