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
    description: 'Plan a free, self-guided half day from Campus Martius Park to Detroit’s Art Deco landmarks and riverfront, with transit, winter swaps and 12 FAQs.',
    h1: 'Half a day in downtown Detroit',
    kicker: 'Detroit · extended itinerary',
    intro: 'Start at Campus Martius Park, see the Guardian Building and Spirit of Detroit, then finish at Hart Plaza and the RiverWalk if the weather holds. Budget three to four hours for this free, self-guided route, including a break and time to get back.',
    sections: [
      {
        heading: 'Why spend half a day here?',
        body: 'The walk shows three sides of Detroit in one outing: its public squares, the Art Deco buildings of the Financial District and the river that separates Detroit from Windsor. It suits a first visit when you want to see downtown on foot without committing to a museum or a guided tour. Plan the stops around one thing you want to see most, then use the rest as options.'
      },
      {
        heading: 'What to see on the walk',
        body: 'Start at 800 Woodward Avenue. The numbered stops work south toward the water, with short detours for architecture and public art.',
        stops: [
          {
            name: 'Campus Martius Park and Cadillac Square',
            detail: 'Meet by the park fountain, then look across toward Cadillac Square, a separate public space next to the park. Start with a short look around both. If an event or the rink is your main reason for coming, check its entrance and terms first and let that visit set the pace.',
            links: [
              { href: '/campus-martius-map/', label: 'Campus Martius Park map' },
              { href: '/nearby/cadillac-square/', label: 'Cadillac Square guide' }
            ]
          },
          {
            name: 'The Guardian Building',
            detail: 'From the park, head south on Woodward and turn west at Congress Street for Griswold Street. The Guardian Building is at 500 Griswold. Look up at the brickwork from the sidewalk. The tower is a working office building, so make the decorated lobby an optional stop and confirm public entry and photography rules with management.',
            links: [{ href: '/nearby/guardian-building/', label: 'Guardian Building guide' }]
          },
          {
            name: 'The Spirit of Detroit',
            detail: 'Return toward Woodward and continue south through the Woodward Esplanade to Larned Street. Continue toward Jefferson Avenue for Spirit Plaza and Marshall Fredericks’s bronze outside the Coleman A. Young Municipal Center. Event setups can change the approach. Use the marked crossings and follow the signed pedestrian route.',
            links: [
              { href: '/nearby/woodward-esplanade/', label: 'Woodward Esplanade guide' },
              { href: '/nearby/spirit-of-detroit/', label: 'Spirit of Detroit guide' }
            ]
          },
          {
            name: 'Hart Plaza and a short RiverWalk stretch',
            detail: 'From Spirit Plaza, cross Jefferson at a marked crossing toward Hart Plaza. Look for the Gateway to Freedom memorial near the river. If the waterfront connection is open, follow the RiverWalk east toward the Renaissance Center and decide at the plaza how far you want to go. Hart Plaza and the RiverWalk have separate access and event arrangements.',
            links: [
              { href: '/nearby/hart-plaza/', label: 'Hart Plaza guide' },
              { href: '/nearby/detroit-riverwalk/', label: 'Detroit RiverWalk guide' }
            ]
          }
        ]
      },
      {
        heading: 'Make time for a downtown lunch or coffee',
        body: 'Check the Cadillac Square calendar if you want seasonal food trucks or a market. Keep a nearby café or lunch spot as a backup because vendors and event setups change. For an easy finish, return toward Campus Martius before eating. If you have a reservation elsewhere, eat there first or treat it as the route’s finish so you don’t have to double back.',
        links: [
          { href: '/cadillac-square-food-trucks/', label: 'Cadillac Square food trucks' },
          { href: '/restaurants-near-campus-martius/', label: 'Restaurants near Campus Martius' }
        ]
      },
      {
        heading: 'A suggested half-day itinerary',
        body: 'On a fair-weather day, begin at the fountain, take the Guardian detour, then finish the outdoor portion at Hart Plaza. Choose your return before extending east on the RiverWalk. These are suggested time blocks for looking around, walking and pausing, not measured times between entrances.',
        bullets: [
          'Allow 30–45 minutes to orient yourself at the park and Cadillac Square. Swap in Capitol Park for an architecture detour if Cadillac Square is fenced for an event.',
          'Budget 45–60 minutes for the Guardian Building exterior and Spirit Plaza, including the walk between them. If confirmed lobby access or a photo stop takes longer, cut the waterfront stretch first.',
          'Set aside 45–60 minutes for Hart Plaza and a short waterfront visit, then allow 60–75 minutes for lunch, the return trip and a buffer for crossings and transit.'
        ],
        links: [{ href: '/nearby/capitol-park/', label: 'Capitol Park detour' }]
      },
      {
        heading: 'When to go and what to do in bad weather',
        body: 'Start in daylight if you want to see the upper façades and use unfamiliar crossings. On a hot day, do the exposed plazas early and take a longer lunch break. In winter, check the National Weather Service forecast and wind chill before committing to the river. If freezing rain, strong wind or a waterfront closure makes that leg impractical, shorten the walk to the park and the Guardian exterior if conditions allow.',
        bullets: [
          'For a substantial indoor alternative, ride the QLINE north to Ferry Street for the Detroit Institute of Arts in Midtown. Confirm museum opening, admission and any holiday closure before you go. Replace the waterfront block with the museum and allow time for the round trip.',
          'If the forecast makes getting around hazardous, postpone the outdoor route. When the rink is your anchor, check the operator’s same-day notices, admission and rental terms separately.'
        ],
        links: [
          { href: 'https://www.weather.gov/dtx/', label: 'National Weather Service Detroit/Pontiac forecast' },
          { href: 'https://dia.org/visit', label: 'Detroit Institute of Arts visitor information' },
          { href: '/the-rink/', label: 'Campus Martius skating guide' }
        ]
      },
      {
        heading: 'Getting here and getting back',
        body: 'From Midtown or New Center, use the QLINE streetcar and get off at Campus Martius for the park. The People Mover’s Cadillac Center station is another downtown arrival point. Check the operators’ current route and station notices before leaving. Both operators listed free rides when checked; city or suburban buses, parking and rideshares have separate costs.',
        bullets: [
          'From Hart Plaza, walk back toward Larned Street for the People Mover’s Financial District station or toward the QLINE Congress Street stop. The People Mover is a loop, so check the displayed direction and any station closure before boarding.',
          'If you finish farther east at the Renaissance Center, check that station’s access and street-level entrance before depending on it. For a northbound QLINE ride, the operator lists a connection between Congress Street and Financial District. Allow time to walk between the two.',
          'If you drive, pick a parking entrance and plan your return before the walk. On event dates, check rates and which streets or garage exits are affected.'
        ],
        links: [
          { href: 'https://www.qlinedetroit.com/on-the-line/', label: 'QLINE station map and stops' },
          { href: 'https://www.thepeoplemover.com/schedule', label: 'People Mover current service and station notices' },
          { href: '/parking/', label: 'Downtown parking and transit guide' }
        ]
      },
      {
        heading: 'Budget, access and practical safety',
        body: 'The ordinary public-space route has no admission charge. Set aside money separately for meals, parking or a ride back. If you add skating, include admission and rental if needed. Check museum or tour pricing with the operator and allow for taxes and tips when budgeting for a sit-down meal. The Viator guided walk is optional.',
        bullets: [
          'Use marked crossings on Woodward and Jefferson, look for streetcars before crossing tracks and obey any event detours. On snowy days, shorten the route if sidewalks or curb ramps are icy.',
          'Check the building entrance, curb ramps and transit elevators before committing to a step-free route. A station elevator cannot tell you whether every sidewalk or waterfront connection is usable on your date.',
          'Pick a warm break and a reliable public restroom before setting out, especially if you travel with children. Confirm access with your chosen café, restaurant or indoor venue rather than relying on seasonal park facilities.'
        ],
        links: [
          { href: '/campus-martius-accessibility/', label: 'Campus Martius accessibility planning' },
          { href: 'https://www.thepeoplemover.com/ada-accomodations', label: 'People Mover accessibility information' }
        ]
      },
      {
        heading: 'How much time should you leave?',
        body: 'For a first visit, three to four hours leaves room for the main outdoor stops, a meal and the trip back. If you have only 90 minutes to two hours, keep Campus Martius, the Guardian exterior and Spirit Plaza, then return from there. If you book skating or an indoor visit, trade it for another block and build in arrival time, rather than counting it as an extra quick stop.'
      },
      {
        heading: 'Is this the right route for you?',
        body: 'Choose the full walk if you enjoy public art, street-level architecture and river views and can adapt the last leg. With young children or less walking tolerance, stay around Campus Martius and Cadillac Square, plan one indoor break and use the shorter park itinerary. If your priority is seeing a specific interior, confirm it first and build your outing around that visit.',
        links: [{ href: '/one-hour-itinerary/', label: 'Shorter Campus Martius itinerary' }]
      }
    ],
    facts: [
      ['Starting point', '800 Woodward Ave, Detroit, MI 48226'],
      ['Suggested time', 'Three to four hours including a break and the return'],
      ['Typical finish', 'Hart Plaza or a confirmed return stop near the river'],
      ['Admission', 'Free self-guided walk; optional activities are separate'],
      ['Building entry', 'Confirm access and photography rules with each venue'],
      ['Information checked', '23 December 2026']
    ],
    sources: [
      { href: 'https://downtowndetroit.org/experience-downtown/downtown-detroit-parks/campus-martius/', label: 'Downtown Detroit Partnership — Campus Martius Park' },
      { href: 'https://downtowndetroit.org/experience-downtown/downtown-detroit-parks/cadillac-square/', label: 'Downtown Detroit Partnership — Cadillac Square' },
      { href: 'https://downtowndetroit.org/experience-downtown/downtown-detroit-parks/woodward-esplanade/', label: 'Downtown Detroit Partnership — Woodward Esplanade' },
      { href: 'https://www.guardianbuilding.com/', label: 'Guardian Building — address and building information' },
      { href: 'https://marshallfredericks.org/spirit-of-detroit/', label: 'Marshall M. Fredericks Sculpture Museum — Spirit of Detroit' },
      { href: 'https://visitdetroit.com/inside-the-d/iconic-landmarks/', label: 'Visit Detroit — Hart Plaza and its monuments' },
      { href: 'https://www.detroitriverfront.org/plan-your-visit/visitor-info', label: 'Detroit Riverfront Conservancy — access and visitor information' },
      { href: 'https://www.thepeoplemover.com/stations-guide', label: 'People Mover — station locations and transfers' }
    ],
    faqs: [
      ['Where should our group meet?', 'Use the Campus Martius fountain at 800 Woodward Avenue as your meeting point. On an event day, agree on a nearby open sidewalk corner in advance in case barriers change the approach.'],
      ['Do I need tickets for the route?', 'There is no ticket for the self-guided walk. Buy separately only if you choose a paid activity such as skating, a museum or a guided tour.'],
      ['Can I include the rink?', 'Yes, if the rink is operating during your visit. Check its seasonal schedule and the session’s terms, then make it your main stop and leave the longer river walk for another outing.'],
      ['Can I count on entering the Guardian Building?', 'Plan the exterior first. Confirm lobby access before you go and ask about photos inside. Access to a lobby does not establish that upper floors are open to visitors.'],
      ['Is the route suitable in winter?', 'Use the short downtown route when sidewalks are clear and stop for a warm break. If the waterfront is exposed to strong wind or the paths are icy, leave it out. Check weather and venue notices before departure.'],
      ['Where should I eat if the food trucks aren’t there?', 'Start with a café or restaurant near the park as your fallback. Check hours and whether you need a reservation, especially when a game or another large event is nearby.'],
      ['What if I only have one hour?', 'Stay around Campus Martius and Cadillac Square or pick one nearby architecture stop. Keep your remaining time for the walk back instead of trying to reach the river.'],
      ['Where is the best transit transfer from Hart Plaza?', 'For a transfer between the People Mover and QLINE, use Financial District and Congress Street. They are different stops, so leave time for the street-level walk and check service at both.'],
      ['Can I do the route with a stroller or wheelchair?', 'Start with the shorter downtown loop. Look up the station elevators, ask the venue about accessible entrances and pick a backup if snow, construction or an event blocks a curb ramp.'],
      ['What is a good indoor fallback if the museum is closed?', 'Confirm a café or restaurant with seating and make it the main stop. Rely on the Guardian lobby only if management confirms access. If travel itself is hazardous, postpone.'],
      ['Which end is better for photos?', 'Choose the Financial District for detailed building exteriors and Hart Plaza for views across the river. Keep to the sidewalk or designated promenade, and don’t enter a traffic lane or blocked event area to frame a shot.'],
      ['Are Hart Plaza and the RiverWalk the same stop?', 'Hart Plaza is a civic plaza with monuments. The RiverWalk is the waterfront path. You can stop at the plaza and head back if access to the path is restricted or you are short on time.']
    ],
    related: [
      { href: '/one-hour-itinerary/', label: 'One-hour itinerary' },
      { href: '/nearby/hart-plaza/', label: 'Hart Plaza guide' },
      { href: '/nearby/detroit-riverwalk/', label: 'RiverWalk guide' },
      { href: '/restaurants-near-campus-martius/', label: 'Nearby restaurants' }
    ],
    heroImage: '/images/campus-martius-lawn.jpg',
    schema: 'Article',
    mapsQuery: 'Campus Martius Park Detroit',
    checked: '23 December 2026'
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
