import type { GuidePageData } from './guide-config';

const CHECKED = '30 October 2026';

export const transitPages: GuidePageData[] = [
  {
    slug: 'parking-near-campus-martius',
    category: 'transit',
    title: 'Parking Near Campus Martius Park | Garages & Events',
    description: 'Compare parking types near Campus Martius Park, understand event-day restrictions and plan the walk from your space without relying on unverified prices.',
    h1: 'Parking near Campus Martius Park',
    kicker: 'Detroit · arrival planning',
    intro: 'The main parking guide covers operator links and legal basics. This page compares the kinds of option you will find and how to choose between them on a busy day.',
    sections: [
      {
        heading: 'The kinds of option',
        body: 'Downtown Detroit offers public garages, metered street space and drop-off points, each with different rules. Parc’s own arrival information identifies a public garage beneath One Kennedy Square on Griswold Street. That is a location lead from a business, not a checked vacancy, a nearest-garage ranking, a current price or an entry guarantee.'
      },
      {
        heading: 'How to compare two spaces',
        body: 'Rather than choosing by an assumed distance, compare the entry street and its direction, the hours the facility is open, the payment method, whether an event changes access, and the route back to your car after dark. QLINE links to ParkDetroit among parking resources; confirm that your chosen space participates and follow the posted instructions.'
      },
      {
        heading: 'Street parking and signs',
        body: 'Follow the exact sign, meter, loading restriction and event notice where you stop. Do not assume evenings, Sundays or holidays permit free or unrestricted parking. A lack of a meter charge does not permit otherwise prohibited parking. This guide publishes no street-parking prices because it has not verified them.'
      },
      {
        heading: 'Event days and the walk back',
        body: 'The tree lighting, a rink opening weekend and other downtown events can change capacity, restrictions and traffic. Read current notices for the date, allow extra time, and confirm a legal stopping point with the venue or driver if you are being dropped off. Maps marks an accessible park entrance, but the complete approach has not been audited.'
      }
    ],
    facts: [
      ['Park address', '800 Woodward Ave, Detroit, MI 48226'],
      ['Named garage lead', 'Beneath One Kennedy Square on Griswold Street (Parc’s arrival page)'],
      ['Payment reference', 'ParkDetroit, linked by QLINE as a parking resource'],
      ['Prices and capacity', 'Not verified by this guide'],
      ['Event restrictions', 'Check current city and operator notices'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Is there a car park at Campus Martius Park?', 'There is no single park-operated car park verified by this guide. Nearby public garages and street space are separate facilities.'],
      ['Which garage is closest?', 'This guide does not rank garages. Parc’s arrival page names one beneath One Kennedy Square on Griswold Street; confirm its current access.'],
      ['How much does parking cost?', 'Prices are not published here. Check the specific garage or meter on the day.'],
      ['Is street parking free on Sundays?', 'Do not assume so. Read the exact sign, meter and event notice where you stop.'],
      ['What changes on event days?', 'Capacity, road access and restrictions can change. Check current notices for your date and allow extra time.'],
      ['Is there accessible parking?', 'Maps marks an accessible park entrance, but parking and the full route have not been audited. Ask the venue or operator.']
    ],
    related: [
      { href: '/parking/', label: 'Parking and transit hub' },
      { href: '/how-to-get-to-campus-martius/', label: 'All ways to get here' },
      { href: '/campus-martius-map/', label: 'Park and surroundings map' },
      { href: '/winter-events/', label: 'Winter event dates' }
    ],
    mapsQuery: 'parking near Campus Martius Park Detroit',
    checked: CHECKED
  },
  {
    slug: 'how-to-get-to-campus-martius',
    category: 'transit',
    title: 'How to Get to Campus Martius Park | Transit & Driving',
    description: 'Ways to reach Campus Martius Park at 800 Woodward Ave, Detroit: QLINE, the People Mover, driving, drop-off and walking, with what to confirm with each operator.',
    h1: 'How to get to Campus Martius Park',
    kicker: 'Detroit · arrival guide',
    intro: 'The park sits at 800 Woodward Ave in downtown Detroit. Several independent transport operators serve the area; none of them is run by the park or by this guide.',
    sections: [
      {
        heading: 'The address to start from',
        body: 'Use 800 Woodward Ave, Detroit, MI 48226 as the destination in your map app. The park and neighbouring businesses have separate entrances, so confirm the entrance for the specific activity, restaurant or venue you are visiting rather than assuming one shared doorway.'
      },
      {
        heading: 'By rail and streetcar',
        body: 'QLINE lists Campus Martius among its stops and currently advertises free rides. The Detroit People Mover is a separate elevated system with nearby stations, including Financial District at 133 W Larned, and a zero-fare program. Check each operator for live service, operating hours, direction of travel and lift availability.'
      },
      {
        heading: 'By car',
        body: 'Downtown garages, metered street space and drop-off points all have separate rules. Read the exact signs and follow current event notices. For a comparison of the options and the walk from your space, see the parking comparison guide; for operator links see the parking and transit hub.'
      },
      {
        heading: 'On foot and the return journey',
        body: 'Campus Martius is often combined with other downtown landmarks, but those are separate destinations with their own access rules. Confirm your route, check the weather and daylight, and plan the return journey as deliberately as the arrival. This guide does not promise a particular walking time or night-time conditions.'
      }
    ],
    facts: [
      ['Destination', '800 Woodward Ave, Detroit, MI 48226'],
      ['QLINE', 'Lists Campus Martius; free rides advertised at the 30 October 2026 check'],
      ['People Mover', 'Separate elevated system; Financial District station at 133 W Larned'],
      ['Fares', 'Confirm with each operator, not this guide'],
      ['Accessible routes', 'Not audited by this guide'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['What is the address?', '800 Woodward Ave, Detroit, MI 48226. Confirm the entrance for your specific destination.'],
      ['Does QLINE stop at Campus Martius?', 'QLINE’s riding guide lists Campus Martius among its stops. Check live service notices for the day you travel.'],
      ['Is the People Mover the same as QLINE?', 'No. They are separate systems with separate routes, stations and operating arrangements.'],
      ['Is public transport free?', 'Both QLINE and the People Mover advertised free or zero-fare rides at the 30 October 2026 check. Reconfirm before travelling.'],
      ['Can I be dropped off at the park?', 'Ask the venue or driver to confirm a legal stopping point and an accessible route. Event notices may change this.'],
      ['Can I walk to other downtown sights?', 'Many are in the surrounding downtown area, but each has its own access rules. Confirm the route for your chosen date.']
    ],
    related: [
      { href: '/parking/', label: 'Parking and transit hub' },
      { href: '/qline-to-campus-martius/', label: 'QLINE to Campus Martius' },
      { href: '/people-mover-to-campus-martius/', label: 'People Mover to Campus Martius' },
      { href: '/parking-near-campus-martius/', label: 'Parking options compared' }
    ],
    mapsQuery: 'Campus Martius Park 800 Woodward Ave Detroit',
    checked: CHECKED
  },
  {
    slug: 'people-mover-to-campus-martius',
    category: 'transit',
    title: 'Detroit People Mover to Campus Martius Park | Stations Guide',
    description: 'Using the Detroit People Mover to reach Campus Martius Park: the Financial District station, zero-fare rides and what to check about lifts and hours.',
    h1: 'People Mover to Campus Martius Park',
    kicker: 'Detroit · transit guide',
    intro: 'The Detroit People Mover is a separate elevated transit system with stations in the downtown area. It is not the QLINE and it does not drop you inside the park.',
    sections: [
      {
        heading: 'What the operator publishes',
        body: 'The People Mover’s station guide describes a current zero-fare program and lists Financial District at 133 W Larned. This guide checked that information on 30 October 2026. Service hours, lift availability and any temporary closures should be confirmed with the operator before you rely on a station.'
      },
      {
        heading: 'From the station to the park',
        body: 'A station address is not the park entrance. Plan the walking route from the station exit to 800 Woodward Ave, check which streets and crossings you will use, and confirm the entrance for the specific activity or venue you want. This guide does not publish a walking time or claim a step-free route.'
      },
      {
        heading: 'Not the same service as QLINE',
        body: 'QLINE is a street-level streetcar that lists Campus Martius among its stops. The People Mover is an elevated loop with its own stations. Treating them as one network can put you at the wrong boarding point, especially if you are connecting from another part of downtown.'
      },
      {
        heading: 'When to double-check',
        body: 'Recheck service before a late-evening visit, a holiday or a major downtown event. If accessibility matters, ask the operator about lift status at both your origin and destination stations, and ask the park operator about the route from the street.'
      }
    ],
    facts: [
      ['System', 'Detroit People Mover, an elevated downtown loop'],
      ['Named station', 'Financial District, 133 W Larned'],
      ['Fare', 'Zero-fare program advertised at the 30 October 2026 check'],
      ['Operating hours', 'Not verified here — check the operator'],
      ['Lift availability', 'Not verified here — check the operator'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Which People Mover station is near Campus Martius?', 'The operator’s station guide lists Financial District at 133 W Larned. Confirm the walking route from that station.'],
      ['Is the People Mover free?', 'A zero-fare program was advertised at the 30 October 2026 check. Reconfirm with the operator.'],
      ['Does it stop inside the park?', 'No. It is a separate elevated system and you walk from the station to the park.'],
      ['Is it the same as QLINE?', 'No. QLINE is a separate streetcar service with its own route and stops.'],
      ['Is the station accessible?', 'Lift availability has not been verified by this guide. Ask the operator about your specific stations.'],
      ['Does it run during events?', 'Service arrangements can change. Check the operator’s notices for the date of your visit.']
    ],
    related: [
      { href: '/how-to-get-to-campus-martius/', label: 'All ways to get here' },
      { href: '/qline-to-campus-martius/', label: 'QLINE to Campus Martius' },
      { href: '/parking/', label: 'Parking and transit hub' },
      { href: '/campus-martius-accessibility/', label: 'Accessibility guide' }
    ],
    mapsQuery: 'Detroit People Mover Financial District station',
    checked: CHECKED
  },
  {
    slug: 'qline-to-campus-martius',
    category: 'transit',
    title: 'QLINE to Campus Martius Park | Stops, Fares & Riding Tips',
    description: 'QLINE lists Campus Martius among its Detroit stops and advertises free rides. Check live service and boarding direction before you travel.',
    h1: 'QLINE to Campus Martius Park',
    kicker: 'Detroit · transit guide',
    intro: 'QLINE’s riding guide lists Campus Martius among its stops, and its FAQ currently advertises free rides. Service details belong to the operator, not to this guide.',
    sections: [
      {
        heading: 'What is published',
        body: 'This guide checked QLINE’s FAQ and riding guide on 30 October 2026. The FAQ advertised free rides and the riding guide listed Campus Martius. Fares, service frequency and operating hours can change, so read the operator’s current pages before travelling.'
      },
      {
        heading: 'Boarding and direction',
        body: 'Confirm which direction you need, where the stop is relative to 800 Woodward Ave, and which side of the street to board on. A stop named for a downtown district is not necessarily the park entrance. Check live service notices for detours or suspensions on the day.'
      },
      {
        heading: 'Connections are separate',
        body: 'The People Mover is a distinct elevated system, and this guide does not assume a direct connection to riverfront buildings. If your visit combines several downtown destinations, check each leg separately rather than assuming one service reaches them all.'
      },
      {
        heading: 'Arriving for an event',
        body: 'Winter openings, the tree lighting and other events can change crowding and street access. Allow extra time, check current transport notices, and confirm the return journey. This guide does not publish a walking time from a QLINE stop.'
      }
    ],
    facts: [
      ['Service', 'QLINE, a Detroit streetcar'],
      ['Named stop', 'Campus Martius (operator’s riding guide)'],
      ['Fare', 'Free rides advertised at the 30 October 2026 check'],
      ['Live service', 'Check the operator for the day of travel'],
      ['Park address', '800 Woodward Ave, Detroit, MI 48226'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Does QLINE stop at Campus Martius?', 'Yes, its riding guide lists Campus Martius among its stops. Confirm the exact boarding location for your direction.'],
      ['Is QLINE free?', 'Its FAQ advertised free rides at the 30 October 2026 check. Reconfirm with the operator.'],
      ['Where is the stop?', 'Check the operator’s riding guide and your map app for the boarding point nearest 800 Woodward Ave.'],
      ['Does QLINE go to the riverfront complex?', 'Do not assume a direct connection. Check the current route and each destination’s access.'],
      ['Is QLINE the People Mover?', 'No. They are separate services with separate routes and operating arrangements.'],
      ['Does it run during winter events?', 'Service can change around events. Check the operator’s notices for your date.']
    ],
    related: [
      { href: '/how-to-get-to-campus-martius/', label: 'All ways to get here' },
      { href: '/people-mover-to-campus-martius/', label: 'People Mover to Campus Martius' },
      { href: '/parking/', label: 'Parking and transit hub' },
      { href: '/winter-events/', label: 'Winter event dates' }
    ],
    mapsQuery: 'QLINE Campus Martius stop Detroit',
    checked: CHECKED
  },
  {
    slug: 'campus-martius-map',
    category: 'transit',
    title: 'Campus Martius Park Map | Downtown Detroit Orientation',
    description: 'A text-based orientation map for Campus Martius Park: the address, surrounding downtown spaces, separate venue entrances and live Google Maps directions.',
    h1: 'Campus Martius Park map and orientation',
    kicker: 'Detroit · orientation guide',
    intro: 'This page explains how the park sits within downtown Detroit and which nearby places are separate destinations. For live directions, use the map button rather than a static diagram.',
    sections: [
      {
        heading: 'The fixed point',
        body: 'Start from 800 Woodward Ave, Detroit, MI 48226. The park is a public square in downtown Detroit, and the businesses, seasonal venues and landmarks around it have their own entrances. An address is a starting point for navigation, not a description of every doorway.'
      },
      {
        heading: 'Spaces immediately around the square',
        body: 'Cadillac Square and Woodward Esplanade are nearby public spaces used for seasonal programming. Parc shares the park’s published address. The Guardian Building, Hart Plaza, the RiverWalk, Grand Circus Park, Capitol Park and the Spirit of Detroit are separate downtown destinations, not park amenities.'
      },
      {
        heading: 'Why a live map is better here',
        body: 'Event setups, street restrictions and seasonal installations change how you approach the square. A live map can show current routing, while a static illustrated diagram would become misleading. This guide uses original labelled illustrations only as decoration and never presents them as a site plan.'
      },
      {
        heading: 'Building a route',
        body: 'Choose one anchor destination, confirm its entrance, then add stops whose access you have checked. Confirm the return journey and the weather. For a numbered walk, see the one-hour itinerary; for transport operators, see the arrival guide.'
      }
    ],
    facts: [
      ['Published address', '800 Woodward Ave, Detroit, MI 48226'],
      ['Map', 'Live Google Maps directions via the button above'],
      ['Nearby public spaces', 'Cadillac Square, Woodward Esplanade'],
      ['Separate landmarks', 'Guardian Building, Hart Plaza, RiverWalk and others'],
      ['Static site plan', 'Not published by this guide'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Where exactly is the park?', 'At 800 Woodward Ave, Detroit, MI 48226. Use the map button for live directions.'],
      ['Is there a downloadable park map?', 'No. This guide does not publish a site plan and its illustrations are not maps.'],
      ['Are the nearby landmarks inside the park?', 'No. They are separate destinations with their own entrances and access rules.'],
      ['Which entrance should I use?', 'That depends on your specific activity or venue. Confirm with its operator.'],
      ['Does the map show event closures?', 'A live map may show current routing, but always check city and operator notices for your date.'],
      ['Can I walk a loop from here?', 'Yes, with a confirmed route. See the one-hour and half-day itinerary guides.']
    ],
    related: [
      { href: '/how-to-get-to-campus-martius/', label: 'All ways to get here' },
      { href: '/one-hour-itinerary/', label: 'One-hour itinerary' },
      { href: '/half-day-downtown-detroit/', label: 'Half-day downtown route' },
      { href: '/nearby/cadillac-square/', label: 'Cadillac Square guide' }
    ],
    mapsQuery: 'Campus Martius Park 800 Woodward Ave Detroit',
    checked: CHECKED
  },
  {
    slug: 'campus-martius-accessibility',
    category: 'transit',
    title: 'Campus Martius Park Accessibility | Visitor Guide',
    description: 'An accessibility guide for Campus Martius Park: the entrance marked on Maps, what has not been audited, and who to ask about routes and skating.',
    h1: 'Accessibility at Campus Martius Park',
    kicker: 'Detroit · access guide',
    intro: 'Google Maps marks an accessible entrance to the park. This independent guide has not audited the complete route or the facilities, so it does not promise step-free access.',
    sections: [
      {
        heading: 'What is actually confirmed',
        body: 'The Maps listing checked on 30 October 2026 marks an accessible entrance. That is a third-party map attribute, not a surveyed route. It says nothing about the condition of a specific approach, the rink, a restaurant, a toilet or a seasonal lounge.'
      },
      {
        heading: 'What has not been audited',
        body: 'This guide has not audited the full approach from nearby parking or transit stops, toilets, seating, skating assistance, lift availability or the interior of surrounding buildings. Do not plan a visit that depends on any of these without confirming them with the relevant operator.'
      },
      {
        heading: 'Questions to ask before travelling',
        body: 'Ask about a step-free route from your chosen arrival point, surface conditions in winter, accessible toilets, seating, equipment sizes and assistance for skating. For the rink, contact 313-963-9393; for general park information, the DDP general office is 313-566-8250. Neither number belongs to this guide.'
      },
      {
        heading: 'Seasonal and event conditions',
        body: 'Ice, snow, event fencing and crowd-control arrangements can change an otherwise workable route. Recheck on the day, and confirm a legal, accessible drop-off point with the venue or driver. Weather and temporary restrictions may alter outdoor access.'
      }
    ],
    facts: [
      ['Maps attribute', 'Accessible entrance marked at the 30 October 2026 check'],
      ['Full route audit', 'Not performed by this guide'],
      ['Toilets and seating', 'Not verified'],
      ['Skating assistance', 'Not verified — ask the rink team'],
      ['Rink questions', '313-963-9393 (operator)'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['Is Campus Martius Park wheelchair accessible?', 'Maps marks an accessible entrance, but the full route has not been audited. Confirm your specific route with the operator.'],
      ['Are there accessible toilets?', 'Not verified by this guide. Ask the park operator before travelling.'],
      ['Can I get skating assistance?', 'Ask the rink team at 313-963-9393 about equipment, assistance and session arrangements.'],
      ['Are the People Mover stations accessible?', 'Lift availability is not verified here. Check with that operator for both your stations.'],
      ['Is there accessible parking?', 'Not verified. Confirm a legal space and the route from it with the operator and your driver.'],
      ['Do winter conditions change access?', 'Yes. Snow, ice and event setups can change routes. Recheck on the day.']
    ],
    related: [
      { href: '/the-rink/', label: 'The Rink: full 2026/27 hub' },
      { href: '/ice-skating-guide/', label: 'First-time skating guide' },
      { href: '/how-to-get-to-campus-martius/', label: 'All ways to get here' },
      { href: '/parking/', label: 'Parking and transit hub' }
    ],
    mapsQuery: 'Campus Martius Park Detroit accessible entrance',
    checked: CHECKED
  },
  {
    slug: 'best-time-to-visit',
    category: 'transit',
    title: 'Best Time to Visit Campus Martius Park | Seasons & Hours',
    description: 'Choosing when to visit Campus Martius Park: the dated winter season, summer programming, conflicting published hours and how weather changes a plan.',
    h1: 'Best time to visit Campus Martius Park',
    kicker: 'Detroit · planning guide',
    intro: 'There is no single best time. The right date depends on which activity you want, because the park, the rink, seasonal venues and restaurants all run separate schedules.',
    sections: [
      {
        heading: 'Winter, with dated anchors',
        body: 'For 2026/27, the tree lighting is listed for 20 November 2026 and the rink opening weekend is 21–22 November 2026. The skating season starts 21 November 2026 and runs to 7 March 2027, with two different published daily hours blocks. If skating is the purpose of your visit, choose a date inside that season and confirm the day’s hours.'
      },
      {
        heading: 'Summer and outdoor programming',
        body: 'The operator describes seasonal outdoor programming, including summer lawn and beach activities. Those are seasonal, not year-round. A summer announcement is not evidence that a particular outlet is open today. Check a dated programme before planning around it.'
      },
      {
        heading: 'Time of day and published hours',
        body: 'Published park hours disagree: Visit Detroit lists daily 7 am–11 pm, while the 30 October 2026 Maps snapshot displayed a 10 am opening. This guide keeps the mismatch visible rather than merging it into one schedule. Confirm access with the operator and obey on-site notices.'
      },
      {
        heading: 'Weather, events and daylight',
        body: 'Outdoor plans are sensitive to weather, temporary restrictions and event crowding. Choose your visit around a confirmed activity rather than a generic season. Daylight can make unfamiliar routes easier to assess; this guide does not guarantee night-time safety or conditions.'
      }
    ],
    facts: [
      ['Winter season', '21 November 2026 – 7 March 2027 (published)'],
      ['Tree lighting', '20 November 2026 (dated listing)'],
      ['Summer programme', 'Seasonal; not verified for a specific date'],
      ['Park hours', 'Published listings differ — confirm with the operator'],
      ['Rink hours', 'Separate from park hours'],
      ['Information checked', CHECKED]
    ],
    faqs: [
      ['What is the best month to visit?', 'It depends on the activity. For skating, choose a date within 21 November 2026 – 7 March 2027 and confirm the hours.'],
      ['Is the park open every day?', 'Published listings differ on opening times. Confirm current access with the operator and on-site notices.'],
      ['When is it least crowded?', 'This guide does not measure crowding. Large events and opening weekends are likely to be busier.'],
      ['Is summer better than winter?', 'They offer different seasonal programming. Neither is guaranteed to have every facility operating.'],
      ['Does bad weather close the park?', 'Weather and temporary restrictions can change outdoor access. Check notices on the day.'],
      ['Is evening visiting safe?', 'Daylight can make unfamiliar routes easier to assess. This guide makes no guarantee about night-time conditions.']
    ],
    related: [
      { href: '/winter-events/', label: 'Winter events calendar' },
      { href: '/summer-at-campus-martius/', label: 'Summer at Campus Martius' },
      { href: '/the-rink/', label: 'The Rink: full 2026/27 hub' },
      { href: '/campus-martius-map/', label: 'Map and orientation' }
    ],
    heroImage: '/images/campus-martius-lawn.jpg',
    schema: 'Article',
    checked: CHECKED
  }
];
