import type { GuidePageData } from './guide-config';

const CHECKED = '30 October 2026';

export const extrasPages: GuidePageData[] = [
  {
    slug: 'one-hour-itinerary',
    category: 'extras',
    title: 'One Hour at Campus Martius Park | A Simple Walking Itinerary',
    description: 'A numbered one-hour route around Campus Martius Park in downtown Detroit, with what to confirm first and how to extend the walk if you have more time.',
    h1: 'One hour at Campus Martius Park',
    kicker: 'Detroit · short itinerary',
    intro: 'A short visit works best when it has one confirmed anchor. This numbered route keeps the park, seasonal activities and nearby landmarks separate.',
    sections: [
      {
        heading: 'Before you start',
        body: 'Check whether a specific activity is actually running on your date. Park hours sources differ, the rink has its own season and hours, and restaurants set their own service periods. Confirm your arrival point and the return journey. This guide does not publish walking times between stops.'
      },
      {
        heading: 'Stop 1 — the square',
        body: 'Start at 800 Woodward Ave and get oriented in the public square. Note which seasonal installations are present rather than assuming last season’s layout. If you are visiting in winter, check the rink’s hours before treating it as part of the route.'
      },
      {
        heading: 'Stop 2 — a seasonal anchor',
        body: 'Choose one dated activity: a rink session in the 2026/27 season, the tree lighting on its listed date, or a summer programme. Confirm the entrance, any admission and the time you need. One confirmed activity is more reliable than a list of unconfirmed ones.'
      },
      {
        heading: 'Stop 3 — a neighbouring space',
        body: 'Continue to a nearby public space such as Cadillac Square or Woodward Esplanade, checking current event setups and pedestrian access. Treat other downtown landmarks as separate destinations with their own entry rules, not as extensions of the park.'
      },
      {
        heading: 'Stop 4 — a planned finish',
        body: 'Finish with a café or restaurant you have already checked, or return to your arrival point. If you have longer, extend the walk using the half-day route, the map and orientation guide, or one of the nearby attraction guides.'
      }
    ],
    facts: [
      ['Starting point', '800 Woodward Ave, Detroit, MI 48226'],
      ['Stops', 'Four, in a numbered order'],
      ['Duration', 'A suggested short visit, not a measured walking time'],
      ['Seasonal anchor', 'Confirm the dated activity first'],
      ['Winter season', '21 November 2026 – 7 March 2027 (published)'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Is one hour enough?', 'It can be enough for a short orientation plus one activity, but this guide does not promise a duration. Queues and events change the pace.'],
      ['Does the route include skating?', 'Only if you have confirmed a rink session within the 2026/27 season. Skating has separate hours and admission.'],
      ['Can I visit nearby buildings?', 'Nearby landmarks are separate destinations. Confirm each one’s visitor access before including it.'],
      ['Is the route accessible?', 'The full route has not been audited. Check the accessibility guide and ask the operators.'],
      ['What if it rains or snows?', 'Weather can change an outdoor plan. Check conditions and have an indoor alternative.'],
      ['How do I extend the visit?', 'Use the half-day downtown route or pick one of the nearby attraction guides.']
    ],
    related: [
      { href: '/half-day-downtown-detroit/', label: 'Half-day downtown route' },
      { href: '/campus-martius-map/', label: 'Map and orientation' },
      { href: '/nearby/cadillac-square/', label: 'Cadillac Square guide' },
      { href: '/directory/', label: 'Park directory hub' }
    ],
    heroImage: '/images/campus-martius-lawn.jpg',
    schema: 'Article',
    mapsQuery: 'Campus Martius Park Detroit',
    checked: CHECKED
  },
  {
    slug: 'half-day-downtown-detroit',
    category: 'extras',
    title: 'Half Day in Downtown Detroit | Campus Martius Route',
    description: 'A structured half-day downtown Detroit route from Campus Martius Park, combining public spaces, landmarks and the riverfront with access checks.',
    h1: 'Half a day in downtown Detroit',
    kicker: 'Detroit · extended itinerary',
    intro: 'A half-day works as a chain of separately confirmed stops. This route starts at the park and keeps each destination’s own access rules visible.',
    sections: [
      {
        heading: 'Plan the chain, not the clock',
        body: 'Pick a start time, confirm one dated anchor activity, and list the stops you want in order. This guide does not publish walking times, distances or a fixed duration. Weather, daylight, events and venue hours determine how many stops are realistic.'
      },
      {
        heading: 'Part 1 — the park and its neighbours',
        body: 'Begin at 800 Woodward Ave. Add the seasonal activity that is confirmed for your date, then continue to Cadillac Square or Woodward Esplanade. These are separate public spaces with their own programmes; check for event setups that change pedestrian routes.'
      },
      {
        heading: 'Part 2 — architecture and civic landmarks',
        body: 'Continue towards downtown landmarks such as the Guardian Building, the Spirit of Detroit or Capitol Park. Building interiors are not guaranteed to be open, and photography rules belong to each building. Confirm entry and hours before making an interior stop part of the plan.'
      },
      {
        heading: 'Part 3 — the waterfront',
        body: 'Hart Plaza and the Detroit International RiverWalk are separate riverfront destinations. Check current access, any dated event programme and the weather before continuing, and plan the return journey deliberately. Finish with a meal at a venue whose hours you have confirmed.'
      }
    ],
    facts: [
      ['Starting point', '800 Woodward Ave, Detroit, MI 48226'],
      ['Structure', 'Three parts in a numbered order'],
      ['Walking times', 'Not published by this guide'],
      ['Building entry', 'Confirm with each destination'],
      ['Riverfront access', 'Check current conditions'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['How long does the route take?', 'This guide does not publish a duration. Venue hours, queues and weather determine the pace.'],
      ['Do I need tickets?', 'Only for activities that charge admission, such as skating. Check each stop’s own terms.'],
      ['Can I include the rink?', 'Yes, within the published 2026/27 season and its hours. It is a separate activity with its own admission.'],
      ['Are all the landmarks open to visitors?', 'No. Building interiors and hours are set by each destination. Confirm before travelling.'],
      ['Is the route suitable in winter?', 'It can be, but snow, ice and event setups change routes. Check conditions on the day.'],
      ['Where should I eat?', 'Choose a venue and confirm its hours and reservation terms. See the nearby restaurants guide.']
    ],
    related: [
      { href: '/one-hour-itinerary/', label: 'One-hour itinerary' },
      { href: '/nearby/hart-plaza/', label: 'Hart Plaza guide' },
      { href: '/nearby/detroit-riverwalk/', label: 'RiverWalk guide' },
      { href: '/restaurants-near-campus-martius/', label: 'Nearby restaurants' }
    ],
    schema: 'Article',
    mapsQuery: 'Campus Martius Park Detroit',
    checked: CHECKED
  },
  {
    slug: 'campus-martius-history',
    category: 'extras',
    title: 'History of Campus Martius Park | Detroit’s Downtown Square',
    description: 'A sourced outline of Campus Martius Park history: the 2004 dedication, park management, and why history cannot confirm current hours.',
    h1: 'History of Campus Martius Park',
    kicker: 'Detroit · history and management',
    intro: 'The modern park was dedicated on 19 November 2004 according to Downtown Detroit Partnership’s historical account. The historic square and today’s seasonal facilities are different subjects.',
    sections: [
      {
        heading: 'The modern park',
        body: 'DDP’s historical account dates the dedication of the modern Campus Martius Park to 19 November 2004. The organisation manages and programs the park today. This independent guide is not affiliated with DDP, the City of Detroit or Google.'
      },
      {
        heading: 'A gathering place through the seasons',
        body: 'The park is used as a year-round downtown gathering space with seasonal programming: outdoor activity in warmer months and a skating rink and holiday activities in winter. Those programmes are added and changed over time, so a description of the park’s role is not a description of what is operating today.'
      },
      {
        heading: 'Why the older sources matter',
        body: 'A historical dedication article establishes the park’s identity and management. It does not establish current facility hours, admission, prices or which seasonal venue is open. This guide keeps historical claims separate from dated operating announcements.'
      },
      {
        heading: 'Checking the present',
        body: 'For current arrangements, use the dated operator links on the home page and the rink guide. The 2026/27 skating season, seasonal lounges and restaurants each have their own announcements. The sources section of the home page lists the references used by this guide.'
      }
    ],
    facts: [
      ['Modern park dedicated', '19 November 2004 (DDP historical account)'],
      ['Managed and programmed by', 'Downtown Detroit Partnership'],
      ['This website', 'An independent, unofficial visitor guide'],
      ['Current hours', 'Not established by historical sources'],
      ['2026/27 rink season', '21 November 2026 – 7 March 2027'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['When did the modern park open?', 'DDP’s historical account dates the dedication to 19 November 2004.'],
      ['Who manages the park?', 'Downtown Detroit Partnership manages and programs the park. This website is independent.'],
      ['Is this the official website?', 'No. It is an independent visitor guide, not affiliated with DDP, the City of Detroit or Google.'],
      ['Does the history tell me today’s hours?', 'No. Use the dated operator announcements instead.'],
      ['Has the rink always been there?', 'Seasonal facilities change over time. A historical account does not establish a current rink schedule.'],
      ['Where are the sources?', 'The sources and illustration credits section of the home page lists the references and their check date.']
    ],
    related: [
      { href: '/', label: 'Home page and sources' },
      { href: '/directory/', label: 'Park directory hub' },
      { href: '/winter-events/', label: 'Winter events calendar' },
      { href: '/summer-at-campus-martius/', label: 'Summer at Campus Martius' }
    ],
    schema: 'Article',
    mapsQuery: 'Campus Martius Park Detroit',
    checked: CHECKED
  },
  {
    slug: 'photography-spots',
    category: 'extras',
    title: 'Campus Martius Park Photography | Spots, Light & Seasons',
    description: 'Photography notes for Campus Martius Park: daylight and night-time light, winter and summer subjects, and checking current event setups.',
    h1: 'Photography at Campus Martius Park',
    kicker: 'Detroit · photography guide',
    intro: 'The square changes completely between a summer afternoon and a winter skating evening. This guide covers how to plan the shot without assuming a particular installation is present.',
    sections: [
      {
        heading: 'Daylight and the square',
        body: 'An open downtown square is shaped by surrounding buildings, so the light changes quickly through the day. Walk the space first and note where the shadows fall before choosing a position. Daylight also makes an unfamiliar route easier to assess.'
      },
      {
        heading: 'Winter subjects',
        body: 'The seasonal rink, holiday lighting and winter installations are the obvious winter subjects, but they depend on dated announcements. The published 2026/27 skating season runs from 21 November 2026 to 7 March 2027. Event setups and crowds can block a usual viewpoint, so check what is installed before committing to a shot.'
      },
      {
        heading: 'Summer subjects',
        body: 'The lawn, outdoor activity and seasonal beach-side setups give a different set of subjects in warmer months. A summer programme is not evidence that a particular outlet or installation is operating today. The photographs on this site are dated views, not current operating evidence.'
      },
      {
        heading: 'Night, weather and courtesy',
        body: 'Evening photos depend on temporary lighting and current access; this guide does not guarantee night-time conditions or safety. Check the weather, protect equipment in snow or rain, and respect the rules of separate buildings, restaurants and event organisers before photographing them.'
      }
    ],
    facts: [
      ['Location', '800 Woodward Ave, Detroit, MI 48226'],
      ['Winter season', '21 November 2026 – 7 March 2027 (published rink dates)'],
      ['Site photographs', 'Dated views, 22 April 2026 and 30 December 2021'],
      ['Illustrations', 'Original labelled artwork, not photographs or site plans'],
      ['Night conditions', 'Not guaranteed by this guide'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['When is the best light?', 'It changes with the surrounding buildings and season. Walk the square first rather than relying on a fixed time.'],
      ['Can I photograph the rink?', 'The rink is a seasonal public facility with its own hours and admission. Check current rules before a dedicated photo visit.'],
      ['Are tripods allowed?', 'Rules can vary by event and venue. Ask the organiser or operator.'],
      ['Are the photos on this site current?', 'No. They are dated views from 22 April 2026 and 30 December 2021, with credits on the home page.'],
      ['Can I photograph inside nearby buildings?', 'Photography rules belong to each building. Ask management.'],
      ['Is it safe to shoot at night?', 'Daylight makes unfamiliar routes easier to assess; this guide makes no guarantee about night-time conditions.']
    ],
    related: [
      { href: '/summer-at-campus-martius/', label: 'Summer at Campus Martius' },
      { href: '/christmas-at-campus-martius/', label: 'Christmas at Campus Martius' },
      { href: '/nearby/guardian-building/', label: 'Guardian Building guide' },
      { href: '/best-time-to-visit/', label: 'Best time to visit' }
    ],
    heroImage: '/images/campus-martius-lawn.jpg',
    schema: 'Article',
    mapsQuery: 'Campus Martius Park Detroit',
    checked: CHECKED
  },
  {
    slug: 'summer-at-campus-martius',
    category: 'extras',
    title: 'Summer at Campus Martius Park | Beach & Outdoor Fun',
    description: 'What to expect from summer at Campus Martius Park: seasonal lawn and outdoor programming, why past schedules mislead and how to plan a visit.',
    h1: 'Summer at Campus Martius Park',
    kicker: 'Detroit · seasonal guide',
    intro: 'The operator describes seasonal outdoor programming at the park, including summer lawn and beach activity. These are seasonal, not year-round facilities.',
    sections: [
      {
        heading: 'The park in warm months',
        body: 'In summer the square works as an open public space for outdoor activity, with the lawn and seasonal installations. A dated photograph on the home page shows the lawn on 22 April 2026. That is a view of the park, not evidence of any particular programme on your visit date.'
      },
      {
        heading: 'What is seasonal',
        body: 'Beach-side food, outdoor outlets and programmed activities are announced for specific seasons. An older Cabana schedule is not proof of current service. Check the operator’s dated summer programme for the outlets, dates and hours before planning around them.'
      },
      {
        heading: 'Planning a summer visit',
        body: 'Confirm the activity you want, check the weather and any event setup, and choose a time of day that suits an outdoor space. Published park hours sources disagree, so confirm current access rather than relying on one listing. Nearby restaurants set their own hours.'
      },
      {
        heading: 'Combining the visit',
        body: 'A summer park stop pairs well with a walk to nearby public spaces such as Cadillac Square or Woodward Esplanade. Confirm each space’s programme, check daylight for the return route, and treat surrounding landmarks as separate destinations.'
      }
    ],
    facts: [
      ['Setting', 'Campus Martius Park, 800 Woodward Ave, Detroit'],
      ['Seasonal features', 'Lawn, outdoor activity and summer food offers'],
      ['Current programme', 'Not verified by this guide — check a dated announcement'],
      ['Park hours', 'Published listings differ — confirm with the operator'],
      ['Dated photo', 'Park lawn, 22 April 2026'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Is the beach open now?', 'This guide does not publish live availability. Check the operator’s dated summer programme.'],
      ['Is summer food service available?', 'It is seasonal and outlet-specific. Confirm the current season’s offer.'],
      ['What are the summer opening hours?', 'Park hours listings differ and seasonal outlets have their own times. Confirm both.'],
      ['Is there a charge for the beach?', 'Access and charges are not verified by this guide. Check the current programme.'],
      ['Can I combine it with food trucks?', 'Seasonal food truck activity is programme-dependent. Check the dated announcement.'],
      ['What about winter instead?', 'Winter has a separate rink season and holiday activities. See the winter guides.']
    ],
    related: [
      { href: '/summer-dining/', label: 'Summer outdoor dining' },
      { href: '/cadillac-square-food-trucks/', label: 'Cadillac Square food trucks' },
      { href: '/photography-spots/', label: 'Photography spots' },
      { href: '/best-time-to-visit/', label: 'Best time to visit' }
    ],
    heroImage: '/images/campus-martius-lawn.jpg',
    mapsQuery: 'Campus Martius Park Detroit',
    checked: CHECKED
  },
  {
    slug: 'hotels-near-campus-martius',
    category: 'extras',
    title: 'Hotels Near Campus Martius Park | Downtown Detroit',
    description: 'How to choose accommodation near Campus Martius Park: which downtown areas to consider, what to check about rates and access, and why we list no prices.',
    h1: 'Hotels near Campus Martius Park',
    kicker: 'Detroit · accommodation planning',
    intro: 'This guide does not rank hotels or quote rates. It explains how to choose an area and what to verify before booking a stay near the park.',
    sections: [
      {
        heading: 'Start with the location',
        body: 'Use 800 Woodward Ave, Detroit, MI 48226 as the reference point. Downtown Detroit has several distinct areas, and a listing that says “downtown” is not necessarily a short or convenient walk to the park. Confirm the hotel’s own address and the route to the square rather than relying on a broad area label.'
      },
      {
        heading: 'What to check before booking',
        body: 'Check the current rate and taxes, cancellation terms, check-in times, parking arrangements and whether an event changes availability. Winter openings, the tree lighting and other major events can affect both price and capacity. This guide publishes no prices because it has not verified them.'
      },
      {
        heading: 'Arrival and getting around',
        body: 'Confirm how you will reach the hotel from your transport hub, and how you will get to the park and back. QLINE, the People Mover, garages and drop-off points are separate services with their own rules. If accessibility matters, ask the hotel and the transport operators directly.'
      },
      {
        heading: 'Building a stay around the park',
        body: 'Choose one dated anchor activity, then add nearby destinations whose access you have confirmed. Hotel stays pair naturally with the one-hour and half-day routes. Recheck seasonal dates before booking around a winter event.'
      }
    ],
    facts: [
      ['Reference address', '800 Woodward Ave, Detroit, MI 48226'],
      ['Hotel list and rates', 'Not published by this guide'],
      ['Parking', 'Confirm with the individual hotel'],
      ['Event periods', 'Can affect availability and rates'],
      ['Transit', 'QLINE and People Mover are separate operators'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Which hotel is closest to the park?', 'This guide does not rank hotels. Confirm each property’s own address and the route to 800 Woodward Ave.'],
      ['Do you list prices?', 'No. Rates change with dates and events; check the hotel’s own booking information.'],
      ['Is parking included?', 'Parking terms are set by each hotel. Ask before booking.'],
      ['Is it walkable to the park at night?', 'Daylight makes unfamiliar routes easier to assess. This guide makes no guarantee about night-time conditions.'],
      ['Do events affect availability?', 'They can. The tree lighting and winter opening weekends are dated examples worth checking.'],
      ['Can I use transit from a downtown hotel?', 'QLINE and the People Mover are separate services. Check each operator’s current route and stops.']
    ],
    related: [
      { href: '/how-to-get-to-campus-martius/', label: 'All ways to get here' },
      { href: '/parking-near-campus-martius/', label: 'Parking options compared' },
      { href: '/one-hour-itinerary/', label: 'One-hour itinerary' },
      { href: '/winter-events/', label: 'Winter event dates' }
    ],
    mapsQuery: 'hotels near Campus Martius Park Detroit',
    schema: 'Article',
    checked: CHECKED
  }
];
