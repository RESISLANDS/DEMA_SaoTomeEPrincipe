// DEMA indicators, phase texts, definitions and suggested actions: DEMA Workbook (UNDRR / NLRC 510, 19 Oct 2026)
const DEMA={
 "dims": {
  "A": "Actors & Roles",
  "B": "Data Value Chain",
  "C": "Data Ecosystem Governance"
 },
 "subs": {
  "A.1": "Roles",
  "A.2": "Capacity",
  "B.1": "Data supply (quality and production)",
  "B.2": "Data infrastructure (enablers)",
  "B.3": "Data demand (use)",
  "C.1": "Governance, ethics & trust",
  "C.2": "Policies, standards & resources",
  "C.3": "Collaboration & inclusion"
 },
 "phaseNames": [
  "Incomplete, ad hoc",
  "Recognized but reactive",
  "Managed and defined",
  "Controlled, optimizing",
  "State of the art, transformational"
 ],
 "defs": {
  "A": "The actor and role dimension describe the actors and the roles they can have as producer, consumer, and/or intermediary.",
  "A.1": "In order to mature, roles need to be understood among actors. Maturity in the data ecosystem grows when roles are better understood and more complementary.\nCoordinator role ensures that data ecosystem, actors, and processes are aligned, interoperable, and effectively used to support decision-making.\n\nDiversity refers to the range and variety of different actors involved in producing and/or using data. So think of actors representing different regions, sectors, organizational types, roles, and expertise (e.g. in hazard types, sector and/or issue-specific such as gender and disability). Representativeness refers to whether these actors are proportionally included and whether they adequately reflect the broader population or stakeholder landscape they are supposed to represent.",
  "A.2": "Human capacity - The ability of individuals to effectively perform data- and AI-related tasks, including collection, analysis, interpretation, and use, to support decision-making across disaster risk management functions.\nInstitutional capacity - Data Management and Quality Assurance - The extent to which organizations have the institutional arrangements, human resources, roles and responsibilities, and quality assurance systems needed to manage data consistently and support effective quality control.\n\nDedicated staff\nDefined responsibilities\nSOPs\nData quality framework\nValidation procedures\nRoutine quality checks\nQuality oversight mechanisms\n\nProcess quality refers to the extent to which data is produced and managed through sound, transparent, and well-documented methods that minimize errors and follow recognized standards and best practices. Can I see how the data were obtained? Appropriate sources and metadata and documentation. Does the data handing process minimise/check for data handling errors? Do the methods reflect best practice? Sound methods and systems. Ethical data practice. Sustainability/cost-efficiency. Are there processes to keep up to date with best practice? Review procedures\n\nThe extent to which data are collected, processed, documented, maintained, and shared through sound, transparent, ethical, and standards-based methods that are appropriate for their intended use.\n\nAppropriate data sources\nMetadata and documentation\nData lineage and traceability\nMethodological soundness\nApplication of standards\nEthical data practices\nSustainability and efficiency\nContinuous improvement and adoption of best practice\n\nInstitutional readiness - AI -The ability of institutions to integrate, govern, and apply AI technologies in a coordinated, ethical, and operational manner to support decision-making within the disaste-related data ecosystem.\n\nBig data - Big data refers to large, continuously generated digital datasets originating from sources such as mobile phones, social media, sensors, online platforms, and business transactions, which can be analyzed to generate real-time insights and complement traditional data sources.\nResponsible use of AI - Responsible use of AI requires ensuring appropriate human oversight, transparency, fairness, privacy protection, accountability, and risk management throughout the AI lifecycle, while maximizing societal benefits and minimizing potential harms. UNESCO. (2021). Recommendation on the Ethics of Artificial Intelligence. Paris: UNESCO.",
  "B": "The data value chain describes the process through which data is transformed into value, from data supply (production and quality), through enabling infrastructure (including data processing, storage, sharing, and interoperability), to data demand and use for decision-making \nIn this context, infrastructure refers to the systems, technologies, standards, and processes that enable data to be collected, processed, stored, shared, and accessed across actors, including data platforms, interoperability mechanisms, and data flows\n\nIn the DEMA, the assessment of the data value chain is conducted at the ecosystem level, requiring an aggregated view across data producers and datasets. While data supply and quality indicators may be assessed at the level of individual risk or impact indicators, these should be consolidated into an overall assessment of data quality and performance across actors. Where such disaggregated ( organization-per-organization or per sub-systems) assessments are not available, a higher-level evaluation of data quality across the system should be undertaken.",
  "B.1": "Across actors and data for hazardous events, disaster events, and losses and damages:\nData Accessibility: the ease and consistency with which users can discover, locate, and obtain data. It includes the availability of appropriate formats, dissemination channels, metadata, and user support services that facilitate access. Accessibility also considers any barriers to access, including authentication requirements, usage restrictions, and costs, ensuring that data can be obtained by authorized users in a manner that is practical, timely, and affordable. In the DARA, it is measured on three indicators: (1) Collection and Reporting Requirements, (2) Data Collection and Reporting Period, and (3) Format of Available Data. \nData Availability: The extent to which data exists and is obtainable when needed to support disaster risk management decision-making\nData quality: \n- Accuracy: the extent to which data correctly represents the real-world values or conditions it is intended to measure. It reflects the closeness of estimates to the true values and the effectiveness of methods used to validate and verify the data.\n- Completeness: the degree to which a data source includes the data needed to describe what is wanted by the user of the data product; extent to which all required data fields are present, with no missing values.\n- Consistency: Extent to which data is recorded in a uniform, standardized, and coherent way across all records, time periods, and sources.\n- Timeliness: The degree to which data is up to date, remains representative of the current situation, and is available in time to inform decision-making. It reflects both the frequency of data updates and the speed at which data is made available for use, relative to the specific context, purpose, and decision requirements the data is intended to support. \n- Validity: the extent to which data conforms to the expected format, type, and range e.g., dates are written in a certain format. How well the data adheres to defined concepts, classifications, and calculation rules, ensuring that the data truly measures what it is intended to.\n- Disaggregation: Degree to which data can be broken down into meaningful categories (e.g., sex, age, disability, location, socioeconomic status) relevant to decision-making.",
  "B.2": "Data infrastructure refers to the institutional, physical and digital means for storing, sharing and consuming data across networked technologies. It includes data platforms, repositories, networks, standards, and interoperability mechanisms that support the flow and use of data within the data ecosystem.\nThe simplest data infrastructure is a data holding, where a data producer has an informal collection of data files on a personal computer. The next step is when an organization creates a data archive, catalogue, repository, or portal, followed by a single-site or multiple-site repository up to cloud-based-infrastructures or spatial data infrastructures.\nNote that DELTA Resilience is a comprehensive approach to creating a nationally owned disaster tracking system. It combines open source software, standards, governance, and capacity. Therefore, infrastructure decisions (including cloud versus on‑premise) are left to countries and not prescribed by UNDRR. \n\nMetadata: Metadata are data that describe and provide information about other data, including their content, source, structure, methodology, quality, and intended use. Metadata enable users to understand, interpret, and appropriately use statistical information.",
  "B.3": "Data demand refers to the needs, applications, and use cases that drive the collection and use of data. It captures the intended purposes of data use, the decisions or actions the data is expected to inform, and the outcomes that data use aims to achieve, across different actors and contexts",
  "C": "Data ecosystem governance ensures that data is effectively managed, shared, and utilized in line with regulatory frameworks to support intended uses. It encompasses a set of policies, processes, and instruments that structure interactions between data producers, intermediaries, and users in the ecosystem",
  "C.1": "Trust refers to the extent to which data and AI systems are used in a transparent, responsible, secure, and accountable manner, such that stakeholders can rely on the processes, outputs, and decisions derived from them. How data and algorithms are used, and whether the organization can justify decisions and actions. \nResponsible use refers to the ethical, appropriate, and context-aware use of data and AI systems, ensuring they are applied in ways that align with intended purposes and avoid harm.\nAccountability refers to the extent to which organizations can clearly assign, explain, and take responsibility for how data and AI systems are used and for the decisions and outcomes they produce.\nSecurity refers to the protection of data and systems against unauthorized access, alteration, loss, misuse, and operational failures, ensuring confidentiality, integrity, and availability through appropriate technical and organizational measures. It includes measures to prevent, detect, and respond to threats such as breaches, cyber-attacks, and system failures, and encompasses: Access control and authentication, Encryption in transit and at rest, Network and endpoint security, Incident detection and response, Logging, monitoring, and audit trails, Secure data storage and backup, Zero-trust architectures. \nPrivacy refers to the protection of personal data and the safeguarding of individuals’ rights, ensuring that data is collected, processed, and used in a lawful, ethical, and proportionate manner. It includes measures to ensure that personal data is only used for legitimate purposes, and encompasses how the organization handles personal data, safeguarding individuals’ rights, and adhering to legal/ethical boundaries. It includes purpose limitation, consent management, data minimization, anonymization, pseudonymization, iIndividuals’ rights (access, deletion, objections), Data Protection Impact Assessments (DPIAs) and privacy by design.",
  "C.2": "Data strategy refers to the extent to which an organization or system defines, aligns, and implements a coherent vision, priorities, and roadmap for the collection, management, analysis, sharing, and use of data to support decision-making across disaster risk management functions\nDedicated budget: refers to the extent to which financial resources are explicitly allocated, sustained, and managed to support data-related functions, infrastructure, and capacity development across the data ecosystem.\nIncentivising policies refers to the extent to which formal rules, mechanisms, and incentives encourage and enable stakeholders to produce, share, and use data effectively, in alignment with the objectives of the data ecosystem.\nCommon standards refer to the extent to which shared definitions, formats, protocols, and methodologies are established and consistently applied across actors to ensure interoperability, comparability, and effective use of data across the ecosystem.",
  "C.3": "Community engagement refers to the extent to which communities and end-users are actively involved in the design, production, validation, and use of data, ensuring that data reflects local realities, responds to user needs, and supports inclusive and accountable decision-making\nCommunication refers to the extent to which data and information are shared clearly, timely, and effectively across stakeholders\nInteragency collaboration refers to the extent to which different organizations coordinate, align, and jointly operate in the collection, sharing, analysis, and use of data, supported by defined roles, mechanisms, and workflows across the disaster data ecosystem\nPartnership building the extent to which sustained, trust-based relationships are developed to support collective action and resource sharing"
 },
 "actionItems": [
  {
   "code": "A.1.1",
   "label": "A.1.1 | Roles are known & identified, for all actors",
   "members": [
    "A.1.1"
   ],
   "actions": [
    [
     [
      "Identify key actors and relationships",
      "The coordinating entity uses the stakeholder mapping exercise that was done for the current maturity assessment to identify key actors and to begin documenting their roles and responsibilities."
     ],
     [
      "Connect actors",
      "The coordinating entity organises events and data-sharing initiatives to connect actors within the data ecosystem."
     ]
    ],
    [
     [
      "Institutional framework",
      "The coordinating entity, in collaboration with relevant stakeholders, develops an institutional framework that clearly defines the roles and responsibilities of all stakeholders within the data ecosystem, including the coordinating body itself."
     ],
     [
      "Develop specialised staff",
      "The coordinating entity and data producers organise and support initiatives to develop specialised staff such as data analysts, infrastructure managers, or data quality experts."
     ]
    ],
    [
     [
      "Formalised roles",
      "The coordinating entity creates formalised roles within the data ecosystem. For example: data stewards and sponsors."
     ],
     [
      "Adoption of roles",
      "Ecosystem members accept and adopt the roles and responsibilites set out by the institutional framework."
     ]
    ],
    [
     [
      "Institutional framework review",
      "The coordinating entity institutes a regular (e.g. 2-yearly) review process of the institutional framework to assess whether it is still relevant and make relevant changes."
     ]
    ]
   ]
  },
  {
   "code": "A.1.2",
   "label": "A.1.2 | Roles are known & identified, for the coordinator",
   "members": [
    "A.1.2"
   ],
   "actions": [
    [
     [
      "Coordinating entity",
      "The national risk management agency, in coordination with UNDRR and key data stakeholders appoint or empower a coordinating entity for DRR data."
     ],
     [
      "For example: a department within the national risk management agency, the national statistics agency, or a separate body composed of relevant stakeholders.",
      ""
     ],
     [
      "Informal data sharing talks",
      "The coordinating entity conducts informal engagement with data producers to encourage them to share data."
     ],
     [
      "Informal data use talks",
      "The coordinating entity conducts informal engagement with data users to encourage them to share their data needs."
     ]
    ],
    [
     [
      "Ecosystem activities",
      "The coordinating entity organises activities that stimulate data exchange. For example: meetings, panel discussions, conferences."
     ],
     [
      "Participation incentives",
      "The coordinating entity, UNDRR, or other key stakeholders introduce incentives to encourage active participation in coordination activities by key ministries and data providers."
     ]
    ],
    [
     [
      "Working groups",
      "Data producers and government ministries form stakeholder-led working groups that meet regularly around central themes."
     ],
     [
      "Support to working groups",
      "The coordinating entity supports stakeholder-led working groups with resources, platforms, and facilitation tools."
     ]
    ],
    [
     [
      "Working group inclusivity",
      "Working group conveners adopt policies to ensure that their platforms are inclusive and accessible to all societal groups and relevant government departments."
     ],
     [
      "Diverse working group participation",
      "Society groups and government departments participate regularly in working groups and other coordination mechanisms."
     ]
    ]
   ]
  },
  {
   "code": "A.1.3",
   "label": "A.1.3 | Diversity and representativeness of data users",
   "members": [
    "A.1.3"
   ],
   "actions": [
    [
     [
      "Stakeholder mapping",
      "The coordinating entity uses this maturity assessment to map existing and potential stakeholders beyond currently engaged sectors."
     ],
     [
      "Outreach",
      "The coordinating entity reaches out to underrepresented groups from different regions and types of organisations to understand their specific data and coordination needs."
     ]
    ],
    [
     [
      "Recruit diverse stakeholders",
      "The coordinating entity actively recruits actors from a wide range of sectors, regions, and expertise areas to take part in ecosystem activities."
     ]
    ],
    [
     [
      "Recruit specialised stakeholders",
      "The coordinating entity actively recruits and incentivises actors with specialised knowledge, such as local expertise, gender dynamics, disability inclusion, and hazard-specific expertise, to be active members of the DRR data ecosystem."
     ],
     [
      "Inclusive decision making",
      "The coordinating entity and working group coordinators adopt principles for inclusive collaboration and decision making."
     ]
    ],
    [
     [
      "Diversity in formal roles",
      "The coordinating entity actively encourages diverse stakeholders to take on formal roles within the data ecosystem. For example: data steward, sponsor."
     ]
    ]
   ]
  },
  {
   "code": "A.1.4",
   "label": "A.1.4 | Diversity and representativeness of data producers",
   "members": [
    "A.1.4"
   ],
   "actions": [
    [
     [
      "Stakeholder mapping",
      "The coordinating entity uses this maturity assessment to map existing and potential stakeholders beyond currently engaged sectors."
     ],
     [
      "Outreach",
      "The coordinating entity reaches out to underrepresented groups from different regions and types of organisations to understand their specific data and coordination needs."
     ]
    ],
    [
     [
      "Recruit diverse stakeholders",
      "The coordinating entity actively recruits actors from a wide range of sectors, regions, and expertise areas to take part in ecosystem activities."
     ],
     [
      "Data sharing training",
      "The coordinating entity organises regular (e.g., twice-yearly) training sessions for partner staff on data sharing agreements."
     ]
    ],
    [
     [
      "Recruit specialised stakeholders",
      "The coordinating entity actively recruits and incentivises actors with specialised knowledge, such as local expertise, gender dynamics, disability inclusion, and hazard-specific expertise, to be active members of the DRR data ecosystem."
     ],
     [
      "Data strategy review",
      "The coordinating entity institutes a regular review cycle for the national DRR data strategy, which includes reviewing how ecosystem members collaborate."
     ]
    ],
    [
     [
      "Diversity in formal roles",
      "The coordinating entity actively encourages diverse stakeholders to take on formal roles within the data ecosystem. For example: data steward, sponsor."
     ]
    ]
   ]
  },
  {
   "code": "A.2.1",
   "label": "A.2.1 | Human capacity building & retention across actors (in relation to data and AI)",
   "members": [
    "A.2.1"
   ],
   "actions": [
    [
     [
      "Data literacy workshops",
      "The national risk management agency, national statistics agency, and UNDRR organise introductory workshops on data literacy for government staff."
     ],
     [
      "Identify local training partners",
      "The coordinating entity identifies local institutions that can co-deliver basic digital skills training."
     ]
    ],
    [
     [
      "Learning paths",
      "The coordinating entity formalises recurring data training programmes for existing members of the data ecosystem, with clear learning paths."
     ],
     [
      "Career incentives",
      "Data producers, government agencies, and other stakeholders introduce career incentives for data roles, like certifications or promotion tracks."
     ]
    ],
    [
     [
      "Training for local stakeholders",
      "The coordinating entity extends access to data training and support to local stakeholders and communities."
     ],
     [
      "Accessible tool development",
      "The coordinating entity collaborates with data producers and the national statistics agency to develop digital tools and simple guides to expand data collection and use to non-traditional data partners."
     ]
    ],
    [
     [
      "Sustained funding",
      "The national disaster risk management agency, national statistics agency, and international donors commit funding for sustained, advanced analytics training and cross-sector fellowships."
     ]
    ]
   ]
  },
  {
   "code": "A.2.2",
   "label": "A.2.2 | Institutional capacity for data management and quality assurance",
   "members": [
    "A.2.2"
   ],
   "actions": [
    [
     [
      "Training of disaster management agency staff",
      "The national risk management agency organises training sessions for its staff on collecting, managing, and interpreting risk data."
     ],
     [
      "Define data quality responsibilities",
      "The coordinating entity sets out roles and responsibilities for data quality across the data ecosystem."
     ],
     [
      "Identify staff and budgets",
      "Each data producer assigns staff and budget to support basic data activities."
     ],
     [
      "Basic transparency",
      "Data producers institute basic mechanisms for external parties to ask questions about their datasets. For example: a dedicated email address."
     ]
    ],
    [
     [
      "Training partnerships",
      "The coordinating entity establishes partnerships with skilled organisations such as universities, tech firms, and NGOs to support knowledge transfer and capacity building."
     ],
     [
      "Dedicated funding for training",
      "The national risk management agency, national statistics agency, UNDRR, and international donors dedicate budget to recurring data training in database management and data governance for technical staff."
     ],
     [
      "Institutional framework",
      "The coordinating entity, in collaboration with relevant stakeholders, develops an institutional framework that clearly defines the roles and responsibilities of all stakeholders within the data ecosystem, including the coordinating body itself."
     ],
     [
      "Document data production processes",
      "Data producers create clear documentation on their data production and validation processes."
     ],
     [
      "Data sharing training",
      "The coordinating entity organises regular (e.g., twice-yearly) training sessions for partner staff on data sharing agreements."
     ],
     [
      "Internal review",
      "Data producers conduct an ad hoc review of their data production and quality processes."
     ]
    ],
    [
     [
      "Leverage training partnerships",
      "Data producers and users access technical partnerships with skilled organisations such as universities, tech firms, and NGOs to organise joint training programmes, mentorships, and other collaborations."
     ],
     [
      "Institutionalise professional development",
      "The coordinating entity collaborates with relevant stakeholders to consolidate individual training opportunities into consistent and formalised professional development pathways."
     ],
     [
      "Safeguards for independence",
      "Data producers develop internal standards and expectations around impartiality and professional independence around data production."
     ],
     [
      "External peer review",
      "Data producers collaborate to conduct peer reviews of each other's data quality processes on a regular basis (e.g., once ever two years), overseen by the coordinating entity."
     ],
     [
      "Institutional performance monitoring",
      "Data producers institute a regular (e.g., annual) cycle of internal quality reviews."
     ],
     [
      "Collect and publish lessons learned",
      "The coordinating entity gathers lessons learned from the partners' annual data reviews and meetings and disseminates the resulting knowledge among data producers."
     ]
    ],
    [
     [
      "Advanced skills for government agencies",
      "The coordinating entity collaborates with skilled organisations to equip government institutions with the tools, infrastructure, and expertise needed to independently apply advanced technologies to the full data lifecycle."
     ],
     [
      "Review and share innovations",
      "The coordinating entity produces a regular (e.g., annual) review of emergenging innovations in DRR data and how those could be applied to their specific context."
     ]
    ]
   ]
  },
  {
   "code": "A.2.3",
   "label": "A.2.3 | Institutional readiness for responsible AI use",
   "members": [
    "A.2.3"
   ],
   "actions": [
    [
     [
      "AI workshops",
      "The coordinating entity organises introductory workshops on AI for ecosystem members."
     ]
    ],
    [
     [
      "AI partnerships",
      "The coordinating entity forges partnerships with key AI companies, hosting regular meetings between AI companies and ecosystem members."
     ],
     [
      "AI procurement",
      "Data users and producers procure AI tools for use in their work."
     ],
     [
      "AI standards",
      "The coordinating entity and the national statistics agency develop clear standards and guidance around the use of AI in data production and usage."
     ]
    ],
    [
     [
      "Leverage AI partnerships",
      "Data producers and users leverage partnerships with AI companies to develop methodologies to improve data analysis and automation."
     ],
     [
      "AI tool discounts",
      "The coordinating entity negotiates financial discounts with commercial AI partners to increase access to AI tools among ecosystem members."
     ],
     [
      "AI guidance",
      "The coordinating entity and the national statistics agency compile advanced guidance on how AI can be used in data analysis and automation for DRR."
     ]
    ],
    [
     [
      "Advanced AI skills",
      "The coordinating entity collaborates with AI companies and skilled organisations to set up formal learning pathways in advanced AI skills and technologies."
     ],
     [
      "Responsibly integrate AI throughout",
      "All ecosystem actors collaborate to integrate the responsible use of AI throughout the DRR data cycle, including data collection, management, and analysis."
     ]
    ]
   ]
  },
  {
   "code": "A.2.4",
   "label": "A.2.4 | Process quality",
   "members": [
    "A.2.4"
   ],
   "actions": [
    [
     [
      "Standardised templates",
      "The coordinating entity develops standardised data collection and reporting templates."
     ],
     [
      "Document data cycles and methods",
      "The coordinating entity documents all regular data collection cycles and methods within the ecosystem."
     ],
     [
      "Basic error checks",
      "Data producers introduce basic error checking procedures in their data collection and production cycles."
     ],
     [
      "Ethics resources",
      "The coordinating entity compiles and shares recommendations on ethical data consideration."
     ]
    ],
    [
     [
      "Publish data cycles and methods",
      "Data producers and the coordinating entity publish documentation on data cycles methods to the data ecosystem."
     ],
     [
      "Standard operating procedures",
      "Data producers introduce clear SOPs with documented steps for data cleaning, handling, and validation."
     ],
     [
      "Feedback sessions",
      "The coordinating entity organises regular meetings (e.g., quarterly focus group discussions, listening sessions) between data providers and users to enable feedback."
     ]
    ],
    [
     [
      "Process audits",
      "Data producers introduce regular (e.g., annual) audits of their data cleaning, handling, and validation processes."
     ],
     [
      "Automated validation",
      "Data producers introduce automated validation and error-checking processes into their workflows."
     ],
     [
      "Methodological review",
      "Data producers introduce regular (e.g., annual) reviews of their data collection and validation methods, including ethical considerations."
     ],
     [
      "Data process sharing sessions",
      "The coordinating entity organises a regular (e.g., annual) meeting at which data partners discuss their methodologies and lessons learnt. Findings are shared in a report."
     ]
    ],
    [
     [
      "Process transparency",
      "Data producers publish documentation on all relevant parts of their data collection and validation processes."
     ]
    ]
   ]
  },
  {
   "code": "B.1.1",
   "label": "B.1.1 | Data accessibility",
   "members": [
    "B.1.1"
   ],
   "actions": [
    [
     [
      "Shared inventory",
      "The coordinating entity, in collaboration with the data producers, creates a shared inventory of the key datasets each actor holds (name, owner, subject, format). They establish a centralised way to request these datasets, such as a shared inbox or a focal point."
     ],
     [
      "Data sharing agreement",
      "The coordinating entity creates a basic data sharing agreement which users sign when requesting data."
     ]
    ],
    [
     [
      "Mentoring scheme",
      "Data producers, in collaboration with the coordinating entity, establish a mentoring scheme to encourage data accessibility among non-traditional data partners."
     ],
     [
      "Upload data",
      "Data producers upload all key datasets to a shared platform, with relevant metadata. Where data security restrictions apply, data producers upload a description of the dataset with instructions on whom to contact to access the data."
     ],
     [
      "Metadata standards",
      "The coordinating entity sets and clarifies metadata standards across the data ecosystem."
     ],
     [
      "Other data conventions",
      "The coordinating entity identifies conventions that will allow datasets across the ecosystem to interact. Data producers adopt these conventions in their core datasets."
     ]
    ],
    [
     [
      "New user identification",
      "Data producers ask new users of their data who they are and what they intend to use the data for."
     ],
     [
      "Communicate fees and requirements",
      "Data producers and stewards create communication materials around access conditions, licensing requirements, and any associated fees."
     ],
     [
      "Adapt historic datasets",
      "Coordinators and data producers identfiy all historic datasets that could fit gaps in the data ecosystem and apply data standards to make them available to partners, adding them to a centralised platform."
     ]
    ],
    [
     [
      "Language representation",
      "Data producers translate data, metadata, and other information on datasets into main national languages."
     ],
     [
      "Continuous usage feedback",
      "Data producers institute a regular cycle (e.g., quarterly) where they proactively survey data users on what they have used their data for."
     ],
     [
      "Automated updates",
      "The coordinating entity supports data producers in automating updates to their datasets, increasing the speed at which data can be available."
     ],
     [
      "Funding of public data",
      "The coordinating body, government agencies, and donors collaborate to fund public access to relevant datasets."
     ],
     [
      "Removing barriers",
      "Data producers conduct a review of barriers to accessing data, including conditions and fees, and remove them where possible."
     ]
    ]
   ]
  },
  {
   "code": "B.1.2",
   "label": "B.1.2 | Data availability",
   "members": [
    "B.1.2"
   ],
   "actions": [
    [
     [
      "Catalogue priority data needs",
      "The coordinating entity catalogues priority data needs to be collected."
     ],
     [
      "Identify data producers",
      "The coordinating entity identifies data producers who might be able to fill data gaps."
     ]
    ],
    [
     [
      "Sectoral data collection agreements",
      "Data producers, in collaboration with the coordinating entity, formally establish areas of operation, frequency of data collection, and responsibilities for key data sources."
     ]
    ],
    [
     [
      "Identify areas for data expansion",
      "The coordinating entity identifies remaining data gaps and data producers who could assist in filling them."
     ],
     [
      "Data use consultations",
      "The coordinating entity consults data users on what datasets they use, what they use them for, and what gaps there are in the data ecosystem on a regular basis (e.g., twice a year). They publish the results of this consultation."
     ],
     [
      "Identify funding opportunities",
      "The coordinating entity identifies opportunities to fund projects to fill the gaps in the data ecosystem and supports data producers to pursue them, collaborating on funding proposals."
     ]
    ],
    [
     [
      "Automated updates",
      "The coordinating entity supports data producers in automating updates to their datasets, increasing the speed at which data can be available."
     ]
    ]
   ]
  },
  {
   "code": "B.1.3",
   "label": "B.1.3 a-f | Data quality",
   "members": [
    "B.1.3a",
    "B.1.3b",
    "B.1.3c",
    "B.1.3d",
    "B.1.3e",
    "B.1.3f"
   ],
   "actions": [
    [
     [
      "Data cleaning guidance",
      "The coordinating entity publishes guidance for data cleaning and checking data accuracy."
     ],
     [
      "Identify priority datasets",
      "The coordinating entity, in collaboration with data producers, identifies a set of priority datasets that are used by multiple actors and could benefit from improved data quality processes."
     ],
     [
      "Support quality of priority datasets",
      "The coordinating entity supports the producers of the priority datasets with developing data cleaning processes."
     ],
     [
      "Basic data cleaning",
      "Data producers incorporate standardised data cleaning processes into their projects."
     ]
    ],
    [
     [
      "Identify datasets for expansion",
      "Together with data producers, the coordinating entity identifies at least three core, regularly updated, datasets whose impact would be increased if their geographic coverage, frequency of updates, or level of granularity (disaggregation) increased."
     ],
     [
      "Identify funding for coverage expansion",
      "The coordinating entity identifies potential opportunities to fund such increases in data coverage and works with data producers to pursue them."
     ],
     [
      "Statistical yearbook",
      "The national statistics agency publishes a statistical yearbook with relevant DRR data on a published and predictable cycle."
     ]
    ],
    [
     [
      "Standardise indicators on vulnerable groups",
      "Together with data producers, the coordinating entity identifies and disseminates a set of indicators about vulnerable groups that should consistently be included in data collection efforts and datasets."
     ],
     [
      "Formal validation protocols",
      "Together with data producers, the coordinating entity develops formal validation protocols to check accuracy and completeness of incoming data. They turn these protocols into tools."
     ],
     [
      "For example: cleaning scripts or Excel worksheets.",
      ""
     ]
    ],
    [
     [
      "Regular data quality meetings",
      "The coordinating entity establishes a cross-sector data team with staff from data producers that meets regularly to discuss quality and impact (e.g., twice a year)."
     ],
     [
      "Real-time data sources",
      "Data producers incorporate real-time data sources such as sensors and satellite feeds in data collection/dissemination projects."
     ],
     [
      "Connect with remote data collection actors",
      "The coordinating entity establishes connections with key remote data collection bodies for their context. They facilitate regular meetings and bilateral talks with these partners."
     ],
     [
      "Examples of partners: satellite companies, meteorological agencies, and agroclimatological data providers",
      ""
     ]
    ]
   ]
  },
  {
   "code": "B.2.1",
   "label": "B.2.1 | Technical and data interoperability",
   "members": [
    "B.2.1"
   ],
   "actions": [
    [
     [
      "Basic data sharing platform",
      "The coordinating entity introduces a cloud-based platform such as Sharepoint or Google Drive where actors can share data or link to data hosted elsewhere."
     ],
     [
      "Share datasets",
      "Data producers share key datasets on the cloud-based platform."
     ]
    ],
    [
     [
      "Public sharing",
      "The coordinating entity provides technical support to data producers to make their data available publicly (e.g., on the Humanitarian Data Exchange). For example, support with data cleaning and removing PII."
     ]
    ],
    [
     [
      "Data hosting support",
      "The coordinating entity provides technical support to data producers looking to host their own data, for example with setting up APIs and access methods."
     ]
    ],
    [
     [
      "Real-time data availability",
      "Data producers make their key, regularly updated, datasets available in near-real time with the use of APIs and cloud-based systems."
     ]
    ]
   ]
  },
  {
   "code": "B.2.2",
   "label": "B.2.2 | Operationalize common (meta)data standards",
   "members": [
    "B.2.2"
   ],
   "actions": [
    [
     [
      "Standardise data formats",
      "The coordinating entity establishes standardised data formats (e.g., CSV, JSON, XML). Data producers ensure that all their datasets are in one of the standard data formats."
     ]
    ],
    [
     [
      "Metadata standards",
      "The coordinating entity establishes standards for metadata."
     ],
     [
      "Other data conventions",
      "The coordinating entity establishes data standards to support interoperablity of data. For example, the use of P-codes and standardised age brackets. Data producers apply these data standards to their datasets."
     ]
    ],
    [
     [
      "Context-specific conventions",
      "Together with data producers, the coordinating entity develops a set of context-specific data standards that data producers should adhere to."
     ]
    ],
    [
     [
      "All global standards",
      "Data producers adopt all relevant open data standards to ensure full interoperability across platforms."
     ]
    ]
   ]
  },
  {
   "code": "B.2.3",
   "label": "B.2.3 | Technical infrastructure and operational readiness for AI-enabled data workflows",
   "members": [
    "B.2.3"
   ],
   "actions": [
    [
     [
      "Access to tools",
      "The coordinating entity arranges access to basic AI tools for ecosystem members. For example, through free or discounted licences."
     ],
     [
      "Dissemination of tools",
      "Data producers disseminate AI licences and tools among their staff."
     ],
     [
      "AI workshops",
      "The coordinating entity organises introductory workshops on AI for ecosystem members."
     ]
    ],
    [
     [
      "Data legibility",
      "Data producers structure their data in a way that is machine readable and readily usable by AI models."
     ],
     [
      "AI standards",
      "The coordinating entity and the national statistics agency develop clear standards and guidance around the use of AI in data production and usage."
     ],
     [
      "AI training",
      "The coordinating entity organises training programmes on AI for ecosystem members."
     ]
    ],
    [
     [
      "AI integration",
      "Data users and producers start integrating AI tools into all data collection, management, analysis, and dissemination processes."
     ],
     [
      "Scoping system interoperability",
      "Data producers and the coordinating entity investigate how AI can serve to make systems interoperable across organisations."
     ]
    ],
    [
     [
      "Full AI integration",
      "Data producers and users integrate AI tools across all of their data operations."
     ],
     [
      "Full system interoperability",
      "Data producers and users enable a network of interconnected AI models to safely access workflows across the entire data ecosystem."
     ]
    ]
   ]
  },
  {
   "code": "B.3.1",
   "label": "B.3.1 | Applications and use cases",
   "members": [
    "B.3.1"
   ],
   "actions": [
    [
     [
      "Basic data training",
      "The coordinating entity organises regular training for partner staff on basic data handling and interpretation skills."
     ],
     [
      "Internal dashboards",
      "Each data producer creates a dashboard with their data for internal use."
     ]
    ],
    [
     [
      "Analytical training",
      "The coordinating entity organises regular training for partner staff on statistical analysis and data-driven monitoring."
     ],
     [
      "On-demand analysis",
      "The coordinating entity creates an on-demand service for more advanced analytics such as statistical analysis and combining different datasets."
     ],
     [
      "Shareable dashboards",
      "Each data producer ensures the full range of their shareable data is available through dashboards and other methods to allow users to interact with it."
     ],
     [
      "Identify underutilised data sources",
      "The coordinating entity conducts a regular review of all available data to identify underutilised data sources and promotes their use."
     ],
     [
      "Identify decision-making processes lacking data",
      "Each actor identifies decision-making processes within their organisation that do not integrate relevant data and makes a plan to address this issue."
     ]
    ],
    [
     [
      "Hackathons",
      "The coordinating entity organises regular hackathons among partners to develop new data applications and capabilities."
     ],
     [
      "Identify funding for policy analysis",
      "The coordinating entity, along with key partners, identify funding and capacity-building opportunities for longer-term policy analysis."
     ],
     [
      "Consultation during strategic planning",
      "Partners in the data ecosystem consult the coordinating entity and data producers when conducting strategic planning, to ensure that data is used throughout."
     ],
     [
      "Meeting on resource allocation",
      "The coordinating entity organises a regular (e.g., annual) meeting to identify how data can be used to optimise resource allocation across the ecosystem. They publish the findings."
     ]
    ],
    [
     [
      "Funding for advanced analytics",
      "Data producers allocate funding to advanced analytical work such as predictive modelling and scenario planning."
     ],
     [
      "Joint scenario planning",
      "The coordinating entity, in collaboration with the humanitarian coordination structure in country, organises a regular (e.g., annual) meeting for partners to conduct joint scenario planning using the available data."
     ],
     [
      "Impact measurement framework",
      "The coordinating entity develops a measurement framework to track and evaluate the impact of data-driven initiatives. Data producers adopt this framework."
     ],
     [
      "Data use review cycles",
      "Data producers set up regular cycles to review the use and impact of their data and to make adjustments."
     ]
    ]
   ]
  },
  {
   "code": "B.3.2",
   "label": "B.3.2 | Supply meets demand",
   "members": [
    "B.3.2"
   ],
   "actions": [
    [
     [
      "Identify data users and producers",
      "The coordinating entity consults with all partner organisations to identify 1) departments within the organisations that are data users, 2) departments that are data producers, and 3) what data they produce and use."
     ],
     [
      "Unmet data needs dialogue",
      "Using this information, the coordinating entity initiates informal dialogue between partners to discuss unmet data needs."
     ]
    ],
    [
     [
      "Survey about unmet data needs",
      "The coordinating entity conducts a survey among partners to solicit unmet data needs. They publish the results of this survey."
     ],
     [
      "Data ecosystem map",
      "The coordinating entity maps all data users and producers in the ecosystem and publishes this information."
     ]
    ],
    [
     [
      "Unmet data needs meeting",
      "The coordinating entity organises a regular (e.g., annual) meeting to discuss unmet data needs, share experiences, and encourage collaboration."
     ],
     [
      "Feedback loop cycle",
      "Data producers institute a cycle of user review/feedback loops, organising focus group discussions and listening sessions to obtain feedback from data users."
     ]
    ],
    [
     [
      "Data usage trend review",
      "The coordinating entity organises a regular (e.g., annual) review of the data ecosystem to identify future data needs and analyse trends in data needs/usage over the years."
     ],
     [
      "Consultation in data project design",
      "All data producers design their data projects in consultation with the rest of the ecosystem."
     ],
     [
      "Feedback loops at project level",
      "Data producers institute feedback loops with data users and community groups in each individual data project."
     ]
    ]
   ]
  },
  {
   "code": "C.1.1",
   "label": "C.1.1 | Trust among ecosystem actors",
   "members": [
    "C.1.1"
   ],
   "actions": [
    [
     [
      "Connect actors",
      "The coordinating entity organises events and data-sharing initiatives to connect actors within the data ecosystem."
     ]
    ],
    [
     [
      "Recruit diverse stakeholders",
      "The coordinating entity actively recruits and engages stakeholders from a wide range of sectors, regions, and expertise areas."
     ]
    ],
    [
     [
      "Recruit specialised stakeholders",
      "The coordinating entity actively recruits and encourages actors with specialised knowledge, such as local expertise, gender dynamics, disability includion, and hazard-specific expertise, to be active members of the DRR data ecosystem."
     ]
    ],
    [
     [
      "Diversity in formal roles",
      "The coordinating entity actively encourages diverse stakeholders to take on formal roles within the data ecosystem (e.g., data steward, sponsor)."
     ]
    ]
   ]
  },
  {
   "code": "C.1.2",
   "label": "C.1.2 | Responsible data governance & accountability",
   "members": [
    "C.1.2"
   ],
   "actions": [
    [
     [
      "Catalogue security issues",
      "The coordinating entity catalogues known data security issues."
     ],
     [
      "Common data responsibility standards",
      "The coordinating entity identifies relevant existing legal and ethical data responsibility standards that ecosystem members should abide by."
     ],
     [
      "Practices that align with standards",
      "Individual members of the data ecosystem develop internal data responsibility practices that align with the common legal and ethical data responsibility standards."
     ]
    ],
    [
     [
      "Data responsibility workshops",
      "The coordinating entity, in collaboration with the national statistics agency and data producers, organises workshops where actors can share and align on responsible data practices."
     ],
     [
      "AI guidelines",
      "The national statistics agency publishes guidance on the ethical use of artificial intelligence in DRR data collection and usage."
     ]
    ],
    [
     [
      "Bespoke data responsibility standards",
      "The coordinating entity, in collaboration with the national statistics agency and data producers, develops bespoke data responsibility guidelines for the relevant context."
     ],
     [
      "Alignment with bespoke standards",
      "Individual members of the data ecosystem alogn their internal data responsiblity practices with the bespoke data responsibility guidelines."
     ]
    ],
    [
     [
      "Regular data responsibility reviews",
      "The coordinating entity institutionalises regular (e.g., twice-yearly) engagement with national and international stakeholders to review and refine data responsibility standards."
     ],
     [
      "Data responsibility campaign",
      "The coordinating entity launches a coordinated campaign to ensure all actors apply relevant data responsibility guidelines."
     ]
    ]
   ]
  },
  {
   "code": "C.1.3",
   "label": "C.1.3 | Responsible AI governance & accountability",
   "members": [
    "C.1.3"
   ],
   "actions": [
    [
     [
      "Document AI use",
      "Data producers and users start to document their use of AI tools in data production."
     ],
     [
      "Meetings about responsible AI",
      "The coordinating entity organises a series of meetings around responsible AI practices."
     ]
    ],
    [
     [
      "AI standards",
      "The coordinating entity and the national statistics agency develop clear standards and guidance around the use of AI in data production and usage."
     ],
     [
      "Implement AI standards",
      "Data producers and users implement the aforementioned standards to ensure responsible AI use."
     ],
     [
      "Human review",
      "Data producers and users implement measures to ensure their use of AI remains subject to appropriate human review."
     ]
    ],
    [
     [
      "Standardised procedures",
      "The coordinating entity collaborates with data users and producers to create shared procedures around transparency, explainability, documentation, and risk management."
     ],
     [
      "Accountability mechanism",
      "The coordinating entity and the national sttistics agency implement an accountability mechanism that can hold actors to account if they fail to meet the AI responsibility standards."
     ],
     [
      "AI system use review",
      "Data users and producers institute a regular (e.g., annual) cycle to review their use of AI systems."
     ]
    ],
    [
     [
      "Review of AI standards",
      "The coordinating entity institutes a regular (e.g., annual) review cycle for all of its AI-related standards and operating procedures."
     ],
     [
      "AI use transparency",
      "Data users and producers make clear documentation on all use of AI applications available to the wider ecosystem."
     ]
    ]
   ]
  },
  {
   "code": "C.1.4",
   "label": "C.1.4 | Security",
   "members": [
    "C.1.4"
   ],
   "actions": [
    [
     [
      "Data security training",
      "The coordinating entity, in collaboration with the national statistics agency and data producers, organises basic training sessions on the importance of data security."
     ],
     [
      "Data security communication materials",
      "The coordinating entity, in collaboration with the national statistics agency and data producers, develops communication materials on the importance of data security."
     ],
     [
      "Assign responsibility for data security",
      "Data producers and users identify individual staff members within their organisations who are responsible for secure data handling."
     ]
    ],
    [
     [
      "Best practices",
      "The coordinating entity identifies and shares best practices for formal data security mechanisms."
     ],
     [
      "Adoption of formal security mechanisms",
      "Data users and producers implement formal security mechanisms such as encryption, access controls, version control, audits, and backups."
     ]
    ],
    [
     [
      "Review of data security protocols",
      "The coordinating entity regularly reviews and updates standard data security protocols."
     ],
     [
      "Data security audits",
      "The national statistics agency or another designated actor ensures compliance with data security protocols through audits or another official enforcement mechanism."
     ],
     [
      "Incident processes",
      "Data users and producers implement formal incident detection and response processes."
     ],
     [
      "Coordinated security practices",
      "The coordinating entity supports data users and producers in setting up coordinated security practices."
     ]
    ],
    [
     [
      "Continuous updates",
      "Data users and producers continuously update their data security measures."
     ],
     [
      "Advanced security architectures",
      "Data users and producers implement advanced security architectures (e.g., zero-trust)"
     ],
     [
      "Threat intelligence",
      "The coordinating entity provides ecosystem-wide threat intelligence and risk analysis."
     ]
    ]
   ]
  },
  {
   "code": "C.1.5",
   "label": "C.1.5 | Privacy",
   "members": [
    "C.1.5"
   ],
   "actions": [
    [
     [
      "Review privacy processes",
      "The coordinating entity reviews existing data sharing and consent processes to align with local data protection regulations (e.g., EU GDPR)."
     ]
    ],
    [
     [
      "Development of standard privacy protocols",
      "The national statistics agency develops guidance and standard data sharing and consent protocols that meet all relevant legal and ethical standards; including clear provisions for privacy, consent, data ownership, transparency, and secure handling of data."
     ],
     [
      "Adoption of privacy standards",
      "Individual data users and producers adopt all relevant legal and ethical standards for data sharing and consent, for example by adopting standardised processes."
     ],
     [
      "Data sharing training",
      "The coordinating entity organises regular (e.g., twice-yearly) training sessions for partner staff on data sharing agreements."
     ]
    ],
    [
     [
      "Data privacy audits",
      "The national statistics agency conducts regular audits of data users and producers to verify full compliance with legal and ethical data privacy standards."
     ]
    ],
    [
     [
      "Shaping international best practices",
      "The coordinating entity and national statistics agency contribute to shaping international best practices by sharing appproaches and innovations."
     ],
     [
      "Cross-border alignment",
      "The coordinating entity, national risk management agency, and national statistics agency coordinate with counterparts in neighbouring countries to ensure that data privacy standards are aligned."
     ]
    ]
   ]
  },
  {
   "code": "C.2.1",
   "label": "C.2.1 | Data ecosystem strategy and vision",
   "members": [
    "C.2.1"
   ],
   "actions": [
    [
     [
      "Strategy document",
      "The coordinating entity and national risk management agency develop a strategic document that outlines the goal of collaboration and the importance of data quality and accessibility."
     ],
     [
      "Strategy endorsement",
      "Data users and producers endorse the strategic document."
     ]
    ],
    [
     [
      "Strategy operationalisation",
      "Ecosystem participants allocate individual responsibilities within the national data strategy among themselves."
     ],
     [
      "Common data standards",
      "The coordinating entity, in collaboration with the national statistics agency and data producers, identifies and enforces applicable data standards."
     ]
    ],
    [
     [
      "Strategy updates",
      "The coordinating entity establishes a regular cycle by which the data strategy is updated (e.g., once every 2 years)."
     ]
    ],
    [
     [
      "Dedicated government unit",
      "The government dedicates or empowers a unit within the disaster management agency or statistics agency to coordinate the DRR data strategy and the use of common data standards."
     ],
     [
      "Continuous strategy updates",
      "The coordinating entity adopts a strategy review process that allows the data strategy to be updated in response to developments and opportunities rather than on a fixed cycle."
     ]
    ]
   ]
  },
  {
   "code": "C.2.2",
   "label": "C.2.2 | Dedicated budget",
   "members": [
    "C.2.2"
   ],
   "actions": [
    [
     [
      "Small-scale funding",
      "The national risk management agency and coordinating entity introduce small-scale, event-based funding to incentivise data sharing and collaboration among ecosystem actors."
     ]
    ],
    [
     [
      "Dedicated data sharing budget lines",
      "The national risk management agency or national statistics agency allocates budget lines to supporting the development of standardised data-sharing processes."
     ],
     [
      "Dedicated coordination staffing",
      "The national risk management agency dedicates staff to coordinating functions within the data ecosystem."
     ],
     [
      "Dedicated data production staffing",
      "Each data producer assigns at least one staff role to primarily do data work."
     ]
    ],
    [
     [
      "Dedicated training budgets",
      "Government entities allocate budget lines for staff training on data skills."
     ],
     [
      "Funding for data infrastructure",
      "The national risk management agency, in collaboration with the national statistics agency, allocates sustained funding for building and maintaining secure data infrastructure."
     ]
    ],
    [
     [
      "Long-term human investment",
      "The national disaster risk management agency, national statistics agency, and international donors commit funding for sustained, advanced analytics training and cross-sector fellowships."
     ],
     [
      "Long-term infrastructure investment",
      "The national disaster management and data producers allocate long-term budgets to continuous data infrastructure upgrades."
     ]
    ]
   ]
  },
  {
   "code": "C.2.3",
   "label": "C.2.3 | Incentive mechanisms for ecosystem contributions",
   "members": [
    "C.2.3"
   ],
   "actions": [
    [
     [
      "Data sharing promotion",
      "The national risk management agency publicly promotes the importance of data sharing."
     ]
    ],
    [
     [
      "Recognition of data sharing",
      "The national risk management agency acknowledges the contributions made to data sharing by local staff and organisations."
     ]
    ],
    [
     [
      "Strategy inclusion",
      "The national risk management agency embeds data sharing and collaboration in its official disaster risk management strategies."
     ],
     [
      "Incentive-based promotion",
      "The national risk management agency or coordinating body incentivises data sharing and automation, e.g., through recognition programmes or performance-based grants."
     ]
    ],
    [
     [
      "Formal funding",
      "The national risk management agency includes grants and other funding mechanisms for data-sharing initiatives."
     ],
     [
      "Formal procedures",
      "The national disaster management embeds formalised procedures and accountability mechanisms for data collection and sharing in its official SOPs."
     ]
    ]
   ]
  },
  {
   "code": "C.3.1",
   "label": "C.3.1 | Community engagement (including local, vulnerable, and diverse populations)",
   "members": [
    "C.3.1"
   ],
   "actions": [
    [
     [
      "Local knowledge",
      "Data users and producer integrate local knowledge into risk assessments."
     ],
     [
      "Early warning message testing",
      "Data producers conduct testing in local communities to understand the information gaps for early warning messages."
     ]
    ],
    [
     [
      "Feedback mechanisms",
      "Data producers establish formal feedback mechanisms for communities where they operate."
     ],
     [
      "Feedback mechanism SOPs",
      "The coordinating entity develops standard operating procedures for collecting and responding to feedback from local communities."
     ]
    ],
    [
     [
      "Local feedback",
      "Data producers involve local community feedback and insights throughout the data cycle."
     ],
     [
      "Minimum standards for participation",
      "The coordinating entity creates minimum standards for participatory processes with local communities."
     ]
    ],
    [
     [
      "Diverse participation",
      "Data producers engage proactively with people with diverse backgrounds to ensure that their insights shape data practices and disaster response strategies."
     ],
     [
      "Guidance for diverse participation",
      "The coordinating entity develops guidance for data producers to incorporate insights from diverse groups of people in their everyday practices."
     ],
     [
      "Closed feedback loop",
      "Data producers feed insights reached with local communities back to those communities, creating a closed feedback loop."
     ]
    ]
   ]
  },
  {
   "code": "C.3.2",
   "label": "C.3.2 | Communication, Inter-agency collaboration & partnerships",
   "members": [
    "C.3.2"
   ],
   "actions": [
    [
     [
      "Directory",
      "The coordinating entity creates a shared contact directory with focal points of all organisations within the data ecosystem."
     ],
     [
      "Communication channel",
      "The coordinating entity creates a communication channel where actors can request and share information."
     ]
    ],
    [
     [
      "Encouraging communication",
      "Ecosystem actors communicate actively in established communication channels, thereby encouraging other actors to do so, too."
     ],
     [
      "Partnerships",
      "The coordinating entity establishes official partnerships with academia, non-governmental, and private sector organisations."
     ]
    ],
    [
     [
      "Coordination meetings",
      "The coordinating entity establishes regular coordination meetings for all actors within the data ecosystem."
     ],
     [
      "Working groups",
      "The coordinating entity, in collaboration with co-hosts from ecosystem members, establishes working groups allowing actors with shared interests to meet regularly."
     ],
     [
      "Strategic partnerships",
      "The coordinating entity establishes a consistent pattern of meetings with strategic parners and other external bodies."
     ],
     [
      "Feedback loop cycle",
      "Data producers institute a cycle of user review/feedback loops, organising focus group discussions and listening sessions to obtain feedback from data users."
     ]
    ],
    [
     [
      "Full strategic partnerships",
      "The coordinating entity completes a review to ensure that it has strategic partnerships, including regular meetings and protocols, with all relevant national and international institutions. It establishes those that are missing."
     ],
     [
      "Consultation in data project design",
      "All data producers design their data projects in consultation with the rest of the ecosystem."
     ]
    ]
   ]
  }
 ],
 "indicators": [
  {
   "id": "A.1.1",
   "name": "Roles are known & identified, for all actors",
   "row": 7,
   "dim": "A",
   "sub": "A.1",
   "phases": [
    "Actors are unable to identify and define role of key government agencies and organizations in the ecosystem.",
    "The key actors in the ecosystem have been identified by e.g. the National Disaster Risk Management Authority/Agency ( NDRMA), but the roles of key government agencies and organizations are not always defined through official/legal mechanisms",
    "An institutional/formal framework defines the roles and responsibilities of government agencies, civil society organizations, and other actors that should be involved in the ecosystem.",
    "The institutional framework that defines the roles and responsibilities of the actors in the ecosystem is fully endorsed and operationalized. (the formal governance is also the real governance in practice)",
    "A dynamic, collaborative, and continuously evolving data ecosystem where all actors—government and non-government, including private sector—jointly innovate, adapt their roles, and drive transformative, system-wide improvements beyond the formal institutional framework."
   ],
   "actions": [
    [
     [
      "Identify key actors and relationships",
      "The coordinating entity uses the stakeholder mapping exercise that was done for the current maturity assessment to identify key actors and to begin documenting their roles and responsibilities."
     ],
     [
      "Connect actors",
      "The coordinating entity organises events and data-sharing initiatives to connect actors within the data ecosystem."
     ]
    ],
    [
     [
      "Institutional framework",
      "The coordinating entity, in collaboration with relevant stakeholders, develops an institutional framework that clearly defines the roles and responsibilities of all stakeholders within the data ecosystem, including the coordinating body itself."
     ],
     [
      "Develop specialised staff",
      "The coordinating entity and data producers organise and support initiatives to develop specialised staff such as data analysts, infrastructure managers, or data quality experts."
     ]
    ],
    [
     [
      "Formalised roles",
      "The coordinating entity creates formalised roles within the data ecosystem. For example: data stewards and sponsors."
     ],
     [
      "Adoption of roles",
      "Ecosystem members accept and adopt the roles and responsibilites set out by the institutional framework."
     ]
    ],
    [
     [
      "Institutional framework review",
      "The coordinating entity institutes a regular (e.g. 2-yearly) review process of the institutional framework to assess whether it is still relevant and make relevant changes."
     ]
    ]
   ],
   "label": "A.1.1 | Roles are known & identified, for all actors"
  },
  {
   "id": "A.1.2",
   "name": "Roles are known & identified, for the coordinator",
   "row": 8,
   "dim": "A",
   "sub": "A.1",
   "phases": [
    "There is no national actor or government agency with a coordinating role, ensuring participation of providers and users in the ecosystem. No events or activities are organised to facilitate the production, distribution and use of disaster impact and risk data. Data exchanges happen self-facilitated.",
    "A coordinator or national lead stimulates informally data producers to share data and data users to make their data needs clear. Yet there are not yet institutional arrangements in place to support this strategy. Coordinating body (usually in the form of the ministry or national DRM authority) organises activities to promote the exchange and improvement of data.",
    "The coordinator or national lead takes a more formal role as an intermediary to increase data exchange. The coordinator organises activities to promote the exchange and improvement of data.Actors in the data ecosystem become increasingly active and take up various and complementary roles (i.e data producers, data users, intermediaries, infrastructure providers etc). Participation in the organised activities is incentivized by the government, to ensure the presence of all relevant ministries and important data producers.",
    "The coordinator or national lead not only stimulates data sharing but also ensures that data sets are cleaned, analysed, and proactively works on improving and harmonizing information processes. Participation in the organised activities is incentivized by the coordinator to ensure the presence of all relevant ministries and important data producers. Working groups or meetings are increasingly organised by stakeholders themselves, having close data relationships. The coordinator might be part of a dedicated government unit that has been mandated to help create and use shared rules for data across the system and foster collaboration across the ecosystem.",
    "The ecosystem consists of active actors with diverse and complementary roles. The data ecosystem balances self-organizing processes with a coordinated governance mechanism so that new partnerships form organically and so that there is sustainable data production and sharing, adaptive to new contexts. The coordinator or national lead actively discusses with data users how investments in data analysis capabilities can be better aligned with user needs and priorities, to get more targeted and effective enhancements."
   ],
   "actions": [
    [
     [
      "Coordinating entity",
      "The national risk management agency, in coordination with UNDRR and key data stakeholders appoint or empower a coordinating entity for DRR data."
     ],
     [
      "For example: a department within the national risk management agency, the national statistics agency, or a separate body composed of relevant stakeholders.",
      ""
     ],
     [
      "Informal data sharing talks",
      "The coordinating entity conducts informal engagement with data producers to encourage them to share data."
     ],
     [
      "Informal data use talks",
      "The coordinating entity conducts informal engagement with data users to encourage them to share their data needs."
     ]
    ],
    [
     [
      "Ecosystem activities",
      "The coordinating entity organises activities that stimulate data exchange. For example: meetings, panel discussions, conferences."
     ],
     [
      "Participation incentives",
      "The coordinating entity, UNDRR, or other key stakeholders introduce incentives to encourage active participation in coordination activities by key ministries and data providers."
     ]
    ],
    [
     [
      "Working groups",
      "Data producers and government ministries form stakeholder-led working groups that meet regularly around central themes."
     ],
     [
      "Support to working groups",
      "The coordinating entity supports stakeholder-led working groups with resources, platforms, and facilitation tools."
     ]
    ],
    [
     [
      "Working group inclusivity",
      "Working group conveners adopt policies to ensure that their platforms are inclusive and accessible to all societal groups and relevant government departments."
     ],
     [
      "Diverse working group participation",
      "Society groups and government departments participate regularly in working groups and other coordination mechanisms."
     ]
    ]
   ],
   "label": "A.1.2 | Roles are known & identified, for the coordinator"
  },
  {
   "id": "A.1.3",
   "name": "Diversity and representativeness of data users",
   "row": 9,
   "dim": "A",
   "sub": "A.1",
   "phases": [
    "Data users come only from one sector or one stakeholder category (e.g. government, like NDRMA, or non-governmental, like NGOs or humanitarian partners)",
    "The coordinator or national lead is able to identify a variety of data users and understands their data needs and capacities.",
    "The diversity of data users, their needs, capacities, and patterns of engagement with data producers are increasingly understood and reflected in ecosystem practices.",
    "Data users from diverse stakeholder groups, sectors, and geographic contexts are systematically represented in ecosystem processes, and their input demonstrably influences data priorities and practices.",
    "The data user group can organically grow or decrease in size depending on if there are more or less user needs and still be well integrated into the data ecosystem."
   ],
   "actions": [
    [
     [
      "Stakeholder mapping",
      "The coordinating entity uses this maturity assessment to map existing and potential stakeholders beyond currently engaged sectors."
     ],
     [
      "Outreach",
      "The coordinating entity reaches out to underrepresented groups from different regions and types of organisations to understand their specific data and coordination needs."
     ]
    ],
    [
     [
      "Recruit diverse stakeholders",
      "The coordinating entity actively recruits actors from a wide range of sectors, regions, and expertise areas to take part in ecosystem activities."
     ]
    ],
    [
     [
      "Recruit specialised stakeholders",
      "The coordinating entity actively recruits and incentivises actors with specialised knowledge, such as local expertise, gender dynamics, disability inclusion, and hazard-specific expertise, to be active members of the DRR data ecosystem."
     ],
     [
      "Inclusive decision making",
      "The coordinating entity and working group coordinators adopt principles for inclusive collaboration and decision making."
     ]
    ],
    [
     [
      "Diversity in formal roles",
      "The coordinating entity actively encourages diverse stakeholders to take on formal roles within the data ecosystem. For example: data steward, sponsor."
     ]
    ]
   ],
   "label": "A.1.3 | Diversity and representativeness of data users"
  },
  {
   "id": "A.1.4",
   "name": "Diversity and representativeness of data producers",
   "row": 10,
   "dim": "A",
   "sub": "A.1",
   "phases": [
    "Data producers come only from one sector (e.g. government, like NDRMA, or non-governmental, like NGOs or humanitarian partners)",
    "The coordinator or national lead is able to identify data producers, from different regions and sectors/organisation types.",
    "The coordinator or national lead is not only able to identify data producers, from different regions and sectors/organisation types, but also actively stimulates their participation in the data ecosystem through e.g. promoting and facilitating data sharing and leveraging their capacities.",
    "There is diversity and active participation among data producers, representing various regions, sectors and expertise (e.g. hazard types, gender and disability). Also, non-standard data providers, such as the private sector, join the eocsystem and share data on legitimate and impactful terms.",
    "There is a high level of diversity and participation of the data producers in the data ecosystem, representing various regions, sectors and expertise (e.g. hazard types, gender and disability)"
   ],
   "actions": [
    [
     [
      "Stakeholder mapping",
      "The coordinating entity uses this maturity assessment to map existing and potential stakeholders beyond currently engaged sectors."
     ],
     [
      "Outreach",
      "The coordinating entity reaches out to underrepresented groups from different regions and types of organisations to understand their specific data and coordination needs."
     ]
    ],
    [
     [
      "Recruit diverse stakeholders",
      "The coordinating entity actively recruits actors from a wide range of sectors, regions, and expertise areas to take part in ecosystem activities."
     ],
     [
      "Data sharing training",
      "The coordinating entity organises regular (e.g., twice-yearly) training sessions for partner staff on data sharing agreements."
     ]
    ],
    [
     [
      "Recruit specialised stakeholders",
      "The coordinating entity actively recruits and incentivises actors with specialised knowledge, such as local expertise, gender dynamics, disability inclusion, and hazard-specific expertise, to be active members of the DRR data ecosystem."
     ],
     [
      "Data strategy review",
      "The coordinating entity institutes a regular review cycle for the national DRR data strategy, which includes reviewing how ecosystem members collaborate."
     ]
    ],
    [
     [
      "Diversity in formal roles",
      "The coordinating entity actively encourages diverse stakeholders to take on formal roles within the data ecosystem. For example: data steward, sponsor."
     ]
    ]
   ],
   "label": "A.1.4 | Diversity and representativeness of data producers"
  },
  {
   "id": "A.2.1",
   "name": "Human capacity building & retention across actors (in relation to data and AI)",
   "row": 12,
   "dim": "A",
   "sub": "A.2",
   "phases": [
    "Few to no training or capacity-building efforts exist to develop or maintain data skills within NDRMA and/or government more broadly.",
    "Capacity-building efforts are initiated, but often sporadically, to improve data skills often first at the national level. They are not yet implemented across national, regional, and local levels of all relevant organizations. Therefore, digital skills remain low across the ecosystem, and retention of trained personnel is a challenge.",
    "Government and key organizations offer regular capacity-building programs and begin to provide career incentives for data specialists in NDRMA or national lead/coordinator entity. Some actors in the ecosystem can transform and analyze data, though advanced skills are still concentrated in a few institutions (and people, who are hard to retain).",
    "Human capacity building becomes increasingly institutionalized and extends from the national to the local level. The government includes capacity-building at the local level, by providing follow-up support, simple user guides, or technology (e.g., tablets) to local DRR practitioners and communities. Skilled intermediaries are present across the ecosystem, and organizations collaborate to strengthen data capabilities.",
    "The ecosystem demonstrates high-level, sustained investment in professional development. Organizations are overall highly skilled, and there is strong collaboration between specialized actors. Retention is high."
   ],
   "actions": [
    [
     [
      "Data literacy workshops",
      "The national risk management agency, national statistics agency, and UNDRR organise introductory workshops on data literacy for government staff."
     ],
     [
      "Identify local training partners",
      "The coordinating entity identifies local institutions that can co-deliver basic digital skills training."
     ]
    ],
    [
     [
      "Learning paths",
      "The coordinating entity formalises recurring data training programmes for existing members of the data ecosystem, with clear learning paths."
     ],
     [
      "Career incentives",
      "Data producers, government agencies, and other stakeholders introduce career incentives for data roles, like certifications or promotion tracks."
     ]
    ],
    [
     [
      "Training for local stakeholders",
      "The coordinating entity extends access to data training and support to local stakeholders and communities."
     ],
     [
      "Accessible tool development",
      "The coordinating entity collaborates with data producers and the national statistics agency to develop digital tools and simple guides to expand data collection and use to non-traditional data partners."
     ]
    ],
    [
     [
      "Sustained funding",
      "The national disaster risk management agency, national statistics agency, and international donors commit funding for sustained, advanced analytics training and cross-sector fellowships."
     ]
    ]
   ],
   "label": "A.2.1 | Human capacity building & retention across actors (in relation to data and AI)"
  },
  {
   "id": "A.2.2",
   "name": "Institutional capacity for data management and quality assurance",
   "row": 13,
   "dim": "A",
   "sub": "A.2",
   "phases": [
    "There is insufficient capacity or skills across the ecosystem to assess or analyze risk and disaster impacts and manage disaster-related data and information. Roles and responsibilities for data production, management and quality assurance are unclear. Impartiality and objectivity are not explicitly safeguarded. Limited transparency on how data are produced or validated. No formal review or accountability mechanisms exist.",
    "There is limited capacity within the NDRMA or coordinating entity within government to collect, manage and analyse risk and disaster and impact data. Institutional roles are partially defined but inconsistently applied. Basic transparency exists, often in response to external requests. Objectivity relies on individual professionalism rather than systems. Reviews occur irregularly and informally.",
    "Institutional mandates for data production and management are clearly established. Roles, responsibilities, and quality assurance mechanisms support impartiality, objectivity, and professional independence. Institutional arrangements for quality assurance are established, including defined quality criteria, review procedures, and quality oversight responsibilities.Regular internal reviews strengthen credibility. The government is establishing partnerships with highly skilled organisations to increase knowledge building, enhance quality assurance or recruiting people with data skills internally.",
    "Institutional mandates for data production and management are clearly established. Quality assurance responsibilities, review mechanisms, and oversight arrangements are consistently applied across data-producing organizations. Regular internal reviews strengthen credibility. Government is establishing partnerships with highly-skilled organisations to increase knowledge building or recruiting people with data skills internally.",
    "The institution is widely trusted as an impartial and authoritative data steward. Transparency and objectivity are embedded in governance and culture. Independent review mechanisms ensure high credibility and accountability. Institutional leadership actively promotes data quality across the ecosystem. The government is able to employ advanced data technologies for the collection, production, management, analysis, dissemination, and use of risk information."
   ],
   "actions": [
    [
     [
      "Training of disaster management agency staff",
      "The national risk management agency organises training sessions for its staff on collecting, managing, and interpreting risk data."
     ],
     [
      "Define data quality responsibilities",
      "The coordinating entity sets out roles and responsibilities for data quality across the data ecosystem."
     ],
     [
      "Identify staff and budgets",
      "Each data producer assigns staff and budget to support basic data activities."
     ],
     [
      "Basic transparency",
      "Data producers institute basic mechanisms for external parties to ask questions about their datasets. For example: a dedicated email address."
     ]
    ],
    [
     [
      "Training partnerships",
      "The coordinating entity establishes partnerships with skilled organisations such as universities, tech firms, and NGOs to support knowledge transfer and capacity building."
     ],
     [
      "Dedicated funding for training",
      "The national risk management agency, national statistics agency, UNDRR, and international donors dedicate budget to recurring data training in database management and data governance for technical staff."
     ],
     [
      "Institutional framework",
      "The coordinating entity, in collaboration with relevant stakeholders, develops an institutional framework that clearly defines the roles and responsibilities of all stakeholders within the data ecosystem, including the coordinating body itself."
     ],
     [
      "Document data production processes",
      "Data producers create clear documentation on their data production and validation processes."
     ],
     [
      "Data sharing training",
      "The coordinating entity organises regular (e.g., twice-yearly) training sessions for partner staff on data sharing agreements."
     ],
     [
      "Internal review",
      "Data producers conduct an ad hoc review of their data production and quality processes."
     ]
    ],
    [
     [
      "Leverage training partnerships",
      "Data producers and users access technical partnerships with skilled organisations such as universities, tech firms, and NGOs to organise joint training programmes, mentorships, and other collaborations."
     ],
     [
      "Institutionalise professional development",
      "The coordinating entity collaborates with relevant stakeholders to consolidate individual training opportunities into consistent and formalised professional development pathways."
     ],
     [
      "Safeguards for independence",
      "Data producers develop internal standards and expectations around impartiality and professional independence around data production."
     ],
     [
      "External peer review",
      "Data producers collaborate to conduct peer reviews of each other's data quality processes on a regular basis (e.g., once ever two years), overseen by the coordinating entity."
     ],
     [
      "Institutional performance monitoring",
      "Data producers institute a regular (e.g., annual) cycle of internal quality reviews."
     ],
     [
      "Collect and publish lessons learned",
      "The coordinating entity gathers lessons learned from the partners' annual data reviews and meetings and disseminates the resulting knowledge among data producers."
     ]
    ],
    [
     [
      "Advanced skills for government agencies",
      "The coordinating entity collaborates with skilled organisations to equip government institutions with the tools, infrastructure, and expertise needed to independently apply advanced technologies to the full data lifecycle."
     ],
     [
      "Review and share innovations",
      "The coordinating entity produces a regular (e.g., annual) review of emergenging innovations in DRR data and how those could be applied to their specific context."
     ]
    ]
   ],
   "label": "A.2.2 | Institutional capacity for data management and quality assurance"
  },
  {
   "id": "A.2.3",
   "name": "Institutional readiness for responsible AI use",
   "row": 14,
   "dim": "A",
   "sub": "A.2",
   "phases": [
    "There is hardly any use of AI apart from maybe a few of the everyday type of applications (such as drafting and proofreading text, summarization, search and information retrieval, translation, visual generation) through the mainstream AI software services such as Microsoft Copilot or ChatGPT. Organizations have limited awareness of potential AI applications for risk and disaster data, and there are no dedicated skills, guidance, or institutional arrangements to support responsible AI use.",
    "There is limited AI-capacity among actors to collect, manage and analyse hazard and disaster event, and losses and damages data. A small number of organizations are experimenting with AI applications, but skills, resources, governance arrangements, and institutional support remain limited.",
    "There is growing AI capacity among actors, and AI tools are increasingly used to support risk and disaster data workflows. Initial governance arrangements and guidance for the responsible use of AI are emerging, although implementation remains uneven across organizations.",
    "AI capabilities are integrated across institutions, with standardized tools, governance arrangements, and skilled staff enabling consistent use in data collection, management, and analysis. Organizations have established guidance and oversight mechanisms for the responsible use of AI and are beginning to coordinate approaches across the ecosystem.",
    "Advanced AI and big data methods are systematically used across the ecosystem. AI is mainstreamed and harmonized in the collection, management, and analysis of risk and impact data. Responsible AI principles are embedded in institutional practice, and organizations continuously evaluate, improve, and adapt AI applications to maximize benefits while managing risks."
   ],
   "actions": [
    [
     [
      "AI workshops",
      "The coordinating entity organises introductory workshops on AI for ecosystem members."
     ]
    ],
    [
     [
      "AI partnerships",
      "The coordinating entity forges partnerships with key AI companies, hosting regular meetings between AI companies and ecosystem members."
     ],
     [
      "AI procurement",
      "Data users and producers procure AI tools for use in their work."
     ],
     [
      "AI standards",
      "The coordinating entity and the national statistics agency develop clear standards and guidance around the use of AI in data production and usage."
     ]
    ],
    [
     [
      "Leverage AI partnerships",
      "Data producers and users leverage partnerships with AI companies to develop methodologies to improve data analysis and automation."
     ],
     [
      "AI tool discounts",
      "The coordinating entity negotiates financial discounts with commercial AI partners to increase access to AI tools among ecosystem members."
     ],
     [
      "AI guidance",
      "The coordinating entity and the national statistics agency compile advanced guidance on how AI can be used in data analysis and automation for DRR."
     ]
    ],
    [
     [
      "Advanced AI skills",
      "The coordinating entity collaborates with AI companies and skilled organisations to set up formal learning pathways in advanced AI skills and technologies."
     ],
     [
      "Responsibly integrate AI throughout",
      "All ecosystem actors collaborate to integrate the responsible use of AI throughout the DRR data cycle, including data collection, management, and analysis."
     ]
    ]
   ],
   "label": "A.2.3 | Institutional readiness for responsible AI use"
  },
  {
   "id": "A.2.4",
   "name": "Process quality",
   "row": 15,
   "dim": "A",
   "sub": "A.2",
   "phases": [
    "Data collection and handling processes are largely undocumented and opaque. Methods vary across actors and rely on individual practice. Limited checks exist to detect errors. Ethical and sustainability considerations are not systematically addressed.",
    "Basic documentation of data sources and methods exists for some datasets. Error checking occurs sporadically, often after problems are identified. Methods reflect practice rather than standards. Ethical considerations are applied inconsistently.",
    "Data sources, methods, and workflows are documented and visible to users. Standard operating procedures guide data handling and validation. Methods align with recognized best practice. Processes consider cost-efficiency and ethical data use.",
    "Processes are standardized, quality-controlled, and routinely audited. Automated validation and error-checking are embedded in workflows. Methods are regularly reviewed and updated to reflect evolving best practice. Ethical safeguards and sustainability are actively monitored.",
    "Processes are fully transparent, reproducible, and continuously improved. Advanced systems minimize errors across the full data lifecycle. Best practice methods, ethics, and sustainability are institutionally embedded. Formal review mechanisms drive innovation and long-term system resilience."
   ],
   "actions": [
    [
     [
      "Standardised templates",
      "The coordinating entity develops standardised data collection and reporting templates."
     ],
     [
      "Document data cycles and methods",
      "The coordinating entity documents all regular data collection cycles and methods within the ecosystem."
     ],
     [
      "Basic error checks",
      "Data producers introduce basic error checking procedures in their data collection and production cycles."
     ],
     [
      "Ethics resources",
      "The coordinating entity compiles and shares recommendations on ethical data consideration."
     ]
    ],
    [
     [
      "Publish data cycles and methods",
      "Data producers and the coordinating entity publish documentation on data cycles methods to the data ecosystem."
     ],
     [
      "Standard operating procedures",
      "Data producers introduce clear SOPs with documented steps for data cleaning, handling, and validation."
     ],
     [
      "Feedback sessions",
      "The coordinating entity organises regular meetings (e.g., quarterly focus group discussions, listening sessions) between data providers and users to enable feedback."
     ]
    ],
    [
     [
      "Process audits",
      "Data producers introduce regular (e.g., annual) audits of their data cleaning, handling, and validation processes."
     ],
     [
      "Automated validation",
      "Data producers introduce automated validation and error-checking processes into their workflows."
     ],
     [
      "Methodological review",
      "Data producers introduce regular (e.g., annual) reviews of their data collection and validation methods, including ethical considerations."
     ],
     [
      "Data process sharing sessions",
      "The coordinating entity organises a regular (e.g., annual) meeting at which data partners discuss their methodologies and lessons learnt. Findings are shared in a report."
     ]
    ],
    [
     [
      "Process transparency",
      "Data producers publish documentation on all relevant parts of their data collection and validation processes."
     ]
    ]
   ],
   "label": "A.2.4 | Process quality"
  },
  {
   "id": "B.1.1",
   "name": "Data accessibility",
   "row": 18,
   "dim": "B",
   "sub": "B.1",
   "phases": [
    "Data are difficult to discover and access, often stored in isolated systems or personal files. Formats are inconsistent or unsuitable for reuse. Metadata is largely absent. Access depends on informal relationships rather than defined processes. Costs, if applicable, are unclear, negotiated on a case-by-case basis, or not publicly communicated.",
    "Some data are accessible upon request, typically after events or reporting deadlines. Basic dissemination channels exist, but discoverability remains limited. Metadata is partial or inconsistent. Access procedures are manual and slow. Applicable fees or access conditions may exist but are not consistently documented or communicated. While digital records may exist, data are frequently disseminated as static reports (PDF), summary tables, paper records, or other formats (such as printed map instead of GIS file) that limit direct reuse.",
    "Data are systematically catalogued and accessible through defined platforms or repositories. Standardized digital formats are commonly used, replacing reliance on paper records and static reports. Data are increasingly available through structured databases and spreadsheets, or geospatial data formats that support reuse. Metadata is routinely provided to support discovery and interpretation. User access processes are documented and predictable. Access conditions, licensing requirements, and any associated fees are clearly communicated.",
    "Data are easily discoverable and accessible through interoperable systems and open platforms. Standardized formats, comprehensive metadata, and user support services are in place. Access costs, if any, are affordable and transparent. Fees, where applicable, do not create unnecessary barriers to legitimate data use. Accessibility is regularly monitored and improved based on user needs.",
    "Data are proactively disseminated through integrated, user-centric platforms. Access is seamless, near real-time, and tailored to diverse users. Rich metadata, APIs, and advanced support services enable wide reuse. Accessibility actively drives innovation, decision-making, and public value. Access conditions are designed to maximize public value. Data are openly available where appropriate, and any cost recovery mechanisms are transparent, justified, and minimize barriers to access and reuse."
   ],
   "actions": [
    [
     [
      "Shared inventory",
      "The coordinating entity, in collaboration with the data producers, creates a shared inventory of the key datasets each actor holds (name, owner, subject, format). They establish a centralised way to request these datasets, such as a shared inbox or a focal point."
     ],
     [
      "Data sharing agreement",
      "The coordinating entity creates a basic data sharing agreement which users sign when requesting data."
     ]
    ],
    [
     [
      "Mentoring scheme",
      "Data producers, in collaboration with the coordinating entity, establish a mentoring scheme to encourage data accessibility among non-traditional data partners."
     ],
     [
      "Upload data",
      "Data producers upload all key datasets to a shared platform, with relevant metadata. Where data security restrictions apply, data producers upload a description of the dataset with instructions on whom to contact to access the data."
     ],
     [
      "Metadata standards",
      "The coordinating entity sets and clarifies metadata standards across the data ecosystem."
     ],
     [
      "Other data conventions",
      "The coordinating entity identifies conventions that will allow datasets across the ecosystem to interact. Data producers adopt these conventions in their core datasets."
     ]
    ],
    [
     [
      "New user identification",
      "Data producers ask new users of their data who they are and what they intend to use the data for."
     ],
     [
      "Communicate fees and requirements",
      "Data producers and stewards create communication materials around access conditions, licensing requirements, and any associated fees."
     ],
     [
      "Adapt historic datasets",
      "Coordinators and data producers identfiy all historic datasets that could fit gaps in the data ecosystem and apply data standards to make them available to partners, adding them to a centralised platform."
     ]
    ],
    [
     [
      "Language representation",
      "Data producers translate data, metadata, and other information on datasets into main national languages."
     ],
     [
      "Continuous usage feedback",
      "Data producers institute a regular cycle (e.g., quarterly) where they proactively survey data users on what they have used their data for."
     ],
     [
      "Automated updates",
      "The coordinating entity supports data producers in automating updates to their datasets, increasing the speed at which data can be available."
     ],
     [
      "Funding of public data",
      "The coordinating body, government agencies, and donors collaborate to fund public access to relevant datasets."
     ],
     [
      "Removing barriers",
      "Data producers conduct a review of barriers to accessing data, including conditions and fees, and remove them where possible."
     ]
    ]
   ],
   "label": "B.1.1 | Data accessibility"
  },
  {
   "id": "B.1.2",
   "name": "Data availability",
   "row": 19,
   "dim": "B",
   "sub": "B.1",
   "phases": [
    "Data required for decision-making is largely unavailable. Existing datasets are fragmented, poorly documented, or known only to a limited number of actors. Significant information gaps exist.",
    "Some priority datasets are available, often collected in response to specific events, projects, or reporting requirements. Availability is uneven across themes, locations, or organizations, and substantial gaps remain.",
    "Most core datasets on impact and risk exist and are produced on an ongoing basis by actors with defined responsibilities, rather than only for specific events, projects, or reporting requirements. Remaining gaps (e.g. for certain hazards, smaller-scale events, or historical periods) are known but not yet systematically addressed.",
    "All core datasets exist and their continued production is secured through institutional mandates, so availability no longer depends on individual projects, staff members, or donor-funded initiatives. Historical records are consolidated into continuous time series that support baselines and trend analysis. A periodic review of missing datasets (e.g. hazards, event types, or periods for which no data are produced) guides targeted data collection to close these gaps.",
    "Data availability is comprehensive and resilient. Beyond the core datasets, complementary data exist for all relevant hazards and impact types (e.g. small-scale and slow-onset events, indirect and non-economic losses). Data production continues uninterrupted during and after major disasters. Long-term historical archives are preserved and enriched through the recovery of historical data. New data sources, such as Earth observation, citizen-generated, or private-sector data, are systematically integrated so that the range of available data expands as new hazards and risks emerge."
   ],
   "actions": [
    [
     [
      "Catalogue priority data needs",
      "The coordinating entity catalogues priority data needs to be collected."
     ],
     [
      "Identify data producers",
      "The coordinating entity identifies data producers who might be able to fill data gaps."
     ]
    ],
    [
     [
      "Sectoral data collection agreements",
      "Data producers, in collaboration with the coordinating entity, formally establish areas of operation, frequency of data collection, and responsibilities for key data sources."
     ]
    ],
    [
     [
      "Identify areas for data expansion",
      "The coordinating entity identifies remaining data gaps and data producers who could assist in filling them."
     ],
     [
      "Data use consultations",
      "The coordinating entity consults data users on what datasets they use, what they use them for, and what gaps there are in the data ecosystem on a regular basis (e.g., twice a year). They publish the results of this consultation."
     ],
     [
      "Identify funding opportunities",
      "The coordinating entity identifies opportunities to fund projects to fill the gaps in the data ecosystem and supports data producers to pursue them, collaborating on funding proposals."
     ]
    ],
    [
     [
      "Automated updates",
      "The coordinating entity supports data producers in automating updates to their datasets, increasing the speed at which data can be available."
     ]
    ]
   ],
   "label": "B.1.2 | Data availability"
  },
  {
   "id": "B.1.3a",
   "name": "Data quality: accuracy",
   "row": 20,
   "dim": "B",
   "sub": "B.1",
   "phases": [
    "Data accuracy is largely unknown. Data are frequently based on estimates, unverified reports, or inconsistent sources. Validation practices are largely absent and errors often remain undetected.",
    "Some efforts are made to verify data, typically when concerns arise or when information is questioned. Basic checks against reports or alternative sources occur, but validation remains inconsistent and unsystematic.",
    "Standard procedures exist to verify and validate data. Validation is routinely applied to key datasets using predefined methods and authoritative reference sources, although implementation may vary across actors and datasets.",
    "Data accuracy is systematically assessed through structured validation and triangulation using multiple independent or authoritative sources. Discrepancies are routinely investigated and resolved through documented procedures.",
    "High confidence exists in data accuracy across the ecosystem. Validation processes are highly standardized and increasingly automated, supported by multiple authoritative sources, transparent documentation, continuous monitoring, and regular expert review."
   ],
   "actions": [
    [
     [
      "Data cleaning guidance",
      "The coordinating entity publishes guidance for data cleaning and checking data accuracy."
     ],
     [
      "Identify priority datasets",
      "The coordinating entity, in collaboration with data producers, identifies a set of priority datasets that are used by multiple actors and could benefit from improved data quality processes."
     ],
     [
      "Support quality of priority datasets",
      "The coordinating entity supports the producers of the priority datasets with developing data cleaning processes."
     ],
     [
      "Basic data cleaning",
      "Data producers incorporate standardised data cleaning processes into their projects."
     ]
    ],
    [
     [
      "Identify datasets for expansion",
      "Together with data producers, the coordinating entity identifies at least three core, regularly updated, datasets whose impact would be increased if their geographic coverage, frequency of updates, or level of granularity (disaggregation) increased."
     ],
     [
      "Identify funding for coverage expansion",
      "The coordinating entity identifies potential opportunities to fund such increases in data coverage and works with data producers to pursue them."
     ],
     [
      "Statistical yearbook",
      "The national statistics agency publishes a statistical yearbook with relevant DRR data on a published and predictable cycle."
     ]
    ],
    [
     [
      "Standardise indicators on vulnerable groups",
      "Together with data producers, the coordinating entity identifies and disseminates a set of indicators about vulnerable groups that should consistently be included in data collection efforts and datasets."
     ],
     [
      "Formal validation protocols",
      "Together with data producers, the coordinating entity develops formal validation protocols to check accuracy and completeness of incoming data. They turn these protocols into tools."
     ],
     [
      "For example: cleaning scripts or Excel worksheets.",
      ""
     ]
    ],
    [
     [
      "Regular data quality meetings",
      "The coordinating entity establishes a cross-sector data team with staff from data producers that meets regularly to discuss quality and impact (e.g., twice a year)."
     ],
     [
      "Real-time data sources",
      "Data producers incorporate real-time data sources such as sensors and satellite feeds in data collection/dissemination projects."
     ],
     [
      "Connect with remote data collection actors",
      "The coordinating entity establishes connections with key remote data collection bodies for their context. They facilitate regular meetings and bilateral talks with these partners."
     ],
     [
      "Examples of partners: satellite companies, meteorological agencies, and agroclimatological data providers",
      ""
     ]
    ]
   ],
   "label": "B.1.3 a-f | Data quality"
  },
  {
   "id": "B.1.3b",
   "name": "Data quality: completeness",
   "row": 21,
   "dim": "B",
   "sub": "B.1",
   "phases": [
    "Many datasets lack essential fields or contain substantial missing values. Data coverage is patchy across events, hazards, sectors, locations, time periods, or actors, and there is little systematic tracking of missing information.",
    "Some essential fields are completed for selected datasets, events, or reporting processes, but gaps remain common. Completeness varies across actors, sectors, locations, or time periods, and missing data are addressed mainly on an ad hoc basis.",
    "Most essential fields are routinely completed for core datasets. Missing data are increasingly identified, documented, and followed up through defined procedures, although gaps remain for some datasets, actors, sectors, or geographic areas.",
    "Data collection is comprehensive across most priority datasets,sectors, admin levels and/or actors. Completeness is actively monitored and improved, with procedures in place to identify, flag, and address missing fields and coverage gaps.",
    "Required data fields are comprehensively populated across the ecosystem, with full coverage of all records across sectors, locations, and time periods. Completeness is systematically monitored, enforced, and continuously improved as data requirements evolve."
   ],
   "actions": [
    [
     [
      "Data cleaning guidance",
      "The coordinating entity publishes guidance for data cleaning and checking data accuracy."
     ],
     [
      "Identify priority datasets",
      "The coordinating entity, in collaboration with data producers, identifies a set of priority datasets that are used by multiple actors and could benefit from improved data quality processes."
     ],
     [
      "Support quality of priority datasets",
      "The coordinating entity supports the producers of the priority datasets with developing data cleaning processes."
     ],
     [
      "Basic data cleaning",
      "Data producers incorporate standardised data cleaning processes into their projects."
     ]
    ],
    [
     [
      "Identify datasets for expansion",
      "Together with data producers, the coordinating entity identifies at least three core, regularly updated, datasets whose impact would be increased if their geographic coverage, frequency of updates, or level of granularity (disaggregation) increased."
     ],
     [
      "Identify funding for coverage expansion",
      "The coordinating entity identifies potential opportunities to fund such increases in data coverage and works with data producers to pursue them."
     ],
     [
      "Statistical yearbook",
      "The national statistics agency publishes a statistical yearbook with relevant DRR data on a published and predictable cycle."
     ]
    ],
    [
     [
      "Standardise indicators on vulnerable groups",
      "Together with data producers, the coordinating entity identifies and disseminates a set of indicators about vulnerable groups that should consistently be included in data collection efforts and datasets."
     ],
     [
      "Formal validation protocols",
      "Together with data producers, the coordinating entity develops formal validation protocols to check accuracy and completeness of incoming data. They turn these protocols into tools."
     ],
     [
      "For example: cleaning scripts or Excel worksheets.",
      ""
     ]
    ],
    [
     [
      "Regular data quality meetings",
      "The coordinating entity establishes a cross-sector data team with staff from data producers that meets regularly to discuss quality and impact (e.g., twice a year)."
     ],
     [
      "Real-time data sources",
      "Data producers incorporate real-time data sources such as sensors and satellite feeds in data collection/dissemination projects."
     ],
     [
      "Connect with remote data collection actors",
      "The coordinating entity establishes connections with key remote data collection bodies for their context. They facilitate regular meetings and bilateral talks with these partners."
     ],
     [
      "Examples of partners: satellite companies, meteorological agencies, and agroclimatological data providers",
      ""
     ]
    ]
   ],
   "label": "B.1.3 a-f | Data quality"
  },
  {
   "id": "B.1.3c",
   "name": "Data quality: consistency",
   "row": 22,
   "dim": "B",
   "sub": "B.1",
   "phases": [
    "Data are recorded using inconsistent definitions, classifications, formats, units, or terminology. Similar concepts may be measured or documented differently across actors, datasets, locations, or time periods, making comparison and aggregation difficult.",
    "Some organizations have introduced internal standards or harmonization efforts, but they are applied inconsistently. Differences in definitions, classifications, formats, or coding practices remain common, resulting in limited comparability across actors and datasets.",
    "Common definitions, classifications, formats, and encoding schemes have been established for key datasets and are used by multiple actors. Consistency has improved substantially, although implementation remains uneven and variations still occur.",
    "Data are routinely collected, recorded, and managed using standardized definitions, classifications, formats, and procedures. Consistency is actively monitored, and mechanisms exist to identify and address discrepancies across datasets, actors, and time period",
    "Consistency is systematically enforced across the ecosystem through shared standards, controlled vocabularies, validation routines, formatting rules, and staff training. Data are highly comparable across organizations, sectors, locations, and time periods and support seamless integration and interoperability."
   ],
   "actions": [
    [
     [
      "Data cleaning guidance",
      "The coordinating entity publishes guidance for data cleaning and checking data accuracy."
     ],
     [
      "Identify priority datasets",
      "The coordinating entity, in collaboration with data producers, identifies a set of priority datasets that are used by multiple actors and could benefit from improved data quality processes."
     ],
     [
      "Support quality of priority datasets",
      "The coordinating entity supports the producers of the priority datasets with developing data cleaning processes."
     ],
     [
      "Basic data cleaning",
      "Data producers incorporate standardised data cleaning processes into their projects."
     ]
    ],
    [
     [
      "Identify datasets for expansion",
      "Together with data producers, the coordinating entity identifies at least three core, regularly updated, datasets whose impact would be increased if their geographic coverage, frequency of updates, or level of granularity (disaggregation) increased."
     ],
     [
      "Identify funding for coverage expansion",
      "The coordinating entity identifies potential opportunities to fund such increases in data coverage and works with data producers to pursue them."
     ],
     [
      "Statistical yearbook",
      "The national statistics agency publishes a statistical yearbook with relevant DRR data on a published and predictable cycle."
     ]
    ],
    [
     [
      "Standardise indicators on vulnerable groups",
      "Together with data producers, the coordinating entity identifies and disseminates a set of indicators about vulnerable groups that should consistently be included in data collection efforts and datasets."
     ],
     [
      "Formal validation protocols",
      "Together with data producers, the coordinating entity develops formal validation protocols to check accuracy and completeness of incoming data. They turn these protocols into tools."
     ],
     [
      "For example: cleaning scripts or Excel worksheets.",
      ""
     ]
    ],
    [
     [
      "Regular data quality meetings",
      "The coordinating entity establishes a cross-sector data team with staff from data producers that meets regularly to discuss quality and impact (e.g., twice a year)."
     ],
     [
      "Real-time data sources",
      "Data producers incorporate real-time data sources such as sensors and satellite feeds in data collection/dissemination projects."
     ],
     [
      "Connect with remote data collection actors",
      "The coordinating entity establishes connections with key remote data collection bodies for their context. They facilitate regular meetings and bilateral talks with these partners."
     ],
     [
      "Examples of partners: satellite companies, meteorological agencies, and agroclimatological data providers",
      ""
     ]
    ]
   ],
   "label": "B.1.3 a-f | Data quality"
  },
  {
   "id": "B.1.3d",
   "name": "Data quality: timeliness",
   "row": 23,
   "dim": "B",
   "sub": "B.1",
   "phases": [
    "Exposure and vulnerability data are largely outdated, even in dynamic contexts, such as urban areas or mobile population settings where risk conditions are dynamically changing. Data are often reported long after events occur, and updates are infrequent. There are no defined expectations or procedures regarding when data should become available or be updated.",
    "Data are usually collected following events, but reporting and updates are often delayed and inconsistent. Update schedules are largely driven by specific events, projects, or reporting requirements rather than defined operational needs. Dynamic impacts like displacement or infrastructure recovery are poorly tracked. Exposure and vulnerability data are updated but ad hoc and not regularly.",
    "Timeframes for data collection, reporting, and updates are defined for key datasets. Data are routinely updated according to established schedules, and important changes for evolving indicators (e.g., displacement, rebuilding, economic recovery) are captured within a reasonable timeframe.",
    "Data are made available and updated in line with operational requirements. Regular update cycles are supported by systematic processes that ensure evolving conditions are reflected in the data within defined timeframes. Initial impact indicators (e.g., deaths, injuries) are available rapidly, while evolving impact indicators (e.g., displacement, livelihoods) or exposure and vulnerability indicators (e.g., rapidly growing urban slum areas) are updated periodically using structured protocols.",
    "Data are continuously monitored and updated through highly efficient processes. Information is available within timelines that support both immediate operational needs and longer-term decision-making, and update mechanisms adapt dynamically as conditions evolve."
   ],
   "actions": [
    [
     [
      "Data cleaning guidance",
      "The coordinating entity publishes guidance for data cleaning and checking data accuracy."
     ],
     [
      "Identify priority datasets",
      "The coordinating entity, in collaboration with data producers, identifies a set of priority datasets that are used by multiple actors and could benefit from improved data quality processes."
     ],
     [
      "Support quality of priority datasets",
      "The coordinating entity supports the producers of the priority datasets with developing data cleaning processes."
     ],
     [
      "Basic data cleaning",
      "Data producers incorporate standardised data cleaning processes into their projects."
     ]
    ],
    [
     [
      "Identify datasets for expansion",
      "Together with data producers, the coordinating entity identifies at least three core, regularly updated, datasets whose impact would be increased if their geographic coverage, frequency of updates, or level of granularity (disaggregation) increased."
     ],
     [
      "Identify funding for coverage expansion",
      "The coordinating entity identifies potential opportunities to fund such increases in data coverage and works with data producers to pursue them."
     ],
     [
      "Statistical yearbook",
      "The national statistics agency publishes a statistical yearbook with relevant DRR data on a published and predictable cycle."
     ]
    ],
    [
     [
      "Standardise indicators on vulnerable groups",
      "Together with data producers, the coordinating entity identifies and disseminates a set of indicators about vulnerable groups that should consistently be included in data collection efforts and datasets."
     ],
     [
      "Formal validation protocols",
      "Together with data producers, the coordinating entity develops formal validation protocols to check accuracy and completeness of incoming data. They turn these protocols into tools."
     ],
     [
      "For example: cleaning scripts or Excel worksheets.",
      ""
     ]
    ],
    [
     [
      "Regular data quality meetings",
      "The coordinating entity establishes a cross-sector data team with staff from data producers that meets regularly to discuss quality and impact (e.g., twice a year)."
     ],
     [
      "Real-time data sources",
      "Data producers incorporate real-time data sources such as sensors and satellite feeds in data collection/dissemination projects."
     ],
     [
      "Connect with remote data collection actors",
      "The coordinating entity establishes connections with key remote data collection bodies for their context. They facilitate regular meetings and bilateral talks with these partners."
     ],
     [
      "Examples of partners: satellite companies, meteorological agencies, and agroclimatological data providers",
      ""
     ]
    ]
   ],
   "label": "B.1.3 a-f | Data quality"
  },
  {
   "id": "B.1.3e",
   "name": "Data quality: validity",
   "row": 24,
   "dim": "B",
   "sub": "B.1",
   "phases": [
    "Data are collected and reported using ad hoc definitions, classifications, concepts, or methodologies. Similar variables may be interpreted differently across datasets and actors, and there is little evidence that data adhere to recognized frameworks, standards, or calculation rules.",
    "Some definitions, classifications, or methodological guidance exist, but they are applied inconsistently. Organizations make limited use of recognized frameworks or standards, and adherence is not routinely verified across datasets or actors.",
    "Definitions, classifications, methodologies, and calculation rules are documented for key datasets and processes. Standard approaches are increasingly applied across actors, and adherence to agreed concepts and methods is routinely encouraged, although implementation remains uneven.",
    "Data are produced using clearly defined and consistently applied concepts, classifications, calculation rules, and methodologies. Adherence to standards is routinely reviewed and validated, and actors increasingly align their practices through shared frameworks and harmonized approaches.",
    "Data consistently conforms to validated concepts, classifications, methodologies, and calculation rules across the ecosystem. Methods are regularly reviewed, benchmarked against authoritative national and international standards, and updated as needed to ensure continued validity and comparability"
   ],
   "actions": [
    [
     [
      "Data cleaning guidance",
      "The coordinating entity publishes guidance for data cleaning and checking data accuracy."
     ],
     [
      "Identify priority datasets",
      "The coordinating entity, in collaboration with data producers, identifies a set of priority datasets that are used by multiple actors and could benefit from improved data quality processes."
     ],
     [
      "Support quality of priority datasets",
      "The coordinating entity supports the producers of the priority datasets with developing data cleaning processes."
     ],
     [
      "Basic data cleaning",
      "Data producers incorporate standardised data cleaning processes into their projects."
     ]
    ],
    [
     [
      "Identify datasets for expansion",
      "Together with data producers, the coordinating entity identifies at least three core, regularly updated, datasets whose impact would be increased if their geographic coverage, frequency of updates, or level of granularity (disaggregation) increased."
     ],
     [
      "Identify funding for coverage expansion",
      "The coordinating entity identifies potential opportunities to fund such increases in data coverage and works with data producers to pursue them."
     ],
     [
      "Statistical yearbook",
      "The national statistics agency publishes a statistical yearbook with relevant DRR data on a published and predictable cycle."
     ]
    ],
    [
     [
      "Standardise indicators on vulnerable groups",
      "Together with data producers, the coordinating entity identifies and disseminates a set of indicators about vulnerable groups that should consistently be included in data collection efforts and datasets."
     ],
     [
      "Formal validation protocols",
      "Together with data producers, the coordinating entity develops formal validation protocols to check accuracy and completeness of incoming data. They turn these protocols into tools."
     ],
     [
      "For example: cleaning scripts or Excel worksheets.",
      ""
     ]
    ],
    [
     [
      "Regular data quality meetings",
      "The coordinating entity establishes a cross-sector data team with staff from data producers that meets regularly to discuss quality and impact (e.g., twice a year)."
     ],
     [
      "Real-time data sources",
      "Data producers incorporate real-time data sources such as sensors and satellite feeds in data collection/dissemination projects."
     ],
     [
      "Connect with remote data collection actors",
      "The coordinating entity establishes connections with key remote data collection bodies for their context. They facilitate regular meetings and bilateral talks with these partners."
     ],
     [
      "Examples of partners: satellite companies, meteorological agencies, and agroclimatological data providers",
      ""
     ]
    ]
   ],
   "label": "B.1.3 a-f | Data quality"
  },
  {
   "id": "B.1.3f",
   "name": "Data quality: disaggregation",
   "row": 25,
   "dim": "B",
   "sub": "B.1",
   "phases": [
    "Disaggregation is not considered; all data is aggregated at community/settlement level, disaster event and/or sub-national level. No data is broken down by population group or other dimensions.",
    "Some data is disaggregated post-event, often manually, for limited indicators (e.g., death by sex); not systematic or consistent.",
    "Data collection tools and formats include disaggregation fields; sex and age disaggregation is common; other dimensions are emerging.",
    "Disaggregated data is routinely collected, validated, and used across multiple indicators (e.g., disability, income); analysis is institutionalized.",
    "Fully disaggregated losses and damages/impact data is collected across all relevant social categories; systems ensure usability for intersectional and equity-driven analysis, response, and reporting"
   ],
   "actions": [
    [
     [
      "Data cleaning guidance",
      "The coordinating entity publishes guidance for data cleaning and checking data accuracy."
     ],
     [
      "Identify priority datasets",
      "The coordinating entity, in collaboration with data producers, identifies a set of priority datasets that are used by multiple actors and could benefit from improved data quality processes."
     ],
     [
      "Support quality of priority datasets",
      "The coordinating entity supports the producers of the priority datasets with developing data cleaning processes."
     ],
     [
      "Basic data cleaning",
      "Data producers incorporate standardised data cleaning processes into their projects."
     ]
    ],
    [
     [
      "Identify datasets for expansion",
      "Together with data producers, the coordinating entity identifies at least three core, regularly updated, datasets whose impact would be increased if their geographic coverage, frequency of updates, or level of granularity (disaggregation) increased."
     ],
     [
      "Identify funding for coverage expansion",
      "The coordinating entity identifies potential opportunities to fund such increases in data coverage and works with data producers to pursue them."
     ],
     [
      "Statistical yearbook",
      "The national statistics agency publishes a statistical yearbook with relevant DRR data on a published and predictable cycle."
     ]
    ],
    [
     [
      "Standardise indicators on vulnerable groups",
      "Together with data producers, the coordinating entity identifies and disseminates a set of indicators about vulnerable groups that should consistently be included in data collection efforts and datasets."
     ],
     [
      "Formal validation protocols",
      "Together with data producers, the coordinating entity develops formal validation protocols to check accuracy and completeness of incoming data. They turn these protocols into tools."
     ],
     [
      "For example: cleaning scripts or Excel worksheets.",
      ""
     ]
    ],
    [
     [
      "Regular data quality meetings",
      "The coordinating entity establishes a cross-sector data team with staff from data producers that meets regularly to discuss quality and impact (e.g., twice a year)."
     ],
     [
      "Real-time data sources",
      "Data producers incorporate real-time data sources such as sensors and satellite feeds in data collection/dissemination projects."
     ],
     [
      "Connect with remote data collection actors",
      "The coordinating entity establishes connections with key remote data collection bodies for their context. They facilitate regular meetings and bilateral talks with these partners."
     ],
     [
      "Examples of partners: satellite companies, meteorological agencies, and agroclimatological data providers",
      ""
     ]
    ]
   ],
   "label": "B.1.3 a-f | Data quality"
  },
  {
   "id": "B.2.1",
   "name": "Technical and data interoperability",
   "row": 27,
   "dim": "B",
   "sub": "B.2",
   "phases": [
    "Little to no interoperability. Data is often shared through phone chats, emails, PDF's, meeting presentations or offline. Infrastructure is ad hoc and fragmented, typically relying on local or offline storage with minimal consideration of hosting models or system integration.",
    "Data may be stored in somewhat structured formats, but interoperability remains low. Sharing often happens through sharing cloud-based platforms like Google drive or Sharepoint, but access is restricted or unefficient. Basic cloud solutions may be used, but without clear governance, integration, or alignment with national systems or data management strategies.",
    "Efforts are being made to increase interoperability between systems, for example through some application programming interface ( APIs), but barriers to access still exist. Infrastructure choices (cloud, on-premise, or hybrid) are emerging and influenced by national capacity, data sovereignty considerations, and the need for more secure and reliable data management.",
    "Data interoperability is high, allowing for better integration across different systems. Interactive & live dashboards are available and real-time API's can be queried. Infrastructure is purposefully designed, often combining cloud and on-premise (hybrid) solutions to support scalability, interoperability, and secure integration across institutional systems.",
    "Data infrastructure follows global open data standards, ensuring interoperability. Data is always accessible through cloud-based platforms with seamless integration into global data ecosystems. Hosting models are fully optimized, typically leveraging hybrid or cloud-first architectures that balance national ownership and data sovereignty while supporting scalable, secure data sharing."
   ],
   "actions": [
    [
     [
      "Basic data sharing platform",
      "The coordinating entity introduces a cloud-based platform such as Sharepoint or Google Drive where actors can share data or link to data hosted elsewhere."
     ],
     [
      "Share datasets",
      "Data producers share key datasets on the cloud-based platform."
     ]
    ],
    [
     [
      "Public sharing",
      "The coordinating entity provides technical support to data producers to make their data available publicly (e.g., on the Humanitarian Data Exchange). For example, support with data cleaning and removing PII."
     ]
    ],
    [
     [
      "Data hosting support",
      "The coordinating entity provides technical support to data producers looking to host their own data, for example with setting up APIs and access methods."
     ]
    ],
    [
     [
      "Real-time data availability",
      "Data producers make their key, regularly updated, datasets available in near-real time with the use of APIs and cloud-based systems."
     ]
    ]
   ],
   "label": "B.2.1 | Technical and data interoperability"
  },
  {
   "id": "B.2.2",
   "name": "Operationalize common (meta)data standards",
   "row": 28,
   "dim": "B",
   "sub": "B.2",
   "phases": [
    "There is little or no use of common data standards across actors. Organizations collect, document, and manage data using their own definitions, classifications, formats, and metadata practices. As a result, data are difficult to compare, combine, or interpret consistently across organizations.",
    "Some organizations or projects have adopted data standards for specific datasets or activities, but implementation remains fragmented and largely organization-specific. Common definitions, classifications, metadata requirements, or data collection templates are not consistently used across actors.",
    "Common data standards have been agreed upon for key datasets, processes, or domains and are used by multiple actors. Standards increasingly guide data collection, documentation, metadata creation, and data management practices. However, implementation remains uneven and compliance is not systematically monitored across the ecosystem.",
    "Common data standards are widely adopted and consistently applied across the majority of actors and datasets. Standardized definitions, classifications, formats, and metadata improve data quality, comparability, and consistency. Adoption is no longer limited to individual organizations or datasets but is common practice across sectors and institutions",
    "Common data standards are fully institutionalized and regularly maintained through collaborative governance processes. Standards are consistently applied across sectors and organizations and evolve in response to emerging needs. The standardized use of data, metadata, classifications, and documentation enables seamless integration, interoperability, harmonized analysis, and efficient data exchange across the ecosystem."
   ],
   "actions": [
    [
     [
      "Standardise data formats",
      "The coordinating entity establishes standardised data formats (e.g., CSV, JSON, XML). Data producers ensure that all their datasets are in one of the standard data formats."
     ]
    ],
    [
     [
      "Metadata standards",
      "The coordinating entity establishes standards for metadata."
     ],
     [
      "Other data conventions",
      "The coordinating entity establishes data standards to support interoperablity of data. For example, the use of P-codes and standardised age brackets. Data producers apply these data standards to their datasets."
     ]
    ],
    [
     [
      "Context-specific conventions",
      "Together with data producers, the coordinating entity develops a set of context-specific data standards that data producers should adhere to."
     ]
    ],
    [
     [
      "All global standards",
      "Data producers adopt all relevant open data standards to ensure full interoperability across platforms."
     ]
    ]
   ],
   "label": "B.2.2 | Operationalize common (meta)data standards"
  },
  {
   "id": "B.2.3",
   "name": "Technical infrastructure and operational readiness for AI-enabled data workflows",
   "row": 29,
   "dim": "B",
   "sub": "B.2",
   "phases": [
    "Data workflows are largely manual and rely on disconnected files, spreadsheets, or standalone applications. Technical systems are insufficient to support AI-enabled workflows, and digital data are often not available in formats that can be readily used by AI tools. Reliable connectivity, computing resources, or access to AI platforms may be limited.",
    "Some technical foundations for AI-enabled workflows exist. Organizations increasingly use digital systems and may have access to cloud-based AI tools, but data remain fragmented and workflows are only partially digitized. AI is used experimentally rather than as an embedded component of operational data processes.",
    "Core data workflows are digitized and increasingly structured in ways that support AI applications. Organizations have reliable access to digital data platforms, cloud-based AI services, and sufficient connectivity and computing resources to apply AI within selected operational workflows. Technical approaches are increasingly standardized, although adoption remains uneven across actors and systems.",
    "AI-enabled workflows are routinely supported by technical systems across the ecosystem. Data pipelines, platforms, and processing environments allow AI tools to be integrated into data collection, management, analysis, and dissemination processes. Technical environments are scalable, maintained, and increasingly interoperable across organizations.",
    "AI is seamlessly embedded within routine data workflows throughout the ecosystem. Technical systems support the continuous integration of AI into data collection, processing, analysis, dissemination, and decision support. Infrastructure, platforms, and workflows are continuously optimized to support scalable, reliable, and adaptive AI-enabled operations across organizations."
   ],
   "actions": [
    [
     [
      "Access to tools",
      "The coordinating entity arranges access to basic AI tools for ecosystem members. For example, through free or discounted licences."
     ],
     [
      "Dissemination of tools",
      "Data producers disseminate AI licences and tools among their staff."
     ],
     [
      "AI workshops",
      "The coordinating entity organises introductory workshops on AI for ecosystem members."
     ]
    ],
    [
     [
      "Data legibility",
      "Data producers structure their data in a way that is machine readable and readily usable by AI models."
     ],
     [
      "AI standards",
      "The coordinating entity and the national statistics agency develop clear standards and guidance around the use of AI in data production and usage."
     ],
     [
      "AI training",
      "The coordinating entity organises training programmes on AI for ecosystem members."
     ]
    ],
    [
     [
      "AI integration",
      "Data users and producers start integrating AI tools into all data collection, management, analysis, and dissemination processes."
     ],
     [
      "Scoping system interoperability",
      "Data producers and the coordinating entity investigate how AI can serve to make systems interoperable across organisations."
     ]
    ],
    [
     [
      "Full AI integration",
      "Data producers and users integrate AI tools across all of their data operations."
     ],
     [
      "Full system interoperability",
      "Data producers and users enable a network of interconnected AI models to safely access workflows across the entire data ecosystem."
     ]
    ]
   ],
   "label": "B.2.3 | Technical infrastructure and operational readiness for AI-enabled data workflows"
  },
  {
   "id": "B.3.1",
   "name": "Applications and use cases",
   "row": 31,
   "dim": "B",
   "sub": "B.3",
   "phases": [
    "Demand for risk and impact data is minimal, unstructured, and mostly event-driven. Potential applications (impact analysis, planning, financing, early warning, recovery, resilience benchmarking) are largely unrecognized or unused.",
    "Actors acknowledge the importance of risk and impact data, but demand emerges reactively in response to disasters, donor requests, or specific projects. Use is uneven across applications and sectors, with limited attention to inclusive or gender-responsive needs.",
    "Data requirements for key applications are defined across institutions and documented in strategies, guidelines, or procedures. Demand is clearer and more consistent, but integration into decision-making remains partial and uneven.",
    "Demand for risk and impact data is embedded in planning cycles, financing workflows, early warning and early action protocols, and recovery processes across sectors. Users proactively refine and regularly use data needs, including for inclusive and gender-responsive applications.",
    "Data demand is anticipatory, co-created across sectors, and drives innovation in modelling, climate foresight, resilience financing, and adaptive governance. Actors continuously evolve their data needs to support system-wide resilience transformation and differentiated impact understanding."
   ],
   "actions": [
    [
     [
      "Basic data training",
      "The coordinating entity organises regular training for partner staff on basic data handling and interpretation skills."
     ],
     [
      "Internal dashboards",
      "Each data producer creates a dashboard with their data for internal use."
     ]
    ],
    [
     [
      "Analytical training",
      "The coordinating entity organises regular training for partner staff on statistical analysis and data-driven monitoring."
     ],
     [
      "On-demand analysis",
      "The coordinating entity creates an on-demand service for more advanced analytics such as statistical analysis and combining different datasets."
     ],
     [
      "Shareable dashboards",
      "Each data producer ensures the full range of their shareable data is available through dashboards and other methods to allow users to interact with it."
     ],
     [
      "Identify underutilised data sources",
      "The coordinating entity conducts a regular review of all available data to identify underutilised data sources and promotes their use."
     ],
     [
      "Identify decision-making processes lacking data",
      "Each actor identifies decision-making processes within their organisation that do not integrate relevant data and makes a plan to address this issue."
     ]
    ],
    [
     [
      "Hackathons",
      "The coordinating entity organises regular hackathons among partners to develop new data applications and capabilities."
     ],
     [
      "Identify funding for policy analysis",
      "The coordinating entity, along with key partners, identify funding and capacity-building opportunities for longer-term policy analysis."
     ],
     [
      "Consultation during strategic planning",
      "Partners in the data ecosystem consult the coordinating entity and data producers when conducting strategic planning, to ensure that data is used throughout."
     ],
     [
      "Meeting on resource allocation",
      "The coordinating entity organises a regular (e.g., annual) meeting to identify how data can be used to optimise resource allocation across the ecosystem. They publish the findings."
     ]
    ],
    [
     [
      "Funding for advanced analytics",
      "Data producers allocate funding to advanced analytical work such as predictive modelling and scenario planning."
     ],
     [
      "Joint scenario planning",
      "The coordinating entity, in collaboration with the humanitarian coordination structure in country, organises a regular (e.g., annual) meeting for partners to conduct joint scenario planning using the available data."
     ],
     [
      "Impact measurement framework",
      "The coordinating entity develops a measurement framework to track and evaluate the impact of data-driven initiatives. Data producers adopt this framework."
     ],
     [
      "Data use review cycles",
      "Data producers set up regular cycles to review the use and impact of their data and to make adjustments."
     ]
    ]
   ],
   "label": "B.3.1 | Applications and use cases"
  },
  {
   "id": "B.3.2",
   "name": "Supply meets demand",
   "row": 32,
   "dim": "B",
   "sub": "B.3",
   "phases": [
    "Data supply is fragmented, making it difficult for organizations to find or access data. There is no coordination between data producers and users, and no mechanisms to understand or respond to information gaps and needs. Data are often unavailable, difficult to access, untimely, or provided at too aggregated levels.",
    "Organizations begin to recognize gaps between data supply and demand, but react ad hoc. Some users can obtain the data they need, although access, timeliness, and level of detail remain inconsistent. Feedback loops are informal and rarely lead to improvements.",
    "Users can generally find what data they need. Data producers respond to known demands, though not always proactively. Data are increasingly provided in a timely manner and at appropriate levels of detail. Basic feedback mechanisms exist, helping to gradually align supply with demand.",
    "Data supply is well-coordinated across organizations, with clear channels for access and regular updates based on user needs. Most users can reliably obtain relevant data in the required timeframe and level of detail. Feedback mechanisms are institutionalized, and data producers actively engage with users to refine and improve offerings.",
    "Data supply is fully demand-driven and anticipates evolving user needs. Users can easily discover, access, and obtain the data they require, when they need it and at the level of detail required for decision-making. Continuous feedback and monitoring ensure that data provision remains aligned with current and emerging demands."
   ],
   "actions": [
    [
     [
      "Identify data users and producers",
      "The coordinating entity consults with all partner organisations to identify 1) departments within the organisations that are data users, 2) departments that are data producers, and 3) what data they produce and use."
     ],
     [
      "Unmet data needs dialogue",
      "Using this information, the coordinating entity initiates informal dialogue between partners to discuss unmet data needs."
     ]
    ],
    [
     [
      "Survey about unmet data needs",
      "The coordinating entity conducts a survey among partners to solicit unmet data needs. They publish the results of this survey."
     ],
     [
      "Data ecosystem map",
      "The coordinating entity maps all data users and producers in the ecosystem and publishes this information."
     ]
    ],
    [
     [
      "Unmet data needs meeting",
      "The coordinating entity organises a regular (e.g., annual) meeting to discuss unmet data needs, share experiences, and encourage collaboration."
     ],
     [
      "Feedback loop cycle",
      "Data producers institute a cycle of user review/feedback loops, organising focus group discussions and listening sessions to obtain feedback from data users."
     ]
    ],
    [
     [
      "Data usage trend review",
      "The coordinating entity organises a regular (e.g., annual) review of the data ecosystem to identify future data needs and analyse trends in data needs/usage over the years."
     ],
     [
      "Consultation in data project design",
      "All data producers design their data projects in consultation with the rest of the ecosystem."
     ],
     [
      "Feedback loops at project level",
      "Data producers institute feedback loops with data users and community groups in each individual data project."
     ]
    ]
   ],
   "label": "B.3.2 | Supply meets demand"
  },
  {
   "id": "C.1.1",
   "name": "Trust among ecosystem actors",
   "row": 35,
   "dim": "C",
   "sub": "C.1",
   "phases": [
    "Ecosystem is fragmented, with little to no trust among actors.",
    "Coordination mechanisms improve communication and stimulate cooperation between fragmented actors. Trust may exist only among certain groups of actors (e.g., government institutions), but not across the broader ecosystem.",
    "Coordination mechanisms reduce barriers to collaboration by improving transparency, communication, and mutual understanding. Trust increasingly extends across sectors, organizations, and administrative levels.",
    "Coordinating bodies foster transparent and inclusive participation in data collection, analysis, and use. Trust is well established across organizations and stakeholder groups, enabling routine collaboration and collective action on shared data challenges and opportunities.",
    "High levels of trust underpin a dynamic, integrated, and continuously evolving data ecosystem. Actors routinely collaborate, share data, and jointly address emerging challenges and opportunities."
   ],
   "actions": [
    [
     [
      "Connect actors",
      "The coordinating entity organises events and data-sharing initiatives to connect actors within the data ecosystem."
     ]
    ],
    [
     [
      "Recruit diverse stakeholders",
      "The coordinating entity actively recruits and engages stakeholders from a wide range of sectors, regions, and expertise areas."
     ]
    ],
    [
     [
      "Recruit specialised stakeholders",
      "The coordinating entity actively recruits and encourages actors with specialised knowledge, such as local expertise, gender dynamics, disability includion, and hazard-specific expertise, to be active members of the DRR data ecosystem."
     ]
    ],
    [
     [
      "Diversity in formal roles",
      "The coordinating entity actively encourages diverse stakeholders to take on formal roles within the data ecosystem (e.g., data steward, sponsor)."
     ]
    ]
   ],
   "label": "C.1.1 | Trust among ecosystem actors"
  },
  {
   "id": "C.1.2",
   "name": "Responsible data governance & accountability",
   "row": 36,
   "dim": "C",
   "sub": "C.1",
   "phases": [
    "There are no formal policies or procedures defining responsible data and AI use. Roles and responsibilities for data and AI management are largely undefined, leaving little basis for accountability. Actors have limited awareness of their responsibilities and of how decisions regarding data and AI use should be justified or overseen.",
    "Some teams begin developing internal data governance models and assigning individuals to oversee secure data management, but efforts are fragmented and lack coordination. Awareness of data responsibility is growing, yet most actors remain uninformed. Therefore, accountability arrangements remain fragmented and inconsistently applied.",
    "There is a clear recognition of the importance of secure and ethical data handling. Organizations across the ecosystem establish formal policies for responsible data use and security, and begin aligning these through collaboration. Accountability mechanisms are in place, though their effectiveness varies.",
    "Unified data responsibility guidelines exist and are actively maintained by designated actors. Accountability mechanisms are consistently implemented, with clearly assigned responsibilities and oversight arrangements across organizations. Compliance is monitored and enforced by national authorities. Security policies are regularly updated, and organizations work together to improve procedures and ensure consistent application across the ecosystem.",
    "Responsible data use and security are deeply embedded in the ecosystem’s culture and operations. Guidelines are widely known, consistently applied, and continuously refined through engagement with international partners. Accountability is institutionalized across the ecosystem, with organizations routinely demonstrating and reviewing their responsibilities for the use of data and AI systems and their outcomes. Actors proactively share lessons learned and best practices, fostering a transparent and accountable data environment."
   ],
   "actions": [
    [
     [
      "Catalogue security issues",
      "The coordinating entity catalogues known data security issues."
     ],
     [
      "Common data responsibility standards",
      "The coordinating entity identifies relevant existing legal and ethical data responsibility standards that ecosystem members should abide by."
     ],
     [
      "Practices that align with standards",
      "Individual members of the data ecosystem develop internal data responsibility practices that align with the common legal and ethical data responsibility standards."
     ]
    ],
    [
     [
      "Data responsibility workshops",
      "The coordinating entity, in collaboration with the national statistics agency and data producers, organises workshops where actors can share and align on responsible data practices."
     ],
     [
      "AI guidelines",
      "The national statistics agency publishes guidance on the ethical use of artificial intelligence in DRR data collection and usage."
     ]
    ],
    [
     [
      "Bespoke data responsibility standards",
      "The coordinating entity, in collaboration with the national statistics agency and data producers, develops bespoke data responsibility guidelines for the relevant context."
     ],
     [
      "Alignment with bespoke standards",
      "Individual members of the data ecosystem alogn their internal data responsiblity practices with the bespoke data responsibility guidelines."
     ]
    ],
    [
     [
      "Regular data responsibility reviews",
      "The coordinating entity institutionalises regular (e.g., twice-yearly) engagement with national and international stakeholders to review and refine data responsibility standards."
     ],
     [
      "Data responsibility campaign",
      "The coordinating entity launches a coordinated campaign to ensure all actors apply relevant data responsibility guidelines."
     ]
    ]
   ],
   "label": "C.1.2 | Responsible data governance & accountability"
  },
  {
   "id": "C.1.3",
   "name": "Responsible AI governance & accountability",
   "row": 37,
   "dim": "C",
   "sub": "C.1",
   "phases": [
    "AI-supported workflows, where used, operate without formal governance or oversight. There is little awareness of AI-specific risks, limitations, bias, explainability, or accountability. Responsibilities for AI-related decisions and outcomes are not defined, and AI use is rarely documented.",
    "Organizations are becoming aware of the need for responsible AI practices. Initial discussions, guidance, or informal review processes may exist for selected AI applications, but governance remains fragmented. Documentation, oversight, and accountability arrangements are limited and applied inconsistently.",
    "Organizations establish formal policies or guidance for responsible AI use. Roles and responsibilities for AI oversight are defined, and important AI-assisted workflows are documented. Basic procedures exist to assess risks, monitor performance, consider fairness and potential bias, and ensure appropriate human review of AI-supported decisions.",
    "Responsible AI governance is systematically implemented across organizations using AI. Standardized procedures support transparency, explainability, documentation, and risk management. Accountability arrangements are clearly defined, AI systems are routinely reviewed, and mechanisms exist to identify, mitigate, and monitor unintended impacts.",
    "The use of AI within the ecosystem is governed through comprehensive oversight arrangements. AI-enabled applications and workflows are systematically documented, monitored, and periodically reviewed for risks, limitations, fairness, and potential unintended impacts. Clear accountability mechanisms ensure that responsibilities for AI-supported decisions and outcomes are defined and consistently applied. Governance practices are continuously updated in response to emerging risks, technological developments, and evolving good practice."
   ],
   "actions": [
    [
     [
      "Document AI use",
      "Data producers and users start to document their use of AI tools in data production."
     ],
     [
      "Meetings about responsible AI",
      "The coordinating entity organises a series of meetings around responsible AI practices."
     ]
    ],
    [
     [
      "AI standards",
      "The coordinating entity and the national statistics agency develop clear standards and guidance around the use of AI in data production and usage."
     ],
     [
      "Implement AI standards",
      "Data producers and users implement the aforementioned standards to ensure responsible AI use."
     ],
     [
      "Human review",
      "Data producers and users implement measures to ensure their use of AI remains subject to appropriate human review."
     ]
    ],
    [
     [
      "Standardised procedures",
      "The coordinating entity collaborates with data users and producers to create shared procedures around transparency, explainability, documentation, and risk management."
     ],
     [
      "Accountability mechanism",
      "The coordinating entity and the national sttistics agency implement an accountability mechanism that can hold actors to account if they fail to meet the AI responsibility standards."
     ],
     [
      "AI system use review",
      "Data users and producers institute a regular (e.g., annual) cycle to review their use of AI systems."
     ]
    ],
    [
     [
      "Review of AI standards",
      "The coordinating entity institutes a regular (e.g., annual) review cycle for all of its AI-related standards and operating procedures."
     ],
     [
      "AI use transparency",
      "Data users and producers make clear documentation on all use of AI applications available to the wider ecosystem."
     ]
    ]
   ],
   "label": "C.1.3 | Responsible AI governance & accountability"
  },
  {
   "id": "C.1.4",
   "name": "Security",
   "row": 38,
   "dim": "C",
   "sub": "C.1",
   "phases": [
    "No specific controls. Data and systems are highly exposed to risks (unauthorized access, loss, misuse)",
    "Ad-hoc controls -Basic and informal security controls applied inconsistently -Limited awareness of risks and no structured approach -Security measures are reactive rather than planned",
    "Standard security frameworks (ISO 27001I SO/IEC 27001 – Information Security Management Systems (ISMS), are implemented.Core controls implemented, including: Encryption (in transit and at rest) Role-based access control Data integrity measures (version control, audits) Data availability measures (backups, redundancy)",
    "Continuous monitoring and automated response to security threats are implemented. Formal incident detection and response processes in place Security practices are coordinated across systems and, where relevant, across actors Risk management is proactive and regularly reviewed Regular security testing is conducted, including periodic penetration testing and resilience measures against threats such as, for example, Distributed Denial-of-Service (DDoS) attacks.",
    "Advanced security practices embedded across the entire data lifecycle Capabilities include: Threat intelligence and predictive risk analysis Red-teaming and regular stress testing Full DevSecOps (security integrated into development and operations) Advanced architectures (e.g. zero-trust) Security is adaptive, continuously improved, and resilient to evolving threats"
   ],
   "actions": [
    [
     [
      "Data security training",
      "The coordinating entity, in collaboration with the national statistics agency and data producers, organises basic training sessions on the importance of data security."
     ],
     [
      "Data security communication materials",
      "The coordinating entity, in collaboration with the national statistics agency and data producers, develops communication materials on the importance of data security."
     ],
     [
      "Assign responsibility for data security",
      "Data producers and users identify individual staff members within their organisations who are responsible for secure data handling."
     ]
    ],
    [
     [
      "Best practices",
      "The coordinating entity identifies and shares best practices for formal data security mechanisms."
     ],
     [
      "Adoption of formal security mechanisms",
      "Data users and producers implement formal security mechanisms such as encryption, access controls, version control, audits, and backups."
     ]
    ],
    [
     [
      "Review of data security protocols",
      "The coordinating entity regularly reviews and updates standard data security protocols."
     ],
     [
      "Data security audits",
      "The national statistics agency or another designated actor ensures compliance with data security protocols through audits or another official enforcement mechanism."
     ],
     [
      "Incident processes",
      "Data users and producers implement formal incident detection and response processes."
     ],
     [
      "Coordinated security practices",
      "The coordinating entity supports data users and producers in setting up coordinated security practices."
     ]
    ],
    [
     [
      "Continuous updates",
      "Data users and producers continuously update their data security measures."
     ],
     [
      "Advanced security architectures",
      "Data users and producers implement advanced security architectures (e.g., zero-trust)"
     ],
     [
      "Threat intelligence",
      "The coordinating entity provides ecosystem-wide threat intelligence and risk analysis."
     ]
    ]
   ],
   "label": "C.1.4 | Security"
  },
  {
   "id": "C.1.5",
   "name": "Privacy",
   "row": 39,
   "dim": "C",
   "sub": "C.1",
   "phases": [
    "No dedicated privacy processes. No adherence to global,national or local data regulations. Personal data are rarely subject to formal privacy safeguards such as consent management, data minimization, anonymization, or pseudonymization.",
    "Data sharing agreements and consent processes are being updated to ensure compliance and accountability, particularly when dealing with sensitive information. Basic measures to protect personally identifiable information (PII), including data minimization and limited anonymization or de-identification practices, begin to emerge.",
    "Privacy practices align with recognized legal and ethical standards (e.g. national and regional data protection laws and internationally accepted privacy principles that promote lawful, transparent, and accountable use of personal data). For example, the Malabo Convention (AU Convention on Cyber Security and Personal Data Protection) provides a blueprint for countries in Africa to create national data protection laws and mandates independent data protection authorities (DPAs)). Data sharing agreements and consent processes are compliant with legal standards and ethical standards, including security, privacy, consent, data ownership, and transparency. Anonymization and pseudonymization are routinely applied where appropriate to reduce privacy risks.",
    "Privacy is systematically integrated into processes through privacy-by-design approaches. Automated tools support compliance and monitoring. Strong safeguards in place, including: clear data ownership and accountability; transparent data practices; adherence to principles ( informed consent, purpose limitation, data protection and security, transparency in data use) Data sharing agreements and consent processes are fully compliant with legal and ethical standards, including security, privacy, consent, transparency, data ownership, and the \"Do no harm\" principle. Anonymization, pseudonymization, and privacy impact assessments are systematically applied to datasets and systems involving personal data.",
    "Advanced Privacy-Enhancing Technologies (PETs), such as differential privacy and secure data-processing approaches, are applied where appropriate to enable privacy-preserving data use and sharing. Besides being fully compliant, data sharing and consent processes are actively shaping international best practices and fostering cross-border collaboration for innovative, interoperable responsible data exchange.Organizations actively support trusted, cross-border, and interoperable data sharing"
   ],
   "actions": [
    [
     [
      "Review privacy processes",
      "The coordinating entity reviews existing data sharing and consent processes to align with local data protection regulations (e.g., EU GDPR)."
     ]
    ],
    [
     [
      "Development of standard privacy protocols",
      "The national statistics agency develops guidance and standard data sharing and consent protocols that meet all relevant legal and ethical standards; including clear provisions for privacy, consent, data ownership, transparency, and secure handling of data."
     ],
     [
      "Adoption of privacy standards",
      "Individual data users and producers adopt all relevant legal and ethical standards for data sharing and consent, for example by adopting standardised processes."
     ],
     [
      "Data sharing training",
      "The coordinating entity organises regular (e.g., twice-yearly) training sessions for partner staff on data sharing agreements."
     ]
    ],
    [
     [
      "Data privacy audits",
      "The national statistics agency conducts regular audits of data users and producers to verify full compliance with legal and ethical data privacy standards."
     ]
    ],
    [
     [
      "Shaping international best practices",
      "The coordinating entity and national statistics agency contribute to shaping international best practices by sharing appproaches and innovations."
     ],
     [
      "Cross-border alignment",
      "The coordinating entity, national risk management agency, and national statistics agency coordinate with counterparts in neighbouring countries to ensure that data privacy standards are aligned."
     ]
    ]
   ],
   "label": "C.1.5 | Privacy"
  },
  {
   "id": "C.2.1",
   "name": "Data ecosystem strategy and vision",
   "row": 41,
   "dim": "C",
   "sub": "C.2",
   "phases": [
    "There is no clear strategy or long-term vision for the development of the data ecosystem. Data-related issues are not specifically addressed in broader policy or strategy documents, and there is little strategic consideration of topics such as data sharing, quality, interoperability, standards, or data use.",
    "While there is no comprehensive data ecosystem strategy, the importance of data for decision-making, risk and impact analysis, and ecosystem coordination is recognized in one or more policy or strategy documents. Strategic priorities such as data sharing, interoperability, or the use of common standards are acknowledged but remain fragmented.",
    "A formal strategy or policy framework for the development and use of data is in place. It outlines objectives, priorities, and institutional arrangements for strengthening the data ecosystem, including areas such as data sharing, interoperability, standards, and data management. However, the strategy is not regularly reviewed in light of evolving needs and technological developments. Strategy frameworks one can think of include national data strategies, digital government strategies, AI strategies, open data policies, National Statistical System strategies, sectoral data strategies (including disaster-risk-related strategies), or other formal policy instruments.",
    "The data ecosystem strategy is regularly reviewed and updated and provides a shared vision for ecosystem development and collaboration. It guides coordinated action across key areas such as data governance, sharing, interoperability, standards, quality, and innovation, and is aligned with broader national or sectoral policy frameworks.",
    "The ecosystem is guided by a comprehensive and actively maintained strategic vision supported by dedicated institutional mechanisms. Strategic priorities are regularly updated in response to emerging opportunities and challenges, and are aligned across national, sectoral, and international frameworks. The strategy drives sustained improvements in data sharing, governance, interoperability, standards, innovation, and responsible data use across the ecosystem."
   ],
   "actions": [
    [
     [
      "Strategy document",
      "The coordinating entity and national risk management agency develop a strategic document that outlines the goal of collaboration and the importance of data quality and accessibility."
     ],
     [
      "Strategy endorsement",
      "Data users and producers endorse the strategic document."
     ]
    ],
    [
     [
      "Strategy operationalisation",
      "Ecosystem participants allocate individual responsibilities within the national data strategy among themselves."
     ],
     [
      "Common data standards",
      "The coordinating entity, in collaboration with the national statistics agency and data producers, identifies and enforces applicable data standards."
     ]
    ],
    [
     [
      "Strategy updates",
      "The coordinating entity establishes a regular cycle by which the data strategy is updated (e.g., once every 2 years)."
     ]
    ],
    [
     [
      "Dedicated government unit",
      "The government dedicates or empowers a unit within the disaster management agency or statistics agency to coordinate the DRR data strategy and the use of common data standards."
     ],
     [
      "Continuous strategy updates",
      "The coordinating entity adopts a strategy review process that allows the data strategy to be updated in response to developments and opportunities rather than on a fixed cycle."
     ]
    ]
   ],
   "label": "C.2.1 | Data ecosystem strategy and vision"
  },
  {
   "id": "C.2.2",
   "name": "Dedicated budget",
   "row": 42,
   "dim": "C",
   "sub": "C.2",
   "phases": [
    "Little to no (financial) incentives in place to stimulate the sharing and exchange of risk and/or impact data. There are insufficient funds available for technical staff and/or trainings on (secure) data handling",
    "Some (financial) incentives in place, yet they are sporadic or event-based. Some funds for training available, yet these are sporadic or event-based",
    "Government policy formally starts allocating modest budgets to develop information sharing within the ecosystem and establishing standardized processes. Budget for a coordinating unit and trainings in database management for technical support staff is allocated.",
    "Government invests in secure technical and legal infrastructures to ensure accessibility and safety of risk and disaster data. Government systematically invests in well trained staff to ensure availability of high quality risk and disaster data.",
    "The government consistently invests well-trained staff & in secure infrastructures to ensure accessible and safe information sharing within the ecosystem."
   ],
   "actions": [
    [
     [
      "Small-scale funding",
      "The national risk management agency and coordinating entity introduce small-scale, event-based funding to incentivise data sharing and collaboration among ecosystem actors."
     ]
    ],
    [
     [
      "Dedicated data sharing budget lines",
      "The national risk management agency or national statistics agency allocates budget lines to supporting the development of standardised data-sharing processes."
     ],
     [
      "Dedicated coordination staffing",
      "The national risk management agency dedicates staff to coordinating functions within the data ecosystem."
     ],
     [
      "Dedicated data production staffing",
      "Each data producer assigns at least one staff role to primarily do data work."
     ]
    ],
    [
     [
      "Dedicated training budgets",
      "Government entities allocate budget lines for staff training on data skills."
     ],
     [
      "Funding for data infrastructure",
      "The national risk management agency, in collaboration with the national statistics agency, allocates sustained funding for building and maintaining secure data infrastructure."
     ]
    ],
    [
     [
      "Long-term human investment",
      "The national disaster risk management agency, national statistics agency, and international donors commit funding for sustained, advanced analytics training and cross-sector fellowships."
     ],
     [
      "Long-term infrastructure investment",
      "The national disaster management and data producers allocate long-term budgets to continuous data infrastructure upgrades."
     ]
    ]
   ],
   "label": "C.2.2 | Dedicated budget"
  },
  {
   "id": "C.2.3",
   "name": "Incentive mechanisms for ecosystem contributions",
   "row": 43,
   "dim": "C",
   "sub": "C.2",
   "phases": [
    "There are no organized policy, institutional, or financial incentives to encourage data sharing, collaboration, or active participation among ecosystem actors.",
    "Existing policies (such as data governance frameworks, sectoral policies, reporting mandates, or DRR policies) provide limited incentives for data sharing, collaboration, and participation. Some efforts are made to recognize or reward contributions to the ecosystem, but incentives remain fragmented and inconsistently applied.",
    "Policies and institutional arrangements increasingly encourage data sharing, collaboration, and active participation. Incentives contribute to growing engagement and adoption of agreed ecosystem practices.",
    "Policy frameworks, mandates, and incentive mechanisms actively encourage contribution, collaboration, and participation across the ecosystem. Actors are increasingly motivated to share data and adopt practices that support ecosystem goals.",
    "A coherent system of policies, incentives, and support mechanisms fosters sustained contribution, collaboration, and continuous improvement across the ecosystem. Incentives are aligned with ecosystem goals and maximize the value created through shared data and collective action."
   ],
   "actions": [
    [
     [
      "Data sharing promotion",
      "The national risk management agency publicly promotes the importance of data sharing."
     ]
    ],
    [
     [
      "Recognition of data sharing",
      "The national risk management agency acknowledges the contributions made to data sharing by local staff and organisations."
     ]
    ],
    [
     [
      "Strategy inclusion",
      "The national risk management agency embeds data sharing and collaboration in its official disaster risk management strategies."
     ],
     [
      "Incentive-based promotion",
      "The national risk management agency or coordinating body incentivises data sharing and automation, e.g., through recognition programmes or performance-based grants."
     ]
    ],
    [
     [
      "Formal funding",
      "The national risk management agency includes grants and other funding mechanisms for data-sharing initiatives."
     ],
     [
      "Formal procedures",
      "The national disaster management embeds formalised procedures and accountability mechanisms for data collection and sharing in its official SOPs."
     ]
    ]
   ],
   "label": "C.2.3 | Incentive mechanisms for ecosystem contributions"
  },
  {
   "id": "C.3.1",
   "name": "Community engagement (including local, vulnerable, and diverse populations)",
   "row": 45,
   "dim": "C",
   "sub": "C.3",
   "phases": [
    "Data is collected, analysed and disseminated without involving local communities and stakeholders.",
    "Local communities are sometimes engaged in the collection and dissemmination of data to improve the effectiveness of Early Warnings Systems and reduce the impact of disasters.",
    "Stakeholders, from rural and urban communities across the country, are making more data connections with each other. Feedback mechanisms are being put into place.",
    "Local communities are actively involved throughout the data cycle, to ensure they understand the importance of risk and impact data for DRR and EW and become part of the ecosystem.",
    "Engagement and feedback mechanisms actively involve persons with disabilities, minority groups, migrants and refugees, elder and youth, vulnerable groups, and gender-diverse populations."
   ],
   "actions": [
    [
     [
      "Local knowledge",
      "Data users and producer integrate local knowledge into risk assessments."
     ],
     [
      "Early warning message testing",
      "Data producers conduct testing in local communities to understand the information gaps for early warning messages."
     ]
    ],
    [
     [
      "Feedback mechanisms",
      "Data producers establish formal feedback mechanisms for communities where they operate."
     ],
     [
      "Feedback mechanism SOPs",
      "The coordinating entity develops standard operating procedures for collecting and responding to feedback from local communities."
     ]
    ],
    [
     [
      "Local feedback",
      "Data producers involve local community feedback and insights throughout the data cycle."
     ],
     [
      "Minimum standards for participation",
      "The coordinating entity creates minimum standards for participatory processes with local communities."
     ]
    ],
    [
     [
      "Diverse participation",
      "Data producers engage proactively with people with diverse backgrounds to ensure that their insights shape data practices and disaster response strategies."
     ],
     [
      "Guidance for diverse participation",
      "The coordinating entity develops guidance for data producers to incorporate insights from diverse groups of people in their everyday practices."
     ],
     [
      "Closed feedback loop",
      "Data producers feed insights reached with local communities back to those communities, creating a closed feedback loop."
     ]
    ]
   ],
   "label": "C.3.1 | Community engagement (including local, vulnerable, and diverse populations)"
  },
  {
   "id": "C.3.2",
   "name": "Communication, Inter-agency collaboration & partnerships",
   "row": 46,
   "dim": "C",
   "sub": "C.3",
   "phases": [
    "The eco-system is fragmented and no official partnerships are in place between actors. Communication between actors only takes place based on personal relations and requests.",
    "Data users and producers are not well networked and there is limited inter-agency collaboration, it only occurs on demand or during a project.",
    "There is a lot of communication across the ecosystem. The national NDRMA (or an intermediary) is establishing official (short term) partnerships with academia, non-governmental and private sector organisations.",
    "Communication and collaboration are well established across the ecosystem. Strategic partnerships connect key stakeholder groups, supported by regular coordination mechanisms and shared objectives. Many partnerships include formal arrangements for data sharing, interoperability, and licence sharing.",
    "Communication, collaboration, and partnerships are deeply institutionalized across the ecosystem. Strategic partnerships span national and international actors, including government, academia, civil society, humanitarian organizations, and the private sector. Partnership arrangements are routinely maintained and supported by formal mechanisms for alignment, data sharing, interoperability, and knowledge exchange."
   ],
   "actions": [
    [
     [
      "Directory",
      "The coordinating entity creates a shared contact directory with focal points of all organisations within the data ecosystem."
     ],
     [
      "Communication channel",
      "The coordinating entity creates a communication channel where actors can request and share information."
     ]
    ],
    [
     [
      "Encouraging communication",
      "Ecosystem actors communicate actively in established communication channels, thereby encouraging other actors to do so, too."
     ],
     [
      "Partnerships",
      "The coordinating entity establishes official partnerships with academia, non-governmental, and private sector organisations."
     ]
    ],
    [
     [
      "Coordination meetings",
      "The coordinating entity establishes regular coordination meetings for all actors within the data ecosystem."
     ],
     [
      "Working groups",
      "The coordinating entity, in collaboration with co-hosts from ecosystem members, establishes working groups allowing actors with shared interests to meet regularly."
     ],
     [
      "Strategic partnerships",
      "The coordinating entity establishes a consistent pattern of meetings with strategic parners and other external bodies."
     ],
     [
      "Feedback loop cycle",
      "Data producers institute a cycle of user review/feedback loops, organising focus group discussions and listening sessions to obtain feedback from data users."
     ]
    ],
    [
     [
      "Full strategic partnerships",
      "The coordinating entity completes a review to ensure that it has strategic partnerships, including regular meetings and protocols, with all relevant national and international institutions. It establishes those that are missing."
     ],
     [
      "Consultation in data project design",
      "All data producers design their data projects in consultation with the rest of the ecosystem."
     ]
    ]
   ],
   "label": "C.3.2 | Communication, Inter-agency collaboration & partnerships"
  }
 ]
};
