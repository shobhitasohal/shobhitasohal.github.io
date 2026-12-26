/* =====================================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   ---------------------------------------------------------------------
   ADD A NEW PROJECT (quick version, about 2 minutes):
     Copy the "QUICK TEMPLATE" below, paste it at the TOP of PROJECTS,
     fill it in and commit. Only title, summary and tools are required;
     every other field is optional and simply hidden if left empty.

     QUICK TEMPLATE:
     {
       title: "My New Project",
       cover: "images/covers/my-new-project.jpg", // optional card photo (else the first gallery image is used)
       category: "Case study",
       summary: "One or two sentences shown on the home-page card.",
       tools: ["SQL", "Power BI"],
       github: "https://github.com/shobhitasohal/my-new-project",
       problem: "What business problem did this solve?",
       results: ["Key result 1", "Key result 2"],
       gallery: [{ src: "images/my-new-project.png", caption: "Overview page" }],
     },

   FULL CASE STUDY: see the existing projects below for every optional
   section (at a glance, business questions, data, process, code,
   insights, recommendations, challenges, next steps, skills). Copy
   whichever sections you want.

   PHOTOS: upload to the "images" folder, then list them in "gallery".
   The first photo is used as the cover on the home-page card.
   ===================================================================== */

const PROFILE = {
  name: "Shobhita Sohal",
  title: "Business Intelligence Analyst",
  location: "Mississauga, ON",
  tagline:
    "I turn business questions into decision-ready reporting, using SQL, Power BI, DAX and BigQuery across sales, customer, market and operational analytics.",
  email: "shobhita.sohal@gmail.com",
  linkedin: "https://www.linkedin.com/in/shobhitasohal/",
  github: "https://github.com/shobhitasohal",
  resume: "Shobhita_Sohal_Resume.pdf", // put your PDF in this folder with this name
  // Your photo. This loads your GitHub profile picture, so it updates when you change it on GitHub.
  // To use a different photo instead, upload it to "images" and write e.g. "images/shobhita.jpg".
  photo: "https://github.com/shobhitasohal.png?size=900",
  status: "",  // small coloured line above your name ("" to hide)
  photoBadge: "",        // badge on your photo ("" to hide)
  stats: [ // value, label, and an optional smaller note line
    { value: "3+", label: "Years in BI", note: "Data extraction, analysis & reporting" },
    { value: "30%", label: "Faster reporting turnaround", note: "Through automation" },
    { value: "60%", label: "Less data preparation time", note: "Through data quality & validation processes" },
  ],
};

// Core skills: scroll across the strip just below the first screen, with a link to the full
// "Skills & technologies" section. "cert" adds a small certification badge next to the skill.
const CORE_SKILLS = [
  { name: "SQL" },
  { name: "Power BI", cert: "PL-300" },
  { name: "Data Modelling" },
  { name: "Power Query" },
  { name: "Advanced Excel" },
  { name: "Microsoft Fabric", cert: "DP-600" },
  { name: "DAX" },
  { name: "Python" },
];

// "What I do" cards on the home page
const SERVICES = [
  {
    icon: "📊",
    title: "Dashboards & reporting",
    text: "Interactive Power BI dashboards and KPI reporting that leaders actually use, built on clean data models and solid DAX.",
  },
  {
    icon: "🗄️",
    title: "SQL & data modelling",
    text: "Complex SQL (CTEs, window functions) in SQL Server, BigQuery and PostgreSQL, plus star-schema models and ETL that make reporting reliable.",
  },
  {
    icon: "💡",
    title: "Insights & recommendations",
    text: "Turning sales, customer, market and operational data into clear findings and next steps that stakeholders can act on.",
  },
];

// "Skills" section: each group is one card.
const SKILLS = [
  { group: "BI & Reporting", items: ["Power BI (PL-300)", "DAX", "Power Query", "Power BI Service", "Data Modelling", "KPI Dashboards", "Report Automation"] },
  { group: "Advanced Excel", items: ["XLOOKUP", "VLOOKUP", "HLOOKUP", "INDEX & MATCH", "Pivot Tables", "Power Pivot", "Power Query"] },
  { group: "SQL & Databases", items: ["SQL Server", "PostgreSQL", "MySQL", "CTEs", "Window Functions", "Joins & Aggregations", "Views"] },
  { group: "Data Modelling & ETL", items: ["Star Schema", "ETL / ELT", "Data Warehousing", "Data Validation & QA", "Alteryx"] },
  { group: "Cloud Platforms & Python", items: ["Microsoft Fabric (DP-600)", "Google BigQuery", "Databricks", "Snowflake", "Python (Pandas, NumPy)", "Seaborn & Matplotlib"] },
  { group: "Analytics & Collaboration", items: ["KPI Monitoring", "Trend Analysis", "Data Storytelling", "Requirements Gathering", "Stakeholder Reporting", "SharePoint", "Microsoft Teams"] },
];

// "Certifications" section. Optional: year, and link (paste your Credly / Microsoft Learn credential URL to show a "Verify" button).
const CERTIFICATIONS = [
  { name: "Fabric Analytics Engineer Associate", issuer: "Microsoft", code: "DP-600", year: "2026", link: "" },
  { name: "Power BI Data Analyst Associate", issuer: "Microsoft", code: "PL-300", year: "", link: "" },
  { name: "SQL Analytics & BI on Databricks", issuer: "Databricks", code: "", year: "", link: "" },
  { name: "Databricks Fundamentals", issuer: "Databricks", code: "", year: "", link: "" },
  { name: "Alteryx Core Designer", issuer: "Alteryx", code: "", year: "", link: "" },
];

const PROJECTS = [
  /* ------------------------------------------------------------------ */
  {
    title: "DataCo Supply Chain: Late Delivery Cost Analysis",
    cover: "images/covers/dataco-supply-chain.jpg", // photo on the home-page card
    category: "Python + Power BI",
    summary:
      "Identified which regions late deliveries cost DataCo the most, using Python (Pandas) for cleaning and EDA and a Power BI executive dashboard recommending where to invest: $8.0M of $19.9M sales at risk.",
    tools: ["Python", "Pandas", "Seaborn", "Power BI", "DAX"],
    github: "https://github.com/shobhitasohal/DataCo-Supply-Chain-Late-Delivery-Cost-Analysis",
    demo: "",

    glance: {
      type: "End-to-end analytics project",
      role: "Solo: cleaning, EDA, dashboard, recommendation",
      timeline: "",
      data: "180,519 order lines · 65,752 orders · 23 regions (DataCo Smart Supply Chain dataset)",
      deliverable: "Python EDA notebook + 1-page Power BI executive summary",
    },

    problem:
      "DataCo ships online orders worldwide but can only afford to improve delivery in three regions this year. The task: pick the three regions where late deliveries cost the business the most.",

    questions: [
      "What is the right dollar measure of \"costing the business\": profit or sales?",
      "Is late-delivery rate a reliable way to rank regions, or does it need to be paired with dollar impact?",
    ],

    data:
      "The public DataCo Smart Supply Chain dataset (Mendeley Data, 2019): 180,519 order line items and 53 columns. I reduced it to 26 relevant columns, dropping customer personal data, geolocation and redundant IDs, and confirmed there were no duplicate rows.",

    process: [
      { title: "Scope and clean", text: "Dropped irrelevant columns, converted order and shipping dates, fixed ID data types, and confirmed zero duplicates." },
      { title: "Test the profit columns", text: "Two profit fields held large, unexplained negative values across 33,375 rows. Correlation heatmaps and pair plots couldn't explain them, so I excluded them and used Sales as the cost basis." },
      { title: "Engineer a shipping gap", text: "Created Shipping Gap (Days) = actual minus scheduled shipping days, to measure how far deliveries slipped." },
      { title: "Check outliers and statuses", text: "Verified high-price outliers were genuine products, and cross-checked which order statuses actually appear on late deliveries." },
      { title: "Compare rate vs dollar impact", text: "Ranked regions by late-delivery volume and total sales at risk, then built DAX measures and a 1-page executive dashboard in Power BI." },
    ],

    code: [
      {
        title: "Shipping gap feature and regional sales at risk (from the EDA)",
        language: "python",
        snippet: `df['Shipping Gap(Days)'] = df['Days for shipping (real)'] - df['Days for shipment (scheduled)']

late_deliveries = df[df['Delivery Status'] == 'Late delivery']

sales_order = (late_deliveries
               .groupby('Order Region')['Sales']
               .sum()
               .sort_values(ascending=False))`,
      },
    ],

    insights: [
      { headline: "Rate can't pick the regions", text: "Late-delivery rate is nearly uniform (53–56%) across all regions, so rate alone can't separate a problem region from an average one." },
      { headline: "Dollar impact follows volume", text: "Western Europe ($3.3M) and Central America ($3.1M) top the list because they're the biggest markets, not because delivery there is worse." },
      { headline: "High rate ≠ high priority", text: "Several African regions have some of the highest late rates but minimal dollar exposure due to low order volume." },
      { headline: "Profit data wasn't trustworthy", text: "Rather than base a recommendation on unexplained negative profits, I used Sales as the dollar basis." },
    ],

    recommendations: [
      "Prioritise Western Europe, Central America and South America: together $8.0M of the $19.9M total sales at risk.",
      "Rank future delivery investments by dollar impact, not late-delivery rate.",
    ],

    results: [
      "Recommended 3 regions covering $8.0M of $19.9M sales at risk",
      "Showed late-delivery rate is flat (53–56%), so dollar impact decides",
      "Cleaned 180K+ order lines and excluded unreliable profit data",
    ],

    challenges: [
      { challenge: "Two profit columns held large negative values with no documented explanation.", solution: "Tested them with correlation and pair plots; when nothing explained them, excluded both and used Sales as the cost basis." },
      { challenge: "Order Status had no official documentation.", solution: "Cross-checked which statuses appear on late orders and documented the assumptions in the data notes." },
    ],

    next: [
      "Model the expected sales recovered per region if late deliveries drop by a target amount.",
      "Add shipping mode and product category to find the root causes of delays.",
    ],

    skills: ["Python", "Pandas", "Exploratory data analysis", "Data quality validation", "Feature engineering", "Power BI", "DAX", "Executive reporting"],

    gallery: [
      { src: "images/projects/dataco-executive-summary.jpg", caption: "Executive summary: late delivery rate vs dollar impact by region" },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    title: "Hospital Emergency Room Dashboard",
    cover: "images/covers/hospital-er.jpg", // photo on the home-page card
    category: "Advanced Excel",
    summary:
      "An interactive two-page Excel dashboard (Power Query, Power Pivot, DAX) analysing 9,000+ ER patient records: 62% of services delayed and wait times peaking at 44 minutes around noon.",
    tools: ["Excel", "Power Query", "Power Pivot", "DAX", "Pivot Charts"],
    github: "https://github.com/shobhitasohal/Hospital-ER-Dashboard-Excel",
    demo: "",

    glance: {
      type: "End-to-end analytics project",
      role: "Solo: data prep, data model, KPIs, dashboard",
      timeline: "",
      data: "9,000+ emergency room patient records",
      deliverable: "Interactive 2-page Excel dashboard + presentation",
    },

    problem:
      "Hospital leadership had no central, data-driven view of ER operations, so they couldn't spot bottlenecks, allocate staff effectively or see which patient groups were underserved.",

    questions: [
      "When are wait times longest, and how many services are delayed?",
      "Which departments receive the most referrals?",
      "Which departments and age groups report the lowest satisfaction?",
    ],

    data:
      "9,000+ ER patient records covering departments, referrals, wait times and satisfaction scores, prepared and modelled entirely in Excel.",

    process: [
      { title: "Prepare the data", text: "Imported and transformed the raw ER data in Power Query: resolved missing values, standardised formats and structured records." },
      { title: "Model the data", text: "Built a relational model across multiple tables in Power Pivot for multi-dimensional analysis." },
      { title: "Write KPI measures", text: "Custom DAX measures for average wait by hour and day, % of delayed services, satisfaction by department and age group, and referrals by department and gender." },
      { title: "Design for executives", text: "An interactive two-page dashboard with year and month slicers, built for a non-technical audience." },
    ],

    code: [],

    insights: [
      { headline: "62% of services delayed", text: "A clear case for finding and removing operational bottlenecks." },
      { headline: "Peak wait: 44 minutes at noon", text: "Points to targeted staffing during the busiest hours." },
      { headline: "Low satisfaction hotspots", text: "Cardiology and Gastroenterology, and age groups 40–49 and 70+, scored below average." },
      { headline: "Main referral pathways", text: "General Practice and Orthopedics send the most patients to the ER, which makes them priorities for capacity planning." },
    ],

    recommendations: [
      "Add staff around the noon peak to reduce wait times.",
      "Run root-cause reviews in Cardiology and Gastroenterology.",
      "Target patient-experience improvements at the 40–49 and 70+ age groups.",
    ],

    results: [
      "Found 62% of services delayed and a 44-minute noon wait peak",
      "Flagged low-satisfaction departments and age groups",
      "Built a 2-page interactive dashboard with year/month slicers",
    ],

    challenges: [],

    next: [
      "Rebuild the dashboard in Power BI with drill-through by department.",
      "Add staffing data to test whether more staff at peak hours cuts delays.",
    ],

    skills: ["Advanced Excel", "Power Query", "Power Pivot", "DAX", "Pivot tables & charts", "Dashboard design", "Healthcare analytics"],

    gallery: [
      { src: "images/projects/hospital-er-patient-flow.jpg", caption: "Page 1: Patient flow and operations" },
      { src: "images/projects/hospital-er-satisfaction.jpg", caption: "Page 2: Patient demographics and satisfaction" },
      { src: "images/projects/hospital-er-data-model.jpg", caption: "Power Pivot data model and DAX measures" },
      { src: "images/projects/hospital-er-pivot-tables.jpg", caption: "Supporting pivot tables" },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    title: "Tennessee Real Estate Market Analysis",
    cover: "images/covers/real-estate.jpg", // photo on the home-page card
    category: "SQL + Power BI",
    summary:
      "A SQL Server cleaning pipeline for 56,374 raw property records, plus a 2-page Power BI dashboard tracking $18.4B in sales, pricing and city-level trends across 2013–2016.",
    tools: ["SQL Server", "Data Cleaning", "Power BI", "DAX"],
    github: "https://github.com/shobhitasohal/Real-Estate-Analysis-SQL-PowerBI",
    demo: "",

    glance: {
      type: "End-to-end analytics project",
      role: "Solo: SQL cleaning, data model, dashboard",
      timeline: "",
      data: "56,374 Tennessee property sales (2013–2016)",
      deliverable: "SQL cleaning script, cleaned dataset and a 2-page Power BI dashboard",
    },

    problem:
      "Tennessee's property data was raw and inconsistent, with missing addresses, combined address fields, mixed date formats, duplicates and unstandardised values. Agents, investors and county assessors couldn't analyse trends or pricing without reliable data.",

    questions: [
      "How are sales volume and prices trending from 2013 to 2016?",
      "Which cities and property types drive the market?",
      "Where does assessed value diverge from sale price?",
    ],

    data:
      "56,374 Tennessee property transactions (2013–2016) across cities, property types and sale values, cleaned in Microsoft SQL Server before reporting.",

    process: [
      { title: "Standardise dates", text: "Converted inconsistent date formats with CONVERT." },
      { title: "Fill missing addresses", text: "Imputed missing property addresses with a self-join on ParcelID." },
      { title: "Split and standardise fields", text: "Split combined addresses into street and city with PARSENAME, and turned SoldAsVacant from 0/1 into Y/N with CASE." },
      { title: "Remove duplicates", text: "Found and deleted 103 duplicate records with a ROW_NUMBER() window function, then dropped redundant columns." },
      { title: "Build the dashboard", text: "Added a calendar table and DAX measures (median sale price, transactions, assessment gap %, YoY growth) in a 2-page Power BI report with year and city slicers." },
    ],

    code: [
      {
        title: "Filling missing addresses with a self-join on ParcelID",
        language: "sql",
        snippet: `update a
set PropertyAddress = isnull(a.PropertyAddress, b.PropertyAddress)
from Nashville_Housing_edited a
join Nashville_Housing_edited b
  on a.UniqueID <> b.UniqueID and a.ParcelID = b.ParcelID
where a.PropertyAddress is null;`,
      },
      {
        title: "Removing duplicate records with ROW_NUMBER()",
        language: "sql",
        snippet: `with duplicate_row as (
    select *, row_number() over (
        partition by ParcelID, LandUse, PropertyAddress,
                     SaleDate, SalePrice, LegalReference,
                     SoldAsVacant, Acreage
        order by UniqueID) as row_num
    from Nashville_Housing_edited
)
delete from duplicate_row
where row_num > 1;`,
      },
    ],

    insights: [
      { headline: "Nashville is 71% of the market", text: "40,216 transactions, followed by Antioch (6,286) and Hermitage (3,126): clear concentration for investment targeting." },
      { headline: "$205,700 median price", text: "A market benchmark for comparing cities and property types." },
      { headline: "Volume up 48% (2013–2015)", text: "Transactions grew from 11,292 to 16,734, identifying peak market activity." },
      { headline: "Single-family homes lead", text: "60.5% of all transactions (34,120 records) were single-family homes." },
    ],

    recommendations: [
      "Focus investment research on Nashville and the next-largest submarkets, Antioch and Hermitage.",
      "Use the assessment-gap measure to flag properties where assessed value and sale price diverge.",
    ],

    results: [
      "Cleaned 56,374 records: 103 duplicates removed, all missing addresses resolved",
      "Tracked $18.4B in sales and a $205,700 median price",
      "Showed 48% volume growth and Nashville's 71% market share",
    ],

    challenges: [
      { challenge: "Missing property addresses (29 rows) with no obvious source.", solution: "Matched records sharing the same ParcelID with a self-join and filled the gaps from the matching rows." },
      { challenge: "Duplicate sales that weren't exact row copies.", solution: "Defined duplicates on the key business fields and removed them with a ROW_NUMBER() window." },
    ],

    next: [
      "Add price per acre and neighbourhood-level trends.",
      "Forecast sales volume for the following year.",
    ],

    skills: ["SQL data cleaning", "Self-joins", "Window functions", "CASE logic", "Data quality", "Power BI", "DAX", "Calendar tables"],

    gallery: [
      { src: "images/projects/tn-real-estate-market-overview.jpg", caption: "Page 1: Market overview (transactions, median price, trends by city)" },
      { src: "images/projects/tn-real-estate-sales-analysis.jpg", caption: "Page 2: Sales analysis (YoY by city, vacant vs improved, top cities)" },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    title: "Retail Mart Analytics",
    cover: "images/covers/retail-mart.jpg", // photo on the home-page card
    category: "SQL + Power BI",
    summary:
      "A 4-phase SQL Server analytics pipeline (EDA → KPIs → advanced analytics → views) feeding a 3-page Power BI dashboard across $29.3M revenue, 17,975 customers and 130 products.",
    tools: ["SQL Server", "Window Functions", "Power BI", "DAX"],
    github: "https://github.com/shobhitasohal/Retail-Sales-Analytics-SQL-PowerBI",
    demo: "",

    glance: {
      type: "End-to-end analytics project",
      role: "Solo: SQL pipeline, data model, dashboard",
      timeline: "",
      data: "3 years of sales (2011–2013) · 17,975 customers · 130 products",
      deliverable: "4 SQL scripts, 5 SQL views and a 3-page Power BI dashboard",
    },

    problem:
      "A retailer selling Bikes, Accessories and Clothing had three years of transactional data but no structured way to answer basic questions. Leadership couldn't prioritise retention, optimise the product mix or make informed investment decisions.",

    questions: [
      "Is revenue growing year over year, and which categories drive the growth?",
      "Who are the most valuable customers, and which are at risk of churning?",
      "Which products perform above or below their category average?",
      "How has the product portfolio expanded across cost segments?",
    ],

    data:
      "Sales fact and product dimension tables in Microsoft SQL Server. I confirmed the date range, excluded the incomplete years 2010 and 2014, and checked for nulls, orphaned records and referential integrity before any analysis.",

    process: [
      { title: "Phase 1: Exploratory data analysis", text: "Validated dataset dimensions and date range, identified 17,975 unique customers, and checked data quality across fact and dimension tables." },
      { title: "Phase 2: KPI calculations", text: "Revenue, orders and volume by year; monthly revenue with a 3-month moving average; YoY growth with LAG(); category revenue share per year." },
      { title: "Phase 3: Advanced analytics", text: "Product performance vs category average with AVG() OVER (PARTITION BY); customers segmented into 4 age bands and 4 status groups; products classified into 4 cost tiers." },
      { title: "Phase 4: SQL views", text: "Built 5 SQL views to hold the reporting logic, then exported the results as CSV files for Power BI." },
      { title: "3-page Power BI dashboard", text: "Executive overview, customer analysis and product performance pages, cross-filtered by year and product category slicers." },
    ],

    code: [
      {
        title: "Year-over-year revenue growth with LAG() (from Phase 2)",
        language: "sql",
        snippet: `with yearly as (
    select
        year(order_date)  as yr,
        sum(sales_amount) as revenue
    from gold.fact_sales
    group by year(order_date)
)
select
    yr,
    revenue,
    lag(revenue) over (order by yr)  as prev_year_revenue,
    revenue - lag(revenue) over (order by yr) as yoy_change,
    round(
      (revenue - lag(revenue) over (order by yr)) * 100.0
      / nullif(lag(revenue) over (order by yr), 0), 2
    ) as yoy_growth_pct
from yearly
where (yr between '2011' and '2013') and (yr is not null)
order by yr;`,
      },
      {
        title: "Product performance vs category average (from Phase 3, shortened)",
        language: "sql",
        snippet: `product_sales_with_avg as (
    select *,
        avg(total_revenue) over (partition by yr, category) as category_avg_revenue
    from product_sales
)
select *,
    case
        when total_revenue > category_avg_revenue then 'above average'
        when total_revenue < category_avg_revenue then 'below average'
        else 'average'
    end as performance_tag
from product_sales_with_avg;`,
      },
    ],

    insights: [
      { headline: "179.5% revenue growth", text: "Revenue grew from $5.8M in 2012 to $16.3M in 2013, the strongest period in the data." },
      { headline: "Bikes drive 93.9% of revenue", text: "Bikes brought in $15.4M of 2013's $16.3M, with Road Bikes ($14.5M) leading every sub-category." },
      { headline: "Growth came from smaller orders", text: "Average order value fell from $3,193 in 2011 to $768 in 2013 while orders grew from 2,216 to 21,287." },
      { headline: "63% bought only once", text: "11,333 of 17,975 customers placed a single order: the largest retention opportunity." },
      { headline: "57 of 102 products below average", text: "In 2013, 45 products beat their category's average revenue and 57 fell short, giving a clear basis for portfolio decisions." },
    ],

    recommendations: [
      "Target the 9,778 more recent one-time buyers with re-engagement campaigns to drive a second purchase.",
      "Focus loyalty and upsell programs on the 6,228 active customers and marketing on the 30–44 age group ($15.7M of revenue).",
      "Review the 57 below-average products from 2013 for promotion, bundling or rationalisation.",
    ],

    results: [
      "Tracked $29.3M revenue across 26.8K orders and 179.5% YoY growth",
      "Flagged 63% one-time buyers as the top retention opportunity",
      "Tagged 57 of 102 products below average in 2013 for portfolio decisions",
    ],

    challenges: [
      { challenge: "The raw data included partial years (2010 and 2014) that would distort yearly comparisons.", solution: "Validated the date range in Phase 1 and limited the analysis to the complete years 2011–2013." },
      { challenge: "Keeping Power BI consistent with the SQL logic.", solution: "Kept the business logic in 5 SQL views and loaded their exported results into Power BI, so the same definitions are used throughout." },
    ],

    next: [
      "Add RFM scoring to rank which one-time buyers to target first.",
      "Bring in margin data so product decisions weigh profit, not just revenue.",
    ],

    skills: ["Advanced SQL", "CTEs", "Window functions (LAG, AVG OVER)", "Customer segmentation", "SQL views", "Star-schema modelling", "Power BI", "DAX"],

    gallery: [
      { src: "images/projects/retail-mart-executive-overview.jpg", caption: "Page 1: Executive overview (revenue, orders, customers, YoY by category)" },
      { src: "images/projects/retail-mart-customer-analysis.jpg", caption: "Page 2: Customer analysis (retention funnel, spend vs frequency)" },
      { src: "images/projects/retail-mart-product-performance.jpg", caption: "Page 3: Product performance vs category average" },
      { src: "images/projects/retail-mart-data-model.jpg", caption: "Power BI data model" },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    title: "PwC Power BI Internship",
    cover: "images/covers/pwc-power-bi.jpg", // photo on the home-page card
    category: "Power BI",
    summary:
      "Three executive Power BI dashboards (call centre performance, customer churn, and diversity & inclusion) built during the PwC Power BI internship program, quantifying $1.7M in annual churn-related revenue loss.",
    tools: ["Power BI", "DAX", "Power Query", "Data Modelling"],
    github: "https://github.com/shobhitasohal/PowerBI-PwC-Dashboards",
    demo: "",

    glance: {
      type: "PwC Power BI internship program (job simulation)",
      role: "Solo: data modelling, DAX measures, dashboard design",
      timeline: "",
      data: "5,000 monthly call-centre interactions · 7,000+ telecom customers · HR workforce data",
      deliverable: "3 interactive Power BI dashboards + presentation",
    },

    problem:
      "Three separate business problems: a telecom call centre handling 5,000 interactions a month had no visibility into agent performance, with satisfaction 25% below target; a telecom company was losing 1,869 customers (26.5% churn), costing $1.7M a year, without knowing who was leaving or why; and an organisation with a gender imbalance at executive level had no data on where the gaps occurred.",

    questions: [
      "How are call-centre agents performing on answer rate, resolution, speed and satisfaction?",
      "Which customer segments churn most, and how much revenue is at risk?",
      "Where do gender gaps appear across hiring, promotions, turnover and performance?",
    ],

    data:
      "Three datasets: call-centre activity (calls, topics, agents, satisfaction), 7,000+ telecom customer records with churn status, contract, services and tenure, and HR records covering hiring (FY20), promotions (FY21), turnover and performance ratings.",

    process: [
      { title: "Call centre performance", text: "Tracked call volume, answer speed, resolution and satisfaction KPIs, built a Top Agent Performance Quadrant ranking the top 5 agents, and added Topic, Quarter and Month slicers." },
      { title: "Customer churn analysis", text: "Segmented 7,000+ customers by demographics, contract type, internet service, payment method and tenure, with DAX measures calculating churn rate by segment to find the strongest predictors." },
      { title: "Diversity & inclusion", text: "Analysed gender KPIs across hiring, promotions, turnover and performance ratings, segmented by job level, department, age group, contract type and tenure." },
      { title: "Model & measure", text: "Built a data model and calendar table for each dashboard, with custom DAX measures designed for a non-technical executive audience." },
    ],

    code: [],

    insights: [
      { headline: "$1.7M lost to churn each year", text: "Month-to-month contracts account for 88.6% of churn, and 39.8% of customers leave within their first 6 months." },
      { headline: "Seniors churn at 41.7%", text: "Well above the 26.5% average, which makes senior citizens the highest-risk segment." },
      { headline: "Satisfaction 25% below target", text: "Call-centre satisfaction scored 3.37 against a 4.50 target; volume peaks 12–5 PM and abandoned calls hit 19% in February." },
      { headline: "100% female executive turnover", text: "In executive-level part-time positions (job levels 4–6), and men received 64.7% of FY21 promotions." },
    ],

    recommendations: [
      "Proactive outreach to month-to-month customers at the 3-month and 24-month milestones with exclusive retention offers.",
      "Improve early engagement and onboarding, since 39.8% of churn happens in the first 6 months.",
      "Staff up for the 12–5 PM call peak and coach agents on streaming and payment inquiries, the most unresolved topics.",
      "Review the promotion process at Director level and above, and set retention strategies for senior women.",
    ],

    results: [
      "Quantified $1.7M in annual churn-related revenue loss",
      "Found 88.6% of churn comes from month-to-month contracts",
      "Flagged 100% female turnover in executive part-time roles",
    ],

    challenges: [],

    next: [],

    skills: ["Power BI", "DAX", "Power Query", "Data modelling", "Calendar tables", "KPI design", "Churn analysis", "HR analytics", "Executive reporting"],

    gallery: [
      { src: "https://raw.githubusercontent.com/shobhitasohal/PowerBI-PwC-Dashboards/main/PowerBI_images/customer_churn_dashboard.png", caption: "Customer churn analysis dashboard" },
      { src: "https://raw.githubusercontent.com/shobhitasohal/PowerBI-PwC-Dashboards/main/PowerBI_images/call_centre_dashboard.png", caption: "Call centre performance dashboard" },
      { src: "https://raw.githubusercontent.com/shobhitasohal/PowerBI-PwC-Dashboards/main/PowerBI_images/diversity_inclusion_dashboard.png", caption: "Diversity & inclusion dashboard" },
      { src: "https://raw.githubusercontent.com/shobhitasohal/PowerBI-PwC-Dashboards/main/PowerBI_images/customer_churn_data%20model.png", caption: "Customer churn data model" },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    title: "Toronto Short-Term Rental Market Intelligence",
    cover: "images/covers/toronto-str.jpg", // photo on the home-page card
    category: "BigQuery + Power BI",
    summary:
      "Market intelligence for a property management startup entering Toronto's short-term rental market: demand, supply, competition and licensing risk across 15,704 listings, using Google BigQuery SQL and Power BI.",
    tools: ["Google BigQuery", "SQL", "Power BI"],
    github: "https://github.com/shobhitasohal/Toronto-Short-Term-Rental-Market-Intelligence",
    demo: "",

    glance: {
      type: "Market-entry analytics project",
      role: "Solo: data profiling, SQL analysis, dashboard",
      timeline: "",
      data: "15,704 Inside Airbnb listings · 140 neighbourhoods · 10,398 hosts",
      deliverable: "BigQuery SQL queries + 2-page Power BI report",
    },

    problem:
      "A property management startup was considering entering Toronto's short-term rental market and needed data-driven answers before committing resources: where demand is strongest, where supply is concentrated, who the competition really is, and how much regulatory risk the market carries.",

    questions: [
      "Demand: where is booking activity strongest?",
      "Supply: where is inventory concentrated, and which listing types dominate?",
      "Competition: do professional operators or casual hosts control the market?",
      "Compliance: what is the licensing risk, and where is it concentrated?",
    ],

    data:
      "Inside Airbnb's Toronto listings extract, loaded into Google BigQuery. The price column was fully null, so the analysis focused on demand, supply, competition and compliance rather than revenue. Demand was measured by bookings in the last 12 months (number_of_reviews_ltm), not listing count.",

    process: [
      { title: "Profile the data", text: "Checked which fields were usable: price and neighbourhood_group were fully null, and about 72 broken CSV rows were skipped on import into BigQuery." },
      { title: "Measure demand properly", text: "Used last-12-month booking activity as the main demand signal and reviews per month for booking velocity, to surface busy but undersupplied neighbourhoods." },
      { title: "Map supply", text: "Counted listings and room-type mix by neighbourhood to see where inventory sits and which product dominates." },
      { title: "Segment the competition", text: "Split hosts into casual (1 listing) and professional (2+ listings) tiers to see who actually controls supply." },
      { title: "Assess compliance", text: "Treated missing licences as unlicensed and cross-referenced compliance with host tier and geography." },
      { title: "Report in Power BI", text: "Ran the SQL directly through Power BI's BigQuery connector into a 2-page report, with no CSV exports." },
    ],

    code: [
      {
        title: "Professional operators vs casual hosts (Q3, BigQuery SQL)",
        language: "sql",
        snippet: `SELECT
  CASE
    WHEN calculated_host_listings_count > 1 THEN 'Professional'
    ELSE 'Casual'
  END AS host_type,
  COUNT(*) AS listing_count,
  ROUND(AVG(COALESCE(SAFE_CAST(reviews_per_month AS FLOAT64), 0)), 2) AS avg_rpm,
  SUM(SAFE_CAST(number_of_reviews AS INT64)) AS total_reviews,
  ROUND(AVG(availability_365)) AS avg_availability
FROM \`<project>.<dataset>.listings\`
WHERE SAFE_CAST(number_of_reviews AS INT64) > 0
GROUP BY host_type
HAVING COUNT(*) >= 10
ORDER BY avg_rpm DESC;`,
      },
      {
        title: "Licensing compliance by neighbourhood (Q4, BigQuery SQL)",
        language: "sql",
        snippet: `SELECT
  neighbourhood,
  COUNT(CASE WHEN license IS NULL THEN id END)     AS unlicensed,
  COUNT(CASE WHEN license IS NOT NULL THEN id END) AS licensed,
  ROUND(COUNT(CASE WHEN license IS NOT NULL THEN id END) * 1.0
    / COUNT(*), 2) AS licensed_pct
FROM \`<project>.<dataset>.listings\`
GROUP BY neighbourhood
ORDER BY licensed DESC;`,
      },
    ],

    insights: [
      { headline: "Best entry points aren't the biggest markets", text: "Kingsview Village, Regent Park, Wychwood, Playter Estates-Danforth and Blake-Jones show above-average booking velocity (2.1–2.2 reviews/month) but few listings." },
      { headline: "Demand is concentrated downtown", text: "The top 10 of 140 neighbourhoods hold 49.5% of booking activity; Waterfront Communities alone drives about 23%." },
      { headline: "A fragmented market", text: "80% of 10,398 hosts have one listing; only 222 hosts (2.1%) run 6+ listings, together controlling about 16% of supply." },
      { headline: "43.4% of listings are unlicensed", text: "6,843 listings, with compliance falling to 13.5% among the largest operators (21+ listings)." },
    ],

    recommendations: [
      "Enter high-demand, low-supply outer neighbourhoods first, not Waterfront.",
      "Build an entire-home portfolio: entire homes make up 67.1% of listings and are the highest-value product.",
      "A well-reviewed, licensed portfolio of 10–20 properties would put a new entrant in the top tier of operators almost immediately.",
      "Make full licensing non-negotiable: it limits risk and becomes an advantage if enforcement increases.",
    ],

    results: [
      "Identified high-demand, low-supply neighbourhoods for market entry",
      "Found 43.4% of listings unlicensed, a compliance differentiator",
      "Showed 80% of hosts are casual, a low barrier to a top-tier position",
    ],

    challenges: [
      { challenge: "The price column was entirely empty, so revenue couldn't be analysed.", solution: "Reframed the analysis around demand, supply, competition and compliance, and documented the limitation." },
      { challenge: "Reviews per month is a lifetime average, not a current rate.", solution: "Used last-12-month reviews (number_of_reviews_ltm) as the primary demand signal." },
      { challenge: "BigQuery row count (15,704) didn't match the raw CSV (15,776).", solution: "Traced the gap to broken rows with bad quoting in the name column, which BigQuery skips on import." },
    ],

    next: [],

    skills: ["Google BigQuery", "SQL", "Market analysis", "Data profiling", "Power BI", "BigQuery connector", "Business recommendations"],

    gallery: [
      { src: "https://raw.githubusercontent.com/shobhitasohal/Toronto-Short-Term-Rental-Market-Intelligence/main/images/page1.png", caption: "Page 1: Supply & demand by neighbourhood" },
      { src: "https://raw.githubusercontent.com/shobhitasohal/Toronto-Short-Term-Rental-Market-Intelligence/main/images/page2.png", caption: "Page 2: Competition & compliance" },
    ],
  },
];

const EXPERIENCE = [
  {
    role: "Business Intelligence & Reporting Analyst",
    company: "Inteltum Consultancy Inc., Canada",
    dates: "Aug 2023 – Present",
    points: [
      "Analyzed market-intelligence data from 10+ industries, leading to recommendations projected to lift client ROI by 7–12% YoY",
      "Built structured project execution plans across concurrent projects, accelerating project completion by 20%",
      "Built and maintained Power BI dashboards tracking regional sales for a US & Canada homebuilding client",
      "Audited the Power BI Service report inventory, retiring unused and duplicate reports to improve discoverability",
    ],
  },
  {
    role: "Senior Data Analyst (Research & Analytics)",
    company: "Spire Research and Consulting, India",
    dates: "Nov 2012 – Mar 2020",
    points: [
      "Architected a BI solution for a $500K annual product study, supporting 3–5% market share growth",
      "Automated Excel models and dashboards across 700+ data points, cutting reporting turnaround by 30%",
      "Implemented data quality processes across 7+ variables, reducing data preparation time by 60%",
      "Developed predictive analytics models that contributed to 2–3% revenue growth",
    ],
  },
];

// "Education" section. Optional: dates (e.g. "2021 – 2022").
const EDUCATION = [
  {
    title: "Big Data Analytics Certificate",
    school: "York University, Toronto",
    dates: "Aug 2021 – Jun 2022",
    points: [
      "Python (Pandas, Seaborn) and Snowflake for data cleaning and analysis",
      "Capstone: predicted vehicle CO₂ emissions with 86% accuracy",
    ],
  },
  {
    title: "Master's in Operational Research",
    school: "University of Delhi",
    dates: "Apr 2010 – May 2012",
    points: [
      "Optimisation and decision modelling to turn business problems into measurable metrics",
      "Statistical analysis to test whether trends in data are real",
    ],
  },
  {
    title: "BA (Honours) in Mathematics",
    school: "University of Delhi",
    dates: "Apr 2006 – May 2009",
    points: [
      "Mathematical logic and formula building, the foundation for writing DAX",
      "Strong numeracy for checking totals, ratios and growth rates",
    ],
  },
];
