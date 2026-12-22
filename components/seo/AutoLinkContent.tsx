import React from "react";
import Link from "next/link";
import { Sparkles, Clock, ListChecks, ArrowRight, Bookmark } from "lucide-react";

interface KeywordMapping {
  pattern: RegExp;
  href: string;
  exactAnchor?: string;
}

const KEYWORD_MAP: KeywordMapping[] = [
  { pattern: /NTA (?:shift )?normalization formula/i, href: "/how-nta-normalizes-marks-across-different-shifts" },
  { pattern: /how nta calculates (?:jee main )?percentile|percentile calculation formula/i, href: "/how-nta-calculates-jee-main-percentile-formula" },
  { pattern: /tie-breaking criteria|tie-breaker rules/i, href: "/jee-main-tie-breaking-criteria-rule-changes" },
  { pattern: /last 5 years? pyq(?:s)?|pyq chapter-wise weightage/i, href: "/jee-main-last-5-years-pyq-chapter-wise-weightage" },
  { pattern: /most repeated pyq models in physics|physics pyq models/i, href: "/most-repeated-pyq-models-in-jee-main-physics" },
  { pattern: /most repeated pyq models in chemistry|chemistry pyq models/i, href: "/most-repeated-pyq-models-in-jee-main-chemistry" },
  { pattern: /most repeated pyq models in maths|maths pyq models/i, href: "/most-repeated-pyq-models-in-jee-main-maths" },
  { pattern: /last 10 years pyqs biology|neet biology pyqs/i, href: "/neet-last-10-years-pyqs-biology-chapter-wise" },
  { pattern: /nit with 80 to 85 percentile|can i get nit with 80/i, href: "/can-i-get-nit-with-80-to-85-percentile" },
  { pattern: /csab special round|csab counseling guide/i, href: "/csab-special-round-cutoff-and-counseling-guide" },
  { pattern: /josaa counseling mistakes|cost students their seat/i, href: "/josaa-counseling-mistakes-that-cost-students-their-seat" },
  { pattern: /mcc neet(?: ug)? counseling|aiq vs state quota/i, href: "/mcc-neet-ug-counseling-rounds-explained-aiq-vs-state" },
  { pattern: /cbse 75 percent criteria|75% criteria in jee/i, href: "/cbse-75-percent-criteria-in-jee-main-rules-and-waiver" },
  { pattern: /subject-wise time allocation|how toppers divide 180 minutes/i, href: "/jee-main-subject-wise-time-allocation-by-toppers" },
  { pattern: /physics graph-based questions|slopes and areas/i, href: "/neet-physics-graph-based-questions-and-slopes" },
  { pattern: /organic chemistry named reactions|reagent flowcharts/i, href: "/organic-chemistry-named-reactions-reagent-flowcharts" },
  { pattern: /inorganic chemistry p-block exceptions/i, href: "/inorganic-chemistry-p-block-exceptions-quick-revision" },
  { pattern: /neet botany morphology examples/i, href: "/neet-botany-morphology-examples-cheat-sheet" },
  { pattern: /hormone feedback loops|hypothalamus-pituitary axis/i, href: "/neet-zoology-human-physiology-hormone-feedback-loops" },
  { pattern: /coordinate geometry shortcuts|circle parabola shortcuts/i, href: "/jee-maths-coordinate-geometry-circle-parabola-shortcuts" },
  { pattern: /integer type questions in jee main/i, href: "/how-to-tackle-integer-type-questions-in-jee-main" },
  { pattern: /vernier calliper(?:s)?|screw gauge zero error/i, href: "/jee-main-physics-experiment-based-questions-vernier-screw-gauge" },
  { pattern: /physical chemistry rapid calculation/i, href: "/neet-physical-chemistry-rapid-calculation-approximations" },
  { pattern: /tier-1 engineering without jee advanced/i, href: "/can-i-get-tier-1-engineering-without-jee-advanced" },
  { pattern: /comedk top 3 colleges|rvce cutoff/i, href: "/comedk-top-3-colleges-cutoff-and-fee-structure" },
  { pattern: /jadavpur university cutoff|wbjee cutoff/i, href: "/wbjee-cutoff-for-jadavpur-university-engineering" },
  { pattern: /coep and vjti|outside maharashtra candidature/i, href: "/mht-cet-coep-vjti-cutoff-for-outside-maharashtra" },
  { pattern: /bitsat iteration cutoffs|waitlist movement/i, href: "/bitsat-iteration-cutoffs-and-waitlist-movement" },
  { pattern: /semi-government mbbs cutoff|rural service bond/i, href: "/semi-government-mbbs-cutoff-and-bonds-by-state" },
  { pattern: /deemed medical universities/i, href: "/deemed-medical-universities-low-cutoff-high-fees" },
  { pattern: /bds to mbbs seat upgradation/i, href: "/bds-to-mbbs-seat-upgradation-rules-during-counseling" },
  { pattern: /peer pressure in dropper batch/i, href: "/how-to-handle-peer-pressure-in-dropper-batch" },
  { pattern: /coaching schedule is exhausting/i, href: "/how-to-study-effectively-when-coaching-schedule-is-exhausting" },
  { pattern: /parents' guide to jee main scorecard/i, href: "/parents-guide-to-jee-main-scorecard-and-rank-meaning" },
  { pattern: /parents' guide to neet scorecard/i, href: "/parents-guide-to-neet-scorecard-and-seat-allotment" },
  { pattern: /7-day rapid revision timetable/i, href: "/how-to-create-a-7-day-rapid-revision-timetable" },
  { pattern: /between jee main january and board exams/i, href: "/what-to-do-between-jee-main-january-and-board-exams" },
  { pattern: /final 48 hours exam readiness checklist/i, href: "/final-48-hours-exam-readiness-checklist-jee-neet" },
  { pattern: /marks vs percentile calculator/i, href: "/tools/jee-main-marks-vs-percentile-calculator" },
  { pattern: /marks vs rank calculator/i, href: "/tools/neet-marks-vs-rank-calculator" },
  { pattern: /backlog clearance calculator/i, href: "/tools/jee-neet-backlog-clearance-calculator" },
  { pattern: /free 1:1 strategy session|free diagnostic session|claim free slot/i, href: "/free-mentorship-session" },
  { pattern: /1:1 video session|1-on-1 strategy call|book a 1:1 video call/i, href: "/book-call" },
  { pattern: /verified iitian mentors|verified aiims mentors|browse all verified mentors/i, href: "/mentors" },
  { pattern: /best jee mentorship/i, href: "/best-jee-mentorship" },
  { pattern: /best neet mentorship/i, href: "/best-neet-mentorship" },
  { pattern: /nta jee main 2027 notification|jee 2027 session 1 calendar/i, href: "/nta-jee-main-2027-notification-and-exam-dates" },
  { pattern: /nta neet 2027 notification|neet 2027 application form/i, href: "/nta-neet-2027-notification-and-application-form" },
  { pattern: /neet mentorship program|1 on 1 neet mentorship/i, href: "/neet-mentorship-program" },
  { pattern: /jee mentorship program|1 on 1 jee mentorship/i, href: "/jee-mentorship-program" },
  { pattern: /iit jee mentorship program|iit bombay delhi mentor/i, href: "/iit-jee-mentorship-program" },
  { pattern: /online neet mentorship program/i, href: "/online-neet-mentorship-program" },
  { pattern: /online jee mentorship program/i, href: "/online-jee-mentorship-program" },
  { pattern: /neet dropper mentorship program/i, href: "/neet-dropper-mentorship-program" },
  { pattern: /jee dropper mentorship program/i, href: "/jee-dropper-mentorship-program" },
  { pattern: /aiims doctor mentorship program/i, href: "/aiims-doctor-mentorship-program" },
  { pattern: /jee main 2027 syllabus|deleted chapters jee/i, href: "/jee-main-2027-syllabus-pdf-deleted-chapters" },
  { pattern: /neet 2027 syllabus update|nmc ncert changes/i, href: "/neet-2027-syllabus-update-nmc-ncert-changes" },
  { pattern: /safe score for 99 percentile in jee main/i, href: "/safe-score-for-99-percentile-in-jee-main-by-shift" },
  { pattern: /safe score for government mbbs seat/i, href: "/safe-score-for-government-mbbs-seat-by-state" },
  { pattern: /iit bombay cse(?: cutoff)?/i, href: "/iit-bombay-cse-jee-advanced-cutoff-last-5-years" },
  { pattern: /iit delhi electrical(?: cutoff)?/i, href: "/iit-delhi-electrical-cutoff-category-wise-2027" },
  { pattern: /iit madras data science/i, href: "/iit-madras-data-science-cutoff-and-placement-review" },
  { pattern: /iit kanpur mechanical vs electrical/i, href: "/iit-kanpur-mechanical-vs-electrical-which-to-choose" },
  { pattern: /iit kharagpur (?:5-year )?dual degree/i, href: "/iit-kharagpur-5-year-dual-degree-cutoff-and-roi" },
  { pattern: /nit trichy cse(?: cutoff)?/i, href: "/nit-trichy-cse-cutoff-home-state-vs-other-state" },
  { pattern: /nit warangal ece(?: cutoff)?/i, href: "/nit-warangal-ece-cutoff-and-placement-statistics" },
  { pattern: /bits pilani cse vs iit/i, href: "/bits-pilani-cse-vs-iit-dhanbad-cse-honest-comparison" },
  { pattern: /dtu nsut iiit delhi(?: cutoff)?/i, href: "/dtu-nsut-iiit-delhi-cutoff-comparison-jac-delhi-2027" },
  { pattern: /iiit hyderabad cse(?: ugee)?/i, href: "/iiit-hyderabad-cse-cutoff-ugee-and-jee-main-route" },
  { pattern: /aiims delhi mbbs cutoff/i, href: "/aiims-delhi-mbbs-cutoff-category-wise-2024-to-2027" },
  { pattern: /aiims jodhpur(?: cutoff)?/i, href: "/aiims-jodhpur-cutoff-and-campus-review-2027" },
  { pattern: /aiims bhopal(?: cutoff)?/i, href: "/aiims-bhopal-cutoff-trend-and-hostel-facilities" },
  { pattern: /aiims rishikesh(?: cutoff)?/i, href: "/aiims-rishikesh-cutoff-and-placement-review" },
  { pattern: /jipmer puducherry(?: cutoff)?/i, href: "/jipmer-puducherry-cutoff-and-campus-life-guide" },
  { pattern: /maulana azad medical college|mamc delhi/i, href: "/maulana-azad-medical-college-mamc-cutoff-2027" },
  { pattern: /lady hardinge medical college|lhmc delhi/i, href: "/lady-hardinge-medical-college-cutoff-female-only" },
  { pattern: /vmmc safdarjung(?: hospital)?/i, href: "/vmmc-safdarjung-cutoff-and-hospital-exposure" },
  { pattern: /ucms gtb hospital/i, href: "/ucms-gtb-hospital-cutoff-and-review-2027" },
  { pattern: /grant medical college mumbai/i, href: "/grant-medical-college-mumbai-cutoff-and-review" },
  { pattern: /seth gs(?: medical college)?|kem hospital mumbai/i, href: "/seth-gs-medical-college-kem-hospital-cutoff-2027" },
  { pattern: /cmc vellore(?: cutoff)?/i, href: "/christian-medical-college-vellore-cutoff-and-admission" },
  { pattern: /kgmu lucknow(?: cutoff)?/i, href: "/king-georges-medical-university-lucknow-cutoff-2027" },
  { pattern: /iiit allahabad(?: cutoff)?/i, href: "/iiit-allahabad-cutoff-trend-and-placement-data" },
  { pattern: /vit vellore vs nit agartala/i, href: "/vit-vellore-cse-vs-nit-agartala-cse-honest-review" },
  { pattern: /srm cse vs manipal cse/i, href: "/srm-cse-vs-manipal-cse-fee-placement-comparison" },
  { pattern: /thapar university cse/i, href: "/thapar-university-cse-cutoff-and-placement-review" },
  { pattern: /pec chandigarh(?: cutoff)?/i, href: "/pec-chandigarh-cutoff-and-campus-life-review" },
  { pattern: /rvce bangalore cse/i, href: "/rvce-bangalore-cse-cutoff-kcet-vs-comedk-2027" },
  { pattern: /msrit bangalore(?: cse)?/i, href: "/msrit-bangalore-cse-cutoff-and-placement-statistics" },
  { pattern: /coep pune(?: cutoff)?/i, href: "/coep-pune-cutoff-mht-cet-and-jee-main-route" },
  { pattern: /iiit delhi vs dtu/i, href: "/iiit-delhi-cse-vs-dtu-cse-placement-salary-comparison" },
  { pattern: /iit branch change policy/i, href: "/iit-branch-change-policy-cgpa-cutoff-all-iits-2027" },
  { pattern: /nit branch change rules/i, href: "/nit-branch-change-rules-and-cgpa-required-2027" },
  { pattern: /sms medical college jaipur/i, href: "/sms-medical-college-jaipur-cutoff-and-review" },
  { pattern: /gmc nagpur(?: cutoff)?/i, href: "/government-medical-college-nagpur-cutoff-review" },
  { pattern: /patna medical college|pmch patna/i, href: "/patna-medical-college-pmch-cutoff-and-campus-review" },
  { pattern: /mcc neet counseling guide/i, href: "/mcc-neet-counseling-step-by-step-guide-2027" },
  { pattern: /stray vacancy round(?: rules)?/i, href: "/neet-counseling-stray-round-and-mop-up-round-guide" },
  { pattern: /afmc pune admission|afmc toelr/i, href: "/afmc-pune-admission-process-and-cutoff-2027" },
  { pattern: /ims bhu(?: medical)? cutoff/i, href: "/bhu-institute-of-medical-sciences-cutoff-2027" },
  { pattern: /jnmc amu aligarh/i, href: "/amu-jawaharlal-nehru-medical-college-cutoff-2027" },
  { pattern: /du allied medical colleges/i, href: "/du-allied-medical-colleges-cutoff-category-wise" },
  { pattern: /top 10 government medical colleges/i, href: "/neet-marks-needed-for-top-10-government-medical-colleges" },
  { pattern: /minimum marks for government mbbs/i, href: "/neet-marks-needed-for-any-government-mbbs-seat-2027" },
  { pattern: /home state government medical college/i, href: "/neet-marks-needed-for-home-state-government-college" },
  { pattern: /cheapest private medical colleges/i, href: "/cheapest-private-medical-colleges-under-10-lakh-fee" },
  { pattern: /most expensive deemed medical/i, href: "/most-expensive-deemed-medical-universities-fee-comparison" },
  { pattern: /management quota mbbs/i, href: "/neet-management-quota-seats-fee-and-process-explained" },
  { pattern: /nri quota mbbs/i, href: "/nri-quota-mbbs-seats-fee-structure-top-colleges" },
  { pattern: /mbbs abroad vs india private/i, href: "/mbbs-abroad-vs-india-private-college-cost-comparison" },
  { pattern: /textile engineering iit delhi/i, href: "/textile-engineering-iit-delhi-hidden-placement-data" },
  { pattern: /biotechnology at iits/i, href: "/biotechnology-at-iits-and-nits-career-and-cutoff-guide" },
  { pattern: /mathematics and computing iit/i, href: "/mathematics-and-computing-iit-cutoff-all-campuses" },
  { pattern: /engineering physics at iits/i, href: "/engineering-physics-at-iits-scope-and-higher-studies" },
  { pattern: /iit preparatory course/i, href: "/iit-preparatory-course-for-sc-st-candidates-details" },
  { pattern: /supernumerary seats for female/i, href: "/supernumerary-seats-for-female-candidates-in-iits" },
  { pattern: /ews quota cutoff/i, href: "/ews-quota-cutoff-trend-iit-nit-2024-to-2027" },
  { pattern: /obc-ncl cutoff/i, href: "/obc-ncl-cutoff-closing-rank-top-10-nits-2027" },
  { pattern: /pwd quota seats/i, href: "/pwd-quota-seats-and-cutoff-at-iits-nits-iiits" },
  { pattern: /home state vs other state quota/i, href: "/home-state-vs-other-state-quota-nit-cutoff-gap-explained" },
  { pattern: /jee main maths chapter-wise weightage/i, href: "/jee-main-maths-chapter-wise-weightage-2025-2026-2027" },
  { pattern: /jee main physics chapter-wise weightage/i, href: "/jee-main-physics-chapter-wise-weightage-last-3-years" },
  { pattern: /jee main chemistry chapter-wise weightage/i, href: "/jee-main-chemistry-chapter-wise-weightage-analysis" },
  { pattern: /jee advanced topic-wise analysis/i, href: "/jee-advanced-topic-wise-analysis-2020-to-2026" },
  { pattern: /integration problems shortcut/i, href: "/jee-main-integration-problems-shortcut-methods" },
  { pattern: /probability and statistics common traps/i, href: "/jee-main-probability-and-statistics-common-traps" },
  { pattern: /matrices and determinants fastest approach/i, href: "/jee-main-matrices-determinants-fastest-approach" },
  { pattern: /thermodynamics problem-solving/i, href: "/jee-advanced-thermodynamics-problem-solving-guide" },
  { pattern: /gauss'?s law applications/i, href: "/jee-advanced-electrostatics-gauss-law-applications" },
  { pattern: /optics common mistakes/i, href: "/jee-advanced-optics-common-mistakes-and-shortcuts" },
  { pattern: /electromagnetic induction formula list/i, href: "/jee-main-electromagnetic-induction-formula-list" },
  { pattern: /chemical bonding mcq pattern/i, href: "/jee-main-chemical-bonding-mcq-pattern-analysis" },
  { pattern: /electrochemistry numerical shortcuts/i, href: "/jee-main-electrochemistry-numerical-shortcuts" },
  { pattern: /coordination compounds scoring/i, href: "/jee-main-coordination-compounds-scoring-guide" },
  { pattern: /biomolecules.*polymers/i, href: "/jee-main-biomolecules-polymers-chemistry-in-everyday-life" },
  { pattern: /mbbs in russia/i, href: "/mbbs-in-russia-fee-and-nmc-screening-test-reality" },
  { pattern: /mbbs in philippines/i, href: "/mbbs-in-philippines-fee-and-clinical-rotation-quality" },
  { pattern: /mbbs in georgia/i, href: "/mbbs-in-georgia-fee-and-nmc-approval-status-2027" },
  { pattern: /mbbs in kyrgyzstan/i, href: "/mbbs-in-kyrgyzstan-fee-and-pass-rate-reality" },
  { pattern: /mbbs in bangladesh/i, href: "/mbbs-in-bangladesh-fee-and-neet-cutoff-for-indian" },
  { pattern: /fmge pass rate by country/i, href: "/nmc-screening-test-fmge-pass-rate-by-country-2027" },
  { pattern: /bond service requirement/i, href: "/bond-service-requirement-after-mbbs-state-wise-rules" },
  { pattern: /mbbs to md\/?ms timeline/i, href: "/mbbs-to-md-ms-timeline-and-career-earnings-projection" },
  { pattern: /bds salary and career scope/i, href: "/bds-salary-and-career-scope-is-dental-worth-it" },
  { pattern: /bams career and salary/i, href: "/bams-career-and-salary-after-neet-honest-review" },
  { pattern: /neet biology chapter-wise weightage/i, href: "/neet-biology-chapter-wise-weightage-2024-2025-2026" },
  { pattern: /neet physics chapter-wise weightage/i, href: "/neet-physics-chapter-wise-weightage-last-3-years" },
  { pattern: /neet chemistry chapter-wise weightage/i, href: "/neet-chemistry-chapter-wise-weightage-analysis-2027" },
  { pattern: /human physiology.*important topics/i, href: "/neet-human-physiology-most-important-topics-mark-wise" },
  { pattern: /genetics and evolution scoring/i, href: "/neet-genetics-and-evolution-scoring-strategy" },
  { pattern: /ecology.*last-minute revision/i, href: "/neet-ecology-and-environment-last-minute-revision" },
  { pattern: /cell biology and cell division/i, href: "/neet-cell-biology-and-cell-division-important-diagrams" },
  { pattern: /plant anatomy and morphology/i, href: "/neet-plant-anatomy-and-morphology-diagram-based-questions" },
  { pattern: /animal kingdom classification/i, href: "/neet-animal-kingdom-classification-mnemonics-tricks" },
  { pattern: /biomolecules.*enzymes quick revision/i, href: "/neet-biomolecules-amino-acids-enzymes-quick-revision" },
  { pattern: /reproduction.*human reproduction/i, href: "/neet-reproduction-in-organisms-human-reproduction-marks" },
  { pattern: /reproductive health.*contraception/i, href: "/neet-reproductive-health-contraception-art-important-facts" },
  { pattern: /molecular basis of inheritance/i, href: "/neet-molecular-basis-of-inheritance-dna-rna-scoring" },
  { pattern: /biotechnology.*pcr guide/i, href: "/neet-biotechnology-principles-and-applications-pcr-guide" },
  { pattern: /microbes in human welfare/i, href: "/neet-microbes-in-human-welfare-easy-marks-chapter" },

  { pattern: /error analysis and significant figures/i, href: "/jee-main-error-analysis-and-significant-figures" },
  { pattern: /salt analysis.*qualitative/i, href: "/jee-main-salt-analysis-qualitative-analysis-shortcuts" },
  { pattern: /binomial theorem.*coefficient/i, href: "/jee-main-binomial-theorem-coefficient-extraction-tricks" },
  { pattern: /definite integration.*properties/i, href: "/jee-main-definite-integration-properties-shortcut-list" },
  { pattern: /jee main.*time management/i, href: "/jee-main-time-management-30-questions-per-hour-drill" },
  { pattern: /how to analyze.*jee mock test/i, href: "/how-to-analyze-jee-mock-test-properly-step-by-step" },
  { pattern: /c3.*c4.*cam/i, href: "/neet-photosynthesis-c3-c4-cam-comparison-chart" },
  { pattern: /glycolysis.*krebs/i, href: "/neet-respiration-in-plants-glycolysis-krebs-etc-chart" },
  { pattern: /ray optics.*mirror.*lens/i, href: "/neet-physics-ray-optics-mirror-lens-formula-shortcuts" },
  { pattern: /current electricity.*circuit/i, href: "/neet-physics-current-electricity-circuit-solving-tricks" },
  { pattern: /coordination compounds.*isomerism/i, href: "/neet-chemistry-coordination-compounds-isomerism-types" },
  { pattern: /nernst equation/i, href: "/neet-chemistry-electrochemistry-nernst-equation-problems" },
  { pattern: /assertion-reason/i, href: "/neet-assertion-reason-questions-solving-technique" },
  { pattern: /neet 700\+? marks strategy/i, href: "/neet-700-marks-strategy-from-scratch-12-months-plan" },
  { pattern: /neet 650\+? marks strategy/i, href: "/neet-650-marks-strategy-6-month-plan-for-dropper" },
  { pattern: /ncert line-by-line/i, href: "/how-to-build-ncert-line-by-line-reading-habit-neet" },
  { pattern: /omr sheet filling/i, href: "/neet-omr-sheet-filling-tips-and-common-mistakes" },

  { pattern: /95 to 99 percentile/i, href: "/how-to-go-from-95-to-99-percentile-in-jee-main" },
  { pattern: /99\.9 percentile/i, href: "/how-to-crack-99-9-percentile-in-jee-main-topper-habits" },
  { pattern: /youtube lectures.*for jee/i, href: "/how-to-use-youtube-lectures-effectively-for-jee" },
  { pattern: /resonance.*allen/i, href: "/how-to-choose-between-resonance-and-allen-for-jee" },
  { pattern: /neet negative marking/i, href: "/neet-negative-marking-impact-analysis-how-many-wrong" },
  { pattern: /anki.*neet biology/i, href: "/anki-flashcards-for-neet-biology-ready-to-use-guide" },
  { pattern: /mind maps.*neet biology/i, href: "/mind-maps-for-neet-biology-chapters-how-to-create" },
  { pattern: /neet revision notebook/i, href: "/neet-revision-notebook-what-to-write-and-format" },

  { pattern: /josaa counseling.*2027/i, href: "/josaa-counseling-complete-guide-2027-step-by-step" },
  { pattern: /josaa choice filling/i, href: "/josaa-choice-filling-strategy-and-common-mistakes" },
  { pattern: /freeze.*float.*slide/i, href: "/josaa-seat-allotment-freeze-float-slide-explained" },
  { pattern: /mcc.*neet counseling/i, href: "/mcc-neet-counseling-aiq-round-wise-process-2027" },
  { pattern: /aiq choice filling/i, href: "/neet-aiq-choice-filling-strategy-top-50-colleges" },
  { pattern: /neet dropper success rate/i, href: "/neet-dropper-success-rate-statistics-and-reality" },

  { pattern: /jac delhi/i, href: "/jac-delhi-counseling-dtu-nsut-iiit-delhi-guide-2027" },
  { pattern: /mht-?cet.*cap/i, href: "/mht-cet-counseling-cap-round-explained-2027" },
  { pattern: /jee main.*state of eligibility/i, href: "/jee-main-state-eligibility-and-domicile-certificate-rules" },
  { pattern: /top 2,?50,?000/i, href: "/jee-advanced-eligibility-top-250000-cutoff-meaning" },
  { pattern: /deemed university.*counseling/i, href: "/neet-deemed-university-counseling-fee-and-process-2027" },
  { pattern: /stray vacancy round/i, href: "/neet-stray-vacancy-round-last-chance-seats" },
  { pattern: /neet marks to rank/i, href: "/neet-marks-to-rank-conversion-formula-explained" },
  { pattern: /education loan for mbbs/i, href: "/education-loan-for-mbbs-sbi-vs-hdfc-vs-credila" },

  { pattern: /cengage vs arihant/i, href: "/cengage-vs-arihant-for-jee-main-maths-2027" },
  { pattern: /dc pandey vs hc verma/i, href: "/dc-pandey-vs-hc-verma-for-jee-physics" },
  { pattern: /iit fee structure/i, href: "/iit-fee-structure-scholarship-and-loan-options-2027" },
  { pattern: /dasa scheme/i, href: "/what-is-dasa-scheme-for-nri-students-in-iit-nit" },
  { pattern: /mbbs fee structure/i, href: "/mbbs-fee-structure-government-vs-private-vs-deemed" },
  { pattern: /mbbs doctor salary/i, href: "/mbbs-doctor-salary-in-india-government-vs-private" },
  { pattern: /mtg.*fingertips/i, href: "/ncert-at-your-fingertips-mtg-review-for-neet-bio" },
  { pattern: /can.*pcm student give neet/i, href: "/can-pcm-student-give-neet-eligibility-rules-2027" },

  { pattern: /ncert.*jee main chemistry/i, href: "/ncert-sufficient-for-jee-main-chemistry-analysis" },
  { pattern: /best.*test series for jee main/i, href: "/best-online-test-series-for-jee-main-2027-review" },
  { pattern: /desmos.*jee maths/i, href: "/how-to-use-desmos-graphing-calculator-for-jee-maths" },
  { pattern: /notion template for jee/i, href: "/notion-template-for-jee-preparation-tracking" },
  { pattern: /best.*test series for neet/i, href: "/best-online-test-series-for-neet-2027-comparison" },
  { pattern: /300 marks in neet/i, href: "/neet-300-marks-which-colleges-can-i-get" },
  { pattern: /400 marks in neet/i, href: "/neet-400-marks-state-quota-government-college-chances" },
  { pattern: /500 marks in neet/i, href: "/neet-500-marks-category-wise-college-options-2027" },

  { pattern: /jee main.*qualifying cutoff/i, href: "/jee-main-qualifying-cutoff-for-jee-advanced-category-wise" },
  { pattern: /jee main.*negative marking/i, href: "/jee-main-negative-marking-analysis-how-many-wrong-is-ok" },
  { pattern: /150 marks in jee main/i, href: "/jee-main-150-marks-what-percentile-and-college-options" },
  { pattern: /200 marks in jee main/i, href: "/jee-main-200-marks-percentile-and-iit-nit-chances" },
  { pattern: /600 marks in neet/i, href: "/neet-600-marks-aiims-delhi-or-top-5-gmc-chances" },
  { pattern: /650 marks in neet/i, href: "/neet-650-marks-rank-prediction-and-college-options" },
  { pattern: /total mbbs seats in india/i, href: "/neet-total-mbbs-bds-seats-in-india-2027-updated" },
  { pattern: /neet physics difficulty/i, href: "/neet-physics-difficulty-trend-getting-harder-or-easier" },

  { pattern: /180 marks in jee advanced/i, href: "/jee-advanced-180-marks-rank-and-iit-branch-options" },
  { pattern: /cbse improvement exam/i, href: "/jee-main-cbse-improvement-exam-eligibility-impact" },
  { pattern: /nios.*jee/i, href: "/jee-main-nios-eligibility-and-document-requirements" },
  { pattern: /jee main correction window/i, href: "/jee-main-correction-window-what-can-be-changed" },
  { pattern: /neet 2027.*dress code/i, href: "/neet-exam-dress-code-what-to-wear-2027" },
  { pattern: /neet.*diagram-based questions/i, href: "/neet-biology-diagram-based-questions-scoring-guide" },
  { pattern: /match-the-column/i, href: "/neet-match-the-column-questions-elimination-method" },
  { pattern: /second drop.*neet/i, href: "/neet-dropper-is-second-drop-worth-it-analysis" },

  { pattern: /mark for review/i, href: "/jee-main-marking-review-button-when-to-use-it" },
  { pattern: /rough sheet/i, href: "/jee-main-rough-sheet-usage-strategy-during-exam" },
  { pattern: /partial drop/i, href: "/jee-partial-dropper-attending-college-and-preparing" },
  { pattern: /nimcet|nit mca/i, href: "/nit-mca-admission-after-bca-or-bsc-process-2027" },
  { pattern: /iit jam/i, href: "/bsc-to-msc-to-phd-career-path-after-jee-failure" },
  { pattern: /aiims norcet|b\.sc nursing/i, href: "/bsc-nursing-career-salary-scope-after-neet-failure" },
  { pattern: /b\.v\.sc|veterinary/i, href: "/veterinary-science-bvsc-career-scope-after-neet" },
  { pattern: /cuet/i, href: "/cuet-preparation-alongside-jee-neet-is-it-feasible" },
];

/**
 * Automatically injects exactly 1 high-value, contextual internal link per paragraph.
 * Ensures no self-links to the current page.
 */
export function renderAutoLinkedParagraph(text: string, currentSlug: string): React.ReactNode {
  const currentPath = `/${currentSlug}`;

  for (const { pattern, href } of KEYWORD_MAP) {
    if (href === currentPath) continue;

    const match = text.match(pattern);
    if (match && match.index !== undefined) {
      const matchText = match[0];
      const matchIndex = match.index;
      const before = text.slice(0, matchIndex);
      const after = text.slice(matchIndex + matchText.length);

      return (
        <>
          {before}
          <Link
            href={href}
            className="text-sky-400 hover:text-sky-300 underline underline-offset-2 font-medium transition-colors"
          >
            {matchText}
          </Link>
          {after}
        </>
      );
    }
  }

  return text;
}

/**
 * Google Featured Snippet "Position 0" Quick Answer Box
 */
export function QuickAnswerBox({
  title,
  summary,
  keyBullets,
}: {
  title: string;
  summary: string;
  keyBullets: string[];
}) {
  return (
    <section id="quick-answer" className="my-8 p-5 sm:p-7 rounded-3xl bg-slate-900/90 border border-emerald-500/30 shadow-elevated">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-400">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Quick Answer in 60 Seconds • Featured Summary</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
          <Clock className="w-3.5 h-3.5 text-blue-400" />
          <span>~8 Min Read • Verified for 2027/2028 NTA Cycle</span>
        </div>
      </div>

      <h3 className="text-base sm:text-lg font-bold text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-slate-200 leading-relaxed font-medium mb-4">
        {summary}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        {keyBullets.map((bullet, idx) => (
          <div
            key={idx}
            className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs text-slate-300 flex items-start gap-2"
          >
            <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center shrink-0 text-[10px] mt-0.5">
              ✓
            </span>
            <span>{bullet}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Interactive Table of Contents for Long-Form SEO Pages (Generates Google Sitelinks)
 */
export function TableOfContents({
  customItems,
}: {
  customItems?: { label: string; href: string }[];
} = {}) {
  const defaultItems = [
    { label: "Executive Overview & Problem", href: "#overview" },
    { label: "60-Second Key Takeaways", href: "#quick-answer" },
    { label: "Detailed Execution Blueprint", href: "#blueprint-sections" },
    { label: "Interactive Score Estimator", href: "#interactive-estimator" },
    { label: "45-Minute 1:1 Strategy Protocol", href: "#call-protocol" },
    { label: "Personal Mentorship vs Coaching", href: "#comparison" },
    { label: "Top Ranker Mentor Roster", href: "#mentor-roster" },
    { label: "Frequently Asked Questions", href: "#faqs" },
    { label: "Next Steps & Planning Tools", href: "#resources-and-tools" },
  ];

  const items = customItems || defaultItems;

  return (
    <nav
      aria-label="Table of Contents"
      className="my-8 p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-xs"
    >
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
        <Bookmark className="w-3.5 h-3.5 text-blue-400" />
        <span>Table of Contents (Jump to Section)</span>
      </div>
      <div className="flex flex-wrap gap-2 text-xs">
        {items.map((it, idx) => (
          <a
            key={idx}
            href={it.href}
            className="px-3 py-1.5 rounded-lg bg-slate-950/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-850 hover:border-blue-500/40 transition-colors flex items-center gap-1.5"
          >
            <span className="text-slate-500 text-[10px]">{idx + 1}.</span>
            <span>{it.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
