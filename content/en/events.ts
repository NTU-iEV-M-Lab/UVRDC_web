import type {EventTranslation} from '../localization';
import {additionalEnglishEvents} from './additional-events';
import {currentEnglishEvents} from './current-events';

export const englishEvents:Record<string,EventTranslation>={
 ...currentEnglishEvents,
 ...additionalEnglishEvents,
  'university-of-guam-exchange-2026':{
  "title": "University of Guam Exchange Visit",
  "summary": "At UOG’s invitation, Director Kang Li visited Guam on October 22–23, 2026, and met representatives of the Guam Economic Development Authority. The exchange addressed research in unmanned and autonomous systems, professional education, and regional industry–academia cooperation.",
  "venue": "University of Guam and exchange venues in Guam",
  "organizers": "Invited by the University of Guam; visit by Kang Li, Director of the Unmanned Vehicles Research and Development Center, NTU",
  "format": "Academic exchange visit",
  "region": "Taiwan–United States · Guam",
  "sections": [
    {
      "title": "Visit Background and Interuniversity Exchange",
      "paragraphs": [
        "At the invitation of the University of Guam (UOG), Kang Li, Director of the Unmanned Vehicles Research and Development Center, National Taiwan University (NTU), visited Guam on October 22–23, 2026. UOG issued its formal invitation on October 16, following preliminary contacts in Taipei, proposing collaboration that connects NTU’s unmanned vehicle expertise with Guam’s regional research resources.",
        "The visit addressed academic research, technology development, and professional education. Engagement with representatives of UOG and the Guam Economic Development Authority provided a basis for interuniversity and regional industry connections. This account draws on the invitation, visit photographs, and official institutional information to explain the context and prospective areas for further work."
      ]
    },
    {
      "title": "Research Directions in Unmanned and Autonomous Systems",
      "paragraphs": [
        "The invitation identified unmanned aviation, maritime vehicles, and autonomous systems as potential research areas, including assessment of Guam’s geographic setting for research, testing, and development. Environmental perception, localization and navigation, mission planning, control, and hardware–software integration provide possible interdisciplinary themes.",
        "From a systems engineering perspective, subsequent work could define sensing requirements, positioning reliability, communications conditions, and validation methods for aerial or maritime missions. Comparing simulation, ground integration, and environmental test requirements would help establish research questions and evaluation methods for joint proposals and experimental design."
      ]
    },
    {
      "title": "Faculty and Student Exchange and Professional Education",
      "paragraphs": [
        "Prospective educational activities include faculty and student exchange, collaborative research, specialized training, and skills development in emerging technologies. UOG’s invitation referenced its School of Engineering, NASA Guam Space Grant Program, UOG Drone Corps, and Sea Grant as existing resources connecting engineering education, research participation, and regional workforce needs.",
        "UOG’s official description of Drone Corps combines UAV knowledge courses, practical training, and mission participation, with applications including remote sensing, mapping, imaging, and environmental work. This established approach offers context for comparing operational training, research practice, and internships, and for identifying complementary course topics, expertise, and exchange opportunities."
      ]
    },
    {
      "title": "Marine and Environmental Research Context",
      "paragraphs": [
        "UOG Sea Grant’s published research priorities include coastal ecosystems, sustainable fisheries and aquaculture, community resilience, and environmental education and workforce development. Its regional research and outreach provide a marine science and environmental monitoring context for the maritime and autonomous vehicle topics identified in the invitation.",
        "Future vehicle research could be developed around specific scientific questions, including imagery and sensor acquisition, mission coverage, data quality, and long-term observation requirements. Collaboration between engineering and marine or environmental specialists would allow vehicle performance and research data needs to be considered together when defining projects."
      ]
    },
    {
      "title": "GEDA Exchange and Regional Industry Connections",
      "paragraphs": [
        "The delegation also met with representatives of the Guam Economic Development Authority (GEDA). Its official information describes responsibilities in economic development, investment promotion, and business support, including economic diversification. Exchange with a regional institution of this kind provides context on industry conditions and collaboration requirements beyond academic research.",
        "The invitation proposed examining links among research, development, manufacturing, and assembly through academia, industry, and government. Subsequent assessment could consider technology readiness, supply-chain coordination, professional skills, and local applications to define an appropriate scope for research translation and industry–academia collaboration."
      ]
    },
    {
      "title": "Further Collaboration Development",
      "paragraphs": [
        "The visit extended existing contacts and established a basis for further research, educational exchange, and regional cooperation in the western Pacific. Areas for continued discussion include shared research topics, faculty and student participation, specialized training, joint proposals, and access to external research resources.",
        "Subsequent work should identify participating units, responsibilities, data and equipment requirements, milestones, and evaluation methods in accordance with research needs and complementary expertise. Research, training, and testing arrangements will be developed within the scope and conditions confirmed by both parties."
      ]
    }
  ],
  "agenda": [],
  "topics": [
    "Research in aerial, maritime, and autonomous vehicles",
    "Faculty and student exchange, collaborative research, and talent training",
    "Potential industry and manufacturing collaboration",
    "Long-term cooperation in the western Pacific and Indo-Pacific"
  ],
  "centerRole": "The Center Director visited at the invitation of the University of Guam, sharing expertise in unmanned vehicles and exploring research, talent-development, and industry collaboration.",
  "resourceLabels": [
    "University of Guam | Official Website",
    "University of Guam | UOG Drone Corps",
    "UOG Sea Grant | Research Priorities",
    "Guam Economic Development Authority | Official Website"
  ]
},
  'taiwan-defense-tech-hackathon-2026':{
    title:'Taiwan Defense Tech Hackathon 2026',
    summary:'A three-day program of collaborative development, mentor exchange, and Demo Day connecting engineering communities in Taiwan and Europe to explore applications of unmanned systems and societal resilience.',
    venue:'Tsung Cho Chang Hall, Department of Mechanical Engineering, NTU',
    organizers:'Co-organized by the European Defense Tech Hub, the Unmanned Vehicles Research and Development Center, NTU, and the Institute for National Defense and Security Research',
    format:'Collaborative development',
    region:'Taiwan–Europe',
    sections:[
      {title:'Engineering Collaboration for Security and Resilience',paragraphs:['The Taiwan Defense Tech Hackathon 2026 was held from October 2 to 4, 2026, at Tsung Cho Chang Hall, National Taiwan University. It was co-organized by the European Defense Tech Hub (EDTH), the Unmanned Vehicles Research and Development Center, NTU, and the Institute for National Defense and Security Research. The program combined topic presentations, workshops, team development, mentor discussions, and project presentations, giving participating teams a setting to turn security needs into demonstrable technical concepts.']},
      {title:'Interdisciplinary Teams Explore a Range of Technical Challenges',paragraphs:['The event platform listed 15 proposing teams, with topics spanning offline collaboration, navigation in GNSS-denied environments, multi-vehicle task allocation, drone detection, image fusion, maritime security, acoustic sensing, edge AI, and commercial drone risk assessment. Teams could respond to challenge topics or develop their own directions, and exchange ideas with mentors from different professional backgrounds.']},
      {title:'A Three-Day Program from Kickoff to Project Presentations',paragraphs:['The first day featured an opening, keynote presentations, a competition briefing, and workshops, followed by the start of team development. The second day focused on hands-on work and mentor discussions. On the third day, teams tested their presentations, presented their work, received judging feedback, and joined the closing session. A workshop on changing forms of warfare and building the right things invited participants to consider prototype design in light of real-world scenarios.']},
      {title:'Announcing Team Proposals and Awards',paragraphs:['Among the results published on the platform, MARLIN placed first with a proposal focused on undersea cable security around Taiwan. UAV/USV Threat-Reporter placed second, proposing a mobile application for reporting suspicious vehicles such as drones and unmanned vessels. DeVoSim placed third, focusing on testing, automation, and simulation across software, hardware, and hybrid environments. MEERKAT SENTRY received an Honorable Mention for a concept combining rooftop monitoring with drone detection. These awards reflect the proposals reported by the platform; each concept may be developed further through subsequent testing and validation.']},
      {title:'Center Support for the Venue and Event Operations',paragraphs:['The Unmanned Vehicles Research and Development Center, NTU, co-organized the event and supported venue arrangements, registration, and on-site administration, enabling team collaboration and the exchange of project work. Together with EDTH, the Institute for National Defense and Security Research, and other partners, the Center helped facilitate interdisciplinary dialogue connecting engineering capabilities with security needs and opening a starting point for further exchange and engagement among talent.']}
    ],
    agenda:[
      {title:'Doors Open, Registration, and Networking',description:'Participants checked in and networked.'},
      {title:'Organizer Welcome and Keynote Presentations',description:'Opening remarks and keynote presentations.'},
      {title:'Competition and Venue Briefing',description:'An overview of the event rules and venue arrangements.'},
      {title:'Networking Break',description:'A tea break and informal networking.'},
      {title:'Workshop: The Changing Face of War – Build the Right Things',description:'A workshop on changing forms of warfare and developing technology that meets real needs.'},
      {title:'Mentor and Challenge Topic Introductions',description:'Introduction of mentors and the event challenge topics.'},
      {title:'Development Kickoff and Move to Workrooms',description:'Teams began development and moved to their workspaces.'},
      {title:'Team Development',description:'Teams worked on developing their proposals.'},
      {title:'Doors Open',description:'Participants entered the venue.'},
      {title:'Team Development',description:'Teams continued building and preparing their presentations.'},
      {title:'Doors Open',description:'Participants entered the venue.'},
      {title:'Final Development',description:'Teams completed their proposals and presentation preparations.'},
      {title:'Presentation Submission and Testing',description:'Teams submitted presentations and tested their demonstrations.'},
      {title:'Lunch and End of Development',description:'Lunch break and conclusion of the development period.'},
      {title:'Team Project Presentations',description:'Teams presented their proposals and received feedback from the judges.'},
      {title:'Results Announcement and Closing Session',description:'Platform results were announced, followed by the closing session.'},
      {title:'Networking',description:'Participants networked and exchanged views.'}
    ],
    topics:['Offline collaboration, communications resilience, and GNSS-denied navigation','Unmanned vehicle detection, multi-vehicle collaboration, and sensing technologies','Maritime security, undersea cables, and societal resilience','Edge AI, simulation testing, and technology validation'],
    centerRole:'Co-organized with the European Defense Tech Hub and the Institute for National Defense and Security Research; supported the venue, registration, and on-site administration, and facilitated team development and interdisciplinary exchange.',
    resourceLabels:['Official event website']
  },
  'taiwan-us-uav-aam-roundtable-2026':{
    title:'Taiwan–U.S. UAV and Advanced Air Mobility Roundtable',
    summary:'An exchange with SelectFlorida and a Florida delegation on UAV/AAM ecosystems, testing and deployment, infrastructure, and industry–academia collaboration.',
    venue:'Department of Mechanical Engineering, NTU, and Ming-Da Hall',
    organizers:'Hosted by the Unmanned Vehicles Research and Development Center, NTU; co-hosted by SelectFlorida; supported by the NTU Research Center for Advanced Green Materials and High-Value Applications',
    format:'Roundtable',
    region:'Taiwan–United States · Florida',
    sections:[
      {title:'Exchange on Drones and Advanced Air Mobility in Florida and Taiwan',paragraphs:['The Drone & Advanced Air Mobility (AAM) Roundtable was held at National Taiwan University on September 3, 2026. It was hosted by the Unmanned Vehicles Research and Development Center, NTU, co-hosted by SelectFlorida, and supported by the NTU Research Center for Advanced Green Materials and High-Value Applications. The event brought together representatives from government, academia, transportation, and industry in Florida and Taiwan to share an overview of their respective unmanned aerial vehicle (UAV) and advanced air mobility ecosystems, capabilities, and areas of interest.']},
      {title:'Connecting Ecosystem Development with Research and Industry',paragraphs:['The three morning sessions focused, in order, on the growth of UAV/AAM ecosystems; testing and infrastructure; and defense, advanced technology, and Florida–Taiwan collaboration. Participants exchanged views on research collaboration, commercialization, investment, and industry engagement. They also discussed testing environments, regulatory considerations, demonstration programs, and infrastructure such as airports and vertiports, as well as the conditions needed to move technology from research toward practical use.']},
      {title:'Exploring Complementary Capabilities and Future Exchange',paragraphs:['The agenda also covered defense and national security applications, advanced technologies, supply chain resilience, and dual-use innovation, while considering potential connections between Florida’s aviation, research, and economic development resources and partners in Taiwan. An afternoon session discussed collaboration opportunities and next steps, with the aim of identifying priority areas, possible introductions or project directions, and the needs of each party, and clarifying follow-up arrangements.']},
      {title:'The Center Creates a Platform for Cross-Border Dialogue',paragraphs:['The Unmanned Vehicles Research and Development Center, NTU, hosted the roundtable and organized interdisciplinary exchanges and sessions, helping organizations in Taiwan and Florida understand one another’s needs and capabilities. SelectFlorida co-hosted and connected the event with the Florida delegation, while the NTU Research Center for Advanced Green Materials and High-Value Applications supported the event. Through the day’s program and informal exchanges over lunch and during transit, participants moved from ecosystem overviews to discussion of testing, deployment, and potential paths to collaboration.']}
    ],
    agenda:[
      {title:'Registration and Delegation Arrival',description:'Arrival and reception of the delegation.'},
      {title:'Welcome and Introductions',description:'NTU welcome, introductions of Taiwan and U.S. participants, and an overview of the roundtable’s purpose and objectives.'},
      {title:'Session 1: UAV/AAM Ecosystem Growth and Development',description:'An exchange on ecosystems, priorities, and capabilities in Taiwan and Florida, including opportunities in research, commercialization, investment, technology, and industry collaboration.'},
      {title:'Session 2: Testing, Infrastructure, and Deployment',description:'Discussion of testing environments, infrastructure, regulatory considerations, demonstration programs, and pathways for bringing research outcomes to market.'},
      {title:'Session 3: Defense, Advanced Technology, and Florida–Taiwan Collaboration',description:'An exchange on defense and security applications, advanced technologies, supply chain resilience, dual-use innovation, and potential institutional collaboration.'},
      {title:'Travel to Ming-Da Hall, Lunch, and Networking',description:'Travel to and from Ming-Da Hall, with lunch and informal networking.'},
      {title:'Collaboration Opportunities and Next Steps',description:'Discussion of priority areas, follow-up introductions, and possible projects, and alignment on follow-up contacts.'},
      {title:'Closing and Networking',description:'Closing remarks from NTU and SelectFlorida, followed by open networking.'}
    ],
    topics:['Taiwan and Florida UAV/AAM ecosystems and industry capabilities','Testing environments, transportation infrastructure, and deployment conditions','Research collaboration, commercialization, and industry connections','Defense applications, advanced technologies, and supply chain resilience'],
    centerRole:'Host; organized the roundtable program and interdisciplinary Taiwan–U.S. exchange. SelectFlorida co-hosted, and the NTU Research Center for Advanced Green Materials and High-Value Applications supported the event.',
    resourceLabels:[]
  },
  'taiwan-us-ai-semiconductor-roundtable-2026':{
    title:'Taiwan–U.S. AI and Semiconductor Technology Roundtable',
    summary:'An exchange on Taiwan–U.S. high-tech research collaboration and security resilience, from engineering talent and research commercialization to technology supply chains.',
    venue:'Room 202, Tsung Cho Chang Hall, Department of Mechanical Engineering, NTU',
    organizers:'Hosted by the Unmanned Vehicles Research and Development Center, NTU; co-hosted by the U.S. Institute for Security and Technology (IST); supported by the NTU Research Center for Advanced Green Materials and High-Value Applications and other units',
    format:'Roundtable',
    region:'Taiwan–United States',
    sections:[
      {title:'Taiwan–U.S. Technology Collaboration and Supply Chain Resilience',paragraphs:['The Taiwan–U.S. Roundtable on AI and Semiconductor Technology R&D, Supply Chain Cooperation, and Related Security Issues was held on July 30, 2026, at Tsung Cho Chang Hall, Department of Mechanical Engineering, National Taiwan University. It was hosted by the Unmanned Vehicles Research and Development Center, NTU, and co-hosted by the U.S. Institute for Security and Technology (IST), bringing together participants from research, industry, and public affairs. Centered on the security and resilience of shared Taiwan–U.S. technology foundations, the event addressed artificial intelligence, semiconductor research and development, supply chain collaboration, and security risk management.']},
      {title:'From Research Collaboration to Talent and Industry Applications',paragraphs:['The morning program featured two thematic discussions. The first examined Taiwan–U.S. developments in AI and semiconductor technology, the state of supply chain collaboration, and security risk management measures. The second focused on potential security risks in future high-tech collaboration and ways to prevent them. Topics included educating and retaining engineering talent in semiconductors and AI, advancing research toward production through industry–academia collaboration, and shifts in global competition for technical talent.']},
      {title:'Building Shared Understanding Through Exchange',paragraphs:['The meeting also treated academic and research exchange between Taiwan and the United States as an important starting point, considering how research institutions, universities, and industry can jointly strengthen the technology base while attending to technology transfer, trusted supply chains, and security governance as collaboration deepens. Participants shared perspectives through presentations and discussion, establishing common ground for future interdisciplinary exchange. A networking lunch continued the conversation at midday.']},
      {title:'The Center Advances Interdisciplinary Dialogue and International Connections',paragraphs:['The Unmanned Vehicles Research and Development Center, NTU, hosted and coordinated the event, connecting relevant units on and off campus with IST in the United States to create a platform for exchange on technology research, industry collaboration, and security. Through international dialogue, the Center seeks to deepen understanding across fields of the conditions for collaboration and related risks, and to build a foundation for future research and talent exchange.']}
    ],
    agenda:[
      {title:'Registration',description:'Participants checked in.'},
      {title:'Delegation Introductions, Opening Remarks, and Group Photo',description:'Introductions of Taiwan and U.S. delegations, opening remarks, and a group photo.'},
      {title:'Session 1: Taiwan–U.S. AI and Semiconductor Technology, Supply Chain Cooperation, and Security Risk Management',description:'An exchange on technology developments, the state of supply chain cooperation, and security risk management measures.'},
      {title:'Break',description:'Tea break and networking.'},
      {title:'Session 2: Potential Security Risks and Preventive Measures in Future Taiwan–U.S. High-Tech Cooperation',description:'Discussion of potential risks in high-tech collaboration and approaches to prevention.'},
      {title:'Networking Lunch',description:'A lunch gathering continued the participants’ conversation.'}
    ],
    topics:['Taiwan–U.S. AI and semiconductor research and supply chain collaboration','Security and resilience of shared technology foundations','Engineering talent development, retention, and international competition','Industry–academia collaboration, research applications, and academic exchange'],
    centerRole:'Host; coordinated the event and connected Taiwan–U.S. exchanges across relevant fields.',
    resourceLabels:[]
  },
  'taiwan-us-uas-supply-chain-workshop-2025':{
    title:'U.S.–Taiwan UAS Supply Chain Development Workshop',
    summary:'An exchange on U.S. drone compliance and cybersecurity assessment, Green UAS, trusted supply chain issues, and international unmanned vehicle and robotics applications.',
    venue:'GIS Convention Center',
    organizers:'Hosted by the Unmanned Vehicles Research and Development Center, NTU; supported by the NTU Industry Liaison Office (NTU ILO) and the Global Industry Platform of NTU System (T5GIP)',
    format:'Supply chain workshop',
    region:'Taiwan–United States',
    sections:[
      {title:'Focus on Unmanned Aircraft Supply Chain Development',paragraphs:['The U.S.–Taiwan UAS Supply Chain Development Workshop was held on June 27, 2025. It was hosted by the Unmanned Vehicles Research and Development Center, NTU, with support from the NTU Industry Liaison Office (NTU ILO) and the Global Industry Platform of NTU System (T5GIP). Bringing together participants from relevant fields in the United States and Taiwan, the event exchanged information on compliance and cybersecurity assessment for drone platforms, supply chain requirements, Green UAS, and industry applications, helping participants understand issues shaping international markets and technology development.']},
      {title:'Understanding Blue UAS and Green UAS',paragraphs:['Andrew Hong of the U.S. Defense Innovation Unit (DIU) introduced the development of Blue UAS, including approaches to compliance, cybersecurity assessment, and third-party evaluation for drone platforms and components. Center Director Kang Li discussed Green UAS topics from AUVSI and the preparations being considered for AUVSAP, giving industry participants context on certification frameworks and organizational planning. These presentations reflected the frameworks and discussion underway at the time of the event.']},
      {title:'Discussing Trusted Supply Chains and International Applications',paragraphs:['Chien-Hsin Tsai and Yi Liu shared key issues in trusted drone supply chains, presenting challenges for Taiwan’s participation in international supply chains from the perspectives of sourcing, quality requirements, and international market needs. Jake Hong of Ghost Robotics broadened the discussion with applications of international unmanned vehicle and robotics technologies in the defense industry. Contributions from different areas of expertise brought supply chain frameworks, industry needs, and technology applications into a shared discussion.']},
      {title:'Appreciation Beyond the Technology Exchange',paragraphs:['A retirement reception honoring Ms. Betsy Shieh, Chief of the Commercial Section at the American Institute in Taiwan, was also held that day as an occasion for exchange and well wishes. The technical workshop and the retirement reception were separate events: the former focused on drone supply chain issues, while the latter continued personal connections among attendees. By hosting the workshop, the Center connected industry and research participants from Taiwan and the United States, providing a platform to learn about supply chain frameworks, share industry needs, and begin further dialogue.']}
    ],
    agenda:[
      {title:'U.S. Department of Defense Blue UAS Certification',description:'Andrew Hong (DIU) introduced Blue UAS and approaches to compliance, cybersecurity assessment, and third-party evaluation for platforms and components.'},
      {title:'AUVSI Green UAS and AUVSAP Preparations',description:'Kang Li introduced Green UAS topics and the organizational planning being considered for AUVSAP.'},
      {title:'Key Issues and Demonstrations in Trusted Drone Supply Chains',description:'Chien-Hsin Tsai and Yi Liu discussed supply chain sourcing, quality, and international market needs.'},
      {title:'International Unmanned Vehicle and Robotics Applications in the Defense Industry',description:'Jake Hong (Ghost Robotics) shared perspectives on applications of international unmanned vehicle and robotics technologies.'}
    ],
    agendaLabel:'Discussion Topics',
    topics:['Blue UAS compliance and cybersecurity assessment frameworks','Green UAS and AUVSAP planning','Trusted drone supply chains, quality, and market needs','Defense industry applications of unmanned vehicle and robotics technologies'],
    centerRole:'Hosted the exchange; supported by the NTU Industry Liaison Office (NTU ILO) and the Global Industry Platform of NTU System (T5GIP). The Center Director discussed Green UAS and AUVSAP planning.',
    resourceLabels:['DIU · Blue UAS development update, 2025']
  },
  'taiwan-us-unmanned-vehicle-forum-2024':{
    title:'2024 U.S.–Taiwan International Forum on Unmanned Vehicle Technologies & Applications',
    summary:'The forum combined an industry exhibition and matchmaking with an afternoon technical program, focusing on U.S.–Taiwan unmanned vehicle collaboration, AI chips, sensing, and industry applications.',
    venue:'Cheng-Chih International Lecture Hall and exhibition areas, Department of Mechanical Engineering, NTU',
    organizers:'Hosted by the Unmanned Vehicles Research and Development Center, NTU, and the Ocean Center, NTU',
    format:'International forum',
    region:'Taiwan–United States',
    sections:[
      {title:'Connecting U.S.–Taiwan Unmanned Vehicle Technologies and Applications',paragraphs:['The 2024 U.S.–Taiwan International Forum on Unmanned Vehicle Technologies & Applications was held at National Taiwan University on September 25, 2024. It was co-hosted by the Unmanned Vehicles Research and Development Center, NTU, and the Ocean Center, NTU. Centered on unmanned vehicle technologies and industry applications, the event included an industry exhibition and matchmaking as well as an afternoon technical forum, bringing participants from research, components, systems integration, and applications together on one platform. The main forum took place in Cheng-Chih International Lecture Hall, while exhibits were located in several areas of the Department of Mechanical Engineering building.']},
      {title:'From AI Chips and Sensing to Autonomous Systems',paragraphs:['The afternoon program comprised two sessions. Session A focused on AI chip technologies for UAV systems in the context of U.S.–Taiwan collaboration and was chaired by Center Director Kang Li. The published program covered AI chips, Fly-by-Feel by Professor Fu-Kuo Chang of Stanford, quantum sensing by Professor Ching-Ray Chang of NTU, and a single-chip radar system for drones by Professor Mou-Chung Chang of UCLA. Together, these technical perspectives connected computing, sensing, and autonomous systems, providing a basis for research and industry participants to exchange development needs.']},
      {title:'Broadening Dialogue on Cross-Medium Vehicles and Energy Applications',paragraphs:['Session B was also chaired by Kang Li and focused on UAV industry development and innovative applications. The published program included Rutgers’ F. Javier Diez introducing Naviator, an autonomous vehicle that operates across air and water, and NTU Professor Nai-Li Wu discussing high-safety, high-performance batteries. From the operating needs of vehicles crossing different environments to the safety and performance of energy systems, the discussions highlighted the interdisciplinary work involved in unmanned vehicle development. A tea break and industry exhibition continued the exchange.']},
      {title:'Exhibition and Forum Presenting the Industry Ecosystem Together',paragraphs:['Alongside the afternoon forum, held from 1:00 to 5:20 p.m., an industry exhibition and matchmaking program ran from 8:30 a.m. to 5:00 p.m. that day, allowing visitors to encounter technologies and applications related to unmanned vehicles. The Center and the Ocean Center co-hosted the event to encourage cross-disciplinary exchange on unmanned vehicle topics and connect campus research capabilities with industry interests in technology development, system needs, and application settings. The agenda also included a U.S.–Taiwan UAS cooperation launch ceremony as one item in the day’s program.']}
    ],
    agenda:[
      {title:'Industry Exhibition and Matchmaking',description:'Exhibits and networking took place in several classrooms and the B1 corridor of the Department of Mechanical Engineering building; this was the same-day exhibition period, listed separately from the afternoon forum.'},
      {title:'Registration',description:'Registration for the afternoon forum.'},
      {title:'Welcome, Opening Remarks, and Group Photo',description:'Opening session and group photo.'},
      {title:'U.S.–Taiwan UAS Cooperation Launch Ceremony',description:'A cooperation launch ceremony was included in the published program.'},
      {title:'Session A: AI Chip Technologies for UAV Systems in U.S.–Taiwan Collaboration',description:'Discussion of secure AI chips, sensing, autonomous vehicles, and drone radar chips.'},
      {title:'Tea Break',description:'Networking break.'},
      {title:'Session B: UAV Industry Development and Innovative Applications',description:'Discussion of cross-medium air-and-water vehicles and high-safety, high-performance batteries.'},
      {title:'Closing Remarks and Awards',description:'Closing remarks and awards as listed in the program.'}
    ],
    topics:['U.S.–Taiwan unmanned vehicle technology collaboration and industry applications','AI chips, sensing, autonomous vehicles, and drone radar','Autonomous vehicles operating across air and water','High-safety, high-performance batteries and industry exhibition and matchmaking'],
    centerRole:'Co-hosted with the Ocean Center, NTU, organizing the forum, industry exhibition, and matchmaking; the Center Director chaired both thematic sessions.',
    resourceLabels:['Official event website and program']
  }
};
