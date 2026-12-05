/* FluencyForge content bank. All questions and passages are original practice material
   written in the style of IELTS and IBA (DU) MBA admission tests. Tier 1 = Levels 1-3,
   Tier 2 = Levels 4-6, Tier 3 = Levels 7-10. */
window.FF = {};

/* [word, part of speech, simple meaning, example, synonyms, antonym, tier] */
FF.words = [
["abundant","adj","Existing in large amounts; more than enough.","Bangladesh has abundant river water in the monsoon but faces shortages in the dry season.","plentiful, ample, copious","scarce",1],
["acquire","verb","To get or gain something, often through effort.","She acquired strong GIS skills during her undergraduate fieldwork.","obtain, gain, attain","lose",1],
["adequate","adj","Good enough or large enough for a need.","Many low-income areas still lack adequate drainage.","sufficient, satisfactory, enough","insufficient",1],
["advocate","verb","To publicly support an idea or policy.","Urban planners advocate more green space in crowded wards.","champion, promote, endorse","oppose",1],
["allocate","verb","To give a share of money, time or resources for a purpose.","The ministry allocated more funds to flood shelters this year.","assign, distribute, earmark","withhold",1],
["anticipate","verb","To expect something and prepare for it.","Good managers anticipate problems before they grow.","foresee, expect, predict","overlook",1],
["assess","verb","To judge the quality, size or value of something.","The team assessed how vulnerable each ward was to fire.","evaluate, gauge, appraise","ignore",1],
["coherent","adj","Logical and clearly connected, easy to follow.","A coherent answer moves from opinion to reason to example.","logical, consistent, clear","incoherent",1],
["comprehensive","adj","Including almost everything; complete.","The report gives a comprehensive review of the garment sector.","thorough, complete, exhaustive","partial",1],
["constrain","verb","To limit or restrict.","Poor infrastructure constrains growth outside Dhaka.","restrict, limit, curb","enable",1],
["crucial","adj","Extremely important; deciding the result.","Fluency is crucial in the viva because first impressions matter.","vital, essential, critical","trivial",1],
["deteriorate","verb","To become worse over time.","Air quality deteriorates sharply in winter.","worsen, decline, degrade","improve",1],
["diminish","verb","To become or make smaller or less.","The value of savings diminishes when inflation is high.","decrease, reduce, dwindle","increase",1],
["distinct","adj","Clearly different or separate.","There are two distinct reasons for the decline.","separate, different, discrete","similar",1],
["emerge","verb","To appear or become known.","New startups are emerging in the fintech sector.","arise, surface, appear","vanish",1],
["enhance","verb","To improve the quality or value of something.","Regular practice enhances both accuracy and confidence.","improve, boost, strengthen","weaken",1],
["evident","adj","Clearly seen or understood; obvious.","It was evident that the plan had not been tested.","obvious, apparent, clear","unclear",1],
["feasible","adj","Possible and practical to do.","Is it feasible to relocate factories outside the city?","viable, practicable, achievable","impractical",1],
["fluctuate","verb","To rise and fall irregularly.","Onion prices fluctuate every Ramadan.","vary, swing, oscillate","stabilise",1],
["hinder","verb","To make something slow or difficult.","Long pauses hinder your fluency score.","obstruct, impede, hamper","facilitate",1],
["inevitable","adj","Certain to happen; cannot be avoided.","Some delay was inevitable after the floods.","unavoidable, certain, inescapable","avoidable",1],
["initiate","verb","To start or begin something.","The bank initiated a digital loan scheme for farmers.","launch, begin, commence","conclude",1],
["mitigate","verb","To make something less harmful or severe.","Embankments help mitigate flood damage.","alleviate, reduce, lessen","aggravate",1],
["notion","noun","An idea or belief.","The notion that only rich people can study abroad is outdated.","idea, concept, belief","reality",1],
["obsolete","adj","No longer used because something better exists.","Paper ledgers are becoming obsolete in banking.","outdated, outmoded, defunct","modern",1],
["prevalent","adj","Common or widespread at a particular time or place.","Mobile banking is prevalent even in rural areas.","widespread, common, rife","rare",1],
["prominent","adj","Important, famous or easily noticed.","She is a prominent voice on climate finance.","eminent, leading, notable","obscure",1],
["reluctant","adj","Unwilling and hesitant.","Many students are reluctant to speak in class.","unwilling, hesitant, loath","eager",1],
["sustain","verb","To keep something going over time.","Can the economy sustain this growth rate?","maintain, preserve, uphold","abandon",1],
["vulnerable","adj","Easily harmed physically or emotionally.","Low-lying coastal districts are highly vulnerable to cyclones.","exposed, susceptible, at risk","resilient",1],
["ambivalent","adj","Having mixed feelings about something.","I am ambivalent about online classes: they are flexible but isolating.","conflicted, uncertain, torn","decisive",2],
["ameliorate","verb","To make a bad situation better.","Better bus routes could ameliorate Dhaka's congestion.","improve, alleviate, remedy","worsen",2],
["arbitrary","adj","Based on random choice, not reason.","The fee increase seemed arbitrary to students.","random, unreasoned, capricious","reasoned",2],
["candid","adj","Honest and direct, even when it is uncomfortable.","In the viva, a candid answer about a weakness is better than a fake one.","frank, open, forthright","evasive",2],
["cogent","adj","Clear, logical and convincing.","She presented a cogent case for rooftop solar.","convincing, compelling, persuasive","weak",2],
["complacent","adj","Too satisfied with yourself, so you stop trying.","After one good score, he became complacent and stopped practising.","smug, self-satisfied, careless","vigilant",2],
["conducive","adj","Making a good result likely.","A quiet room is conducive to deep study.","favourable, helpful, beneficial","detrimental",2],
["conspicuous","adj","Very easy to notice; standing out.","The lack of women on the panel was conspicuous.","noticeable, obvious, striking","inconspicuous",2],
["convoluted","adj","Too complicated and hard to follow.","The tax form is so convoluted that people hire agents.","complicated, tangled, intricate","straightforward",2],
["detrimental","adj","Causing harm or damage.","Lack of sleep is detrimental to memory.","harmful, damaging, injurious","beneficial",2],
["discrepancy","noun","A difference between things that should match.","Auditors found a discrepancy between the two accounts.","inconsistency, gap, mismatch","agreement",2],
["disparity","noun","A large, often unfair, difference.","There is a wide disparity between urban and rural incomes.","inequality, gap, imbalance","parity",2],
["exacerbate","verb","To make a problem worse.","Unplanned construction exacerbates waterlogging.","aggravate, worsen, intensify","alleviate",2],
["expedite","verb","To make a process happen faster.","Online filing has expedited tax returns.","accelerate, speed up, hasten","delay",2],
["explicit","adj","Stated clearly and directly.","The guidelines give explicit instructions on word count.","clear, express, unambiguous","implicit",2],
["implicit","adj","Suggested but not said directly.","There was an implicit criticism in his question.","implied, tacit, unspoken","explicit",2],
["indispensable","adj","Absolutely necessary.","Smartphones have become indispensable for small traders.","essential, vital, crucial","dispensable",2],
["intricate","adj","Very detailed with many small parts.","Nakshi kantha has intricate stitched patterns.","complex, elaborate, detailed","simple",2],
["meticulous","adj","Very careful about small details.","Her meticulous notes made revision easy.","careful, thorough, precise","careless",2],
["negligible","adj","So small that it does not matter.","The extra cost was negligible compared to the benefit.","insignificant, trivial, minor","significant",2],
["paradox","noun","A situation that seems impossible because it has two opposite facts.","It is a paradox that a river country faces drinking-water shortages.","contradiction, puzzle, anomaly","consistency",2],
["pervasive","adj","Spreading everywhere; present in every part.","Social media has a pervasive influence on young people.","widespread, ubiquitous, prevalent","limited",2],
["plausible","adj","Seeming reasonable or likely to be true.","That is a plausible explanation, but we need data.","believable, credible, reasonable","implausible",2],
["pragmatic","adj","Dealing with problems in a practical way.","We took a pragmatic approach and fixed the biggest issue first.","practical, realistic, sensible","idealistic",2],
["precarious","adj","Unstable and likely to fall or fail.","Many informal workers live in a precarious financial position.","unstable, insecure, risky","secure",2],
["prudent","adj","Careful and wise, especially about the future.","It is prudent to save part of every salary.","wise, sensible, judicious","reckless",2],
["resilient","adj","Able to recover quickly from difficulty.","Coastal communities have become more resilient to cyclones.","tough, adaptable, hardy","fragile",2],
["scrutinize","verb","To examine something very carefully.","The panel will scrutinize every claim on your CV.","examine, inspect, analyse","glance at",2],
["substantiate","verb","To give evidence that something is true.","Can you substantiate that claim with data?","prove, support, verify","refute",2],
["tangible","adj","Real and able to be seen or measured.","The training produced tangible results within a month.","concrete, real, measurable","intangible",2],
["viable","adj","Able to work successfully.","Is solar irrigation commercially viable?","feasible, workable, sustainable","unworkable",2],
["volatile","adj","Likely to change suddenly and unpredictably.","The stock market has been volatile this quarter.","unstable, erratic, unpredictable","stable",2],
["abate","verb","To become less strong or intense.","The storm abated by midnight.","subside, lessen, ease","intensify",3],
["acrimonious","adj","Angry and bitter (of an argument or relationship).","The meeting ended in an acrimonious debate.","bitter, hostile, rancorous","amicable",3],
["alacrity","noun","Eager and quick readiness.","She accepted the challenge with alacrity.","eagerness, readiness, enthusiasm","reluctance",3],
["anomaly","noun","Something that does not fit the normal pattern.","The sudden drop in rainfall was an anomaly.","irregularity, oddity, aberration","norm",3],
["austere","adj","Very plain and strict, without comfort or luxury.","The government announced austere spending cuts.","severe, stern, spartan","lavish",3],
["belie","verb","To give a false impression of something.","His calm face belied his nervousness.","contradict, disguise, misrepresent","reveal",3],
["bolster","verb","To support or strengthen.","Strong exports bolstered foreign reserves.","strengthen, reinforce, boost","undermine",3],
["capricious","adj","Changing mood or behaviour suddenly without reason.","Capricious policy changes scare investors.","fickle, unpredictable, erratic","consistent",3],
["circumspect","adj","Careful to consider all risks before acting.","Be circumspect when answering political questions in a viva.","cautious, wary, prudent","rash",3],
["corroborate","verb","To confirm with extra evidence.","Satellite images corroborated the field survey.","confirm, verify, validate","contradict",3],
["deleterious","adj","Causing harm, often in a hidden way.","Brick-kiln smoke has deleterious effects on health.","harmful, damaging, detrimental","beneficial",3],
["didactic","adj","Intended to teach, sometimes in a preachy way.","The speech was too didactic for a young audience.","instructive, preachy, moralistic","entertaining",3],
["disparage","verb","To speak about something as if it has little value.","Do not disparage your previous employer in an interview.","belittle, criticise, denigrate","praise",3],
["eclectic","adj","Taking ideas from many different sources.","She has eclectic interests, from GIS to finance.","diverse, varied, wide-ranging","narrow",3],
["efficacy","noun","The ability to produce the intended result.","The efficacy of the new policy is still unproven.","effectiveness, power, success","ineffectiveness",3],
["ephemeral","adj","Lasting a very short time.","Viral trends are ephemeral.","fleeting, transient, short-lived","permanent",3],
["equivocal","adj","Unclear; open to more than one meaning, often on purpose.","The minister gave an equivocal answer about the deadline.","ambiguous, vague, evasive","unequivocal",3],
["erudite","adj","Having or showing great knowledge.","The professor gave an erudite lecture on monsoon systems.","scholarly, learned, knowledgeable","ignorant",3],
["exculpate","verb","To show that someone is not guilty.","The new evidence exculpated the accountant.","exonerate, clear, absolve","incriminate",3],
["fastidious","adj","Very attentive to detail and hard to please.","He is fastidious about formatting his reports.","meticulous, fussy, exacting","careless",3],
["garrulous","adj","Talking too much about unimportant things.","The garrulous guest dominated the dinner.","talkative, chatty, loquacious","taciturn",3],
["gregarious","adj","Liking to be with other people; sociable.","Gregarious people often enjoy group discussions.","sociable, outgoing, convivial","introverted",3],
["impetuous","adj","Acting quickly without thinking.","An impetuous decision can cost a company millions.","rash, hasty, impulsive","cautious",3],
["incipient","adj","Beginning to happen or develop.","Economists warned of an incipient recession.","emerging, nascent, budding","full-blown",3],
["laconic","adj","Using very few words.","His laconic reply was simply 'Noted.'","terse, concise, brief","verbose",3],
["loquacious","adj","Talking a lot, often easily and fluently.","The loquacious guide entertained the tourists for hours.","talkative, garrulous, voluble","reticent",3],
["obdurate","adj","Stubbornly refusing to change opinion.","Management remained obdurate despite the protests.","stubborn, inflexible, unyielding","flexible",3],
["obsequious","adj","Too eager to please or obey.","The obsequious assistant agreed with everything the boss said.","servile, sycophantic, fawning","assertive",3],
["ostentatious","adj","Designed to impress people with wealth.","The wedding was ostentatious, with three stages and a drone show.","showy, flashy, extravagant","modest",3],
["parsimonious","adj","Extremely unwilling to spend money.","The parsimonious owner refused to repair the lift.","stingy, miserly, tight-fisted","generous",3],
["perfunctory","adj","Done quickly without real care or interest.","He gave a perfunctory nod and returned to his phone.","cursory, superficial, half-hearted","thorough",3],
["prodigal","adj","Spending money or resources wastefully.","Prodigal spending on imports drained reserves.","wasteful, extravagant, profligate","thrifty",3],
["recalcitrant","adj","Stubbornly uncooperative with authority.","Recalcitrant factory owners ignored the safety rules.","defiant, unruly, obstinate","compliant",3],
["sanguine","adj","Optimistic, especially in a difficult situation.","Investors remain sanguine about long-term growth.","optimistic, hopeful, confident","pessimistic",3],
["sycophant","noun","A person who flatters powerful people to gain advantage.","The office was full of sycophants who never challenged the director.","flatterer, yes-man, toady","critic",3],
["tenacious","adj","Holding on firmly; not giving up.","Her tenacious preparation finally paid off.","persistent, determined, resolute","irresolute",3],
["ubiquitous","adj","Present or found everywhere.","Rickshaws are ubiquitous in old Dhaka.","omnipresent, everywhere, pervasive","rare",3],
["vacillate","verb","To keep changing your mind.","He vacillated between an MBA and a PhD for months.","waver, dither, hesitate","decide",3],
["venerate","verb","To respect someone very deeply.","Many people venerate their village elders.","revere, honour, esteem","despise",3],
["zealous","adj","Having great energy and enthusiasm for a cause.","Zealous volunteers cleaned the canal in one weekend.","passionate, fervent, ardent","apathetic",3]
];

/* Idioms and phrasal verbs that raise Lexical Resource when used naturally.
   [phrase, meaning, example, tier] */
FF.idioms = [
["come up with","To think of an idea or plan.","We came up with a cheaper way to map the drains.",1],
["carry out","To do or complete a task.","The survey was carried out in three wards.",1],
["figure out","To understand or solve something after thinking.","It took me a while to figure out the formula.",1],
["look into","To investigate or examine.","The committee will look into the complaint.",1],
["put off","To postpone something.","I kept putting off my IELTS registration.",1],
["cut down on","To reduce the amount of something.","I'm trying to cut down on screen time at night.",1],
["end up","To finally be in a situation you did not plan.","We ended up walking because of the traffic.",1],
["keep up with","To stay at the same level or pace.","It's hard to keep up with all the new apps.",1],
["in the long run","Over a long period of time.","In the long run, public transport is cheaper for everyone.",1],
["the pros and cons","The advantages and disadvantages.","Let me weigh the pros and cons of online learning.",1],
["get the hang of","To learn how to do something.","After a week, I got the hang of the software.",1],
["by and large","Generally; on the whole.","By and large, people are satisfied with mobile banking.",2],
["rule out","To decide that something is not possible.","We can't rule out another price hike.",2],
["account for","To explain, or to form a part of a total.","Garments account for most of the country's exports.",2],
["phase out","To stop using something gradually.","The city plans to phase out old diesel buses.",2],
["stand out","To be clearly better or more noticeable.","What makes your application stand out?",2],
["a double-edged sword","Something with both good and bad effects.","Social media is a double-edged sword for teenagers.",2],
["the tip of the iceberg","A small visible part of a much bigger problem.","Reported fires are just the tip of the iceberg.",2],
["a drop in the ocean","A very small amount compared to what is needed.","The donation was a drop in the ocean.",2],
["on the fence","Unable to decide between two options.","I'm still on the fence about studying abroad.",2],
["a steep learning curve","Something difficult that you must learn quickly.","My first internship had a steep learning curve.",2],
["bite off more than you can chew","To take on more than you can manage.","I bit off more than I could chew with five courses.",3],
["a blessing in disguise","Something that seems bad but turns out good.","Failing that test was a blessing in disguise.",3],
["hit the nail on the head","To describe exactly what is causing a problem.","You hit the nail on the head: the issue is coordination.",3],
["go the extra mile","To make more effort than expected.","Good employees go the extra mile for clients.",3],
["food for thought","Something that makes you think carefully.","Your point about rural banking is food for thought.",3],
["a vicious circle","A problem that causes another problem that makes the first worse.","Poverty and poor education create a vicious circle.",3],
["at the expense of","Causing harm or loss to something else.","Rapid growth came at the expense of the rivers.",3]
];

/* Analogies: [stem, options, answer index, explanation, tier] */
FF.analogies = [
["CARTOGRAPHER : MAP",["architect : blueprint","pilot : airport","reader : book","painter : museum"],0,"A cartographer makes maps; an architect makes blueprints.",1],
["SCALPEL : SURGEON",["gavel : judge","pen : library","road : driver","patient : doctor"],0,"A scalpel is the main tool of a surgeon; a gavel is a tool of a judge.",1],
["THERMOMETER : TEMPERATURE",["seismograph : earthquake","clock : alarm","ruler : paper","telescope : star"],0,"A thermometer measures temperature; a seismograph measures earthquakes.",1],
["TRIBUTARY : RIVER",["branch : tree","leaf : root","ocean : sea","bridge : canal"],0,"A tributary is a smaller part that joins a river, like a branch joins a tree.",1],
["PRUDENT : RASH",["frugal : extravagant","happy : glad","clever : wise","quick : fast"],0,"Antonyms: prudent is the opposite of rash; frugal is the opposite of extravagant.",2],
["MITIGATE : HARM",["alleviate : pain","create : art","increase : profit","measure : length"],0,"To mitigate is to reduce harm; to alleviate is to reduce pain.",2],
["INDIGENT : WEALTH",["ignorant : knowledge","famous : fame","strong : muscle","wet : water"],0,"An indigent person lacks wealth; an ignorant person lacks knowledge.",2],
["GREGARIOUS : SOCIABLE",["taciturn : reserved","bold : timid","generous : stingy","loud : quiet"],0,"Synonym pair: gregarious = sociable; taciturn = reserved.",2],
["LOQUACIOUS : TALK",["voracious : eat","tired : sleep","angry : shout","rich : spend"],0,"A loquacious person talks a lot; a voracious person eats a lot.",3],
["EPHEMERAL : PERMANENCE",["capricious : consistency","heavy : weight","sweet : sugar","rapid : speed"],0,"Ephemeral things lack permanence; capricious things lack consistency.",3],
["SYCOPHANT : FLATTER",["iconoclast : challenge","teacher : learn","patient : heal","buyer : sell"],0,"A sycophant typically flatters; an iconoclast typically challenges traditions.",3],
["LACONIC : WORDS",["parsimonious : money","generous : gifts","hungry : food","fast : time"],0,"A laconic person is sparing with words; a parsimonious person is sparing with money.",3]
];

/* IBA English: [question, options, answer, explanation, tier, type] */
FF.ibaEng = [
["Neither the CEO nor the board members ___ present at the meeting.",["was","were","has been","is"],1,"With 'neither...nor', the verb agrees with the nearer subject: 'board members' is plural.",1,"Agreement"],
["Each of the proposals ___ been reviewed by the committee.",["have","has","are","were"],1,"'Each' is singular, so it takes 'has'.",1,"Agreement"],
["The number of mobile banking users ___ increased sharply.",["have","has","are","were"],1,"'The number of' is singular. Compare: 'A number of users have...'.",1,"Agreement"],
["A number of students ___ absent from the exam.",["was","were","is","has been"],1,"'A number of' means 'many', so it is plural.",1,"Agreement"],
["If I ___ you, I would accept the offer.",["was","am","were","had"],2,"Second conditional (unreal present) uses 'were' for all subjects in formal English.",1,"Conditionals"],
["I look forward to ___ from you.",["hear","hearing","be hearing","heard"],1,"'Look forward to' is followed by a gerund (-ing) because 'to' is a preposition here.",1,"Verb forms"],
["He is senior ___ me by two years.",["than","from","to","over"],2,"Latin comparatives (senior, junior, superior, inferior, prior) take 'to', not 'than'.",1,"Prepositions"],
["There were ___ complaints this year than last year.",["less","fewer","lesser","little"],1,"Use 'fewer' for countable nouns (complaints) and 'less' for uncountable nouns (water, time).",1,"Usage"],
["Between you and ___, the plan has a serious flaw.",["I","me","myself","mine"],1,"After a preposition (between) use the object pronoun 'me'.",1,"Pronouns"],
["The consultant ___ we hired last month was very efficient.",["who","whom","whose","which"],1,"'Whom' is the object of 'hired' (we hired him).",2,"Pronouns"],
["Had the government invested earlier, the crisis ___.",["would be averted","will have been averted","would have been averted","had been averted"],2,"Inverted third conditional: Had + past participle ... would have + past participle.",2,"Conditionals"],
["She is one of those analysts who ___ always on time.",["is","are","was","has been"],1,"'Who' refers to 'those analysts' (plural), so the verb is 'are'.",2,"Agreement"],
["Hardly had the meeting started ___ the power went out.",["than","when","then","that"],1,"'Hardly / Scarcely ... when'. Compare 'No sooner ... than'.",2,"Correlatives"],
["No sooner had he submitted the report ___ the manager asked for changes.",["when","then","than","that"],2,"'No sooner ... than' is the fixed pair.",2,"Correlatives"],
["The board insisted that the manager ___ the report by Friday.",["submits","submit","submitted","will submit"],1,"After 'insist/demand/recommend that', formal English uses the base form (subjunctive).",2,"Subjunctive"],
["The manager, along with his assistants, ___ visiting the factory today.",["are","is","were","have been"],1,"Phrases like 'along with / as well as' do not change the subject: 'The manager' is singular.",2,"Agreement"],
["The job requires analysing data, writing reports, and ___.",["to present findings","presenting findings","presentation of findings","present findings"],1,"Parallel structure: analysing, writing, presenting (all -ing).",2,"Parallelism"],
["Bangladesh's export growth this year is higher than ___ of its neighbours.",["those","that","it","them"],1,"Compare like with like: growth with 'that' (the growth) of its neighbours. 'That' replaces a singular noun.",2,"Comparison"],
["Not only did the firm cut costs, ___.",["but it also raised wages","but also it raised wages","it also raised wages","and raised wages also"],0,"'Not only ... but (subject) also ...' keeps the correct order.",3,"Correlatives"],
["Walking into the boardroom, ___.",["the silence surprised her","she was surprised by the silence","there was a surprising silence","the silence was surprising to her"],1,"Dangling modifier: the person walking must come right after the comma.",3,"Modifiers"],
["The reason the project failed is ___ the budget was cut.",["because","due to","that","since"],2,"'The reason ... is that'. 'The reason is because' is redundant.",3,"Usage"],
["Scarcely ___ the results when the phones started ringing.",["they had announced","had they announced","they announced","did they announced"],1,"Negative adverbs at the start need inversion: Scarcely had they announced...",3,"Inversion"],
["Unlike the previous policy, ___.",["the new one encourages small exporters","small exporters are encouraged by the new one","there is more encouragement now","it is encouraging for small exporters now"],0,"Compare policy with policy: 'Unlike the previous policy, the new one...'.",3,"Comparison"],
["Find the error: 'Each of the (A) applicants were (B) asked to bring (C) their original (D) certificates.'",["A","B","C","D"],1,"'Each' is singular: 'was asked'.",1,"Error spotting"],
["Find the error: 'He has (A) been living in Dhaka since (B) ten years and (C) knows the city well (D).'",["A","B","C","D"],1,"Use 'for' with a period of time; 'since' with a point in time.",1,"Error spotting"],
["Find the error: 'The informations (A) given in the brochure (B) were not (C) accurate (D).'",["A","B","C","D"],0,"'Information' is uncountable: 'The information ... was'.",1,"Error spotting"],
["Find the error: 'Neither of the two (A) candidates have (B) the experience (C) required for the role (D).'",["A","B","C","D"],1,"'Neither' as a pronoun is singular: 'has'.",2,"Error spotting"],
["Find the error: 'The CEO along with (A) the directors are (B) expected to attend (C) the meeting (D).'",["A","B","C","D"],1,"The subject is 'The CEO' (singular): 'is expected'.",2,"Error spotting"],
["Find the error: 'Having finished (A) the report, the computer (B) was switched off (C) by her (D).'",["A","B","C","D"],1,"Dangling modifier: the computer did not finish the report. Correct: 'she switched off the computer'.",3,"Error spotting"],
["Find the error: 'Scarcely had (A) the auditors arrived than (B) the manager (C) resigned (D).'",["A","B","C","D"],1,"'Scarcely ... when', not 'than'.",3,"Error spotting"],
["Choose the best pair: 'The minister's statement was so ___ that analysts could not tell whether the policy would be ___ or abandoned.'",["equivocal ... implemented","lucid ... implemented","candid ... ignored","explicit ... cancelled"],0,"An unclear (equivocal) statement makes the outcome uncertain: implemented or abandoned.",3,"Sentence completion"],
["Choose the best word: 'Despite her ___ preparation, she remained humble about her chances.'",["perfunctory","meticulous","capricious","negligible"],1,"'Despite' signals contrast with humility; thorough (meticulous) preparation fits.",2,"Sentence completion"],
["Choose the best pair: 'Although the new drainage plan seemed ___ on paper, its high cost made it barely ___.'",["promising ... viable","flawed ... feasible","arbitrary ... possible","obsolete ... viable"],0,"'Although' sets up a contrast: promising on paper, but barely viable in practice.",2,"Sentence completion"],
["Choose the best word: 'The CEO was so ___ that he changed the company's strategy every quarter.'",["tenacious","capricious","prudent","circumspect"],1,"Changing direction without reason = capricious.",3,"Sentence completion"]
];

/* Reading passages (original). q: [question, options, answer, explanation] */
FF.passages = [
{id:"heat",title:"Why Dhaka feels hotter than its villages",tier:1,exam:"IELTS / IBA",text:"Cities are often several degrees warmer than the countryside around them, a pattern known as the urban heat island effect. Concrete, asphalt and tin roofs absorb sunlight during the day and release the stored heat slowly at night, so the city never cools down properly. In a village, by contrast, trees, ponds and open fields cool the air through shade and evaporation.\n\nDense cities make the problem worse in less obvious ways. Tall buildings packed closely together trap warm air and block breezes. Air conditioners push heat out of offices and into the streets, which means that the more people try to cool themselves indoors, the hotter it becomes outside. Traffic adds yet more heat.\n\nPlanners have several tools to reduce the effect. Green roofs and street trees provide shade and moisture. Light-coloured roofs reflect sunlight instead of absorbing it. Protecting wetlands and canals keeps cool water inside the city. None of these measures is expensive on its own, but they require coordination between many agencies, and that is often the hardest part.",
q:[["Cities stay warm at night mainly because building materials release stored heat slowly.",["True","False","Not Given"],0,"Paragraph 1 says the materials release stored heat slowly at night."],
["Villages are cooler only because they have fewer people.",["True","False","Not Given"],1,"The passage gives trees, ponds and fields as the reasons, not population alone."],
["Air conditioners can make streets hotter.",["True","False","Not Given"],0,"Paragraph 2: they push heat out into the streets."],
["Green roofs are the most expensive solution.",["True","False","Not Given"],2,"The passage does not compare their cost to the others."],
["According to the writer, the hardest part of reducing urban heat is:",["the cost of trees","coordination between agencies","building taller towers","reducing traffic"],1,"Last sentence: coordination is often the hardest part."]]},
{id:"mfs",title:"The quiet revolution in people's pockets",tier:2,exam:"IBA",text:"A decade ago, sending money from Dhaka to a village usually meant a trip to a bank branch or trusting a bus driver with an envelope. Today, a garment worker can transfer part of her wage to her parents in seconds using a basic phone. Mobile financial services have spread faster than almost any other technology in the country, largely because they solved a simple, urgent problem rather than offering something fashionable.\n\nYet the benefits are not evenly shared. Many users treat their mobile account only as a pipe: money arrives and is cashed out almost immediately. Savings, insurance and credit, the services that actually help households survive shocks, remain far less common. Part of the reason is trust; part is that agents earn more from cash-out fees than from encouraging people to keep money in the account.\n\nThe next stage of growth, therefore, depends less on technology than on incentives. If providers could profit from balances that stay in the system, and if regulators allowed small, low-risk loans based on transaction histories, the pipe could become a platform. Whether that happens will reveal whether the revolution was about convenience alone or about genuine financial inclusion.",
q:[["The passage is mainly about:",["the history of banks in Bangladesh","why mobile money spread and what limits its deeper benefits","how garment workers spend their wages","problems with village bus services"],1,"It explains the fast spread and then the limits (pipe vs platform)."],
["The writer uses the word 'pipe' to suggest that many accounts are used:",["for storing savings for years","only to move money in and out quickly","for investing in businesses","mainly by banks"],1,"Money arrives and is cashed out almost immediately."],
["Which is given as a reason why savings remain uncommon?",["Phones are too expensive","Agents earn more from cash-out fees","The government bans savings accounts","Interest rates are too high"],1,"Paragraph 2 names trust and agent incentives."],
["It can be inferred that the writer believes the next challenge is mainly:",["technical","economic and regulatory","cultural","geographical"],1,"'Depends less on technology than on incentives' and on regulators."],
["The tone of the passage is best described as:",["enthusiastic and uncritical","angry and dismissive","balanced and analytical","humorous"],2,"It praises the spread but carefully analyses limits."]]},
{id:"nudge",title:"Small nudges, large effects",tier:3,exam:"IELTS / IBA",text:"Traditional economics assumed that people make decisions by carefully weighing costs and benefits. Behavioural economists have shown that this picture is incomplete. People procrastinate, follow defaults, and are swayed by how choices are framed. A retirement plan that automatically enrols employees, while letting them opt out, typically attracts far more savers than an identical plan that requires them to sign up. Nothing about the plan has changed except the default.\n\nGovernments have embraced such 'nudges' because they are cheap and preserve freedom of choice. Critics, however, raise two objections. The first is ethical: if policymakers can steer behaviour without people noticing, who decides which direction is desirable? The second is practical. Some nudges produce impressive results in trials but fade when applied at scale, perhaps because the novelty wears off or because the original studies were small.\n\nThe most defensible position may be a modest one. Nudges are useful tools, particularly where people's own stated goals, such as saving more, conflict with their everyday behaviour. But they are not substitutes for structural reforms, and their effects should be measured continually rather than assumed.",
q:[["Automatic enrolment increases saving because the plan offers higher returns.",["True","False","Not Given"],1,"The passage says nothing about the plan changed except the default."],
["Nudges are popular with governments partly because they are inexpensive.",["True","False","Not Given"],0,"'Because they are cheap and preserve freedom of choice.'"],
["Most nudges fail completely when applied at scale.",["True","False","Not Given"],1,"It says some nudges fade, not most fail completely."],
["The writer's final view of nudges is best described as:",["strongly opposed","cautiously supportive","completely enthusiastic","indifferent"],1,"'Useful tools' but not substitutes; measure continually."],
["The word 'defensible' in the last paragraph is closest in meaning to:",["justifiable","protective","aggressive","popular"],0,"A defensible position is one that can be justified."]]}
];

/* IBA Math: [question, options, answer, solution, tier] */
FF.math = [
["A price rises by 20% and then falls by 20%. What is the net change?",["0%","4% decrease","4% increase","2% decrease"],1,"100 → 120 → 96. Net change = −4%.",1],
["Simple interest on Tk 15,000 at 8% per year for 3 years is:",["Tk 3,200","Tk 3,600","Tk 3,800","Tk 4,200"],1,"SI = 15000 × 0.08 × 3 = 3,600.",1],
["Compound interest on Tk 10,000 at 10% per year for 2 years (compounded yearly) is:",["Tk 2,000","Tk 2,100","Tk 2,200","Tk 1,900"],1,"10000 × 1.1² = 12,100. Interest = 2,100.",1],
["A can finish a job in 12 days and B in 18 days. Working together, they need:",["6 days","7.2 days","7.5 days","8 days"],1,"1/12 + 1/18 = 5/36 per day → 36/5 = 7.2 days.",1],
["A 180 m train moving at 54 km/h passes a pole in:",["10 s","12 s","15 s","18 s"],1,"54 km/h = 15 m/s. 180 / 15 = 12 s.",1],
["The average of 5 numbers is 24. If one number is removed, the average becomes 22. The removed number is:",["26","30","32","34"],2,"Total 120. Remaining 4 × 22 = 88. Removed = 32.",1],
["Boys and girls in a class are in the ratio 3 : 5. If there are 64 students, how many are girls?",["24","36","40","44"],2,"5/8 × 64 = 40.",1],
["An item bought for Tk 800 is sold for Tk 1,000. The profit percentage is:",["20%","25%","22.5%","30%"],1,"Profit 200 on cost 800 = 25%.",1],
["30% of a number is 45. What is 40% of the number?",["50","55","60","65"],2,"Number = 150. 40% of 150 = 60.",1],
["A shopkeeper sells an item for Tk 900 at a 10% loss. To make a 20% profit, he should sell it for:",["Tk 1,080","Tk 1,100","Tk 1,200","Tk 1,250"],2,"Cost = 900/0.9 = 1,000. 1,000 × 1.2 = 1,200.",2],
["Successive discounts of 20% and 10% equal a single discount of:",["30%","28%","27%","25%"],1,"0.8 × 0.9 = 0.72 → 28% off.",2],
["If a/b = 2/3 and b/c = 4/5, then a/c =",["8/15","6/20","10/12","2/5"],0,"(2/3)(4/5) = 8/15.",2],
["A 40-litre mixture has milk and water in the ratio 3 : 1. How much water must be added to make the ratio 3 : 2?",["5 L","8 L","10 L","15 L"],2,"Milk 30, water 10. For 3 : 2, water must be 20 → add 10 L.",2],
["A car goes from A to B at 60 km/h and returns at 40 km/h. The average speed for the whole trip is:",["50 km/h","48 km/h","45 km/h","52 km/h"],1,"Harmonic mean: 2×60×40 / (60+40) = 48.",2],
["In a group of 50 people, 30 like tea, 25 like coffee and 10 like both. How many like neither?",["5","10","15","0"],0,"Tea or coffee = 30 + 25 − 10 = 45. Neither = 5.",2],
["A bag has 4 red and 6 blue balls. Two are drawn without replacement. Probability both are red:",["4/25","2/15","1/5","1/6"],1,"(4/10)(3/9) = 12/90 = 2/15.",2],
["Tk 5,400 is shared among A, B and C in the ratio 2 : 3 : 4. C's share is:",["Tk 1,800","Tk 2,100","Tk 2,400","Tk 2,700"],2,"C = 4/9 × 5400 = 2,400.",2],
["The smallest number divisible by 6, 8 and 15 is:",["60","90","120","240"],2,"LCM(6, 8, 15) = 120.",1],
["If x² − 5x + 6 = 0, the sum of the squares of the roots is:",["11","13","25","12"],1,"Roots 2 and 3: 4 + 9 = 13.",2],
["The remainder when 2¹⁰ is divided by 7 is:",["1","2","3","4"],1,"1024 = 7 × 146 + 2.",3],
["A circle has circumference 44 cm (π = 22/7). Its area is:",["144 cm²","154 cm²","164 cm²","176 cm²"],1,"r = 44/(2π) = 7. Area = 22/7 × 49 = 154.",2],
["Data sufficiency. Is x > 0?  (1) x² = 9   (2) x³ = 27",["(1) alone is sufficient","(2) alone is sufficient","Both together are sufficient","Each alone is sufficient"],1,"(1) gives x = 3 or −3: not sufficient. (2) gives x = 3: sufficient.",2],
["Data sufficiency. What is x + y?  (1) 2x + 2y = 10   (2) x − y = 1",["(1) alone is sufficient","(2) alone is sufficient","Both together are needed","Neither is sufficient"],0,"(1) gives x + y = 5 directly. (2) alone does not.",2],
["Data sufficiency. What is the area of a rectangle?  (1) Perimeter is 20   (2) Diagonal is √52",["(1) alone","(2) alone","Both together","Not sufficient even together"],2,"l + w = 10 and l² + w² = 52 → 2lw = 100 − 52 → lw = 24. Need both.",3],
["Data sufficiency. How many employees does a firm have?  (1) 40% are women   (2) There are 30 men",["(1) alone","(2) alone","Both together","Not sufficient even together"],2,"Men are 60%, 60% = 30 → 50 employees. Need both.",3],
["Data sufficiency. n is an integer. Is n even?  (1) n² is even   (2) n + 1 is odd",["(1) alone only","(2) alone only","Both together needed","Each alone is sufficient"],3,"If n² is even, n is even. If n + 1 is odd, n is even. Each works alone.",3]
];

/* Analytical ability: [question, options, answer, explanation, tier] */
FF.analytical = [
["Find the next number: 2, 6, 12, 20, 30, ?",["40","42","44","36"],1,"Differences 4, 6, 8, 10, 12 → 42.",1],
["Find the next number: 5, 11, 23, 47, ?",["94","95","96","93"],1,"Each term × 2 + 1 → 95.",1],
["If CAT is coded as DBU, how is DOG coded?",["EPH","CPF","EOH","DPH"],0,"Each letter moves one step forward: D→E, O→P, G→H.",1],
["Rafi walks 4 km north, then 3 km east. How far is he from the start?",["5 km","7 km","6 km","1 km"],0,"Right triangle: √(4² + 3²) = 5.",1],
["A is taller than B. C is shorter than B. D is taller than A. Who is the shortest?",["A","B","C","D"],2,"Order: D > A > B > C.",1],
["If today is Friday, what day will it be after 100 days?",["Saturday","Sunday","Monday","Tuesday"],1,"100 = 14 weeks + 2 days. Friday + 2 = Sunday.",1],
["Pointing to a man, Rina says, 'He is the son of my mother's only brother.' The man is Rina's:",["brother","uncle","cousin","nephew"],2,"Mother's brother = maternal uncle. His son = cousin.",2],
["What is the angle between the hands of a clock at 3:30?",["75°","90°","60°","45°"],0,"Hour hand at 105°, minute hand at 180° → 75°.",2],
["All managers are graduates. Some graduates are engineers. Which must be true?",["Some managers are engineers","All graduates are managers","Some graduates are managers","No engineer is a manager"],2,"If all managers are graduates (and managers exist), some graduates are managers. The others are not certain.",2],
["No banks are schools. All schools are buildings. Which conclusion follows?",["No buildings are banks","Some buildings are not banks","All banks are buildings","Some banks are schools"],1,"The schools are buildings that are not banks, so some buildings are not banks.",2],
["Umbrella sales rose 40% in July. The shop concluded that its June advertising campaign worked. Which most weakens this?",["The ads were shown on TV","July had the heaviest rainfall in a decade","Umbrella prices rose slightly","Competitors also advertised"],1,"Heavy rain is another cause that explains the rise without the ads.",2],
["Every applicant who scored above 60 was called for the viva. Nadia applied but was not called. What follows?",["Nadia scored 60 or below","Nadia scored below 50","Nadia did not apply","Nadia scored above 60"],0,"If she had scored above 60, she would have been called.",2],
["Dhaka built more flyovers, yet average commute times increased. Which best explains this?",["Flyovers are expensive","The new roads encouraged more people to drive private cars","Some flyovers are unfinished","Buses are slower than cars"],1,"Induced demand: more road space attracts more cars, so congestion returns.",3],
["A company says: 'Our trainees score higher on IELTS than non-trainees, so our course raises scores.' What is the key assumption?",["The course is expensive","Trainees and non-trainees had similar levels before the course","IELTS is difficult","Non-trainees did not study at all"],1,"If trainees were stronger to begin with, the course may not be the cause.",3],
["Five friends sit in a row. P sits at one end. Q sits next to P. R sits in the middle. S is not next to R. Who sits at the other end?",["S","T","R","Q"],0,"P Q R _ _ : S cannot be next to R, so S is at the end and T is between R and S.",3]
];

/* Grammar for speaking: common Bangla-English errors. [wrong, right, why, tier] */
FF.grammar = [
["I am agree with you.","I agree with you.","'Agree' is a verb, so no 'am'.",1],
["He don't like spicy food.","He doesn't like spicy food.","Third person singular needs 'doesn't'.",1],
["We discussed about the problem.","We discussed the problem.","'Discuss' takes a direct object, no 'about'.",1],
["I have a cousin brother in Sylhet.","I have a cousin in Sylhet.","'Cousin' is enough in English. Say 'male cousin' if needed.",1],
["Today morning I went to class.","This morning I went to class.","Use 'this morning / this evening'.",1],
["I am living in Dhaka since 2015.","I have been living in Dhaka since 2015.","An action continuing from the past to now needs present perfect continuous.",1],
["I want to be engineer.","I want to be an engineer.","Singular jobs need 'a / an'.",1],
["My all friends are studying.","All my friends are studying.","Word order: 'all my friends'.",1],
["Each and every students passed.","Every student passed.","'Every' takes a singular noun.",1],
["I will give the exam next month.","I will take the exam next month.","In English you 'take' or 'sit' an exam; teachers 'give' exams.",1],
["Please return back the book.","Please return the book.","'Return' already means 'go back'.",1],
["I have done it yesterday.","I did it yesterday.","With a finished time (yesterday), use simple past.",2],
["Can you explain me this graph?","Can you explain this graph to me?","'Explain something to someone'.",2],
["He told that the meeting was cancelled.","He said that the meeting was cancelled.","'Tell' needs a person: 'He told me that...'.",2],
["The teacher gave us many informations.","The teacher gave us a lot of information.","'Information' is uncountable.",2],
["One of my friend works at a bank.","One of my friends works at a bank.","'One of' + plural noun.",2],
["I passed out from Dhaka University.","I graduated from Dhaka University.","'Pass out' means 'faint' in standard English.",2],
["She is married with a doctor.","She is married to a doctor.","'Married to someone'.",2],
["I want to go to abroad.","I want to go abroad.","'Abroad' is an adverb; no 'to'.",2],
["Let's prepone the meeting.","Let's bring the meeting forward.","'Prepone' is not standard international English.",2],
["Lot of people says this is true.","A lot of people say this is true.","'A lot of people' is plural.",2],
["I am very much interested in finance.","I am very interested in finance.","'Very much interested' sounds unnatural in speech.",3],
["He didn't went to the meeting.","He didn't go to the meeting.","After 'didn't', use the base verb.",3],
["Although it was raining, but we went out.","Although it was raining, we went out.","Use either 'although' or 'but', not both.",3],
["The reason is because I love numbers.","The reason is that I love numbers.","'The reason is that...' is the correct structure.",3],
["Despite of the traffic, I arrived on time.","Despite the traffic, I arrived on time.","'Despite' takes no 'of'. ('In spite of' does.)",3],
["I am having two brothers.","I have two brothers.","State verbs (have = own, know, believe) are not used in continuous form.",3],
["Myself Shreya, I am from Dhaka.","I'm Shreya, and I'm from Dhaka.","'Myself + name' is a common South Asian pattern; examiners notice it.",1]
];

/* IELTS Speaking Part 1 topics: [topic, [questions], tier] */
FF.part1 = [
["Your studies",["What are you studying at the moment?","Why did you choose that subject?","What is the most interesting part of your course?","Would you like to change your subject? Why or why not?"],1],
["Your hometown",["Where is your hometown?","What do you like most about it?","How has it changed in recent years?","Would you like to live there in the future?"],1],
["Daily routine",["What is your daily routine like?","Which part of the day do you like best?","Do you prefer to plan your day or be spontaneous?","Has your routine changed since you were a child?"],1],
["Weather and rain",["What kind of weather do you like?","How does the rainy season affect your daily life?","Do you enjoy rainy days? Why?","Has the weather in your city changed over the years?"],1],
["Food",["What is your favourite food?","Do you prefer eating at home or outside?","Is there any food you disliked as a child but like now?","How important is food in your culture?"],1],
["Technology",["How often do you use your phone each day?","What apps do you use most?","Could you live without the internet for a week?","Do you think older people find technology difficult?"],2],
["Reading",["Do you like reading?","What kind of things do you read?","Do you prefer paper books or e-books?","Did you read more as a child?"],2],
["Transport",["How do you usually travel around your city?","What do you think of public transport where you live?","Would you like to drive a car in the future?","How could transport in your city be improved?"],2],
["Social media",["Which social media do you use?","How much time do you spend on it?","Has social media changed the way people communicate?","Would you ever stop using social media?"],2],
["Friends",["Do you prefer having a few close friends or many friends?","How do you usually spend time with friends?","Is it easy to make friends as an adult?","Have you ever lost touch with a friend?"],3],
["Decisions",["Do you make decisions quickly?","Who do you ask for advice before big decisions?","Have you ever regretted a decision?","Is it better to decide alone or with others?"],3],
["Work and ambition",["What job would you like to have in ten years?","What makes a job satisfying?","Is money the most important thing in a job?","Would you prefer to work for a big company or start your own?"],3]
];

/* Part 2 cue cards + Part 3 follow-ups: {t, b:[bullets], p3:[...], tier} */
FF.part2 = [
{t:"Describe a skill that took you a long time to learn.",b:["what the skill is","when you started learning it","why it took a long time","and explain how you feel about it now"],p3:["Why do some people give up learning new skills?","Are practical skills more important than academic knowledge?","How has technology changed the way people learn skills?"],tier:1},
{t:"Describe a place in your city that is always crowded.",b:["where it is","why people go there","what you do there","and explain how you feel about the crowds"],p3:["Why are cities becoming more crowded?","What can governments do to reduce crowding?","Is living in a big city better for young people?"],tier:1},
{t:"Describe a person who is very good at their job.",b:["who the person is","what their job is","how you know them","and explain why you think they are good at it"],p3:["What qualities make a good employee?","Should people be paid according to their performance?","Is it better to stay in one job for a long time?"],tier:1},
{t:"Describe a time when you helped someone.",b:["who you helped","what the situation was","how you helped","and explain how you felt afterwards"],p3:["Are people less helpful today than in the past?","Should schools teach children to volunteer?","Who has more responsibility to help the poor: governments or individuals?"],tier:1},
{t:"Describe a piece of technology you could not live without.",b:["what it is","when you started using it","how you use it","and explain why it is so important to you"],p3:["Is technology making people less social?","What problems does technology cause in the workplace?","Will machines replace most jobs in the future?"],tier:2},
{t:"Describe a problem in your city and how it could be solved.",b:["what the problem is","who it affects","why it has not been solved","and explain what you would do about it"],p3:["Who should be responsible for solving urban problems?","Is it better to spend money on new projects or maintain old ones?","How can ordinary citizens influence city planning?"],tier:2},
{t:"Describe an important decision you made.",b:["what the decision was","when you made it","what options you had","and explain why you chose what you did"],p3:["Do young people today have more choices than their parents?","Should parents make important decisions for their children?","Why do some people find it hard to make decisions?"],tier:2},
{t:"Describe a time when you had to speak in front of a group.",b:["when and where it was","who the audience was","what you talked about","and explain how you felt"],p3:["Why are many people afraid of public speaking?","Is public speaking a skill that can be taught?","Are good speakers always good leaders?"],tier:2},
{t:"Describe a rule that you disagreed with.",b:["what the rule was","where it applied","why you disagreed with it","and explain what you did about it"],p3:["Why do societies need rules?","When is it acceptable to break a rule?","Do young people respect rules less than older people?"],tier:3},
{t:"Describe a successful small business you know.",b:["what the business is","who runs it","why it is successful","and explain what others can learn from it"],p3:["What are the advantages of working for yourself?","Why do many small businesses fail?","Should governments support small businesses with loans?"],tier:3},
{t:"Describe a time when you changed your mind about something important.",b:["what your original opinion was","what made you change it","what your new opinion is","and explain how this change affected you"],p3:["Is it a weakness or a strength to change your mind?","How do the media influence people's opinions?","Why do people hold on to beliefs even when evidence goes against them?"],tier:3},
{t:"Describe a natural place you would like to protect.",b:["where it is","what it looks like","what threatens it","and explain why it matters to you"],p3:["Is economic development always harmful to nature?","Who should pay for environmental protection?","Can individuals really make a difference to climate change?"],tier:3}
];

/* Barrier drills */
FF.taboo = [
["umbrella",["rain","wet","open"],1],["refrigerator",["cold","food","kitchen"],1],["traffic jam",["cars","road","slow"],1],["rickshaw",["three","wheels","pull"],1],["exam",["test","marks","study"],1],
["salary",["money","job","month"],1],["deadline",["time","date","late"],2],["inflation",["prices","money","rise"],2],["interview",["job","questions","panel"],2],["monsoon",["rain","season","June"],2],
["procrastination",["delay","later","lazy"],2],["remittance",["money","abroad","send"],3],["entrepreneur",["business","start","owner"],3],["urbanisation",["city","village","move"],3],["supply chain",["product","factory","deliver"],3]
];
FF.linkers = [
["On the other hand","As a result","For instance"],["Having said that","Moreover","In my experience"],["Admittedly","Consequently","To put it another way"],["Not to mention","By contrast","All things considered"],["Whereas","That's why","Take ... for example"],["Even though","What's more","At the end of the day"]
];
FF.quick = [
"Should university be free for everyone?","Is it better to live in a city or a village?","Should children have smartphones?","Is online shopping better than going to a market?","Should people work from home?","Is it important to learn history?","Should private cars be banned in city centres?","Is social media good for democracy?","Should exams be replaced by projects?","Is it better to save money or spend it on experiences?","Should Bangladesh focus more on tourism?","Are famous people good role models?","Should the minimum wage be raised?","Is AI a threat to graduate jobs?","Should plastic bags be completely banned?"
];
FF.upgrade = [
["Traffic in Dhaka is very bad.","Dhaka's traffic congestion is notoriously severe; a short journey can easily take two hours at peak times."],
["I think this is a good idea.","I'd say this is a sensible idea, mainly because it tackles the root cause rather than the symptoms."],
["Many people use mobile phones now.","Mobile phones have become virtually ubiquitous, even among people in remote villages."],
["Pollution is a big problem.","Air pollution has become a pressing public-health concern, particularly in winter."],
["It has good and bad sides.","It's something of a double-edged sword: it brings convenience, but at a cost to privacy."],
["Prices are going up a lot.","The cost of living has risen sharply, which is putting real pressure on middle-income families."],
["I don't know much about this.","That's not something I've given much thought to, but my initial reaction would be that..."],
["Young people like social media.","Social media plays a central role in young people's lives, shaping everything from friendships to career choices."],
["The government should do something.","The authorities ought to take more decisive action, for example by enforcing existing building codes."],
["Studying abroad is good.","Studying abroad can be a transformative experience, broadening your perspective as well as your career options."]
];
FF.anchors = {
"Buying time":["That's an interesting question. Let me think about that for a second.","I haven't really considered that before, but I'd say...","That's quite a complex issue, so let me break it down."],
"Clarifying":["What I mean is...","To put it another way...","Just to clarify, are you asking about...?"],
"Moving on":["Another point worth mentioning is...","On top of that...","Looking at it from a different angle..."],
"Recovering":["Sorry, let me rephrase that.","What I was trying to say is...","Anyway, coming back to my main point..."],
"Giving examples":["Take my own city, for example.","A good case in point is...","To give you a concrete example..."],
"Concluding":["So, all things considered...","That's why I'd say...","On balance, I think..."]
};

/* Shadowing lines: [text, focus, tier] */
FF.shadow = [
["To be honest, I've never really thought about it before.","linking: never_really, thought_about_it",1],
["It depends on the situation, but generally speaking, I'd say yes.","pause after commas, stress 'generally'",1],
["I'm not a big fan of crowded places, to be honest.","weak form: 'of' sounds like 'uv'",1],
["What I like most about my city is the food.","linking: like_most, about_my",1],
["I used to hate maths, but now I actually quite enjoy it.","'used to' sounds like 'yoos-tuh'",1],
["It's not something I'd do every day, but now and then it's nice.","contractions: it's, I'd",1],
["Looking back, I think that was one of the best decisions I've ever made.","rising then falling tone on 'best decisions'",2],
["The main reason is that it saves time, which is really valuable in a city like Dhaka.","stress content words: main, saves, time, valuable",2],
["I'd rather spend money on experiences than on things.","contrast stress: experiences vs things",2],
["Having said that, there are a few drawbacks worth mentioning.","linking: worth_mentioning",2],
["If I'd known how useful it was, I would have started much earlier.","'would have' sounds like 'wouldov'",2],
["It's a bit of a double-edged sword, really.","linking: bit_of_a",2],
["On balance, I'd argue that the benefits outweigh the costs.","stress: benefits, outweigh, costs",3],
["The issue isn't so much the money as the lack of coordination.","contrast stress: money vs coordination",3],
["Admittedly, it's not a perfect solution, but it's a step in the right direction.","falling tone at the end of each clause",3],
["What struck me most was how quickly people adapted.","stress: struck, most, quickly",3],
["I can see where they're coming from, but I'd have to disagree.","polite disagreement intonation",3],
["Broadly speaking, it comes down to whether people trust the system.","linking: comes_down",3]
];

/* Pronunciation: minimal pairs for Bangla speakers [a, b, sound, tip] */
FF.pairs = [
["vest","west","v / w","For v, top teeth touch the lower lip. For w, round your lips; no teeth."],
["vine","wine","v / w","v: teeth on lip and buzz. w: lips round like 'oo'."],
["very","berry","v / b","Bangla 'bh' is not English v. Keep lips apart and buzz with teeth on lip."],
["zest","jest","z / j","z is a buzzing s. j starts with the tongue touching the roof of your mouth."],
["zealous","jealous","z / j","zealous starts with z (buzz), jealous starts with j."],
["sip","ship","s / sh","s: tongue behind teeth, smile. sh: lips pushed forward."],
["sort","short","s / sh","Push lips forward for sh."],
["thin","tin","th / t","th: tongue tip lightly between teeth, blow air. Not a Bangla 't'."],
["three","tree","th / t","Put the tongue between the teeth for 'three'."],
["they","day","th / d","Voiced th: tongue between teeth and buzz."],
["fan","pan","f / p","f: top teeth on lower lip and blow. Bangla 'ph' is a p with air, not f."],
["ship","sheep","short i / long ee","ship is short and relaxed; sheep is long with a smile."],
["live","leave","short i / long ee","Make 'leave' twice as long."],
["full","fool","short u / long oo","fool is long with rounded lips."],
["school","eschool","no extra vowel","Do not add 'i' before s + consonant: say 'school', 'station', 'stop' directly."]
];
/* Word stress: [syllables separated by '·', stressed index, tier] */
FF.stress = [
["pho·to·graph",0,1],["pho·to·gra·phy",1,1],["pho·to·gra·phic",2,2],["e·co·no·my",1,1],["e·co·no·mic",2,2],["de·ve·lop·ment",1,1],["com·for·ta·ble",0,1],["ve·ge·ta·ble",0,1],["in·te·res·ting",0,1],["en·vi·ron·ment",1,1],["a·na·ly·sis",1,2],["a·na·lyse",0,2],["ca·tas·tro·phe",1,2],["vul·ne·ra·bi·li·ty",3,3],["res·pon·si·bi·li·ty",3,3],["en·tre·pre·neur",3,3],["de·ter·mine",1,2],["ho·tel",1,1],["ca·reer",1,1],["a·ca·de·mic",2,2],["in·dus·try",0,2],["sig·ni·fi·cant",1,2],["mi·ti·gate",0,3],["ad·mi·nis·tra·tion",3,3]
];

/* Listening (spoken by the app). q: [question, options, answer] */
FF.listening = [
{id:"lib",title:"Library announcement",tier:1,text:"Good morning, everyone, and welcome to the central library. Before you start, a few quick notes. The library is open from eight in the morning until ten at night on weekdays, but on Fridays we open at two in the afternoon. The silent study room is on the third floor, and group study rooms on the second floor must be booked online at least one day in advance. You can borrow up to five books for fourteen days. Late returns cost ten taka per book per day. Finally, the printing service has moved from the ground floor to the basement, next to the café.",
q:[["What time does the library open on Fridays?",["8 am","10 am","2 pm","10 pm"],2],["Where is the silent study room?",["Ground floor","Second floor","Third floor","Basement"],2],["How many books can you borrow?",["Three","Five","Ten","Fourteen"],1],["Where is the printing service now?",["Ground floor","Next to the café in the basement","Third floor","Online only"],1]],dict:"Group study rooms must be booked online at least one day in advance."},
{id:"mangrove",title:"Lecture: mangroves as natural defences",tier:2,text:"Today I want to look at mangrove forests, and in particular why engineers have started to take them seriously. Mangroves grow in the zone where rivers meet the sea. Their tangled roots slow down incoming waves, so by the time a storm surge reaches the villages behind the forest, much of its energy has already been absorbed. A concrete sea wall does a similar job, but it is expensive to build, it can crack, and it does nothing for fish or wildlife. Mangroves, on the other hand, repair themselves and support local livelihoods. The catch is that they need space and time to grow, which means protecting them before a disaster, not after.",
q:[["What is the lecture mainly about?",["How to build sea walls","Mangroves as protection against storms","Fishing in rivers","Why engineers dislike forests"],1],["How do mangroves reduce storm damage?",["They block rivers","Their roots slow down waves","They raise the land","They absorb rain"],1],["What is one disadvantage of a concrete sea wall mentioned?",["It grows slowly","It can crack","It needs fish","It is too small"],1],["What does the speaker say about the timing of protection?",["Protect mangroves after a disaster","Protect them before a disaster","Timing doesn't matter","Only engineers can protect them"],1]],dict:"Mangroves repair themselves and support local livelihoods."},
{id:"startup",title:"Podcast: why startups fail",tier:3,text:"People often assume that startups fail because they run out of money. That's true in a narrow sense, but it's rarely the root cause. In most cases, the money runs out because the company built something that not enough people wanted to pay for. Founders fall in love with their idea and skip the boring work of talking to customers. The second most common problem is the team itself: co-founders who disagree about direction, or who avoid difficult conversations until it is too late. Interestingly, competition comes much lower on the list. A crowded market can actually be a good sign, because it proves that demand exists.",
q:[["According to the speaker, running out of money is usually:",["the root cause of failure","a symptom of a deeper problem","unrelated to failure","caused by competition"],1],["What do founders often skip?",["Raising money","Talking to customers","Hiring staff","Building products"],1],["What is the second most common problem?",["Competition","Team conflict","Government rules","Marketing"],1],["Why can a crowded market be a good sign?",["It lowers prices","It proves there is demand","It makes hiring easy","It attracts investors"],1]],dict:"A crowded market can actually be a good sign, because it proves that demand exists."}
];

/* Writing prompts */
FF.writing = [
{k:"IELTS Task 2",t:"Some people believe that university education should be free for all students. Others think students should pay for their own studies. Discuss both views and give your own opinion.",min:250,tier:1},
{k:"IELTS Task 2",t:"In many cities, the number of private cars is increasing rapidly. What problems does this cause, and what solutions can you suggest?",min:250,tier:1},
{k:"IELTS Task 2",t:"Some people think that young people should be required to do unpaid community work in their free time. To what extent do you agree or disagree?",min:250,tier:2},
{k:"IELTS Task 2",t:"Climate change is a global problem, so only international agreements can solve it. To what extent do you agree or disagree?",min:250,tier:2},
{k:"IELTS Task 2",t:"Technology is making it easier for people to work from home. Do the advantages of this outweigh the disadvantages?",min:250,tier:3},
{k:"IELTS Academic Task 1",t:"Practice data (invented): The table shows the share of commuters using four modes of transport in a city in 2010 and 2025. Bus: 45% → 30%. Rickshaw: 30% → 18%. Private car: 10% → 22%. Metro rail: 0% → 20%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",min:150,tier:2},
{k:"IELTS General Task 1",t:"You recently bought a laptop online, but it arrived with a damaged screen. Write a letter to the company. In your letter: describe the problem, explain how it has affected you, and say what you want the company to do.",min:150,tier:1},
{k:"IBA written",t:"Write a short essay (about 250 words): 'Bangladesh should focus on skills training rather than more university degrees.' Do you agree?",min:200,tier:2},
{k:"IBA written",t:"Write a short essay (about 250 words): How can Bangladesh reduce its dependence on a single export industry?",min:200,tier:3}
];

/* Viva questions for IBA MBA (Dean Chowdhury) */
FF.viva = [
"Tell us about yourself in one minute.",
"Why do you want to do an MBA, and why at IBA?",
"Your background is in Geography and Environment. How is that relevant to business?",
"What did your thesis teach you that you could use in a company?",
"Where do you see yourself five years after the MBA?",
"What is your biggest weakness, honestly?",
"Tell us about a time you worked in a team that had a conflict.",
"Which industry in Bangladesh do you find most interesting right now, and why?",
"How could GIS or data analysis help a business make better decisions?",
"What risks does climate change pose to Bangladesh's economy?",
"If you were the CEO of a garment company, how would you prepare for changing trade conditions?",
"What do you think of mobile financial services in Bangladesh?",
"Should Dhaka invest more in metro rail or in buses? Defend your view.",
"How can Bangladesh attract more foreign direct investment?",
"Why should we choose you over another candidate with a business degree?",
"Tell us about a recent business or economic news story that caught your attention.",
"What does leadership mean to you? Give an example.",
"How would you explain inflation to a rickshaw puller?",
"What is one thing you would change about Bangladesh's education system?",
"Do you have any questions for the panel?"
];
FF.currentAffairs = [
"What could graduating from LDC status mean for Bangladesh's exports? (Check the latest news before your viva.)",
"How can more remittances be brought in through formal banking channels?",
"What are the economic costs of Dhaka's traffic congestion?",
"Is Bangladesh too dependent on ready-made garments?",
"How might AI change entry-level jobs in banking and telecoms?",
"What role can the private sector play in climate adaptation?",
"Why is inflation hard to control, and who is hurt most by it?",
"What is the case for and against more public-private partnerships in infrastructure?"
];

/* Daily Speaking: a step-by-step fluency path. One step per day, easy to hard.
   Each stage: name, what it trains, speaking time (s), prep time (s), min words, useful phrases, steps [title, guide questions]. */
FF.daily = [
{n: 'About me', d: 'Easy, familiar topics. Just talk. Do not worry about big words.', limit: 60, prep: 0, min: 40,
 ph: ['My name is… and I’m from…', 'At the moment I’m studying…', 'In my free time, I usually…', 'One thing I really like is…', 'The reason is that…'],
 s: [
  ['Introduce yourself', ['What is your name and where are you from?', 'What do you study, and where?', 'What do you like to do?', 'Say one interesting fact about you.']],
  ['Your family', ['Who is in your family?', 'Who are you closest to, and why?', 'What do you usually do together?']],
  ['Your hobbies', ['What do you do in your free time?', 'When and how did you start?', 'Why do you enjoy it?']],
  ['Your daily routine', ['What time do you wake up?', 'What do you do in the morning, afternoon and evening?', 'Which part of the day do you like most?']],
  ['Your home', ['Do you live in a house or a flat?', 'Describe your room.', 'What do you like or dislike about your home?']],
  ['Your favourite food', ['What is your favourite food?', 'Who cooks it best?', 'When do you usually eat it?']],
  ['Your best friend', ['Who is your best friend?', 'How did you meet?', 'What do you do together?']],
  ['Your hometown', ['Where did you grow up?', 'What is it famous for?', 'What do you miss about it, or love about it?']],
  ['Your studies', ['What is your subject?', 'Why did you choose it?', 'What is easy and what is hard about it?']],
  ['A perfect weekend', ['What do you usually do on Friday and Saturday?', 'What would your perfect weekend look like?', 'Who would you spend it with?']]
 ]},
{n: 'Everyday life', d: 'Talk about normal life in Dhaka. Give small details and examples.', limit: 75, prep: 0, min: 55,
 ph: ['Usually, I…', 'For example,…', 'The thing is,…', 'Most of the time…', 'To be honest,…'],
 s: [
  ['Getting around Dhaka', ['How do you travel to university?', 'How long does it take?', 'What do you do while you travel?']],
  ['Shopping for things you need', ['Where do you buy clothes or daily things?', 'Do you prefer markets, shops or online? Why?', 'Do you bargain? How?']],
  ['Weather and seasons', ['What is your favourite season in Bangladesh?', 'What do you do on rainy days?', 'How does the heat change your day?']],
  ['Cooking at home', ['Can you cook? What?', 'Explain how to make one simple dish.', 'Who taught you?']],
  ['Your phone', ['Which apps do you use most?', 'How many hours do you spend on your phone?', 'Could you live one day without it?']],
  ['Music you like', ['What music do you listen to?', 'When do you listen to it?', 'Is there a song that reminds you of something?']],
  ['Eid or Pohela Boishakh', ['How do you celebrate it?', 'What do you eat and wear?', 'What is your favourite memory of it?']],
  ['Sleep and rest', ['When do you go to bed?', 'Do you sleep well? Why or why not?', 'How do you relax after a long day?']],
  ['Clothes and style', ['What do you usually wear?', 'What do you wear to a wedding?', 'Do you follow fashion?']],
  ['Films and dramas', ['What do you like to watch?', 'Tell me about one you watched recently.', 'Do you watch alone or with others?']]
 ]},
{n: 'Stories', d: 'Tell what happened in the past. Use past tense: went, saw, felt. Beginning, middle, end.', limit: 90, prep: 15, min: 70,
 ph: ['It happened when I was…', 'At first,…', 'Then / After that,…', 'Suddenly,…', 'In the end,…', 'Looking back, I feel…'],
 s: [
  ['A trip you remember', ['Where did you go, and with whom?', 'What happened there?', 'Why do you remember it?']],
  ['A happy childhood memory', ['How old were you?', 'What happened?', 'Why was it special?']],
  ['A funny mistake you made', ['What did you do wrong?', 'How did people react?', 'What did you learn?']],
  ['A time you helped someone', ['Who did you help?', 'What was the problem?', 'How did you feel after?']],
  ['Your first day at university', ['How did you feel that morning?', 'Who did you meet?', 'What surprised you?']],
  ['A time you got lost', ['Where were you?', 'What did you do?', 'How did you find your way?']],
  ['A teacher you remember', ['Who was this teacher?', 'What did they teach you?', 'Why do you still remember them?']],
  ['A gift you received', ['What was it and who gave it?', 'What was the occasion?', 'Do you still have it?']],
  ['A difficult day', ['What went wrong?', 'How did you handle it?', 'What would you do differently now?']],
  ['A time you were very proud', ['What did you do?', 'Who was there?', 'Why did it matter to you?']]
 ]},
{n: 'Describe and compare', d: 'Describe people, places and plans. Compare two things. Use “more… than”, “while”, “whereas”.', limit: 105, prep: 20, min: 85,
 ph: ['It looks like…', 'Compared to…, …is much…', 'One big difference is…', 'Both… and…', 'In the future, I’m planning to…', 'I’d love to…'],
 s: [
  ['Your plans for the next 5 years', ['What do you want to do after your degree?', 'What steps will you take?', 'What could stop you?']],
  ['Your dream job', ['What is it?', 'What would a normal day look like?', 'Why does it suit you?']],
  ['City life vs village life', ['What is good about each?', 'Which do you prefer and why?', 'Where would you raise children?']],
  ['A place you love', ['Where is it?', 'What does it look and sound like?', 'Why do you go there?']],
  ['A person you admire', ['Who is this person?', 'What have they done?', 'What can you learn from them?']],
  ['Dhaka then and now', ['How has your area changed in 10 years?', 'What is better now?', 'What is worse?']],
  ['A skill you want to learn', ['What skill?', 'How will you learn it?', 'How will it help you?']],
  ['Your ideal holiday', ['Where would you go?', 'What would you do each day?', 'Who would you take?']],
  ['Studying alone vs in a group', ['How do you study best?', 'What are the good and bad sides of each?', 'Which works for exams?']],
  ['Old friends vs new friends', ['Are your school friends still close?', 'How are university friends different?', 'What makes a friendship last?']]
 ]},
{n: 'Opinions', d: 'Give your opinion with reasons and an example. This is IELTS Part 3 style, but on everyday issues.', limit: 120, prep: 30, min: 100,
 ph: ['In my opinion,…', 'The main reason is…', 'For instance, in Bangladesh…', 'On the other hand,…', 'Some people think…, but…', 'Overall, I believe…'],
 s: [
  ['Is social media good for students?', ['Give your opinion.', 'Give two reasons.', 'Give a real example.', 'What is the other side?']],
  ['Online classes or classroom classes?', ['Which is better and why?', 'What did you learn from online classes?', 'What about students in villages?']],
  ['Should students work part-time?', ['Your opinion?', 'Good sides and bad sides?', 'What would you advise a first-year student?']],
  ['The best way to learn English', ['What works best for you?', 'Why do many people find speaking hard?', 'What should schools change?']],
  ['Books or videos for learning?', ['Which do you prefer?', 'Why?', 'Will people stop reading books?']],
  ['Should private cars be limited in Dhaka?', ['Your opinion?', 'What would happen to traffic?', 'What is a better solution?']],
  ['Is fast food a problem?', ['Why do young people eat it?', 'Is it harmful?', 'What should families do?']],
  ['Should every child learn to swim?', ['Why does this matter in Bangladesh?', 'Who should teach it?', 'What stops children learning?']],
  ['Are exams the best way to judge students?', ['Your opinion?', 'What are the problems with exams?', 'What other way could work?']],
  ['Is it better to live with family or alone?', ['What are the good sides of each?', 'What is common in Bangladesh, and why?', 'What would you choose?']]
 ]},
{n: 'Prepared talks', d: 'Harder topics. Use the prep time to plan: problem, causes, effects, solution. This builds toward the IELTS long turn and the IBA viva.', limit: 150, prep: 60, min: 130,
 ph: ['Let me start with…', 'There are two main causes. Firstly,… Secondly,…', 'As a result,…', 'One practical solution would be…', 'To sum up,…'],
 s: [
  ['Traffic in Dhaka: causes and solutions', ['Why is traffic so bad?', 'How does it affect people?', 'What two solutions would work?']],
  ['Floods and climate change in Bangladesh', ['What is happening?', 'Who suffers most?', 'What can government and people do?']],
  ['Why I want to do an MBA', ['What do you want to learn?', 'Why now, after your degree?', 'How will it help your career?']],
  ['A time you led a team', ['What was the task?', 'What problem came up?', 'What did you do as leader, and what was the result?']],
  ['Will AI take away jobs?', ['Which jobs could change?', 'Which new jobs could appear?', 'How should students prepare?']],
  ['Women at work in Bangladesh', ['How has it changed?', 'What problems still exist?', 'What would help most?']],
  ['Plastic pollution', ['Where do you see it?', 'Why is it hard to stop?', 'What should be done?']],
  ['Tourism in Bangladesh', ['What can tourists see here?', 'Why do few foreigners come?', 'How could we attract more?']],
  ['A small business you would start', ['What would you sell or offer?', 'Who are your customers?', 'What is the biggest risk?']],
  ['Balancing study, family and career', ['What pressures do young people face?', 'How do you manage your time?', 'What advice would you give?']]
 ]}
];
