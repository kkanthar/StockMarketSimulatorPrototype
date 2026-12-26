// stock-profiles.js — Market research catalogue and safe rendering helpers
// for all 50 equities in the In The Black simulation.

/**
 * @typedef {Object} StockRecord
 * @property {string} ticker
 * @property {string} [name]
 * @property {string} [sector]
 * @property {number} [price]
 * @property {number} [prevPrice]
 */

/**
 * @typedef {Object} StockDependencyProfile
 * @property {string[]} industry - Suppliers, inputs, regulation, and demand drivers.
 * @property {string[]} resources - Commodities, labor, energy, capital, and data exposure.
 * @property {string[]} history - Founding context, expansions, setbacks, and pivots.
 */

/**
 * @typedef {Object} StockProfile
 * @property {string} ticker
 * @property {string} name
 * @property {string} sector
 * @property {string} description
 * @property {string} overview
 * @property {StockDependencyProfile} dependencies
 */

export const FALLBACK_PROFILE = Object.freeze({
    ticker: 'UNKNOWN',
    name: 'Unnamed Company',
    sector: 'Unclassified',
    description: 'Company description unavailable for this listing.',
    overview: 'Sector role overview unavailable for this listing.',
    dependencies: Object.freeze({
        industry: Object.freeze(['Industry component disclosures unavailable.']),
        resources: Object.freeze(['Resource exposure disclosures unavailable.']),
        history: Object.freeze(['Company operating history unavailable.'])
    })
});

export const STOCK_PROFILES = {
    // ========================================================================
    // TECHNOLOGY (5)
    // ========================================================================

    // SKY — Skynet AI Solutions
    SKY: {
        ticker: 'SKY',
        name: 'Skynet AI Solutions',
        sector: 'Technology',
        description: 'Develops industrial machine-learning software for automated inspection, scheduling, and autonomous dispatch across manufacturing lines and logistics yards.',
        overview: 'Operates as a specialized applied-AI vendor selling annual software seats and custom model-tuning engagements to mid-size and large factory operators.',
        dependencies: {
            industry: [
                'Demand tracks factory automation budgets at industrial manufacturers, with four enterprise groups supplying more than half of annual license billings.',
                'Relies on third-party accelerator-chip foundries and cloud inference hosts for compute delivery.',
                'Faces evolving government rules governing automated decision systems in physical workplaces.'
            ],
            resources: [
                'Heavy electricity consumption tied to GPU cluster training and continuous inference workloads, exposing operating costs directly to commercial power tariffs.',
                'Specialist machine-learning research talent recruited from a narrow domestic engineering pool.',
                'Proprietary labeled production-line datasets gathered under renewable customer licensing agreements.'
            ],
            history: [
                'Founded nine years ago by former robotics engineers and reorganized its commercial model twice, shifting from bespoke consulting to subscription licensing.',
                'Completed a major product rebuild after an early vision-inspection platform missed customer deployment schedules.',
                'Replaced its chief product officer and exited consumer electronics contracts to concentrate solely on industrial accounts.'
            ]
        }
    },

    // GLT — Global Logic Tech
    GLT: {
        ticker: 'GLT',
        name: 'Global Logic Tech',
        sector: 'Technology',
        description: 'Builds middleware, transaction-routing APIs, and ledger-reconciliation platforms used by regional banks, card processors, and omnichannel retail chains.',
        overview: 'Functions as an enterprise integration provider connecting legacy core-banking software with modern digital checkout and customer portals.',
        dependencies: {
            industry: [
                'Order pipeline depends heavily on annual IT modernization budgets at commercial banks and payment clearinghouses.',
                'Minor revenue tier derives from seasonal point-of-sale add-on licenses purchased by apparel and home-goods retailers.',
                'Subject to external vendor-audit rules mandated by financial-services regulators.'
            ],
            resources: [
                'Experienced distributed-systems engineers and banking-compliance implementation consultants.',
                'High-availability colocation bandwidth and contracted public-cloud compute capacity.',
                'Working capital allocated to multi-quarter enterprise software integration milestones.'
            ],
            history: [
                'Incorporated twelve years ago as a regional database integrator before pivoting to cloud-native financial APIs six years later.',
                'Absorbed two smaller payments-middleware startups, resulting in a multi-year code consolidation charge.',
                'Lost and subsequently regained a top-three bank client following a scheduled platform migration delay.'
            ]
        }
    },

    // QTI — Quantum Technologies Inc.
    QTI: {
        ticker: 'QTI',
        name: 'Quantum Technologies Inc.',
        sector: 'Technology',
        description: 'Designs cryogenic simulation processors, specialized optical interconnects, and research-grade quantum computing modules for corporate laboratories and premium hardware buyers.',
        overview: 'Occupies the advanced research-hardware tier of the technology sector, selling low-unit, high-ticket systems alongside paid experimental compute time.',
        dependencies: {
            industry: [
                'Revenue relies on discretionary R&D spending cycles and specialized hardware procurement from large consumer-electronics and aerospace labs.',
                'Single-source suppliers provide dilution refrigerators, superconducting wafers, and precision laser assemblies.',
                'Export-control licensing restricts overseas shipments of selected encryption-capable assemblies.'
            ],
            resources: [
                'Ultra-pure liquid helium, specialty rare-earth substrates, and precision-machined copper enclosures.',
                'Long-term cleanroom and vibration-isolated laboratory campus leases tied to commercial real-estate terms.',
                'External equity financing supporting multi-year hardware fabrication cycles.'
            ],
            history: [
                'Spun out of a university physics consortium eleven years ago without a commercial retail product line.',
                'Missed two early qubit-count release targets before narrowing its architecture to hybrid classical-quantum racks.',
                'Raised three successive rounds of expansion capital after signing its first multi-year corporate lab lease.'
            ]
        }
    },

    // CLD — Cloud Nine Data
    CLD: {
        ticker: 'CLD',
        name: 'Cloud Nine Data',
        sector: 'Technology',
        description: 'Owns and operates hyperscale data centers and provides managed storage, virtual compute, and high-throughput database hosting for software and media enterprises.',
        overview: 'Acts as a core infrastructure utility inside the technology sector, leasing rack density and metered server capacity under multi-year contracts.',
        dependencies: {
            industry: [
                'Depends on long-lead electrical-transformer manufacturers and municipal grid-interconnection queues for new hall openings.',
                'Customer demand concentrates among software-as-a-service vendors, streaming platforms, and enterprise data teams.',
                'Zoning restrictions and municipal water-use ordinances govern placement of new server campuses.'
            ],
            resources: [
                'Uninterrupted high-voltage baseload electricity and municipal cooling water across regional grid zones.',
                'Copper busbars, structural steel, fiber-optic cable, and high-density memory silicon.',
                'Project debt and equipment-lease facilities funding server refresh cycles every four to five years.'
            ],
            history: [
                'Launched thirteen years ago with a single converted warehouse facility and expanded into seven regional data-center campuses.',
                'Paused construction on one southern campus for nine months due to substation equipment shortages.',
                'Transitioned half its fleet from air-cooled racks to direct-to-chip liquid cooling following surging power invoices.'
            ]
        }
    },

    // BYT — Bytefront Security
    BYT: {
        ticker: 'BYT',
        name: 'Bytefront Security',
        sector: 'Technology',
        description: 'Provides endpoint threat detection, identity access management, and zero-trust network monitoring software for regulated enterprises.',
        overview: 'Serves as a dedicated cybersecurity software provider protecting sensitive payment, customer, and clinical data across hybrid IT estates.',
        dependencies: {
            industry: [
                'Renewal cycles align with mandatory breach-reporting and audit calendars inside banking, insurance, and brokerage firms.',
                'Secondary contract flow comes from hospital systems and diagnostic labs modernizing electronic health-record defenses.',
                'Competes against bundled security suites offered by dominant operating-system and cloud-platform incumbents.'
            ],
            resources: [
                'Global threat-telemetry data feeds ingested continuously from deployed customer agents.',
                'Twenty-four-hour incident-response analysts and specialized vulnerability researchers.',
                'Cloud log-storage infrastructure scaling directly with total protected endpoints.'
            ],
            history: [
                'Founded eight years ago by former bank incident-response engineers targeting mid-market credit unions.',
                'Overcame an isolated software-update outage three years ago by introducing staged deployment rings and revising customer SLAs.',
                'Added a dedicated healthcare compliance module two years later after acquiring a small encryption boutique.'
            ]
        }
    },

    // ========================================================================
    // CONSUMER DISCRETIONARY (5)
    // ========================================================================

    // FFG — Fabric Frontiers Group
    FFG: {
        ticker: 'FFG',
        name: 'Fabric Frontiers Group',
        sector: 'Consumer Discretionary',
        description: 'Designs, sources, and retails contemporary casual apparel and seasonal outerwear through branded mall stores, outlet centers, and direct e-commerce.',
        overview: 'Operates as a vertically integrated apparel brand competing on seasonal styling, price promotions, and store-to-online fulfillment speed.',
        dependencies: {
            industry: [
                'Sales respond to discretionary household clothing budgets, back-to-school traffic, and holiday promotional discounting.',
                'Production is concentrated across contract cut-and-sew factories in three overseas manufacturing hubs.',
                'Import tariff schedules and labeling rules govern finished garment landed costs.'
            ],
            resources: [
                'Raw cotton, polyester yarn, industrial dyes, and finished textile bolts bought on short-season forward orders.',
                'Containerized ocean freight, drayage trucking, and peak-season air-cargo capacity.',
                'Hourly retail-store associates and regional warehouse fulfillment staff.'
            ],
            history: [
                'Started nineteen years ago as a denim wholesaler before launching its own branded storefront chain.',
                'Recorded consecutive inventory clearance cycles after over-ordering winter outerwear during two mild seasons.',
                'Closed forty underperforming enclosed-mall locations over the past four years and relocated inventory management to regional hubs.'
            ]
        }
    },

    // BNG — Beacon Network Group
    BNG: {
        ticker: 'BNG',
        name: 'Beacon Network Group',
        sector: 'Consumer Discretionary',
        description: 'Operates a portfolio of ad-supported lifestyle video channels, connected-TV apps, and consumer entertainment websites distributed across mobile and living-room devices.',
        overview: 'Serves as a digital media and entertainment publisher monetizing viewer attention through programmatic advertising and paid tier upgrades.',
        dependencies: {
            industry: [
                'Advertising revenue fluctuates with marketing budgets from consumer brands, automotive dealers, and regional retail lenders.',
                'Relies on third-party operating systems, smart-TV manufacturers, and app-store distribution rules for audience access.',
                'Changes in ad-tracking privacy frameworks and browser software directly alter ad-targeting prices.'
            ],
            resources: [
                'Original scripted and unscripted video production slates requiring upfront cash outlays.',
                'First-party viewer engagement data, recommendation engineering staff, and content-delivery bandwidth.',
                'Licensed music and archival film catalogs subject to periodic renewal negotiations.'
            ],
            history: [
                'Formed fourteen years ago through the merger of two regional cable-content producers and later spun off its broadcast towers.',
                'Wrote down an acquired short-form mobile video app within eighteen months after advertiser demand shifted to connected TV.',
                'Reorganized around three flagship lifestyle verticals under a newly appointed streaming-operations chief.'
            ]
        }
    },

    // CPF — Core Peak Fitness
    CPF: {
        ticker: 'CPF',
        name: 'Core Peak Fitness',
        sector: 'Consumer Discretionary',
        description: 'Runs a franchised and company-owned network of mid-priced gyms, group-training studios, and connected workout equipment subscriptions.',
        overview: 'Competes in the consumer wellness and leisure category by converting trial memberships into recurring club dues and app add-ons.',
        dependencies: {
            industry: [
                'Member sign-ups respond to annual resolution seasonality, preventative health campaigns, and employer wellness stipends.',
                'Commercial fitness-equipment manufacturers supply treadmills, racks, and console electronics on rolling replacement plans.',
                'Local occupancy codes and health-club cancellation statutes regulate billing practices.'
            ],
            resources: [
                'Steel tubing, molded rubber flooring, and imported cardio-machine replacement parts.',
                'Certified personal trainers, front-desk staff, and contracted janitorial crews.',
                'Multi-year suburban shopping-center leases with fixed base rent and common-area charges.'
            ],
            history: [
                'Opened its first three regional clubs sixteen years ago and expanded through franchise agreements across twelve metropolitan areas.',
                'Halted company-owned club construction for two years while restructuring equipment leases after an earlier membership contraction.',
                'Introduced a hybrid digital coaching subscription during its post-restructuring turnaround.'
            ]
        }
    },

    // AVO — Alt-Venture Operations
    AVO: {
        ticker: 'AVO',
        name: 'Alt-Venture Operations',
        sector: 'Consumer Discretionary',
        description: 'Develops and operates experiential destination venues including indoor adventure parks, themed dining halls, and pop-up entertainment residencies.',
        overview: 'Acts as a location-based leisure operator competing for weekend discretionary spending against travel, live concerts, and home entertainment.',
        dependencies: {
            industry: [
                'Traffic varies with household disposable income remaining after grocery, utility, and fuel bills.',
                'Depends on event-booking agencies, local tourism boards, and food-service distributors for weekend venue programming.',
                'Amusement-inspection standards, liquor licensing, and assembly-occupancy permits control operating hours.'
            ],
            resources: [
                'Prime urban and suburban anchor-space leases with escalating property-tax pass-throughs.',
                'Part-time hospitality crews, attraction maintenance technicians, and contracted venue security.',
                'Refurbishment capital required every three years to rotate flagship attractions.'
            ],
            history: [
                'Launched ten years ago by former hospitality executives targeting vacant department-store footprints.',
                'Expanded rapidly into six new cities before pausing leases and renegotiating rents at two slower-drawing venues.',
                'Switched one-third of venue floor area from ticketed arcade bays to group-booking corporate event suites.'
            ]
        }
    },

    // FOMO — Frontline Media Outdoors
    FOMO: {
        ticker: 'FOMO',
        name: 'Frontline Media Outdoors',
        sector: 'Consumer Discretionary',
        description: 'Produces out-of-home roadside billboards, transit-hub digital screens, and commuter-corridor advertising displays leased to national and local marketers.',
        overview: 'Operates as an outdoor media landlord linking commuter traffic volume and commercial corridor visibility to short-term campaign contracts.',
        dependencies: {
            industry: [
                'Impressions and ad rates track commuter transit volumes, airline passenger counts, and highway driving patterns.',
                'Commercial real-estate landlords hold underlying rooftop, facade, and highway-easement leases across major metros.',
                'Municipal billboard-zoning ordinances and LED brightness regulations limit new digital display permits.'
            ],
            resources: [
                'Commercial electricity powering continuous digital signage networks and mounting-frame structural steel.',
                'Outdoor rigging technicians, permit specialists, and regional advertising sales teams.',
                'Automated audience-measurement location feeds used to verify campaign impressions.'
            ],
            history: [
                'Founded twenty-two years ago as a print-poster agency before converting forty percent of its static board inventory to digital screens.',
                'Lost a key municipal bus-shelter concession during a competitive rebid four years ago.',
                'Re-entered airport concourse advertising through a joint venture with a regional terminal developer.'
            ]
        }
    },

    // ========================================================================
    // CONSUMER STAPLES (5)
    // ========================================================================

    // CCC — Crown Cereals Corp
    CCC: {
        ticker: 'CCC',
        name: 'Crown Cereals Corp',
        sector: 'Consumer Staples',
        description: 'Manufactures packaged breakfast cereals, oat clusters, and dry pantry grain mixes distributed under long-standing household brands across supermarket chains.',
        overview: 'Operates as a mature dry-grocery processor supplying high-turn shelf staples to national grocers, warehouse clubs, and institutional cafeterias.',
        dependencies: {
            industry: [
                'End-market volume rests on routine household breakfast replenishment and multi-year retail slotting agreements.',
                'Private-label store brands compete directly on per-ounce shelf pricing in core cereal aisles.',
                'Nutrition-labeling standards and grain-import quality inspections govern packaging updates.'
            ],
            resources: [
                'Oats, corn, wheat, cane sugar, and recycled paperboard carton stock purchased through staggered crop contracts.',
                'Regional rail-car and dry-van trucking capacity hauling finished pallets from central mills to grocery depots.',
                'Automated milling and box-filling lines staffed by long-tenure unionized plant technicians.'
            ],
            history: [
                'Established forty-eight years ago with two core oat-and-corn product lines that remain its primary revenue base.',
                'Has not completed a major acquisition or plant closure in more than a decade, focusing instead on incremental line upgrades.',
                'Introduced two low-sugar line extensions while keeping core box recipes and wholesale distribution unchanged.'
            ]
        }
    },

    // PBT — Pure Basic Toiletries
    PBT: {
        ticker: 'PBT',
        name: 'Pure Basic Toiletries',
        sector: 'Consumer Staples',
        description: 'Produces bath tissue, paper towels, bar soap, liquid hand wash, and basic household paper products sold through mass merchandisers and drugstores.',
        overview: 'Functions as a broad-market personal-care and tissue supplier anchored in everyday non-discretionary household replacement cycles.',
        dependencies: {
            industry: [
                'Orders flow from automated replenishment systems at big-box retailers, discount grocers, and regional pharmacies.',
                'Hospital, clinic, and school-district janitorial contracts provide a recurring institutional channel.',
                'Product claims on antibacterial soaps remain subject to standard federal consumer-health monograph rules.'
            ],
            resources: [
                'Bleached kraft pulp, surfactant chemicals, palm-derived fatty acids, and polyethylene wrap film.',
                'Natural gas and steam used to dry paper-mill sheets on continuous converting lines.',
                'Multi-shift packaging operators across five domestically located converting plants.'
            ],
            history: [
                'Operating continuously for fifty-three years with an uninterrupted line of everyday paper and soap SKUs.',
                'Completed a routine tissue-machine replacement at its Midwest plant without interrupting national retail fulfillment.',
                'Maintained the same executive leadership structure for nine years and avoided speculative brand launches.'
            ]
        }
    },

    // CAFF — Clear Aqua Food & Farms
    CAFF: {
        ticker: 'CAFF',
        name: 'Clear Aqua Food & Farms',
        sector: 'Consumer Staples',
        description: 'Cultivates packaged leafy greens, bottled spring water, and greenhouse-grown culinary herbs sold chilled to supermarkets and meal-prep suppliers.',
        overview: 'Combines controlled-environment produce farming and regional beverage bottling to deliver uniform year-round shelf-ready food staples.',
        dependencies: {
            industry: [
                'Grocery distribution hinges on strict cold-chain delivery schedules, daily freshness audits, and annual supply tenders.',
                'Automated irrigation, LED lighting controls, and sensor-linked climate software dictate crop yields per square foot.',
                'State groundwater withdrawal permits and produce-sanitation inspections govern bottling and wash lines.'
            ],
            resources: [
                'Filtered spring water, municipal electric service, food-grade PET bottles, and recyclable clamshell trays.',
                'Horticulture technicians, cold-storage forklift operators, and quality-assurance microbiologists.',
                'Proprietary growing-recipe data controlling humidity, light spectrum, and nutrient dosing.'
            ],
            history: [
                'Founded thirty-one years ago as a regional spring-water bottler before adding indoor hydroponic farms fourteen years ago.',
                'Gradually automated washing and packing lines over six years to lower harvest waste rates.',
                'Experienced one limited retail recall five years ago tied to a third-party dressing sachet, with core greens unaffected.'
            ]
        }
    },

    // MMP — Midland Meat Packers
    MMP: {
        ticker: 'MMP',
        name: 'Midland Meat Packers',
        sector: 'Consumer Staples',
        description: 'Processes, trims, packages, and distributes fresh and frozen beef, pork, and poultry cuts for supermarket meat counters and casual-dining suppliers.',
        overview: 'Serves as a mid-stream protein processor converting regional livestock procurement into portion-controlled wholesale and retail packs.',
        dependencies: {
            industry: [
                'Margins rest on the spread between live-animal procurement costs and wholesale boxed-meat prices set across weekly contracts.',
                'Constant federal plant inspection and humane-handling compliance dictate line speeds and daily throughput.',
                'Food-service demand tracks restaurant menu usage alongside household grocery meat-case volume.'
            ],
            resources: [
                'Live cattle, hogs, and poultry feed-grain inputs sourced from surrounding agricultural counties.',
                'Industrial refrigeration electricity, natural gas for scalding and sanitation, and vacuum-seal barrier film.',
                'Refrigerated long-haul trucking fleets and skilled line-cutting workforces.'
            ],
            history: [
                'Started forty-one years ago as a family-run abattoir and expanded through gradual purchases of neighboring cold-storage depots.',
                'Operates seven mature processing plants with limited changes to product assortment over the last fifteen years.',
                'Upgraded wastewater treatment and refrigeration compressors across two older plants under scheduled maintenance budgets.'
            ]
        }
    },

    // SOM — Summit Organic Markets
    SOM: {
        ticker: 'SOM',
        name: 'Summit Organic Markets',
        sector: 'Consumer Staples',
        description: 'Operates a regional chain of neighborhood supermarkets specializing in certified organic produce, bulk dry goods, store-brand dairy, and prepared grab-and-go foods.',
        overview: 'Functions as a specialty food retailer catering to recurring weekly grocery trips across dense suburban and urban trade areas.',
        dependencies: {
            industry: [
                'Certified organic produce wholesalers and regional dairy cooperatives supply over seventy percent of perishable departments.',
                'Expansion depends on neighborhood shopping-center leasing availability, parking ratios, and anchor-tenant rent terms.',
                'Third-party organic certification rules and inventory-financing credit lines support seasonal harvest buys.'
            ],
            resources: [
                'Refrigeration electricity, display-case maintenance, and compostable store packaging supplies.',
                'Hourly checkout cashiers, deli staff, produce buyers, and local store managers.',
                'Regional working-capital lines funding fresh-inventory turnover every seven to ten days.'
            ],
            history: [
                'Opened its original single-store market twenty-eight years ago and added locations at a pace of two to three stores per year.',
                'Preserved every original store footprint after renegotiating long-term lease extensions rather than selling property.',
                'Launched its store-brand dry-pantry label nine years ago, gradually expanding it to one-fifth of center-store shelves.'
            ]
        }
    },

    // ========================================================================
    // FINANCIALS (5)
    // ========================================================================

    // MAT — Matrix Apex Trust
    MAT: {
        ticker: 'MAT',
        name: 'Matrix Apex Trust',
        sector: 'Financials',
        description: 'Provides institutional asset custody, commercial mortgage servicing, trust administration, and treasury-management accounts for pension funds and property owners.',
        overview: 'Operates as a fee- and spread-based fiduciary bank anchoring large commercial real-estate loan portfolios and corporate cash balances.',
        dependencies: {
            industry: [
                'Net interest income and servicing fees track commercial property occupancy, refinancing volume, and benchmark yield curves.',
                'Bank capital-adequacy rules, stress-test reviews, and fiduciary audit regimes set reserve thresholds.',
                'Outsourced core-ledger software vendors run settlement queues and statement generation.'
            ],
            resources: [
                'Institutional client deposits, wholesale funding lines, and retained equity capital.',
                'Chartered trust officers, commercial credit underwriters, and regulatory-reporting accountants.',
                'Redundant cybersecurity and archive-storage systems safeguarding custodial client records.'
            ],
            history: [
                'Chartered thirty-five years ago to administer regional municipal pension trusts before entering commercial mortgage servicing.',
                'Set aside elevated loan-loss reserves during two past office-leasing downturns without selling core custody assets.',
                'Merged its regional advisory desks into a unified national platform five years ago.'
            ]
        }
    },

    // BRO — BlockRoute Exchange
    BRO: {
        ticker: 'BRO',
        name: 'BlockRoute Exchange',
        sector: 'Financials',
        description: 'Operates an electronic multi-asset trading venue, clearing gateway, and market-data feed business matching institutional and retail order flow.',
        overview: 'Acts as a transaction-driven financial exchange earning per-trade routing fees, listing charges, and real-time terminal data subscriptions.',
        dependencies: {
            industry: [
                'Trading volume moves with retail brokerage participation, software-platform uptime, and equity issuance calendars.',
                'Relies on low-latency telecommunications carriers and cloud matching-engine hardware.',
                'Market-structure rules governing order routing, settlement windows, and fee caps shape revenue mechanics.'
            ],
            resources: [
                'Real-time tick-data distribution bandwidth, microwave links, and redundant server racks.',
                'Quantitative matching-engine engineers, surveillance officers, and exchange compliance counsel.',
                'Clearing-member collateral buffers held against open settlement obligations.'
            ],
            history: [
                'Founded twelve years ago as an alternative dark-pool routing desk and gained full national exchange registration six years ago.',
                'Temporarily halted trading in one derivative tier after a matching-engine software defect three years ago.',
                'Expanded proprietary market-data licensing to offset fee compression in standard equity routing.'
            ]
        }
    },

    // HFC — Horizon Financial Credit
    HFC: {
        ticker: 'HFC',
        name: 'Horizon Financial Credit',
        sector: 'Financials',
        description: 'Issues co-branded retail credit cards, point-of-sale installment plans, and revolving consumer credit lines through department stores and furniture chains.',
        overview: 'Functions as a specialty consumer lender pairing merchant-partner origination volume with balance-sheet receivables management.',
        dependencies: {
            industry: [
                'Loan originations follow big-ticket retail purchases across furniture, electronics, and home-improvement merchants.',
                'Small auxiliary portfolio covers elective dental and outpatient healthcare financing.',
                'Consumer-lending disclosure statutes, late-fee limits, and credit-bureau reporting rules govern account economics.'
            ],
            resources: [
                'Retail deposit certificates, asset-backed securitization trusts, and warehouse borrowing lines.',
                'Automated underwriting models trained on multi-year borrower repayment histories.',
                'Call-center collections representatives, fraud analysts, and merchant-relationship managers.'
            ],
            history: [
                'Launched twenty-four years ago as the captive financing arm of a regional home-furnishings group before spinning off.',
                'Tightened minimum credit-score cutoffs twice following periods of elevated thirty-day delinquencies.',
                'Signed three national e-commerce checkout partnerships over the past three years to diversify past brick-and-mortar retail.'
            ]
        }
    },

    // YOLO — Yield Optima Lending
    YOLO: {
        ticker: 'YOLO',
        name: 'Yield Optima Lending',
        sector: 'Financials',
        description: 'Operates an automated digital lending marketplace originating unsecured personal loans and short-term bridge notes funded by external credit investors.',
        overview: 'Serves as a technology-enabled non-bank originator earning upfront origination fees and servicing spreads rather than holding traditional deposits.',
        dependencies: {
            industry: [
                'Relies on third-party algorithmic scoring APIs, digital identity verification, and bank-account aggregation links.',
                'Secondary-market appetite among private-credit funds and real-estate debt buyers determines loan sale pricing.',
                'State rate-cap statutes and partner-bank charter reviews directly govern origination eligibility.'
            ],
            resources: [
                'Short-term revolving warehouse facilities that must be renewed regularly to fund new loans.',
                'Credit-modeling data scientists, performance-marketing budgets, and machine-learning infrastructure.',
                'Digital borrower acquisition channels competing on paid search auction pricing.'
            ],
            history: [
                'Founded seven years ago by consumer-fintech founders targeting near-prime digital borrowers.',
                'Suspended originations in one loan product for five months when wholesale warehouse buyers demanded wider discounts.',
                'Pivoted its marketing budget from direct mail to affiliate comparison marketplaces and reduced headcount by twenty percent.'
            ]
        }
    },

    // LSS — Liberty Shield Solutions
    LSS: {
        ticker: 'LSS',
        name: 'Liberty Shield Solutions',
        sector: 'Financials',
        description: 'Underwrites standard personal auto, homeowners, group dental, and supplemental workplace protection policies distributed through independent neighborhood agencies.',
        overview: 'Functions as a traditional property-and-casualty and supplemental benefits carrier pooling routine policyholder premiums against diversified claims.',
        dependencies: {
            industry: [
                'Premium retention tracks recurring household insurance renewals and employer-sponsored benefits enrollment cycles.',
                'State insurance departments review and approve policy rate filings on annual schedules.',
                'Claims severity reflects auto repair-part prices, medical billing schedules, and local storm-damage frequency.'
            ],
            resources: [
                'Long-duration investment-grade bond portfolios supporting statutory policy reserves.',
                'Licensed actuaries, regional claims adjusters, and contracted independent broker networks.',
                'Catastrophe reinsurance treaties purchased annually from global reinsurers.'
            ],
            history: [
                'Operating for forty-six years across nine mid-Atlantic and Midwest states with unchanged core personal-lines coverage.',
                'Exited coastal hurricane-zone homeowners writing eighteen years ago and retained solely inland residential exposure.',
                'Expanded gradually into group vision and dental policies through small regional agency purchases.'
            ]
        }
    },

    // ========================================================================
    // HEALTHCARE (5)
    // ========================================================================

    // PLC — Placid Life Sciences
    PLC: {
        ticker: 'PLC',
        name: 'Placid Life Sciences',
        sector: 'Healthcare',
        description: 'Develops and markets branded prescription treatments for metabolic, dermatological, and quality-of-life conditions distributed via retail pharmacies and specialty clinics.',
        overview: 'Operates as a mid-cap pharmaceutical company balancing commercial cash-pay specialty brands with a modest late-stage clinical pipeline.',
        dependencies: {
            industry: [
                'Revenue mixes insurance-reimbursed prescriptions with discretionary out-of-pocket dermatology and wellness products.',
                'Pharmacy benefit managers control formulary placement and annual net rebate terms.',
                'Drug-agency label reviews and patent-expiration dates set exclusivity windows for leading brands.'
            ],
            resources: [
                'Active pharmaceutical ingredients, specialty glass vials, and contracted sterile fill-finish capacity.',
                'Clinical trial coordinators, regulatory-affairs counsel, and field dermatology sales representatives.',
                'R&D capital funding multi-year human efficacy trials.'
            ],
            history: [
                'Founded seventeen years ago with one licensed topical medication before acquiring two metabolic brands.',
                'Received a complete-response delay on an anxiety candidate four years ago, forcing a redesigned Phase 3 study.',
                'Divested its legacy generic ointment line to fund expanded clinical manufacturing partnerships.'
            ]
        }
    },

    // CRU — Cybernetics Research Union
    CRU: {
        ticker: 'CRU',
        name: 'Cybernetics Research Union',
        sector: 'Healthcare',
        description: 'Engineers bionic prosthetics, robotic surgical-assist arms, and implantable neural-sensor systems installed in tertiary care hospitals and rehabilitation centers.',
        overview: 'Acts as an advanced medical-robotics manufacturer blending hardware precision engineering with multi-year hospital capital-equipment sales.',
        dependencies: {
            industry: [
                'Hospital capital budgets, surgical-procedure volumes, and embedded industrial automation suppliers shape deliveries.',
                'Class III medical-device premarket approvals and post-market registry audits regulate every hardware generation.',
                'Insurer coding approvals determine whether hospitals can bill separately for robotic-assist procedures.'
            ],
            resources: [
                'Medical-grade titanium alloys, brushless micro-actuators, precision optical sensors, and custom embedded chips.',
                'Biomedical firmware engineers, sterile assembly specialists, and hospital-floor clinical trainers.',
                'Dedicated cleanroom manufacturing sites and field-service calibration inventories.'
            ],
            history: [
                'Formed thirteen years ago by an engineering consortium building military and industrial exoskeletons before pivoting into surgical robotics.',
                'Issued one voluntary software field-correction notice covering twenty hospital consoles before resuming shipments.',
                'Acquired a smaller orthopedic-sensor supplier to bring actuator firmware in-house.'
            ]
        }
    },

    // WMD — WellMed Diagnostics
    WMD: {
        ticker: 'WMD',
        name: 'WellMed Diagnostics',
        sector: 'Healthcare',
        description: 'Operates automated clinical reference laboratories and sells point-of-care blood, genomic, and infectious-disease test cartridges to clinics and urgent-care networks.',
        overview: 'Functions as a diagnostic testing provider combining recurring routine screening volume with automated molecular-assay platforms.',
        dependencies: {
            industry: [
                'Relies on physician ordering patterns, public-health screening mandates, and commercial insurer reimbursement fee schedules.',
                'Automated analyzer firmware and lab-information software tie directly into hospital electronic medical records.',
                'Laboratory accreditation inspections and diagnostic-reagent authorization rules oversee assay launches.'
            ],
            resources: [
                'Chemical reagents, microfluidic plastic cartridges, sterile collection swabs, and courier dry ice.',
                'Licensed medical technologists, phlebotomy technicians, and regional courier fleets.',
                'Diagnostic assay-result databases driving reference calibration and software updates.'
            ],
            history: [
                'Opened its first two regional pathology labs twenty-one years ago and expanded through bolt-on purchases of clinic testing groups.',
                'Scaled molecular cartridge manufacturing sharply during a public-health testing surge and later consolidated excess leased lab space.',
                'Invested in automated robotic sorting tracks across its flagship central reference facility.'
            ]
        }
    },

    // SOT — Summit Oncology Therapeutics
    SOT: {
        ticker: 'SOT',
        name: 'Summit Oncology Therapeutics',
        sector: 'Healthcare',
        description: 'Conducts clinical development of targeted biologics and antibody-drug conjugates designed for solid-tumor and hematology oncology protocols.',
        overview: 'Operates as a specialized oncology biopharma whose commercial profile rests on a small slate of investigational compounds and partnered hospital trials.',
        dependencies: {
            industry: [
                'Value rests primarily on regulatory approval milestones, interim trial-readout committees, and oncology standard-of-care guidelines.',
                'Dependent on academic cancer centers for patient enrollment and contract manufacturing organizations for biologic drug batches.',
                'Hospital pharmacy budgets and government payer pricing negotiations govern post-launch adoption.'
            ],
            resources: [
                'Single-use bioreactor bags, cell-culture media, cold-chain nitrogen shippers, and specialized glass packaging.',
                'Translational oncologists, biostatisticians, and clinical-trial site monitors.',
                'Cash reserves raised via equity offerings and licensing milestones to sustain multi-year pre-revenue studies.'
            ],
            history: [
                'Incorporated nine years ago around two patent-licensed antibody candidates from an academic cancer institute.',
                'Halted enrollment in one Phase 2 cohort after elevated adverse-event signals, triggering a broad pipeline reprioritization.',
                'Signed a co-development option agreement with a multinational drugmaker to share late-stage trial expenses.'
            ]
        }
    },

    // BNB — BioNova Biotech
    BNB: {
        ticker: 'BNB',
        name: 'BioNova Biotech',
        sector: 'Healthcare',
        description: 'Develops gene-editing discovery platforms, synthetic RNA research kits, and early-stage therapeutic candidates licensed to partner laboratories and specialty clinics.',
        overview: 'Serves as a platform biotechnology firm pairing consumable research-kit sales with milestone-based therapeutic licensing partnerships.',
        dependencies: {
            industry: [
                'Kit demand follows biotech venture-capital funding cycles, academic grant budgets, and contract research spending.',
                'Intellectual-property interference rulings and bioethics oversight shape commercial licensing rights for gene-editing tools.',
                'Depends on cold-chain laboratory parcel carriers for temperature-sensitive shipments.'
            ],
            resources: [
                'Wet-lab campus leases featuring specialized ventilation, biosafety cabinets, and liquid-nitrogen storage.',
                'Synthetic oligonucleotides, lipid nanoparticles, enzymes, and high-throughput sequencing flow cells.',
                'PhD molecular biologists and patent attorneys protecting core platform filings.'
            ],
            history: [
                'Founded eight years ago with venture backing focused exclusively on RNA synthesis tools.',
                'Branched into internal therapeutic discovery five years later, doubling annual facility and payroll commitments.',
                'Reorganized into separate tools and therapeutics divisions after a planned partnership licensing deal lapsed.'
            ]
        }
    },

    // ========================================================================
    // ENERGY (5)
    // ========================================================================

    // HWP — Horizon Wind Power
    HWP: {
        ticker: 'HWP',
        name: 'Horizon Wind Power',
        sector: 'Energy',
        description: 'Develops, builds, and operates utility-scale onshore and coastal wind farms selling wholesale electricity through grid auctions and long-term corporate power contracts.',
        overview: 'Operates as an independent renewable power generator linking turbine construction pipelines directly to regional transmission capacity.',
        dependencies: {
            industry: [
                'Project buildouts depend on heavy turbine-blade manufacturers, crane-vessel availability, and grid-interconnection approval queues.',
                'Production-tax credits, environmental permitting reviews, and state clean-energy portfolio mandates affect project economics.',
                'Wholesale merchant electricity prices set revenue on uncontracted turbine output.'
            ],
            resources: [
                'Seasonal wind-resource availability across plains and offshore lease blocks.',
                'Fiberglass composite blades, copper stator windings, gearbox steel, and concrete turbine pads.',
                'High-leverage project-finance debt and specialized wind-tower rigging crews.'
            ],
            history: [
                'Formed fourteen years ago to erect three Midwest wind projects and later expanded into coastal leases.',
                'Delayed commissioning of one large offshore array by sixteen months after a blade-supplier defect and vessel-charter bottleneck.',
                'Restructured turbine maintenance agreements from third-party contractors to an internal fleet-service unit.'
            ]
        }
    },

    // SUN — Sunburst Solar Networks
    SUN: {
        ticker: 'SUN',
        name: 'Sunburst Solar Networks',
        sector: 'Energy',
        description: 'Manufactures photovoltaic panel arrays, installs commercial rooftop systems, and finances distributed solar-plus-battery networks for warehouses and retail campuses.',
        overview: 'Combines solar hardware assembly with project installation and ongoing power-purchase agreements across distributed energy markets.',
        dependencies: {
            industry: [
                'Module supply and assembly costs hinge on polysilicon imports, inverter semiconductor chips, and import tariff determinations.',
                'Demand depends on rooftop lease availability, utility net-metering tariffs, and commercial real-estate capital budgets.',
                'Installation backlogs track local electrical-permitting turnaround times.'
            ],
            resources: [
                'Refined polysilicon, silver paste, tempered solar glass, aluminum racking, and lithium-iron-phosphate battery cells.',
                'Regional solar irradiance levels across installed commercial sites.',
                'Licensed commercial electricians and tax-equity financing partners monetizing project credits.'
            ],
            history: [
                'Started eleven years ago as a residential solar installer before pivoting wholly into commercial rooftop and microgrid assets.',
                'Wrote down stockpiled panel inventory four years ago after an abrupt tariff ruling altered competing module pricing.',
                'Acquired a small smart-inverter software team to bundle battery dispatch scheduling with panel leases.'
            ]
        }
    },

    // SMG — Sovereign Mining & Gas
    SMG: {
        ticker: 'SMG',
        name: 'Sovereign Mining & Gas',
        sector: 'Energy',
        description: 'Explores, extracts, and markets thermal coal, natural gas liquids, and dry pipeline gas from onshore basins supplying utilities and heavy-industrial boilers.',
        overview: 'Functions as an upstream hydrocarbon producer selling bulk fuel commodities into regional pipeline hubs and export rail terminals.',
        dependencies: {
            industry: [
                'Revenue tracks industrial power demand, steel-mill furnace fuel orders, and regional pipeline takeaway capacity.',
                'Railroad freight tariffs and export-terminal berth slots govern delivered prices to coastal buyers.',
                'Methane-leak reporting rules, severance taxes, and federal drilling-lease moratoria reshape field access.'
            ],
            resources: [
                'Recoverable underground gas and coal reserves subject to continuous depletion and replacement drilling.',
                'Diesel fuel, drilling rigs, steel casing pipe, frac sand, and industrial explosives.',
                'Heavy-equipment operators, petroleum geologists, and capital facilities financing new well pads.'
            ],
            history: [
                'Formed twenty-seven years ago via the consolidation of four legacy Appalachian fuel producers.',
                'Entered bankruptcy reorganization once twelve years ago during a prolonged low natural-gas price trough before emerging with reduced debt.',
                'Sold two mature gas-gathering pipelines four years ago to fund drilling acreage in a lower-cost basin.'
            ]
        }
    },

    // SEC — Static Energy Corp
    SEC: {
        ticker: 'SEC',
        name: 'Static Energy Corp',
        sector: 'Energy',
        description: 'Constructs and operates grid-scale battery storage parks, peaking power substations, and industrial capacitor banks stabilizing electricity frequency.',
        overview: 'Acts as a grid-balancing merchant operator buying off-peak wholesale electricity and discharging stored energy during tight demand windows.',
        dependencies: {
            industry: [
                'Earnings depend on intraday price spreads between off-peak charging rates and peak-hour grid dispatch auctions.',
                'Supply agreements link closely to raw battery-material refiners and regional land-siting approvals for substation plots.',
                'Capacity-market rule revisions by regional grid operators change ancillary-service payment formulas.'
            ],
            resources: [
                'Lithium carbonate, nickel, graphite anodes, aluminum enclosures, and transformer copper.',
                'High-voltage substation interconnection capacity and thermal-management glycol cooling.',
                'Short-duration project debt matched against variable merchant auction revenues.'
            ],
            history: [
                'Founded nine years ago initially selling backup flywheels to factories before shifting completely to grid-scale lithium-ion storage.',
                'Experienced a battery-pack thermal incident at one commissioning site that halted installations for seven months pending redesigned fire suppression.',
                'Added automated algorithmic bidding software to manage real-time dispatch across four regional grid operators.'
            ]
        }
    },

    // RGI — Radiance Generation Inc.
    RGI: {
        ticker: 'RGI',
        name: 'Radiance Generation Inc.',
        sector: 'Energy',
        description: 'Owns and runs baseload nuclear power stations and produces radioisotopes sold to hospitals and industrial imaging facilities.',
        overview: 'Operates as a capital-intensive baseload electricity generator paired with a specialized medical-isotope byproduct unit.',
        dependencies: {
            industry: [
                'Reactor licensing renewals, safety-inspection directives, and spent-fuel storage mandates govern every operating cycle.',
                'Scheduled refueling outages every eighteen to twenty-four months halt revenue at individual reactor units.',
                'Isotope contracts tie to hospital diagnostic-imaging departments and regional radiopharmacy networks.'
            ],
            resources: [
                'Enriched uranium fuel assemblies purchased years ahead under international enrichment contracts.',
                'Specialized concrete, stainless-steel pressure piping, zirconium cladding, and continuous river-cooling water.',
                'Licensed nuclear-reactor operators, radiation-protection staff, and long-term decommissioning trust funds.'
            ],
            history: [
                'Established thirty-three years ago through the spin-off of three regulated utility nuclear stations into an independent generator.',
                'Completed a ten-year license extension on its largest plant after three years of unscheduled steam-generator repairs.',
                'Opened its commercial medical-isotope extraction wing six years ago using existing reactor irradiation ports.'
            ]
        }
    },

    // ========================================================================
    // TRANSPORTATION (5)
    // ========================================================================

    // LLA — Latitude Logistics Airlines
    LLA: {
        ticker: 'LLA',
        name: 'Latitude Logistics Airlines',
        sector: 'Transportation',
        description: 'Operates scheduled regional passenger flights alongside dedicated belly-cargo and freighter routes linking secondary hubs with major coastal gateways.',
        overview: 'Acts as a hybrid passenger-and-air-cargo carrier managing tight aircraft-utilization schedules across fuel-sensitive hub-and-spoke networks.',
        dependencies: {
            industry: [
                'Bookings respond to corporate travel budgets, discretionary vacation demand, and air-freight manufacturing shipments.',
                'Dependent on airport gate-slot allocations, air-traffic-control staffing, and certified aircraft-maintenance hangars.',
                'Pilot rest mandates and aviation safety directives dictate crew scheduling buffers.'
            ],
            resources: [
                'Jet fuel consumed on every flight hour, representing the single largest variable operating outlay.',
                'Unionized pilots, flight attendants, ramp handlers, and licensed airframe mechanics.',
                'Aircraft lease obligations and spare engine inventories tied to two OEM manufacturers.'
            ],
            history: [
                'Founded twenty-six years ago as a regional cargo feeder before adding scheduled passenger jets nine years later.',
                'Retrenched from four unprofitable long-haul routes after two years of elevated fuel costs and winter weather cancellations.',
                'Converted six older passenger hulls into dedicated freighters to serve overnight e-commerce demand.'
            ]
        }
    },

    // SMD — Swift Mail Delivery
    SMD: {
        ticker: 'SMD',
        name: 'Swift Mail Delivery',
        sector: 'Transportation',
        description: 'Provides nationwide overnight parcels, ground courier routes, and automated e-commerce sortation hubs for online merchants and corporate offices.',
        overview: 'Serves as a core parcel-delivery network balancing dense residential last-mile routes with automated hub-and-spoke trucking.',
        dependencies: {
            industry: [
                'Volume tracks online retail ordering, returns logistics, and contract negotiations with major marketplace shippers.',
                'Automated barcode-vision sorters, route-optimization software, and scanner hardware drive hub throughput.',
                'Labor-contract renewals, city curb-access restrictions, and postal-rate shifts shape delivery unit costs.'
            ],
            resources: [
                'Diesel fuel, cardboard shipping supplies, conveyor belting, and electric-van fleet replacement capital.',
                'Large hourly package-sorting crews and full-time route drivers concentrated in suburban hubs.',
                'Long-term sorting-facility leases strategically positioned near interstate junctions.'
            ],
            history: [
                'Built over thirty-nine years from a regional document courier into a national ground-parcel network.',
                'Invested heavily in hub automation five years ago, absorbing start-up bottlenecks at two Midwest facilities before stabilizing throughput.',
                'Eliminated weekend residential surcharges in selected metro zones to win mid-sized retail merchant accounts.'
            ]
        }
    },

    // TJR — Transit Jet Rideshare
    TJR: {
        ticker: 'TJR',
        name: 'Transit Jet Rideshare',
        sector: 'Transportation',
        description: 'Operates a mobile ride-hailing marketplace alongside short-hop urban air-shuttle bookings connecting business districts to metropolitan airports.',
        overview: 'Functions as an asset-light mobility platform pairing dynamic passenger-pricing software with contracted drivers and regional charter operators.',
        dependencies: {
            industry: [
                'Trip demand hinges on airport passenger flow, commuter habits, and regional commercial-travel activity.',
                'Local municipal licensing, gig-worker classification rulings, and airport pickup fees regulate driver supply.',
                'Relies on third-party digital payment processors, commercial auto-insurance pools, and credit-card interchange tiers.'
            ],
            resources: [
                'Gasoline and electric-charging costs absorbed indirectly through driver-incentive payouts.',
                'Geolocation mapping software, cloud dispatch infrastructure, and real-time pricing-algorithm engineers.',
                'Marketing incentives and driver-retention subsidies funded from platform commissions.'
            ],
            history: [
                'Founded nine years ago as a mobile commuter-carpool app before launching an airport charter-shuttle tier.',
                'Withdrew from three European cities following adverse labor-classification court rulings.',
                'Rebuilt its commercial insurance reserve program after two consecutive years of elevated claims payouts.'
            ]
        }
    },

    // TPA — Trans-Pacific Aerospace
    TPA: {
        ticker: 'TPA',
        name: 'Trans-Pacific Aerospace',
        sector: 'Transportation',
        description: 'Assembles commercial widebody aircraft subsystems, avionics guidance suites, and intercontinental cargo-plane airframe structures for global airlines.',
        overview: 'Operates as a tier-one commercial aerospace manufacturer delivering multi-year backlog units with heavy engineering and certification lead times.',
        dependencies: {
            industry: [
                'Order books rely on multi-year airline fleet-renewal cycles, trans-oceanic cargo capacity needs, and avionics upgrade schedules.',
                'Sub-tier electronics and landing-gear suppliers govern final assembly line pace.',
                'Civil aviation airworthiness certifications and cross-border trade rules regulate every frame delivery.'
            ],
            resources: [
                'Aerospace aluminum alloys, carbon-fiber composites, titanium fasteners, and specialized navigation chips.',
                'Certified avionics engineers, aerospace machinists, and cleanroom systems-integration hangars.',
                'Working capital tied up across multi-year aircraft build schedules and customer progress deposits.'
            ],
            history: [
                'Established thirty-one years ago as a coastal fuselage fabricator before expanding into complete avionics integration.',
                'Absorbed an assembly-line halt lasting five months after a sub-tier wing-box inspection failure.',
                'Reconfigured its main shipyard facility to support specialized long-range cargo conversions alongside new builds.'
            ]
        }
    },

    // HBL — Horizon Bulk Logistics
    HBL: {
        ticker: 'HBL',
        name: 'Horizon Bulk Logistics',
        sector: 'Transportation',
        description: 'Operates ocean dry-bulk carriers, inland barge fleets, and rail-to-port transloading terminals hauling grain, coal, iron ore, and industrial aggregates.',
        overview: 'Functions as a heavy-freight maritime and intermodal carrier moving raw industrial tonnage on spot voyages and multi-quarter charter contracts.',
        dependencies: {
            industry: [
                'Charter rates hinge on global manufacturing output, steel-mill raw-material restocking, and harvest export seasons.',
                'Port dredging schedules, canal water levels, and dockworker labor agreements control vessel turnaround days.',
                'International marine-emission sulfur caps mandate fuel upgrades and vessel-scrubber retrofits.'
            ],
            resources: [
                'Low-sulfur marine bunker fuel, locomotive diesel, and heavy-lift pier crane electricity.',
                'Steel vessel hulls, spare marine diesel engines, and licensed merchant-marine crews.',
                'Long-term vessel-financing mortgages exposed to prevailing maritime lending rates.'
            ],
            history: [
                'Founded thirty-four years ago with four inland river barges before buying second-hand ocean bulk vessels.',
                'Scrapped six aging hulls and paused dividend payments seven years ago amid excess global shipping capacity.',
                'Expanded inland rail-terminal transfer yards to lock in regional aggregate and grain hauling contracts.'
            ]
        }
    },

    // ========================================================================
    // REAL ESTATE (5)
    // ========================================================================

    // SBC — Skyline Block Condos
    SBC: {
        ticker: 'SBC',
        name: 'Skyline Block Condos',
        sector: 'Real Estate',
        description: 'Develops, markets, and sells mid-rise and high-rise residential condominium towers concentrated in urban infill transit corridors.',
        overview: 'Operates as a residential urban developer turning land acquisitions and multi-year construction phases into unit-by-unit closing revenue.',
        dependencies: {
            industry: [
                'Unit pre-sales track household mortgage-approval rates, local bank down-payment standards, and urban migration patterns.',
                'Municipal zoning variances, inclusionary-housing mandates, and permit timelines control project start dates.',
                'General-contractor scheduling bottlenecks delay closing handoffs and cash recovery.'
            ],
            resources: [
                'Ready-mix concrete, structural rebar, architectural glazing, lumber, and elevator assemblies.',
                'Land-acquisition parcels purchased upfront and held across multi-year entitlement reviews.',
                'Floating-rate construction loans refinancing into buyer mortgage payoffs upon tower completion.'
            ],
            history: [
                'Incorporated nineteen years ago developing boutique loft conversions before stepping up to twenty-story urban towers.',
                'Stalled one downtown phase for eleven months during a permitting dispute, absorbing extended loan-carrying costs.',
                'Adopted phased deposit-escrow funding structures across newer developments.'
            ]
        }
    },

    // HHR — Horizon Housing REIT
    HHR: {
        ticker: 'HHR',
        name: 'Horizon Housing REIT',
        sector: 'Real Estate',
        description: 'Owns and manages a diversified portfolio of garden-style suburban apartments, mixed-use retail plazas, and single-family rental communities.',
        overview: 'Functions as a residential real-estate investment trust collecting staggered twelve-month leases distributed across secondary metropolitan markets.',
        dependencies: {
            industry: [
                'Lease renewals and rent concessions track local household incomes, retail-tenant occupancy, and competing apartment deliveries.',
                'Regional bank mortgage-refinancing terms dictate maturing property-debt rollovers.',
                'State rent-regulation proposals, eviction moratorium rules, and annual property-tax reassessments shape net operating income.'
            ],
            resources: [
                'Building HVAC equipment, roofing shingles, interior appliance replacements, and municipal water utilities.',
                'On-site leasing agents, property-maintenance crews, and contracted landscaping teams.',
                'Fixed- and variable-rate property mortgages distributed across staggered five- to ten-year maturities.'
            ],
            history: [
                'Listed twenty-two years ago with eighteen apartment communities and steadily added suburban properties across four Sunbelt states.',
                'Sold six older urban walk-ups three years ago to retire upcoming floating-rate debt.',
                'Standardized centralized digital leasing and preventive maintenance workflows across all regional assets.'
            ]
        }
    },

    // MVL — Metro Valley Land
    MVL: {
        ticker: 'MVL',
        name: 'Metro Valley Land',
        sector: 'Real Estate',
        description: 'Acquires, entitles, grades, and leases large raw land tracts positioned near highway interchanges for corporate tech campuses, logistics parks, and utility corridors.',
        overview: 'Acts as a commercial land-bank developer monetizing multi-year parcel appreciation through ground leases and build-to-suit sales.',
        dependencies: {
            industry: [
                'Parcel absorption depends on regional tech-campus expansion, data-center site searches, and industrial park pre-leasing.',
                'Municipal master-plan rezoning votes, wetland remediation permits, and highway-extension budgets govern usability.',
                'High-voltage utility line access dictates which tracts qualify for large-scale commercial buildouts.'
            ],
            resources: [
                'Bulk earthmoving diesel, storm-drainage concrete pipe, utility trenching copper, and engineering survey services.',
                'Long-duration unlevered and moderately levered land inventory requiring annual property-tax outlays.',
                'Environmental hydrology consultants and municipal land-use attorneys.'
            ],
            history: [
                'Assembled its initial agricultural tract bank twenty-nine years ago outside two emerging commuter corridors.',
                'Held several parcels undeveloped for over a decade before rezoning approval opened industrial build-to-suit leasing.',
                'Divested a residential subdivision joint venture five years ago to retain focus strictly on commercial acreage.'
            ]
        }
    },

    // SLE — Summit Land Estates
    SLE: {
        ticker: 'SLE',
        name: 'Summit Land Estates',
        sector: 'Real Estate',
        description: 'Develops master-planned suburban communities, light-industrial flex lots, and medical-office campuses leased to outpatient clinics and regional employers.',
        overview: 'Operates as a mixed-use suburban developer balancing multi-year lot sales with long-term medical and light-industrial building leases.',
        dependencies: {
            industry: [
                'Industrial and flex-lot demand aligns with regional manufacturing buildouts and subcontractor depot expansion.',
                'Outpatient medical-office leases hinge on local clinic consolidation and hospital-network footprint plans.',
                'County sewer-hookup moratoriums and road-impact fees adjust per-lot development expenses.'
            ],
            resources: [
                'Asphalt paving, concrete curb materials, treated lumber, and copper utility conduits.',
                'Civil engineering firms, land-grading crews, and commercial property brokers.',
                'Project development credit lines repaid as subdivided lots and finished office pads transfer.'
            ],
            history: [
                'Founded twenty-five years ago building small suburban business parks before adding residential lot subdivision.',
                'Scaled back speculative warehouse construction after two unleased buildings sat vacant for fourteen months.',
                'Dedicated forty percent of remaining zoned land to build-to-suit outpatient clinics.'
            ]
        }
    },

    // MBR — Meridian Bay Rentals
    MBR: {
        ticker: 'MBR',
        name: 'Meridian Bay Rentals',
        sector: 'Real Estate',
        description: 'Owns grocery-anchored neighborhood shopping strips, modest multifamily walk-ups, and self-storage bays located within established commuter towns.',
        overview: 'Functions as a neighborhood income-property landlord structured around high-retention essential retail tenants and recurring storage rentals.',
        dependencies: {
            industry: [
                'Strip-center occupancy relies on core supermarket, pharmacy, and everyday-services anchor leases.',
                'Self-storage demand responds modestly to local residential moving rates and commuter-corridor housing density.',
                'Local property-tax caps and parking-lot code requirements govern ongoing capital expenditures.'
            ],
            resources: [
                'Routine asphalt resealing, corrugated steel storage doors, exterior LED lighting, and commercial property insurance.',
                'Small regional asset-management staff overseeing third-party local maintenance vendors.',
                'Long-term amortizing mortgage debt laddered evenly across properties.'
            ],
            history: [
                'Assembled slowly over thirty-two years through individual acquisitions of neighborhood grocery-anchored plazas.',
                'Completed only two property sales during the last decade while maintaining consistent tenant renewal rosters.',
                'Converted underused rear parking parcels behind four strip centers into climate-controlled storage units.'
            ]
        }
    },

    // ========================================================================
    // INDUSTRIALS (5)
    // ========================================================================

    // DTS — Dynamic Transit Solutions
    DTS: {
        ticker: 'DTS',
        name: 'Dynamic Transit Solutions',
        sector: 'Industrials',
        description: 'Fabricates municipal transit buses, light-rail bogies, automated baggage conveyors, and electric depot-charging gantries sold to public transit agencies.',
        overview: 'Serves as a civic-infrastructure equipment supplier fulfilling multi-year tendered municipal and airport fleet contracts.',
        dependencies: {
            industry: [
                'Backlog depends on public transit capital grants, airport modernization programs, and regional freight-rail upgrade schedules.',
                'Fixed-price municipal bid rules leave margins exposed if component prices move between bid and delivery.',
                'Domestic-content sourcing mandates restrict approved assembly vendors.'
            ],
            resources: [
                'Stainless sheet steel, aluminum extrusions, traction-motor copper, wiring harnesses, and lithium bus battery packs.',
                'Skilled welders, electrical-systems assemblers, and warranty field technicians.',
                'Performance-bond credit facilities required to bid large municipal transit tenders.'
            ],
            history: [
                'Founded thirty-six years ago building diesel city-bus chassis before adding rail-car components and electric drivetrains.',
                'Paid liquidated-damage penalties on one municipal bus contract following axle-supplier delays.',
                'Added a dedicated aftermarket spare-parts depot to smooth gaps between large fleet awards.'
            ]
        }
    },

    // LHT — Lighthouse Heavy Tools
    LHT: {
        ticker: 'LHT',
        name: 'Lighthouse Heavy Tools',
        sector: 'Industrials',
        description: 'Manufactures hydraulic wrenches, commercial welding rigs, concrete saws, and job-site diagnostic instruments sold through industrial distributors and hardware networks.',
        overview: 'Operates as a precision industrial-tools manufacturer supplying repeat replacement equipment and consumables across construction and maintenance trades.',
        dependencies: {
            industry: [
                'Distributors adjust restocking orders with non-residential construction permits, plant maintenance turnarounds, and equipment-rental fleets.',
                'Auxiliary precision-machining line builds stainless surgical-grade fasteners and hospital facility-maintenance gear.',
                'Workplace noise, vibration, and electrical-safety certifications gate commercial tool launches.'
            ],
            resources: [
                'Tool-grade hardened steel, cast aluminum housings, brushless electric motors, and carbide cutting inserts.',
                'CNC machining operators, metallurgical engineers, and contracted distribution freight.',
                'Working capital invested in finished-tool safety stock across regional distribution hubs.'
            ],
            history: [
                'Operating for forty-two years starting as a coastal shipyard wrench forge before migrating to powered industrial tooling.',
                'Shifted thirty percent of forging volume to automated domestic cells following two years of overseas shipping bottlenecks.',
                'Introduced a universal battery platform three years ago linking twelve heavy-duty cordless tool lines.'
            ]
        }
    },

    // AHI — Apex Heavy Industries
    AHI: {
        ticker: 'AHI',
        name: 'Apex Heavy Industries',
        sector: 'Industrials',
        description: 'Constructs steel bridge girders, port gantry cranes, bulk-silo assemblies, and custom industrial boilers fabricated at deep-water manufacturing yards.',
        overview: 'Functions as a heavy-fabrication contractor executing bespoke multi-month infrastructure and energy-plant hardware builds.',
        dependencies: {
            industry: [
                'Order pipeline ties to port expansion projects, maritime freight infrastructure, and refinery turnaround budgets.',
                'Depends on heavy-haul barge and rail transport to deliver oversized finished steel modules.',
                'Industrial emissions rules and weld-inspection standards dictate foundry compliance outlays.'
            ],
            resources: [
                'Thick carbon steel plate, welding gases, refractory brick, and high-tonnage industrial electricity.',
                'Certified pressure-vessel welders, structural drafters, and rigging crews.',
                'Milestone-based project financing bridging months of raw-steel outlays prior to delivery billing.'
            ],
            history: [
                'Incorporated forty-five years ago servicing regional shipyards before expanding into bridge trusses and power-plant boilers.',
                'Posted consecutive cost overruns on two fixed-bid port crane builds six years ago, prompting a move to indexed steel pass-through clauses.',
                'Consolidated three smaller inland fabrication shops into one modernized waterfront yard.'
            ]
        }
    },

    // TMG — Titan Machinery Group
    TMG: {
        ticker: 'TMG',
        name: 'Titan Machinery Group',
        sector: 'Industrials',
        description: 'Designs and manufactures earthmoving excavators, quarry crushers, road graders, and heavy forestry loaders distributed via independent regional dealerships.',
        overview: 'Acts as a capital-goods equipment maker bridging mining, highway construction, and heavy-site preparation markets.',
        dependencies: {
            industry: [
                'Machine shipments track aggregate-mining capex, commercial site-grading starts, and highway maintenance budgets.',
                'Dealership floor-plan financing lines govern how quickly dealers stock new machines.',
                'Off-road diesel-engine emissions standards force recurring power-train redesigns.'
            ],
            resources: [
                'High-strength alloy steel, hydraulic pumps, diesel engines, off-road rubber tires, and embedded telemetry electronics.',
                'Assembly-plant foundry staff, hydraulic engineers, and regional parts-counter networks.',
                'Multi-year warranty reserves covering heavy-duty field breakdowns.'
            ],
            history: [
                'Launched thirty-eight years ago building agricultural trenchers before moving into mid- and heavy-class excavators.',
                'Halted second-shift production twice during past construction contractions to keep dealership yard inventory balanced.',
                'Opened a captive remanufacturing shop four years ago rebuilding worn engines and hydraulic cylinders for resale.'
            ]
        }
    },

    // OPC — Omni-Packaging Corp
    OPC: {
        ticker: 'OPC',
        name: 'Omni-Packaging Corp',
        sector: 'Industrials',
        description: 'Engineers automated pallet-wrapping machines, corrugated box-erecting equipment, and industrial shrink-film lines installed inside factories and shipping depots.',
        overview: 'Operates as a packaging-systems manufacturer pairing custom equipment installations with recurring spare-parts and maintenance contracts.',
        dependencies: {
            industry: [
                'Capital orders mirror warehouse construction, freight throughput, and automation investments at food and consumer-goods shippers.',
                'Paperboard and resin film specifications dictate machine tooling calibration and ongoing retrofit upgrades.',
                'Workplace guarding and electrical-panel codes regulate every installed packing line.'
            ],
            resources: [
                'Extruded aluminum framing, stainless rollers, optical photo-eyes, servo drives, and programmable logic controllers.',
                'Mechatronics field-service technicians traveling to customer distribution centers.',
                'Engineering inventory stockpiling legacy replacement motors and sensors.'
            ],
            history: [
                'Founded twenty-three years ago as a regional conveyor repair outfit before assembling turnkey box-taping lines.',
                'Acquired a small stretch-wrap equipment maker five years ago to add end-of-line pallet machinery.',
                'Expanded remote-diagnostics monitoring subscriptions across forty percent of its installed customer base.'
            ]
        }
    },

    // ========================================================================
    // MATERIALS (5)
    // ========================================================================

    // SYN — Synthex Textiles
    SYN: {
        ticker: 'SYN',
        name: 'Synthex Textiles',
        sector: 'Materials',
        description: 'Extrudes technical nylon fibers, woven upholstery fabrics, flame-retardant canvas, and non-woven backing rolls sold to apparel, automotive, and furniture mills.',
        overview: 'Functions as a specialty synthetic-textile input supplier sitting directly upstream from garment makers and industrial upholsterers.',
        dependencies: {
            industry: [
                'Mill orders fluctuate with downstream apparel seasonality, vehicle-interior builds, and commercial furniture shipments.',
                'Competes against low-cost imported greige fabrics protected only partly by specialty-weave certifications.',
                'Chemical-dye wastewater discharge permits constrain plant expansion and shift scheduling.'
            ],
            resources: [
                'Petrochemical resin pellets, caprolactam, industrial dyes, and finishing coatings priced off feedstock markets.',
                'Steam heat, spinning-frame electricity, and recycled-water filtration plants.',
                'Shift weavers, textile chemists, and regional short-haul trucking.'
            ],
            history: [
                'Opened twenty-nine years ago producing commodity polyester lining before transitioning half its looms to automotive and medical textiles.',
                'Shuttered an older cotton-blending mill four years ago after raw-input cost spikes compressed weaving spreads.',
                'Invested in recycled-bottle yarn extrusion equipment to retain major outdoor-apparel buyers.'
            ]
        }
    },

    // CMG — Core Mining
    CMG: {
        ticker: 'CMG',
        name: 'Core Mining',
        sector: 'Materials',
        description: 'Extracts and concentrates copper ore, industrial iron ore, molybdenum, and metallurgical limestone from open-pit quarries and underground shafts.',
        overview: 'Operates as an upstream industrial-metals producer selling bulk mineral concentrates into smelters, foundries, and construction-steel mills.',
        dependencies: {
            industry: [
                'Realized pricing follows global smelter demand, machinery manufacturing volume, and electrical-grid copper orders.',
                'Bulk rail spurs, port loading silos, and environmental reclamation bonding govern mine-to-market access.',
                'Mining royalty revisions, water-rights adjudications, and indigenous land consultations control expansion permits.'
            ],
            resources: [
                'Finite proven ore grades subject to natural decline and continuous exploratory drilling costs.',
                'Haul-truck diesel, blasting explosives, grinding-ball steel, and high-voltage concentrator electricity.',
                'Underground mine crews, metallurgical engineers, and heavy mobile-fleet mechanics.'
            ],
            history: [
                'Chartered forty years ago around two legacy iron pits before acquiring a copper concession fourteen years ago.',
                'Suspended output at one high-cost shaft twice during weak ore-price cycles while maintaining basic dewatering crews.',
                'Completed an autonomous haul-truck retrofit at its primary open-pit site three years ago.'
            ]
        }
    },

    // PRP — Prime Polymers
    PRP: {
        ticker: 'PRP',
        name: 'Prime Polymers',
        sector: 'Materials',
        description: 'Compounds engineering-grade thermoplastics, sterile medical-tubing resins, silicone seals, and rigid barrier pellets shipped to injection molders.',
        overview: 'Serves as a specialty chemical compounder bridging commodity petrochemical feedstocks and precision medical and industrial molded parts.',
        dependencies: {
            industry: [
                'Demand divides between hospital single-use device molders and industrial electronics-enclosure manufacturers.',
                'Specialty compounding formulations require multi-month customer qualification before production switching.',
                'Chemical-transport hazmat rules and plastic-additive environmental reviews govern formulations.'
            ],
            resources: [
                'Ethylene, propylene, specialty flame retardants, medical-grade elastomers, and pigment masterbatches.',
                'Bulk rail-hopper car freight, natural gas process heating, and extrusion-line cooling water.',
                'Polymer formulation chemists and cleanroom compounding operators.'
            ],
            history: [
                'Founded twenty years ago producing commodity PVC pellets before selling that unit and focusing on cleanroom medical polymers.',
                'Lost four weeks of extrusion output at its Gulf facility after a coastal storm disrupted regional ethylene crackers.',
                'Added a bio-based polymer compounding line two years ago targeting recyclable medical packaging.'
            ]
        }
    },

    // CBS — Continental Box Supplies
    CBS: {
        ticker: 'CBS',
        name: 'Continental Box Supplies',
        sector: 'Materials',
        description: 'Produces linerboard rolls, corrugated shipping cartons, die-cut retail displays, and protective fiber inserts for e-commerce and consumer-goods warehouses.',
        overview: 'Functions as an integrated paper-packaging supplier pairing upstream containerboard mills with regional sheet-converting plants.',
        dependencies: {
            industry: [
                'Carton orders track freight-shipping volume, online retail parcel counts, and discretionary merchandise replenishment.',
                'Concentrated consumer-goods buyers negotiate quarterly box-price resets indexed to published containerboard benchmarks.',
                'Recycled-fiber municipal collection streams control raw-material availability.'
            ],
            resources: [
                'Softwood pulp logs, old corrugated cardboard bales, corn-starch adhesives, and water-based printing inks.',
                'Continuous paper-mill boiler steam, grid electricity, and flatbed box-truck distribution fleets.',
                'Paper-mill shift crews and corrugated die-cutter operators.'
            ],
            history: [
                'Established thirty-three years ago as two independent box shops that merged with a regional paper mill twelve years ago.',
                'Temporarily idled one aging linerboard machine during an industry-wide inventory glut three years ago.',
                'Constructed two high-speed digital-print box plants positioned beside major e-commerce fulfillment corridors.'
            ]
        }
    },

    // MDC — Meridian Dirt & Concrete
    MDC: {
        ticker: 'MDC',
        name: 'Meridian Dirt & Concrete',
        sector: 'Materials',
        description: 'Quarries crushed granite, sand, and gravel while operating regional ready-mix concrete batch plants and asphalt yards supplying builders and road crews.',
        overview: 'Acts as a localized heavy-building-materials producer constrained by short haul distances from quarry reserves to active job sites.',
        dependencies: {
            industry: [
                'Volumes hinge on residential housing foundations, commercial building pads, highway paving budgets, and industrial site grading.',
                'High weight-to-price ratios restrict practical delivery radius to roughly thirty to fifty miles around each batch plant.',
                'Local quarry zoning renewals, silica-dust rules, and kiln-emissions standards govern site operations.'
            ],
            resources: [
                'Owned limestone, granite, and river-sand deposits supplemented by purchased Portland cement and chemical admixtures.',
                'Mixer-truck diesel, kiln coal or natural gas, municipal batch water, and aggregate-crushing power.',
                'Commercial-licensed mixer drivers, quarry blasters, and seasonal paving crews.'
            ],
            history: [
                'Founded thirty-seven years ago operating a single gravel pit before acquiring nine neighboring batch plants across two counties.',
                'Maintained positive quarry-reserve life by purchasing adjacent agricultural tracts during slower housing years.',
                'Upgraded three batch yards with reclaimed-water washout basins to curb municipal discharge surcharges.'
            ]
        }
    }
};

function cleanText(value, fallback) {
    if (typeof value !== 'string') return fallback;
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : fallback;
}

function cleanStringList(value, fallbackList) {
    if (!Array.isArray(value)) return [...fallbackList];
    const items = value
        .map((entry) => (typeof entry === 'string' ? entry.trim() : ''))
        .filter((entry) => entry.length > 0);
    return items.length > 0 ? items : [...fallbackList];
}

export function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&' + 'amp;')
        .replace(/</g, '&' + 'lt;')
        .replace(/>/g, '&' + 'gt;')
        .replace(/"/g, '&' + 'quot;')
        .replace(/'/g, '&' + '#39;');
}
/**
 * Produces a factual price comparison note from price and prevPrice without
 * making trend or direction claims.
 */
export function formatRecentMoveNote(price, prevPrice) {
    const curr = Number(price);
    const prev = Number(prevPrice);
    if (!Number.isFinite(curr) || !Number.isFinite(prev) || curr <= 0 || prev <= 0) {
        return 'Recent price comparison unavailable.';
    }
    if (curr === prev) {
        return `Latest tick: $${curr.toFixed(2)} (unchanged from prior $${prev.toFixed(2)}).`;
    }
    const pct = ((curr - prev) / prev) * 100;
    const sign = pct > 0 ? '+' : '';
    return `Latest tick: $${curr.toFixed(2)} vs. prior $${prev.toFixed(2)} (${sign}${pct.toFixed(2)}%).`;
}

/**
 * Safely attaches a normalized research profile and recent-move note to a
 * Firestore stock record without mutating the source object. Handles missing,
 * null, or malformed records gracefully.
 *
 * @param {StockRecord|null|undefined} rawStock
 * @param {Object<string, StockProfile>} [registry=STOCK_PROFILES]
 */
export function attachStockProfile(rawStock, registry = STOCK_PROFILES) {
    const isValidObject = rawStock !== null && typeof rawStock === 'object' && !Array.isArray(rawStock);
    const safeSource = isValidObject ? rawStock : {};
    const rawTicker = typeof safeSource.ticker === 'string' ? safeSource.ticker.trim().toUpperCase() : '';
    const hasTicker = rawTicker.length > 0;
    const matched = hasTicker && registry && Object.prototype.hasOwnProperty.call(registry, rawTicker)
        ? registry[rawTicker]
        : null;
    const safeMatched = matched && typeof matched === 'object' ? matched : {};
    const matchedDeps = safeMatched.dependencies && typeof safeMatched.dependencies === 'object'
        ? safeMatched.dependencies
        : {};

    const ticker = hasTicker ? rawTicker : FALLBACK_PROFILE.ticker;
    const name = cleanText(safeSource.name, cleanText(safeMatched.name, FALLBACK_PROFILE.name));
    const sector = cleanText(safeSource.sector, cleanText(safeMatched.sector, FALLBACK_PROFILE.sector));

    const profile = {
        ticker,
        name,
        sector,
        description: cleanText(safeMatched.description, FALLBACK_PROFILE.description),
        overview: cleanText(safeMatched.overview, FALLBACK_PROFILE.overview),
        dependencies: {
            industry: cleanStringList(matchedDeps.industry, FALLBACK_PROFILE.dependencies.industry),
            resources: cleanStringList(matchedDeps.resources, FALLBACK_PROFILE.dependencies.resources),
            history: cleanStringList(matchedDeps.history, FALLBACK_PROFILE.dependencies.history)
        }
    };

    return {
        ...safeSource,
        ticker,
        name,
        sector,
        price: Number.isFinite(Number(safeSource.price)) ? Number(safeSource.price) : null,
        prevPrice: Number.isFinite(Number(safeSource.prevPrice)) ? Number(safeSource.prevPrice) : null,
        profile,
        recentMoveNote: formatRecentMoveNote(safeSource.price, safeSource.prevPrice)
    };
}

/**
 * Renders an XSS-safe HTML research profile block styled for participant.html.
 *
 * @param {StockRecord|null|undefined} rawStock
 * @param {(val: unknown) => string} [esc=escapeHtml]
 * @param {Object<string, StockProfile>} [registry=STOCK_PROFILES]
 * @returns {string}
 */
export function renderStockProfileHtml(rawStock, esc = escapeHtml, registry = STOCK_PROFILES) {
    const enriched = attachStockProfile(rawStock, registry);
    const { profile, recentMoveNote } = enriched;

    const renderList = (items) =>
        items.map((item) => `<li>${esc(item)}</li>`).join('');

    return `
        <article class="stock-profile" data-ticker="${esc(profile.ticker)}">
            <div class="profile-header">
                <h4 class="profile-title">
                    <span class="profile-ticker">${esc(profile.ticker)}</span>
                    <span class="profile-name">— ${esc(profile.name)}</span>
                </h4>
                <span class="sector-tag">${esc(profile.sector)}</span>
            </div>

            <div class="profile-section">
                <div class="profile-label">Description</div>
                <p class="profile-text">${esc(profile.description)}</p>
            </div>

            <div class="profile-section">
                <div class="profile-label">Overview</div>
                <p class="profile-text">${esc(profile.overview)}</p>
            </div>

            <div class="profile-section">
                <div class="profile-label">Dependency Profile</div>
                <div class="profile-sublabel">Industry Components</div>
                <ul class="profile-list">${renderList(profile.dependencies.industry)}</ul>
                <div class="profile-sublabel">Resource Exposure</div>
                <ul class="profile-list">${renderList(profile.dependencies.resources)}</ul>
                <div class="profile-sublabel">Company History</div>
                <ul class="profile-list">${renderList(profile.dependencies.history)}</ul>
            </div>

            <div class="profile-move font-mono" data-role="profile-move">${esc(recentMoveNote)}</div>
        </article>
    `.trim();
}

/**
 * Returns a fresh copy of all registered stock profiles sorted by sector then ticker.
 */
export function getStockProfileCatalogue() {
    return Object.values(STOCK_PROFILES)
        .map((entry) => attachStockProfile(entry))
        .sort((a, b) => a.sector.localeCompare(b.sector) || a.ticker.localeCompare(b.ticker));
}