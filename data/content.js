// ============================================================
// SITE CONTENT — edit this file (or use admin.html) to update
// the website. No other file needs to change.
// ============================================================

const SITE_CONTENT = {

  news: [
    {
      date: "2026-11-23",
      text: "Website relaunched. Teaching material for the second term will be uploaded before lectures."
    }
  ],

  selectedPublications: [
    "political-systems-fdi-growth-inequality",
    "autonomy-freshmen-performance",
    "economic-liberalization-corporate-investment",
    "freedom-diversity-taste-revolt",
    "political-competition-two-tales",
    "political-replacement-effect"
  ],

  publications: {
    books: [
      {
        id: "freedom-pursuit-happiness",
        title: "Freedom and the Pursuit of Happiness: An Economic and Political Perspective",
        authors: "with S. Bavetta and P. Navarra",
        outlet: "Cambridge University Press, New York",
        year: 2014,
        link: "https://www.cambridge.org/core/books/freedom-and-the-pursuit-of-happiness/F90DDF94AE900952EBA4A1818450EF06"
      }
    ],
    chapters: [
      {
        id: "bargaining-un",
        title: "Bargaining in International Conflicts' Resolution: UN Involvement and Conflict Settlement",
        authors: "with D. Montolio",
        outlet: "in F. Forte, R. Mudambi and P. Navarra (eds), Handbook of Alternative Theories of Public Economics, Edward Elgar, Cheltenham, pp. 443–471",
        year: 2014,
        link: ""
      },
      {
        id: "empirical-measure-autonomy",
        title: "The Empirical Measure of Autonomy Freedom",
        authors: "with S. Bavetta and P. Navarra",
        outlet: "in S. Bavetta and P. Navarra, The Economics of Freedom, Cambridge University Press, New York",
        year: 2012,
        link: ""
      },
      {
        id: "autonomy-freedom-redistribution",
        title: "Autonomy Freedom and Redistribution",
        authors: "with S. Bavetta and P. Navarra",
        outlet: "in S. Bavetta and P. Navarra, The Economics of Freedom, Cambridge University Press, New York",
        year: 2012,
        link: ""
      },
      {
        id: "individual-control-inequality",
        title: "Individual Control in Decision-Making and Attitudes Towards Inequality: The Case of Italy",
        authors: "with S. Bavetta, A. Cognata and P. Navarra",
        outlet: "in M. Braham and F. Steffen (eds), Power, Freedom, and Voting, Springer, Berlin",
        year: 2008,
        link: ""
      },
      {
        id: "motivazioni-estrinseche",
        title: "Motivazioni Estrinseche e Decisioni di Governo nel Rapporto di Agenzia tra Elettori ed Eletti: Il Caso Italiano degli Anni Novanta",
        authors: 'with <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a> and P. Navarra',
        outlet: "in G. Brosio (ed), Criteri per le Scelte Pubbliche, Giuffrè Editore, Milano",
        year: 2008,
        link: ""
      },
      {
        id: "informazioni-asimmetriche",
        title: "Il Ruolo delle Informazioni Asimmetriche nella Prevenzione delle Attività Criminali in un Modello di Interazione Strategica",
        authors: 'with <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a> and P. Navarra',
        outlet: "in M. Letizi (ed), Comportamento Criminale, Ecomafie e Smaltimento dei Rifiuti, Rubbettino Editore, Soveria Mannelli",
        year: 2004,
        link: ""
      }
    ],
    articles: [
      {
        id: "political-systems-fdi-growth-inequality",
        title: "Do Political Systems Affect Economic Outcomes? The Geography of Inward FDI and Its Relationships with Growth and Inequality",
        authors: 'with <a class="author-link" href="https://www.fox.temple.edu/directory/ram-mudambi-rmudambi" target="_blank" rel="noopener">R. Mudambi</a> and P. Navarra',
        outlet: "Journal of International Business Studies, vol. 57, pp. 719–742",
        year: 2026,
        link: "https://link.springer.com/article/10.1057/s41267-026-00849-8",
        dataLink: "https://figshare.com/articles/dataset/Do_political_systems_affect_economic_outcomes_The_geography_of_inward_FDI_and_its_relationships_with_growth_and_inequality_with_R_Mudambi_P_Navarra_/31048825"
      },
      {
        id: "autonomy-freshmen-performance",
        title: "Autonomy in Decision-Making and Freshmen's Performance at University: Evidence from Italy",
        authors: 'with S. D\'Arrigo, <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a>, E. Muzzupappa and P. Navarra',
        outlet: "Studies in Higher Education, vol. 50(6), pp. 1165–1179",
        year: 2025,
        link: "https://www.tandfonline.com/doi/full/10.1080/03075079.2024.2367144"
      },
      {
        id: "economic-liberalization-corporate-investment",
        title: "Does Economic Liberalization Foster Corporate Investment? Theory and Evidence from US and Canadian Firms",
        authors: 'with <a class="author-link" href="https://www.qmul.ac.uk/sef/staff/alfonsinaiona.html" target="_blank" rel="noopener">A. Iona</a>, <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a>, M. Limosani and P. Navarra',
        outlet: "Socio-Economic Planning Sciences, vol. 91, art. 101776",
        year: 2024,
        link: "https://www.sciencedirect.com/science/article/pii/S0038012123002884"
      },
      {
        id: "freedom-diversity-taste-revolt",
        title: "Freedom, Diversity and the Taste for Revolt",
        authors: "with A. Marino and P. Navarra",
        outlet: "Kyklos, vol. 74(2), pp. 224–242",
        year: 2021,
        link: "https://onlinelibrary.wiley.com/doi/full/10.1111/kykl.12264"
      },
      {
        id: "escaping-trap-blocking",
        title: "Escaping the Trap of 'Blocking': A Kinetic Model Linking Economic Development and Political Competition",
        authors: 'with M. Dolfin, D. Knopoff and <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a>',
        outlet: "Kinetic and Related Models, vol. 10(2), pp. 423–443",
        year: 2017,
        link: "https://doi.org/10.3934/krm.2017016"
      },
      {
        id: "more-choice-better-choosers",
        title: "More Choice for Better Choosers: Political Freedom, Autonomy, and Happiness",
        authors: 'with S. Bavetta, <a class="author-link" href="https://www.brennancenter.org/experts/peter-miller" target="_blank" rel="noopener">P. Miller</a> and P. Navarra',
        outlet: "Political Studies, vol. 65(2), pp. 316–338",
        year: 2017,
        link: "https://doi.org/10.1177/0032321716650223"
      },
      {
        id: "political-competition-two-tales",
        title: "Political Competition and Economic Growth: A Test of Two Tales",
        authors: 'with <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a>, A. Marini and P. Navarra',
        outlet: "Economics Letters, vol. 135, pp. 96–99",
        year: 2015,
        link: "https://doi.org/10.1016/j.econlet.2015.08.006"
      },
      {
        id: "soil-and-seeds",
        title: "A Tale of Soil and Seeds: The External Environment and Entrepreneurial Entry",
        authors: 'with D. Baglieri, <a class="author-link" href="https://www.fox.temple.edu/directory/ram-mudambi-rmudambi" target="_blank" rel="noopener">R. Mudambi</a> and P. Navarra',
        outlet: "Small Business Economics, vol. 47(4), pp. 955–980",
        year: 2016,
        link: "https://link.springer.com/article/10.1007/s11187-016-9744-7"
      },
      {
        id: "political-replacement-effect",
        title: "Testing the Political Replacement Effect: A Panel Data Analysis",
        authors: 'with <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a> and P. Navarra',
        outlet: "Oxford Bulletin of Economics and Statistics, vol. 75(6), pp. 785–805",
        year: 2013,
        link: "https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1468-0084.2012.00716.x"
      },
      {
        id: "globalization-democratization",
        title: "Globalization, Democratization and Economic Growth",
        authors: "with P. Navarra",
        outlet: "Applied Economics Letters, vol. 16(7), pp. 731–734",
        year: 2009,
        link: "https://doi.org/10.1080/13504850701221840"
      },
      {
        id: "equilibrium-market-reform",
        title: "Towards an Equilibrium Level of Market Reform: How Politics Affects the Dynamics of Policy Change",
        authors: 'with <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a> and P. Navarra',
        outlet: "Applied Economics, vol. 39, pp. 1627–1634",
        year: 2007,
        link: "https://doi.org/10.1080/00036840600905280"
      },
      {
        id: "mani-pulite",
        title: "Il Rapporto di Agenzia tra Elettori ed Eletti e gli Effetti di Mani Pulite sulle Decisioni di Politica Economica Locale",
        authors: "with M. Limosani and P. Navarra",
        outlet: "Economia Pubblica, pp. 100–121",
        year: 2002,
        link: ""
      },
      {
        id: "political-instability",
        title: "Political Instability and Economic Decisions of Policy-Makers",
        authors: "with G. Sobbrio",
        outlet: "Rivista di Diritto Finanziario e Scienza delle Finanze, vol. 3, pp. 1–31",
        year: 2001,
        link: ""
      }
    ]
  },

  workInProgress: [
    {
      title: "The Politics of Growth and the Future of Democratic Capitalism",
      authors: 'with <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a> and P. Navarra',
      status: "Under review, Cambridge University Press"
    },
    {
      title: "Regional interdependence and the role of culture for economic development in Europe: history matters, but geography does too",
      authors: 'with <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a> and P. Navarra'
    },    
    {
      title: "Military Commitment, Bargaining, and Institutional Design in Territorial Conflicts",
      authors: 'with <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a>'
    },
    {
      title: "Political Competition and the Incentives to Educate",
      authors: 'with <a class="author-link" href="https://www.qmul.ac.uk/sef/staff/alfonsinaiona.html" target="_blank" rel="noopener">A. Iona</a>, <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a> and A. D. Zehriun'
    },
    {
      title: "Examining Institutional Corruption Across Decision Domains: Evidence from Calciopoli",
      authors: 'with M. Chanyiska, W. Distaso, <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a> and P. Navarra',
    },
    {
      title: "Self-Determination and the Happiness Returns to Globalization: Evidence from a Multilevel Analysis",
      authors: 'with S. Bavetta and P. Navarra'
    },
    {
      title: "Political Competition and Economic Development",
      authors: 'with <a class="author-link" href="https://www.kcl.ac.uk/people/leone-leonida" target="_blank" rel="noopener">L. Leonida</a> and P. Navarra'
    },
    {
      title: "Automation and State Repression",
      authors: 'with <a class="author-link" href="https://sites.google.com/site/michelebattisti75/home" target="_blank" rel="noopener">M. Battisti</a> and <a class="author-link" href="https://sites.google.com/view/afgravina/" target="_blank" rel="noopener">A. F. Gravina</a>'
    },
  ],

  courses: {
    current: [
      {
        name: "International Public Policy",
        level: "Graduate",
        lang: "EN",
        page: "courses/international-public-policy.html"
      },
      {
        name: "Advanced Financial Econometrics",
        level: "Graduate",
        lang: "EN",
        page: "courses/advanced-financial-econometrics.html"
      },
      {
        name: "Quantitative Techniques",
        level: "PhD",
        lang: "EN",
        page: "courses/quantitative-techniques.html"
      }
    ],
    past: [
      { name: "Public Economics", level: "Undergraduate", lang: "EN", page: "" },
      { name: "Scienza delle Finanze", level: "Undergraduate", lang: "IT", page: "" },
      { name: "Public Policies", level: "Undergraduate", lang: "EN", page: "" },
      { name: "Applied Financial Econometrics", level: "Graduate", lang: "EN", page: "" },
      { name: "Microeconomics", level: "Undergraduate", lang: "EN", page: "" }
    ]
  },

  dataResources: [
    { name: "V-Dem Project", desc: "More than 600 indicators of democracy for 200+ countries, from 1789 to today. Co-hosted by the University of Gothenburg and the Kellogg Institute.", url: "https://www.v-dem.net/" },
    { name: "Quality of Government", desc: "Quality of democracy, corruption, bureaucracy and institutional indicators, University of Gothenburg.", url: "https://www.gu.se/en/quality-government" },
    { name: "Macrohistory Database", desc: "Jordà–Schularick–Taylor: 18 advanced economies, 48 real and nominal variables, annually since 1870 (release R.6).", url: "https://www.macrohistory.net/database/" },
    { name: "Barro–Lee Dataset", desc: "Educational attainment of the population aged 15–64 in 146 countries, 1950–2015, by sex and 10-year age group. Version 3 (September 2021), with a later revision of the 2015 estimate for the USA. Projections for 2015–2040, based on 2010 data, are on <a href='https://barrolee.github.io/BarroLeeDataSet/OUPProj.html' target='_blank' rel='noopener'>a separate page</a>. Files in Excel, CSV and Stata format.", url: "https://barrolee.github.io/BarroLeeDataSet/BLv3.html" },
    { name: "Wittgenstein Centre Human Capital Data Explorer", desc: "Population by age, sex and education for about 200 countries: projections from 2020 to 2100 under the SSP scenarios, with educational attainment and mean years of schooling. Reconstructions for 1950–2015 are available separately on Zenodo. R: package wcde.", url: "https://dataexplorer.wittgensteincentre.org/wcde-v3/" },
    { name: "World Income Inequality Database", desc: "Income inequality for 200+ countries, 1867 to today.", url: "https://www.wider.unu.edu/database/world-income-inequality-database-wiid" },
    { name: "World Inequality Database", desc: "Income distribution, wealth and top incomes for 100+ countries, 1820 to today. Stata: ssc install wid.", url: "https://wid.world/" },
    { name: "Fraser Institute — Economic Freedom", desc: "Economic freedom index for 165 countries and territories, from 1970 onwards.", url: "https://www.fraserinstitute.org/economic-freedom" },
    { name: "Heritage Foundation — Economic Freedom", desc: "Annual economic freedom index for 180+ countries, 1995 onwards.", url: "https://www.heritage.org/index/" },
    { name: "KOF Globalisation Index", desc: "Economic, social and political globalisation for 190+ countries, 1970 onwards.", url: "https://kof.ethz.ch/en/forecasts-and-indicators/indicators/kof-globalisation-index.html" },
    { name: "Eurostat", desc: "European official statistics.", url: "https://ec.europa.eu/eurostat" },
    { name: "VOLARE — VOLatility Archive for Realized Estimates", desc: "An open research infrastructure (hosted at the University of Messina) providing realized volatility and covariance measures from ultra-high-frequency data on stocks, exchange rates and futures, including interactive visualization and real-time HAR/MEM model estimation.", url: "https://www.volare.unime.it" },
    { name: "Itiner-e — Digital Atlas of Ancient Roads", desc: "An open, GIS-ready dataset of the Roman road network, with each segment geo-referenced (GeoJSON/ndjson) plus a route-finding tool for ancient travel times. Useful for spatial analysis in a historical context linking geography, market access and long-run regional development.", url: "https://itiner-e.org/" },
    { name: "Human Mobility Index", desc: "GIS raster data (GeoTiff, 1km/10km resolution) estimating minimum travel time across the globe before the widespread use of steam power, accounting for terrain, biological constraints and (optionally) seafaring. Used to construct historical isolation, trade-network and market-access measures; a companion Python package (hmi) computes travel-time distances directly.", url: "https://human-mobility-index.github.io/" },
    { name: "Global Macro Database", desc: "A harmonized panel of 46 macro-financial variables for 239 countries and territories, 1086 to today, built from over 150 contemporary and historical sources (IMF, World Bank, OECD, plus long-run country archives).", url: "https://www.globalmacrodata.com/data.html" },
    { name: "World Bank Business Ready", desc: "The World Bank's successor to Doing Business (discontinued in 2021 over data-integrity concerns), redesigned with independent third-party data collection. Benchmarks regulatory framework, public services and operational efficiency for the private sector; 101 economies in the 2025 report, expanding toward ~180 by 2027.", url: "https://www.worldbank.org/en/businessready" }
  ],

  stataResources: {
    intro: "Stata is my software of choice for empirical work: user-friendly for beginners, fully programmable for advanced users, and backed by thousands of freely downloadable community routines. Alternatives worth knowing are Matlab (very powerful), EViews (popular in finance, but static) and R (open source and flexible).",
    links: [
      { name: "Oscar Torres-Reyna (Princeton)", desc: "A set of notes covering material for beginners, useful for researchers as well.", url: "https://www.princeton.edu/~otorres/" },
      { name: "OARC Stats (UCLA)", desc: "Numerous explanations and tutorials that can promptly solve several issues.", url: "https://stats.oarc.ucla.edu/stata/" },
      { name: "Statalist forum", desc: "StataCorp technicians, researchers and beginners share questions and solutions, even to very advanced problems.", url: "https://www.statalist.org/" },
      { name: "Official Stata channel on YouTube", desc: "Videos on the most popular routines and procedures.", url: "https://www.youtube.com/user/statacorp" },
      { name: "Stata News", desc: "Recent advancements among Stata users, including the Stata Conference and Users Group Meetings proceedings.", url: "https://www.stata.com/news/" },
      { name: "The Stata Blog", desc: "Official StataCorp blog: tutorials, worked examples and deep dives on statistics, data management and new features.", url: "https://blog.stata.com/" }
    ],
    routines: [
      { name: "xtabond2", desc: "A largely-used routine for dynamic panel data models with the Arellano–Bond or Blundell–Bond estimators: more flexible and informative than the official routines. Roodman (2009), Stata Journal 9(1), pp. 86–136.", url: "https://journals.sagepub.com/doi/10.1177/1536867X0900900106" },
      { name: "xtlsdvc", desc: "Bias-corrected LSDV estimators for standard dynamic panel data models. Bruno (2005), Stata Journal 5(4), pp. 473–500.", url: "https://journals.sagepub.com/doi/10.1177/1536867X0500500401" },
      { name: "xtdpdbc", desc: "Bias-corrected method-of-moments estimator for linear dynamic panel data models (Breitung, Kripfganz and Hayakawa, 2021); corrects the Nickell bias of the fixed-effects estimator without relying on instruments, typically retaining FE's smaller variance relative to GMM.", url: "https://www.kripfganz.de/stata/" },
      { name: "xtdpdgmm", desc: "GMM estimators for linear dynamic panel data models; reproduces xtabond2 results and adds the Ahn–Schmidt (1995) nonlinear moment conditions, useful under high persistence.", url: "https://www.kripfganz.de/stata/" },
      { name: "getsymbols & mvport", desc: "Download financial time series (Yahoo Finance, Alpha Vantage, Quandl…) and compute minimum-variance portfolios.", url: "https://www.stata.com/meeting/mexico18/slides/16_Mexico18_Dorantes.pdf" },
      { name: "kountry", desc: "A 'universal' converter that standardises country names and codes across sources, making it much easier to merge macro datasets." },
      { name: "utest", desc: "Correct test for a U-shaped (or inverse U-shaped) relationship on an interval, implementing Lind and Mehlum (2010).", url: "https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1468-0084.2009.00569.x" },
      { name: "inteff", desc: "Correct marginal effects — and standard errors — of interacted variables in logit and probit models.", url: "https://journals.sagepub.com/doi/pdf/10.1177/1536867X0400400206" },
      { name: "nwcommands", desc: "A full suite for network analysis in Stata; see the companion website for installation.", url: "https://nwcommands.wordpress.com/" },
      { name: "ivreg2", desc: "IV estimation with much richer diagnostics on instrument validity than the official ivregress.", url: "https://www.stata.com/meeting/germany08/Baum.DESUG8621.beamer.pdf" },
      { name: "ivreg2h", desc: "Lewbel (2012): IV estimation with instruments generated from heteroskedastic errors, when external instruments are unavailable or weak.", url: "https://doi.org/10.1080/07350015.2012.643126" },
      { name: "grstyle", desc: "Set the overall look of graphs from within a do-file — palettes, absolute sizes — without touching the graph itself.", url: "http://repec.sowi.unibe.ch/stata/" },
      { name: "esttab", desc: "The reference routine to export Stata results to LaTeX; the estout companion site documents the whole family.", url: "http://repec.org/bocode/e/estout/esttab.html" }
    ],
    fun: [
      { name: "Animated graphs", desc: 'Stata can produce animated GIFs by generating multiple frames and assembling them with FFMPEG — I use it to visualise spillover effects in a spatial autoregressive (SAR) model of homicide and unemployment across Texas counties. The <a href="https://blog.stata.com/2014/03/24/how-to-create-animated-graphics-using-stata/" target="_blank" rel="noopener">Stata Blog entry</a> on animated graphs is a useful read.', url: "https://www.dropbox.com/scl/fi/w6yvqcx9l0pbxyuwt1ttj/animation_sp.do?rlkey=fx2x9g1pnemwfamkcxqrfw741&dl=0" },
      { name: "Pairs trading strategy", desc: 'Pairs trading is a market-neutral strategy that exploits temporary divergences between two historically co-moving assets: when the spread between their prices widens beyond its normal range, you short the outperforming asset and go long the underperforming one, betting on reversion to their historical relationship. This package contains the Stata files to identify candidate pairs and backtest the strategy. <a href="https://www.dropbox.com/scl/fi/d8tdvtfgy6hilw16x8zvj/pairs_trading_python.zip?rlkey=qmdir1lztltpvxez9vdfs7is9&amp;dl=0" target="_blank" rel="noopener">A Python script that replicates the same analysis</a> is also available.', url: "https://www.dropbox.com/scl/fi/7dgojyacb1idzon8nbl23/pairs_trading_stata.zip?rlkey=skhc0ew5wczk4zwn25b0bbbow&dl=0" }
    ]
  },

  latexResources: {
    intro: "LaTeX is a high-quality typesetting system and the de facto standard for scientific writing. I moved from Word to Scientific WorkPlace and finally to pure LaTeX, and I have not regretted the choice. My favourite setup is TeXworks with MiKTeX: auto-completion, unicode support and a nice built-in PDF viewer. Beyond papers, LaTeX (with the TikZ package) can draw diagrams, game trees and best-response functions, and Beamer can animate them in presentations.",
    links: [
      { name: "TeX StackExchange", desc: "My favourite source: answers are always clear and useful, and arrive within a couple of days at most.", url: "https://tex.stackexchange.com/" },
      { name: "Overleaf", desc: "Online editor and a huge library of templates: journals, presentations, CVs, books.", url: "https://www.overleaf.com/" },
      { name: "Overleaf — Beamer themes", desc: "A gallery of Beamer templates and themes to start from.", url: "https://www.overleaf.com/gallery/tagged/presentation" },
      { name: "Lorenzo Pantieri", desc: "Introductory and advanced material on LaTeX with several downloadable PDFs (in Italian).", url: "https://www.lorenzopantieri.net/LaTeX.html" },
      { name: "Chiu Yu Ko — TikZ examples", desc: "A rich page of TikZ examples for economists, plus getting-started material.", url: "https://kochiuyu.github.io/" }
    ],
    examples: [
      { name: "UniME Beamer template", desc: "My Beamer theme and a ready-to-use lecture template, packaged as a .zip. Just unzip the folder and compile unime_template.tex (e.g., with pdfLaTeX). <a href=\"assets/UniME_template_pptx.zip\" download>A PowerPoint version of this template</a> is also available.", url: "https://www.dropbox.com/scl/fi/m1vdid63x1qwo718iggix/unime_template.zip?rlkey=f89vqi4vjtktu088za6cqjab1&dl=0" },
      { name: "Matching pennies", desc: "Best-response functions for the matching pennies game, drawn with TikZ: standalone, ready to compile and drop straight into a paper or slide.", url: "assets/mat_pen.tex" },
      { name: "Extensive-form game", desc: "A game tree for a simple sequential game with three strategies and terminal payoffs, drawn with TikZ.", url: "assets/tree.tex" },
      { name: "Publish or perish", desc: "A light-hearted TikZ diagram of the academic idea → research → write → publish cycle (and the perpetual risk of perishing at each step).", url: "assets/pub_per.tex" }
    ]
  }
};
