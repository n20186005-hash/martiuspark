import type { GuidePageData } from './guide-config';

const CHECKED = '30 October 2026';

const UNVERIFIED_FACTS: [string, string][] = [
  ['Address', 'Not verified by this guide — use the map button for the current listing'],
  ['Opening hours', 'Not verified by this guide — check the destination itself'],
  ['Admission', 'Not verified by this guide — check the destination itself'],
  ['Relation to the park', 'A separate downtown destination, not a park amenity'],
  ['Accessibility', 'Not audited by this guide — ask the destination'],
  ['Information checked', CHECKED]
];

export const nearbyPages: GuidePageData[] = [
  {
    slug: 'cadillac-square',
    category: 'nearby',
    title: 'Cadillac Square Detroit | Guide Near Campus Martius Park',
    description: 'Cadillac Square is a separate downtown Detroit public space near Campus Martius, used for seasonal events and food trucks. Check dated programmes.',
    h1: 'Cadillac Square, Detroit',
    kicker: 'Downtown Detroit · nearby attraction',
    intro: 'Cadillac Square is a public space in the downtown Detroit parks network, close to Campus Martius Park. It is a separate destination with its own event arrangements.',
    sections: [
      {
        heading: 'Why visitors stop here',
        body: 'The square functions as an open civic space for markets, seasonal programming and public events rather than as a ticketed attraction. Its character changes with the calendar: an event day and a quiet weekday can feel like different places. Its proximity to Campus Martius makes it a natural addition to a short downtown walk.'
      },
      {
        heading: 'Highlights to look for',
        body: 'Expect an open plaza used for temporary setups rather than permanent exhibits. Seasonal food truck activity is associated with the downtown parks programming in this area. Check what is actually installed on your date instead of assuming a market or a particular vendor.'
      },
      {
        heading: 'How it relates to Campus Martius Park',
        body: 'Cadillac Square is a neighbouring public space, not part of the park and not a park amenity. The park directory keeps them distinct. Access, event rules and temporary closures belong to the space and its organisers, not to the rink or to a restaurant on the square.'
      },
      {
        heading: 'Planning a short stop',
        body: 'It suits a brief pause on a walking route rather than a fixed-length visit; this guide does not publish a recommended duration. Confirm the date’s programme, the weather and your onward route. Combine it with the park and another nearby landmark only after checking each one’s access.'
      },
      {
        heading: 'Route and photo notes',
        body: 'Open plazas give wide views of surrounding downtown buildings, which can be useful for orientation photos in daylight. Event setups may block a usual line of sight. Confirm a route that works with current street and event conditions, and check the weather before an evening visit.'
      }
    ],
    facts: UNVERIFIED_FACTS,
    faqs: [
      ['Is Cadillac Square part of Campus Martius Park?', 'No. It is a separate downtown public space with its own event arrangements.'],
      ['Is there an admission charge?', 'This guide has not verified admission for the space or its events. Check the dated programme.'],
      ['Are food trucks always there?', 'No. Food truck activity is seasonal and programme-dependent. Verify the current schedule.'],
      ['What are the opening hours?', 'Not verified by this guide. Check current information for the space and any event on your date.'],
      ['Can I visit it with the rink in one trip?', 'Yes in principle, but the rink, the square and any event have separate dates and access rules.'],
      ['Is it accessible?', 'Accessibility has not been audited by this guide. Ask the organiser about your route and any temporary setups.']
    ],
    related: [
      { href: '/nearby/woodward-esplanade/', label: 'Woodward Esplanade' },
      { href: '/nearby/guardian-building/', label: 'Guardian Building' },
      { href: '/cadillac-square-food-trucks/', label: 'Cadillac Square food trucks' },
      { href: '/directory/', label: 'Park directory hub' }
    ],
    mapsQuery: 'Cadillac Square Detroit',
    schema: 'TouristAttraction',
    checked: CHECKED
  },
  {
    slug: 'guardian-building',
    category: 'nearby',
    title: 'Guardian Building Detroit | Near Campus Martius Park',
    description: 'A guide to the Guardian Building as a separate downtown Detroit landmark near Campus Martius Park, including visitor entry and photography.',
    h1: 'Guardian Building, Detroit',
    kicker: 'Downtown Detroit · nearby attraction',
    intro: 'The Guardian Building is one of downtown Detroit’s noted landmark buildings. It is a separate working building, not a park facility or a guaranteed public interior.',
    sections: [
      {
        heading: 'Why it draws attention',
        body: 'The building is widely noted for its decorative design and ornate interior detailing. Visitors interested in architecture often include it on a downtown walk. Appreciating the exterior is different from entering the building: lobby access, visiting hours and photography rules belong to the building’s own management.'
      },
      {
        heading: 'What to see',
        body: 'Look for the building’s distinctive exterior and, where access is permitted, its decorated lobby. This guide does not describe specific artworks, floors or a viewing area, because it has not verified what is open to visitors on any given day.'
      },
      {
        heading: 'How it relates to Campus Martius Park',
        body: 'It is a separate downtown destination in the surrounding area, not a park amenity. The park directory explicitly keeps neighbouring landmarks distinct. A park event or the rink’s opening hours say nothing about building entry.'
      },
      {
        heading: 'Planning a short stop',
        body: 'Treat it as a brief exterior stop unless the building confirms public access. Check its own visitor information for entry rules and hours, and confirm the walking route from 800 Woodward Ave. This guide does not publish an address, opening time or admission price for the building.'
      },
      {
        heading: 'Route and photo notes',
        body: 'Street-level architecture photography depends on light, traffic and current sidewalk conditions. Daylight makes an unfamiliar route easier to assess. Do not assume that interior photography is permitted; ask building management.'
      }
    ],
    facts: UNVERIFIED_FACTS,
    faqs: [
      ['Can I go inside the Guardian Building?', 'Interior access is set by the building. This guide has not verified visitor hours or entry rules.'],
      ['Is there an admission charge?', 'Not verified by this guide. Check the building’s own visitor information.'],
      ['Is it part of Campus Martius Park?', 'No. It is a separate downtown building.'],
      ['What are the opening hours?', 'Not verified here. Check with the building before planning an interior visit.'],
      ['Can I take photographs inside?', 'Photography rules belong to the building. Ask management rather than assuming.'],
      ['How do I get there?', 'Use the map button for current directions from 800 Woodward Ave and confirm your route.']
    ],
    related: [
      { href: '/nearby/spirit-of-detroit/', label: 'Spirit of Detroit' },
      { href: '/nearby/cadillac-square/', label: 'Cadillac Square' },
      { href: '/photography-spots/', label: 'Photography spots' },
      { href: '/directory/', label: 'Park directory hub' }
    ],
    mapsQuery: 'Guardian Building Detroit',
    schema: 'TouristAttraction',
    checked: CHECKED
  },
  {
    slug: 'hart-plaza',
    category: 'nearby',
    title: 'Hart Plaza Detroit | Riverfront Guide Near Campus Martius',
    description: 'Hart Plaza is a separate Detroit riverfront space near downtown. Check event dates, access and the walking route before adding it to your visit.',
    h1: 'Hart Plaza, Detroit',
    kicker: 'Detroit riverfront · nearby attraction',
    intro: 'Hart Plaza is a riverfront public space associated with Detroit’s festivals and waterfront events. It is a separate destination from Campus Martius Park.',
    sections: [
      {
        heading: 'Why visitors go',
        body: 'The plaza is used as a gathering and event space on the riverfront, with open views and connections to the waterfront. Its programme is event-led, so a festival day and a quiet day offer very different experiences. Check a dated event listing before travelling for a specific activity.'
      },
      {
        heading: 'What to see',
        body: 'Expect an open waterfront plaza and river views rather than a ticketed indoor attraction. Public art, temporary staging and event infrastructure can change what is accessible. This guide does not publish a list of installations or a current event programme.'
      },
      {
        heading: 'How it relates to Campus Martius Park',
        body: 'It is a separate riverfront destination, not a park amenity. The park directory keeps Hart Plaza and the RiverWalk distinct from the square. Do not assume a short walking time or a direct transit connection from the park.'
      },
      {
        heading: 'Planning a short stop',
        body: 'Confirm the event calendar, current access and the walking route from 800 Woodward Ave. Weather and wind off the river can affect an outdoor stop. Combine it with the RiverWalk only after checking each destination’s own access arrangements.'
      },
      {
        heading: 'Route and photo notes',
        body: 'Waterfront light can make this a useful photography stop, but event fencing may restrict viewpoints. Check the route in daylight if you are unfamiliar with the area, and confirm your return journey before an evening event.'
      }
    ],
    facts: UNVERIFIED_FACTS,
    faqs: [
      ['Is Hart Plaza part of Campus Martius Park?', 'No. It is a separate riverfront public space.'],
      ['Are there events every day?', 'No fixed daily programme is published by this guide. Check the dated event calendar.'],
      ['Is there an admission charge?', 'Not verified here. Individual events may have their own terms.'],
      ['Can I walk there from the park?', 'Many visitors combine downtown and riverfront stops, but this guide does not promise a walking time. Confirm your route.'],
      ['Is it connected to the RiverWalk?', 'The two are separate destinations that can be combined. Check current access for each.'],
      ['Is it accessible?', 'Accessibility has not been audited by this guide. Ask the event organiser or destination.']
    ],
    related: [
      { href: '/nearby/detroit-riverwalk/', label: 'Detroit International RiverWalk' },
      { href: '/nearby/spirit-of-detroit/', label: 'Spirit of Detroit' },
      { href: '/half-day-downtown-detroit/', label: 'Half-day downtown route' },
      { href: '/directory/', label: 'Park directory hub' }
    ],
    mapsQuery: 'Hart Plaza Detroit',
    schema: 'TouristAttraction',
    checked: CHECKED
  },
  {
    slug: 'detroit-riverwalk',
    category: 'nearby',
    title: 'Detroit International RiverWalk | Visitor Guide',
    description: 'The Detroit International RiverWalk is a separate waterfront route. Plan a section from downtown and check current access and conditions.',
    h1: 'Detroit International RiverWalk',
    kicker: 'Detroit waterfront · nearby attraction',
    intro: 'The RiverWalk is a waterfront route rather than a single gated attraction. It is a separate destination from Campus Martius Park with its own access arrangements.',
    sections: [
      {
        heading: 'Why visitors go',
        body: 'The RiverWalk offers a linear way to experience the Detroit waterfront, with river views and connections to other riverfront spaces. Because it is a route, the experience depends on which section you choose, how far you walk and current conditions along that section.'
      },
      {
        heading: 'What to see',
        body: 'Expect waterfront views, public spaces and changing city scenery rather than one fixed exhibit. Temporary closures, construction and events can affect a section. This guide does not publish a current segment-by-segment access map.'
      },
      {
        heading: 'How it relates to Campus Martius Park',
        body: 'It is a separate riverfront destination, not part of the park. The park directory treats the RiverWalk and Hart Plaza as distinct from the square. Park hours and rink hours say nothing about waterfront access.'
      },
      {
        heading: 'Planning a section, not a whole route',
        body: 'Choose a start and end point, confirm current access for that section, and check the weather and daylight. Plan the return journey deliberately. This guide does not publish distances, walking times or a recommendation for a full-route walk.'
      },
      {
        heading: 'Route and photo notes',
        body: 'River light changes quickly, and an outbound walk can look very different on the return. If you are unfamiliar with the area, check the route in daylight and confirm which sections are open before setting out.'
      }
    ],
    facts: UNVERIFIED_FACTS,
    faqs: [
      ['Is the RiverWalk part of Campus Martius Park?', 'No. It is a separate waterfront route.'],
      ['Is it free to walk?', 'Access terms are not verified by this guide. Check current information for the section you plan.'],
      ['What are the opening hours?', 'Not verified here. Check current access, especially outside daylight hours.'],
      ['How long is the walk?', 'This guide does not publish distances or walking times. Choose a section and plan your own route.'],
      ['Can I combine it with Hart Plaza?', 'Yes in principle, but they are separate destinations. Confirm access for each.'],
      ['Are all sections open?', 'Temporary closures and construction are possible. Check current conditions before you go.']
    ],
    related: [
      { href: '/nearby/hart-plaza/', label: 'Hart Plaza' },
      { href: '/nearby/spirit-of-detroit/', label: 'Spirit of Detroit' },
      { href: '/half-day-downtown-detroit/', label: 'Half-day downtown route' },
      { href: '/directory/', label: 'Park directory hub' }
    ],
    mapsQuery: 'Detroit International RiverWalk',
    schema: 'TouristAttraction',
    checked: CHECKED
  },
  {
    slug: 'grand-circus-park',
    category: 'nearby',
    title: 'Grand Circus Park Detroit | Guide Near Campus Martius Park',
    description: 'Grand Circus Park is a separate historic downtown Detroit park. Plan a short stop from Campus Martius and check routes and event conditions.',
    h1: 'Grand Circus Park, Detroit',
    kicker: 'Downtown Detroit · nearby attraction',
    intro: 'Grand Circus Park is a separate downtown park in Detroit’s theatre and entertainment area. It is not part of Campus Martius Park.',
    sections: [
      {
        heading: 'Why visitors stop here',
        body: 'It is a green public space in the downtown core, associated with the surrounding historic streets and venues. Visitors often include it on a walking route that connects several downtown landmarks. Its character changes with events, weather and the time of day.'
      },
      {
        heading: 'What to see',
        body: 'Expect a landscaped urban park rather than a ticketed attraction. This guide does not describe specific monuments, fountains or a current event programme, because it has not verified them for your visit date.'
      },
      {
        heading: 'How it relates to Campus Martius Park',
        body: 'Both are downtown public spaces, but they are separate destinations with separate arrangements. The park directory keeps neighbouring places distinct. An event at Campus Martius does not indicate what is happening at Grand Circus Park.'
      },
      {
        heading: 'Planning a short stop',
        body: 'Confirm your walking route from 800 Woodward Ave and check current notices for the park. Combine it with a theatre or event visit only after checking that venue’s own schedule. This guide does not publish a recommended duration or a walking time.'
      },
      {
        heading: 'Route and photo notes',
        body: 'Tree cover and surrounding buildings change the light through the day. Daylight can make an unfamiliar route easier to assess. Confirm the return journey and check the weather before an outdoor stop.'
      }
    ],
    facts: UNVERIFIED_FACTS,
    faqs: [
      ['Is Grand Circus Park part of Campus Martius Park?', 'No. It is a separate downtown park.'],
      ['Is there an admission charge?', 'Not verified by this guide. Check current information for the park or any event.'],
      ['What are the opening hours?', 'Not verified here. Check current park information and on-site notices.'],
      ['Can I walk between the two parks?', 'Many downtown walks connect them, but this guide does not promise a walking time. Confirm your route.'],
      ['Are events held there?', 'Programming is not verified by this guide. Check a dated event listing.'],
      ['Is it accessible?', 'Accessibility has not been audited by this guide. Ask the park’s operator.']
    ],
    related: [
      { href: '/nearby/capitol-park/', label: 'Capitol Park' },
      { href: '/nearby/woodward-esplanade/', label: 'Woodward Esplanade' },
      { href: '/one-hour-itinerary/', label: 'One-hour itinerary' },
      { href: '/directory/', label: 'Park directory hub' }
    ],
    mapsQuery: 'Grand Circus Park Detroit',
    schema: 'TouristAttraction',
    checked: CHECKED
  },
  {
    slug: 'spirit-of-detroit',
    category: 'nearby',
    title: 'Spirit of Detroit | Downtown Landmark Near Campus Martius',
    description: 'The Spirit of Detroit is a well-known downtown sculpture and civic landmark. Plan a brief photo stop and check current access around the site before you go.',
    h1: 'The Spirit of Detroit',
    kicker: 'Downtown Detroit · nearby attraction',
    intro: 'The Spirit of Detroit is a recognised civic landmark in downtown Detroit. It is a separate destination from Campus Martius Park and a common short stop on a downtown walk.',
    sections: [
      {
        heading: 'Why visitors stop here',
        body: 'The sculpture is a familiar city symbol and a compact photo stop rather than a ticketed attraction. Because it is a single landmark, most visits are brief and easily combined with a route through the surrounding civic buildings.'
      },
      {
        heading: 'What to see',
        body: 'Expect an outdoor civic sculpture viewed from the surrounding public space. This guide does not publish an artist statement, dimensions, inscriptions or a history of the work, because it has not verified those details here.'
      },
      {
        heading: 'How it relates to Campus Martius Park',
        body: 'It is a separate downtown landmark, not a park amenity. Nearby civic buildings, Hart Plaza and the RiverWalk are also separate destinations. Confirm each one’s access if you plan to combine them.'
      },
      {
        heading: 'Planning a short stop',
        body: 'Check the current pedestrian access around the site, since street works and events can change viewpoints. Choose daylight if you are unfamiliar with the area. This guide does not publish an address, opening hours or admission for the site.'
      },
      {
        heading: 'Route and photo notes',
        body: 'A fixed outdoor subject is sensitive to light direction and surrounding traffic. Check what is currently in front of the landmark before promising yourself a particular shot, and keep the stop brief if you are on a timed itinerary.'
      }
    ],
    facts: UNVERIFIED_FACTS,
    faqs: [
      ['Is there an admission charge?', 'Not verified by this guide. It is an outdoor civic landmark; check current access information.'],
      ['What are the opening hours?', 'Not verified here. Check current pedestrian access around the site.'],
      ['Is it inside Campus Martius Park?', 'No. It is a separate downtown landmark.'],
      ['How long should I allow?', 'This guide does not publish a recommended stop length. It is commonly a brief photo stop.'],
      ['Can I combine it with Hart Plaza?', 'Yes in principle, but they are separate destinations. Confirm the route and each one’s access.'],
      ['Where exactly is it?', 'Use the map button for the current listing rather than relying on an unverified address here.']
    ],
    related: [
      { href: '/nearby/guardian-building/', label: 'Guardian Building' },
      { href: '/nearby/hart-plaza/', label: 'Hart Plaza' },
      { href: '/photography-spots/', label: 'Photography spots' },
      { href: '/directory/', label: 'Park directory hub' }
    ],
    mapsQuery: 'Spirit of Detroit sculpture',
    schema: 'TouristAttraction',
    checked: CHECKED
  },
  {
    slug: 'capitol-park',
    category: 'nearby',
    title: 'Capitol Park Detroit | Guide Near Campus Martius Park',
    description: 'Capitol Park is a separate downtown Detroit public space with a historic setting. Check access, nearby businesses and the walking route.',
    h1: 'Capitol Park, Detroit',
    kicker: 'Downtown Detroit · nearby attraction',
    intro: 'Capitol Park is a compact public space in downtown Detroit associated with the city’s earlier civic history. It is a separate destination from Campus Martius Park.',
    sections: [
      {
        heading: 'Why visitors stop here',
        body: 'The park combines a small green space with a historic downtown setting and surrounding businesses. It works well as a short pause on a wider walking route rather than as a standalone half-day destination.'
      },
      {
        heading: 'What to see',
        body: 'Expect an urban public space and the surrounding streetscape. This guide does not publish specific monuments, historical claims or a current programme for the park, because it has not verified them for your visit date.'
      },
      {
        heading: 'How it relates to Campus Martius Park',
        body: 'Both are downtown public spaces, but they are separate places with separate arrangements. The park directory keeps neighbouring destinations distinct. A programme at Campus Martius does not imply anything about Capitol Park.'
      },
      {
        heading: 'Planning a short stop',
        body: 'Confirm the walking route from 800 Woodward Ave, check current notices for the park, and verify the hours of any café or business you plan to use nearby. This guide does not publish a recommended duration or an address for the park.'
      },
      {
        heading: 'Route and photo notes',
        body: 'A small urban space photographs differently at midday and in the late afternoon, and surrounding buildings affect the light. Daylight makes an unfamiliar route easier to assess. Confirm the return journey before an evening stop.'
      }
    ],
    facts: UNVERIFIED_FACTS,
    faqs: [
      ['Is Capitol Park part of Campus Martius Park?', 'No. It is a separate downtown public space.'],
      ['Is there an admission charge?', 'Not verified by this guide. Check current information for the park or any event.'],
      ['What are the opening hours?', 'Not verified here. Check current park information and on-site notices.'],
      ['Are there places to eat nearby?', 'Businesses around downtown set their own hours. Check each one directly.'],
      ['Can I walk there from Campus Martius?', 'Many downtown walks connect the two, but this guide does not promise a walking time. Confirm your route.'],
      ['Is it accessible?', 'Accessibility has not been audited by this guide. Ask the park’s operator.']
    ],
    related: [
      { href: '/nearby/grand-circus-park/', label: 'Grand Circus Park' },
      { href: '/nearby/guardian-building/', label: 'Guardian Building' },
      { href: '/one-hour-itinerary/', label: 'One-hour itinerary' },
      { href: '/directory/', label: 'Park directory hub' }
    ],
    mapsQuery: 'Capitol Park Detroit',
    schema: 'TouristAttraction',
    checked: CHECKED
  },
  {
    slug: 'woodward-esplanade',
    category: 'nearby',
    title: 'Woodward Esplanade Detroit | Guide Near Campus Martius Park',
    description: 'Woodward Esplanade is a separate linear public space near Campus Martius, used for seasonal programming. Check the dated activity first.',
    h1: 'Woodward Esplanade, Detroit',
    kicker: 'Downtown Detroit · nearby attraction',
    intro: 'Woodward Esplanade is a linear public space along Woodward Avenue in the downtown parks network. It is a separate destination from Campus Martius Park.',
    sections: [
      {
        heading: 'Why visitors stop here',
        body: 'The esplanade works as a connecting space rather than a single enclosed attraction: people move through it on the way between downtown destinations. Seasonal installations and food truck programming can change what is there on a given date.'
      },
      {
        heading: 'What to see',
        body: 'Expect an open linear space used for temporary and seasonal activity. Check a dated programme rather than assuming a market, installation or vendor is present. This guide does not publish a current roster or operating months.'
      },
      {
        heading: 'How it relates to Campus Martius Park',
        body: 'It is a neighbouring public space with its own programme, not a park amenity. Along with Cadillac Square, it is named as a seasonal activity area in downtown parks programming. Each space has its own arrangements.'
      },
      {
        heading: 'Planning a short stop',
        body: 'Treat it as part of a walking route. Confirm the date’s programme, current pedestrian access and your onward route. Combine it with Cadillac Square or the park only after checking each one separately.'
      },
      {
        heading: 'Route and photo notes',
        body: 'A linear space is sensitive to event setups and street works, which can change both the route and the view. Daylight makes an unfamiliar approach easier to assess; check the weather before an outdoor stop.'
      }
    ],
    facts: UNVERIFIED_FACTS,
    faqs: [
      ['Is Woodward Esplanade part of Campus Martius Park?', 'No. It is a separate linear public space in the downtown parks network.'],
      ['Are food trucks always there?', 'No. Activity is seasonal and programme-dependent. Check a dated announcement.'],
      ['Is there an admission charge?', 'Not verified by this guide. Individual events may have separate terms.'],
      ['What are the opening hours?', 'Not verified here. Check current access and any dated programme.'],
      ['Can I combine it with Cadillac Square?', 'Yes in principle, but they are separate spaces. Confirm the route and current activity.'],
      ['Is it accessible?', 'Accessibility has not been audited by this guide. Ask the organiser about current setups.']
    ],
    related: [
      { href: '/nearby/cadillac-square/', label: 'Cadillac Square' },
      { href: '/nearby/grand-circus-park/', label: 'Grand Circus Park' },
      { href: '/cadillac-square-food-trucks/', label: 'Seasonal food trucks' },
      { href: '/directory/', label: 'Park directory hub' }
    ],
    mapsQuery: 'Woodward Esplanade Detroit',
    schema: 'TouristAttraction',
    checked: CHECKED
  }
];
