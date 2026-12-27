export type CategoryId = "wealth" | "health" | "happiness" | "order";

export type Paper = {
  slug: string;
  title: string;
  officialTitle: string;
  category: CategoryId;
  date: string;
  pages: number | null;
  readingMinutes: number | null;
  audioSeconds: number | null;
  pdfPath: string | null;
  officialUrl: string | null;
  gist: string;
  problem: string;
  keyPoints: string[];
  pledges: string[];
  summary: string[];
  placeholder?: boolean;
  energy?: boolean;
};

export const categories: {
  id: CategoryId;
  title: string;
  blurb: string;
}[] = [
  {
    id: "wealth",
    title: "Wealth",
    blurb:
      "How Britain earns, saves, powers itself and regulates money — so ordinary households can keep more of what they make.",
  },
  {
    id: "health",
    title: "Health",
    blurb:
      "Care for those who served, an honest reckoning with the pandemic years, and a future NHS paper still to come.",
  },
  {
    id: "happiness",
    title: "Happiness",
    blurb:
      "Family life, the local pub, the cost of a degree, and what it means to belong to this country.",
  },
  {
    id: "order",
    title: "Order",
    blurb:
      "Borders, policing, self-defence and the everyday rules that keep streets and communities safe.",
  },
];

export const papers: Paper[] = [
  {
    slug: "the-wealth-of-our-nation",
    title: "The Wealth of Our Nation",
    officialTitle: "The Wealth of Our Nation: Restore Britain’s Economic Philosophy",
    category: "wealth",
    date: "3 August 2026",
    pages: 64,
    readingMinutes: 53,
    audioSeconds: 140,
    pdfPath: "/papers/the-wealth-of-our-nation.pdf",
    officialUrl: "https://www.restorebritain.org.uk/the_wealth_of_our_nation",
    gist: "This paper is Restore Britain’s economic philosophy. It argues that Britain has grown poorer because the state now takes and spends too much, while tax, regulation and weak money have squeezed work, saving and enterprise. For an ordinary person, the promise is a smaller state, lower taxes once savings are found, and an economy in which pay, housing and public services recover because private effort is rewarded again.",
    problem:
      "The paper says Britain has moved from a relatively low-tax, moderate-spending economy to one in which the state accounts for nearly half of activity, tax is at its highest share of national income since 1948, debt is nearly 100% of GDP, and GDP per head has stagnated. It also points to skilled Britons leaving and public services performing poorly despite record spending.",
    keyPoints: [
      "Prosperity is treated as the product of British work and enterprise, not of a larger state.",
      "Fiscal stability — balancing the budget and reducing debt — is described as the cornerstone of the plan.",
      "The paper rejects the claim that public services fail mainly because they are underfunded.",
      "Tax cuts are to be introduced only when matched by spending savings.",
    ],
    pledges: [
      "Raise the income-tax personal allowance to £16,000 and extend the basic-rate band to £100,000.",
      "Set corporation tax at zero on the first £50,000 of profits and restore a 19% rate above that.",
      "Abolish stamp duty, inheritance tax, insurance premium tax and air passenger duty, among other smaller taxes.",
      "Cut the standard VAT rate to 18% and raise the VAT registration threshold to £150,000.",
      "Keep the NHS free at the point of use for citizens, charge non-citizens market rates, and make private health costs tax-deductible.",
      "Secure the state pension but end the triple lock, linking future rises to CPI.",
    ],
    summary: [
      "Restore Britain diagnoses a long economic decline driven, in its view, by choices made by successive governments. The state now accounts for nearly half of economic activity. Taxation is at its highest share of national income since 1948. Public debt has risen to nearly 100% of GDP. Growth in GDP per head has stalled. The paper also highlights skilled Britons leaving the country and argues that mass low-skilled immigration has added pressure at home.",
      "The authors reject the idea that public services fail mainly through lack of money. They say the growth of the state has crowded out the private sector, weakened competitiveness and produced poor results despite record spending. Their answer is a multi-decade project to reduce spending, restore monetary and fiscal stability, and put the private sector back at the centre of wealth creation.",
      "On money, the paper criticises the Bank of England’s record after 1997, including quantitative easing, asset inflation and the post-Covid inflation peak of 11.1%. It would keep a commitment to price stability, appoint Monetary Policy Committee members committed to that aim, require the Chancellor’s explicit authorisation for monetary expansion, and pay more attention to broad money measures.",
      "On spending, the paper aims to recover much of what it calls £300 billion of excess post-2019 spending. It estimates savings of around £178 billion by the end of a first Parliament. Measures include freezing working-age benefits at 2025–26 levels, restricting those benefits to British citizens, freezing quango budgets, ending net-zero-related public spending, and freezing most departmental budgets except defence, health and debt interest for three years.",
      "On tax, cuts of about £155 billion a year by the end of a first Parliament are proposed, introduced only when fully funded. The main items are a higher personal allowance, a wider basic-rate band, a zero corporation-tax band for the first £50,000 of profit, abolition of several smaller taxes including inheritance tax and stamp duty, a higher capital-gains allowance, and a cut in standard VAT to 18%. The paper says the NHS would remain free at the point of use for citizens.",
    ],
  },
  {
    slug: "abolish-inheritance-tax",
    title: "Abolish Inheritance Tax",
    officialTitle: "Abolish Inheritance Tax",
    category: "wealth",
    date: "17 March 2026",
    pages: 10,
    readingMinutes: 13,
    audioSeconds: 123,
    pdfPath: "/papers/abolish-inheritance-tax.pdf",
    officialUrl:
      "https://www.restorebritain.org.uk/policy_paper_abolish_inheritance_tax",
    gist: "Restore Britain wants to abolish inheritance tax in full. The paper treats it as a tax on death that stops families passing on what they have built over a lifetime. For an ordinary household, that would mean a home, farm or savings could pass to children without a tax bill at the point of death.",
    problem:
      "The paper argues that inheritance tax is morally wrong because it treats the next generation as strangers rather than as the people for whom families work. It also says the tax falls heavily on farms and family businesses whose wealth is tied up in land and assets rather than cash. It cites an OBR expectation that inheritance tax would raise about £9 billion in 2025/26, around 0.7% of forecast tax revenue.",
    keyPoints: [
      "Inheritance tax is described as a de facto tax on death.",
      "The paper says families work for descendants as well as for themselves.",
      "Farmers are singled out as facing a punitive charge on largely non-liquid assets.",
      "Abolition is to be paid for by cutting what the paper calls ideological waste in the public sector.",
    ],
    pledges: [
      "Abolish inheritance tax in all its forms.",
      "Repeal section 3(1)(h) of the Charities Act 2011 and related provisions.",
      "Repeal the Equality Act 2010 and ban taxpayer-funded DEI posts in the public sector.",
      "Bring the Charity Commission under more direct ministerial control and publish a red, yellow and green list of non-profits eligible for public money or tax breaks.",
    ],
    summary: [
      "The paper opens with a moral case. It says inheritance tax disturbs the national conscience because it is charged at death, after tax has already been paid on income and gains during life. It cites a YouGov poll, reported ahead of the previous autumn Budget, in which 54% of the public wanted inheritance tax scrapped altogether.",
      "Restore Britain rejects the idea that children should start from scratch regardless of what their parents saved. The paper argues that people work for their families, including those not yet born, and that taxing inheritance weakens the bond between generations. It presents elite support for the tax as rooted in a narrow view of individual self-making.",
      "Farmers are used as the sharpest example. The paper recalls the Labour government’s plan, announced in the autumn 2024 Budget, to impose inheritance tax on agricultural assets, and notes that the threshold was later raised after protests. It argues that even a raised threshold leaves a death tax on assets that are mostly not liquid, and that the cost would feed through into food prices.",
      "On the public finances, the paper says inheritance tax is a small share of revenue. It cites the OBR figure of about £9 billion in 2025/26, or 0.7% of forecast tax receipts. It argues that savings can be found by ending what it calls politicised spending: taxpayer-funded DEI roles, grants to activist organisations registered as charities, and related public-sector waste. It points to a Conservative Way Forward estimate of more than £7 billion of possible savings from ending funding for politically motivated campaigns.",
      "The legislative steps proposed alongside abolition include repealing the Equality Act 2010, repealing the charities-law purpose covering human rights and equality, and making the Charity Commission more directly accountable to ministers. The paper says more detailed costings will follow, and that abolition would help family businesses and farmers as well as ordinary households leaving assets to relatives.",
    ],
  },
  {
    slug: "uk-energy-security-outlook",
    title: "UK Energy Security Outlook",
    officialTitle: "Restore Britain Energy Security Outlook",
    category: "wealth",
    date: "20 May 2026",
    pages: 43,
    readingMinutes: 53,
    audioSeconds: 122,
    pdfPath: "/papers/uk-energy-security-outlook.pdf",
    officialUrl: "https://www.restorebritain.org.uk/energy_policy_paper",
    energy: true,
    gist: "This paper sets out Restore Britain’s plan for cheap, reliable and abundant energy. It argues that Net Zero rules have made power expensive and left Britain less secure. For households and businesses, the aim is lower bills over time, more home-produced energy, and an end to climate targets that the paper says have raised costs without delivering prosperity.",
    problem:
      "The paper says Britain cannot turn its resources into affordable energy because institutions favour risk aversion, delay and compliance over output. It argues that legally binding Net Zero commitments have favoured expensive and intermittent sources, loaded system costs onto bills, and left households and industry paying more than competitors.",
    keyPoints: [
      "Energy is treated as strategic national infrastructure and the master input of a modern economy.",
      "The preferred mix is offshore oil and gas, nuclear expansion, onshore shale where viable, and unsubsidised renewables only where they can compete.",
      "Grid ownership, reinforcement and storage are left for a later paper.",
      "Energy independence is presented as a condition of real sovereignty.",
    ],
    pledges: [
      "Pursue full development of offshore oil and gas reserves.",
      "Expand nuclear energy and exploit onshore shale where viable.",
      "Allow renewables a limited role only if they compete without subsidies.",
      "Repeal the Climate Change Act 2008 and remove binding Net Zero commitments.",
      "End the Climate Change Levy and make Energy Performance Certificates voluntary.",
      "Move commercial and industrial users towards dynamic energy pricing that reflects real-time supply and demand.",
    ],
    summary: [
      "The paper’s philosophy is that energy should be cheap, reliable, competitive and scalable. It argues that affordable energy makes nations rich, and that richer nations are better placed to deal with environmental problems. If fossil fuels are still required to deliver that abundance, the paper says they should be used.",
      "The diagnosis is institutional. Britain, in this account, cannot convert resources into energy because projects are delayed, investors cannot rely on stable returns, and regulation multiplies without clear accountability. The paper suggests that energy use, set against the cost of energy, is a better measure of national capability than GDP alone.",
      "The remit is domestic supply. Restore Britain says a future government would fully exploit offshore oil and gas, expand nuclear power, develop onshore shale, and give renewables a limited place in a balanced grid only if they can compete without subsidy. Grid ownership, reinforcement and storage are explicitly left outside this paper.",
      "The paper argues that cheap energy also requires removing binding Net Zero commitments. It says those commitments have favoured expensive intermittent generation, pushed system costs onto bills, and damaged productivity. Repealing the Climate Change Act 2008, ending the Climate Change Levy, making Energy Performance Certificates voluntary, and dealing carefully with locked-in subsidy contracts are described as essential first steps. The paper notes that cancelling existing renewable contracts would need legal and diplomatic care.",
      "For households, the promise is not a short-term tweak to the price cap. The paper wants a long-term fall in the cost of power through more domestic production and fewer climate-related charges. It also proposes dynamic pricing for commercial and industrial users so that demand can shift away from peak periods. Success, it says, should be judged by practical measures such as energy cost, build rates and the price of renewable subsidies, rather than by climate targets.",
    ],
  },
  {
    slug: "the-return-of-caveat-emptor",
    title: "The Return of Caveat Emptor",
    officialTitle: "The Return of Caveat Emptor",
    category: "wealth",
    date: "10 September 2026",
    pages: 21,
    readingMinutes: 20,
    audioSeconds: 138,
    pdfPath: "/papers/the-return-of-caveat-emptor.pdf",
    officialUrl: "https://www.restorebritain.org.uk/the_return_of_caveat_emptor",
    gist: "This paper proposes a lighter system of financial regulation built on the old rule of caveat emptor — let the buyer beware. It would abolish the Financial Conduct Authority and the Prudential Regulation Authority in their current form and leave the Bank of England to watch banking and systemic risk. For savers and investors, the paper argues that clearer personal responsibility, fewer rulebooks and a stronger London market would do more for prosperity than paternalistic supervision that has not stopped scandals.",
    problem:
      "The paper says financial regulation since the Financial Services and Markets Act 2000 has become preventative and paternalistic, raising costs and driving firms and listings away from London, while failing to prevent failures such as Northern Rock, the 2008–09 bailouts, PPI and later market ruptures. It notes that the FCA and PRA together cost roughly £1.1–£1.2 billion a year, paid by the industry.",
    keyPoints: [
      "The guiding principle is caveat emptor: buyers carry risk, while fraud remains illegal.",
      "Thousands of pages of rules would be replaced by four enforceable duties.",
      "The Financial Ombudsman Service would be abolished.",
      "Banking and systemic risk would sit with the Bank of England.",
    ],
    pledges: [
      "Replace the FCA and PRA with common-law enforcement, industry self-governance, market discipline and the Bank of England.",
      "Repeal large parts of the Financial Services and Markets Act 2000.",
      "Impose four duties: manage conflicts of interest; state buyer beware; declare whether a firm is principal or agent; and identify the client.",
      "Abolish the Financial Ombudsman Service.",
      "Limit collective reporting to cases where systemic risk exists or international rules require it.",
    ],
    summary: [
      "The paper presents financial regulation as part of Restore Britain’s wider economic philosophy: lower tax, less state intrusion and proportionate rules. It argues that London once thrived under lighter-touch Bank of England supervision, and that later layers of law, regulators and compliance work have crushed risk-taking and innovation.",
      "The historical account starts with Gordon Brown’s 1997 Budget, which removed pension funds’ ability to reclaim tax credits on UK dividends, and with the Financial Services and Markets Act 2000. The paper says that Act moved Britain from personal responsibility and common law towards a rules-based regime that places the state between client and firm. It argues that the later split into the FCA and PRA changed labels more than results.",
      "The authors say regulation has not delivered market confidence, public understanding, consumer protection or the suppression of financial crime. They cite Northern Rock, the bank bailouts, PPI, mini-bonds and other scandals. They also argue that EU rules such as MiFID and PRIIPs, still largely retained after Brexit, added paperwork, reduced choice and raised costs for retail investors.",
      "The proposed replacement is a return to caveat emptor. Conflicts of interest must be managed and not concealed. Every client must be told that they bear the risk, that loss is not proof of wrongdoing, and that fraud remains illegal. Firms must say whether they are trading with the client or acting as the client’s agent. Firms must identify the client, without a duty to police that client’s appetite for risk. The Financial Ombudsman Service would be abolished.",
      "The FCA and PRA would be replaced, outside banking, by common-law enforcement, self-regulating organisations, market discipline and the Bank of England. The Bank would oversee banking, systemic risk and infrastructure. Reporting of market data would remain only where collective risk or international rules require it. The paper’s stated aim is to revive public markets, bring growth firms back to London and let investors take responsibility for their own decisions.",
    ],
  },
  {
    slug: "a-home-fit-for-heroes",
    title: "A Home Fit for Heroes",
    officialTitle: "A Home Fit for Heroes: Putting Britain’s Veterans First",
    category: "health",
    date: "30 October 2026",
    pages: 48,
    readingMinutes: 39,
    audioSeconds: 135,
    pdfPath: "/papers/a-home-fit-for-heroes.pdf",
    officialUrl: "https://www.restorebritain.org.uk/a_home_fit_for_heroes",
    gist: "This paper sets out how Restore Britain would replace today’s patchwork of veterans’ support with one department and a legal Veterans Charter. For a veteran or their family, it would mean a single local contact, clearer entitlements, and help with housing, health, work and welfare without having to work out which part of government owns the problem.",
    problem:
      "The paper says veterans currently face dispersed services, unclear responsibility and a Covenant that asks public bodies only to have “due regard”. Families can struggle to find housing, healthcare, employment support and bereavement help because no single department owns the whole duty.",
    keyPoints: [
      "A new Department of Veterans’ Affairs would sit outside the Ministry of Defence.",
      "Existing NHS, council and charity services would continue; the new department would coordinate and champion the veteran.",
      "A statutory Veterans Charter would replace a duty of due regard with legal minimum rights.",
      "Local Veterans Officers would be the single front door in every area.",
    ],
    pledges: [
      "Create a Department of Veterans’ Affairs led by a Secretary of State for Veterans’ Affairs.",
      "Absorb the Office for Veterans’ Affairs and the main veterans-facing functions now spread across government.",
      "Put a Veterans Charter into law, covering eligible veterans, partners, dependent children and bereaved families.",
      "Issue a Veterans Health Guarantee, including free prescriptions and dental care for qualifying veterans, and funded access where NHS dentistry is unavailable.",
      "Provide free eye and hearing tests for qualifying veterans.",
      "Place Veterans Officers in local offices so every veteran has a named point of contact.",
    ],
    summary: [
      "Restore Britain would create a ministerial Department of Veterans’ Affairs, led by a Secretary of State and sitting outside the Ministry of Defence. Its job would be advisory and welfare support for veterans and their immediate families after service. The paper says one minister and one department should have clear responsibility, so veterans are not left to navigate a maze of agencies.",
      "The new department would not run a separate welfare state. The NHS, local authorities and specialist providers would still deliver most services. The department would own funding, national standards, case coordination and accountability. It would absorb the Office for Veterans’ Affairs and functions such as VALOUR, Veterans UK welfare and helplines, compensation and post-service pension administration, transition and employment support, the Veteran Card, and specialist pathways for homelessness and veterans in the justice system.",
      "Clinical care would stay with the NHS, under a Veterans Health Guarantee. Qualifying veterans would receive free NHS prescriptions in England, exemption from NHS dental charges across the UK, funded dentistry where NHS access is not available, and free eye and hearing tests. The department would reimburse health systems rather than leaving pharmacies or dentists to carry the cost.",
      "The Veterans Charter would apply to eligible veterans ordinarily resident in the UK, and to spouses or civil partners, dependent children and bereaved families. Former Regulars who completed basic training would qualify, as would those whose service ended earlier for medical reasons. Reservists would qualify after basic training and one year of trained service, or earlier if medically discharged. The Veterans Card would be the usual entry point, but urgent help would not be refused if service can otherwise be verified.",
      "Locally, Veterans Officers would sit in county and unitary offices in England, with equivalent arrangements in Scotland, Wales and Northern Ireland. They would open a case, coordinate housing, health, retraining, employment and welfare, explain the Charter, and escalate urgent homelessness, health, safeguarding and bereavement cases. The paper’s promise to families is simple: one point of contact, and the department does the rest.",
    ],
  },
  {
    slug: "roadmap-for-restoring-public-trust",
    title: "A Roadmap for Restoring Public Trust",
    officialTitle:
      "Pandemic Era Accountability: A Roadmap for Restoring Public Trust",
    category: "health",
    date: "9 November 2026",
    pages: 35,
    readingMinutes: 45,
    audioSeconds: 151,
    pdfPath: "/papers/roadmap-for-restoring-public-trust.pdf",
    officialUrl:
      "https://www.restorebritain.org.uk/a_roadmap_for_restoring_public_trust",
    gist: "This paper is Restore Britain’s plan for a public reckoning with how Britain handled Covid-19. It does not propose to re-run the official Covid Inquiry. Instead it sets out rapid reviews, whistleblower protections and new laws so that lockdowns, care homes, vaccines and official messaging can be examined in the open. For ordinary families, the aim is honesty about what was done, redress where people were treated unjustly, and tighter limits on any future emergency restrictions.",
    problem:
      "The paper argues that the pandemic response caused lasting harm to children, older people and care-home residents, and that public trust was damaged by rules that senior figures did not always keep themselves. It says the Covid Inquiry left important questions unexamined, including the full costs of lockdown and the treatment of care homes.",
    keyPoints: [
      "The official Covid Inquiry would not be re-run; targeted independent reviews would be commissioned instead.",
      "Phase one covers lockdowns, care homes, the origins of Covid, censorship and conflicts of interest.",
      "Phase two supports whistleblowers, disclosure and investigation of ethically contentious decisions.",
      "Phase three would put new legal limits on future emergency powers and offer pardons and compensation in defined cases.",
    ],
    pledges: [
      "Commission rapid expert reviews of lockdown costs and benefits, care-home treatment, Covid origins, censorship and conflicts of interest.",
      "Create a new whistleblower framework.",
      "Require recurring parliamentary consent before schools can be closed en masse, and treat lockdowns and health-status certificates as last-resort tools needing regular approval.",
      "Pardon people unjustly convicted of lockdown offences, drop remaining prosecutions, and compensate workers removed from post for refusing vaccination.",
      "Make the Nolan Principles legally binding for ministers and officials, and overhaul the Vaccine Damage Payment Scheme.",
      "Require emergency public-health restrictions to expire after 30 days unless Parliament renews them.",
    ],
    summary: [
      "Restore Britain says the Covid years left scars in schools, high streets, public finances and family life. The paper argues that children were confined during formative years, care-home residents were cut off from relatives, and many families could not say goodbye to dying loved ones. It also says public trust suffered when senior figures broke rules that others were punished for.",
      "The proposed response has three phases. Phase one is a set of rapid, independent reviews. These would examine whether nationwide lockdowns worked on their own terms and what they cost in health, education, the economy and civil life. They would also examine care-home treatment, including visiting bans, the use of do-not-resuscitate orders and the prescribing of sedatives. Further reviews would cover honesty about the origins of Covid, pandemic censorship, and conflicts of interest.",
      "Phase two is about disclosure. The paper lists ethically contentious decisions: locking down healthy people, discharging hospital patients into care homes, using fear and stigma to secure compliance, and pressing vaccine uptake, including for healthy children after the JCVI had declined to recommend mass paediatric use. It says records of the Moral and Ethical Advisory Group were later withdrawn from public view, and that the committee had raised concerns about measures such as vaccine passports. Whistleblowers would be supported and documents sought.",
      "Phase three is legislative. Schools could not be closed en masse without recurring parliamentary consent. Lockdowns and similar restrictions would need regular approval and a published risk assessment covering deaths prevented and caused, economic damage, education, mental and physical health, and civil liberties. People unjustly convicted of lockdown offences would be pardoned. Workers removed for refusing vaccination would be compensated. Medical ethics — autonomy, beneficence, non-maleficence and justice — would be written into future crisis rules, so that treatment without informed consent, free from coercion, would be unlawful.",
      "Further steps include a register of media interests, a faster and more generous Vaccine Damage Payment Scheme, removal of leftover pandemic signs, and a 30-day sunset on extraordinary restrictions unless Parliament renews them. The paper says accountability should follow wrongdoing, including where crimes were committed. The stated purpose is to restore trust by telling the truth and limiting the state’s power to repeat the same measures.",
    ],
  },
  {
    slug: "nhs-paper-coming-soon",
    title: "NHS paper coming soon",
    officialTitle: "NHS paper coming soon",
    category: "health",
    date: "Placeholder",
    pages: null,
    readingMinutes: null,
    audioSeconds: null,
    pdfPath: null,
    officialUrl: null,
    placeholder: true,
    gist: "Restore Britain has not yet published a dedicated NHS policy paper on its papers page. This card is a placeholder so the Health section is ready when that paper appears.",
    problem:
      "No NHS paper is listed among the 17 policy papers currently published by Restore Britain.",
    keyPoints: [
      "This is a placeholder, not a summary of an existing paper.",
      "No pledges or figures are shown, because none have been published here.",
    ],
    pledges: [],
    summary: [
      "A dedicated NHS paper has not yet been published on Restore Britain’s policy papers page. This placeholder keeps a space in the Health section so the paper can be added in the same three-layer format once it is released.",
    ],
  },
  {
    slug: "restoring-the-british-pub",
    title: "Restoring the British Pub",
    officialTitle:
      "Restoring the British Pub: Measures for Preserving the Heart of Britain",
    category: "happiness",
    date: "7 January 2026",
    pages: 30,
    readingMinutes: 28,
    audioSeconds: 137,
    pdfPath: "/papers/restoring-the-british-pub.pdf",
    officialUrl: "https://www.restorebritain.org.uk/restoring_the_british_pub",
    gist: "This paper sets out practical steps to slow the closure of Britain’s pubs. It focuses on tax, duty, rates, staffing costs and investment, because the pub is treated as a local meeting place as well as a business. For customers and landlords, the aim is cheaper pints and meals, fewer closures, and a better chance that the village or high-street pub stays open.",
    problem:
      "The paper says Britain has lost between a quarter and a third of its pubs since 2000, with closures continuing at about one a day. Independent and rural pubs have been hit hardest. It points to high VAT, business rates, alcohol duty and employer National Insurance as pressures that make it hard for pubs to survive.",
    keyPoints: [
      "The pub is treated as a cultural institution and a local employer, not only as a hospitality business.",
      "The paper prefers measures a government could adopt quickly, while saying it would eventually like to abolish business rates altogether.",
      "VAT, draught duty, small-producer relief, investment relief, National Insurance and apprenticeships are the main levers.",
    ],
    pledges: [
      "Cut VAT on hospitality sales from 20% to 12.5%.",
      "Reinstate 40% business-rates relief and freeze the planned rateable-value changes for hospitality.",
      "Raise draught duty relief to at least 20%, in line with the SIBA proposal cited in the paper.",
      "Extend Small Producer Relief, including to higher-strength products not currently covered.",
      "Extend the Enterprise Investment Scheme to closed or failing pubs, with safeguards against abuse.",
      "Raise the employer National Insurance threshold for hospitality staff from £5,000 to £15,000, annualise NIC for seasonal work, and offer a one-year NIC holiday when hiring someone out of work.",
    ],
    summary: [
      "Restore Britain presents the pub as the heart of local life. The paper says closures since 2000 have weakened rural communities, increased isolation and removed jobs that often go to young people. It draws on interviews with landlords, brewers and trade bodies, and argues that tax and regulation, not lack of demand alone, are driving pubs out of business.",
      "The first practical steps concern rates and VAT. The paper calls on the government to reinstate 40% business-rates relief and freeze rateable-value changes that landlords said would be devastating. It supports an immediate cut in VAT on hospitality sales from 20% to 12.5%, noting that reduced rates were used during the Covid period. It also floats community credits, so pubs could earn rebates for hosting quizzes, charity nights and similar events.",
      "On alcohol duty, the paper supports raising draught relief from 9.2% to at least 20%, citing SIBA research on jobs and sales. It would extend Small Producer Relief, using the existing threshold of less than 4,500 hectolitres, with a tapered discount of up to 50% for the smallest producers, and widen it to higher-strength drinks. The aim is cheaper British beer, cider and spirits in local pubs, and support for rural producers.",
      "To reopen closed pubs, the paper would extend the Enterprise Investment Scheme to hospitality businesses that have closed within three years or are at imminent risk of closure. Investment would have to go into reopening, refurbishment or a new business model, not merely debt repayment. Rural and underserved areas would be prioritised.",
      "Staffing costs are the other main theme. The paper says recent employer National Insurance changes hit hospitality hard, and proposes raising the NI threshold for hospitality staff to £15,000, calculating seasonal NIC on an annual basis, and giving a one-year NIC holiday when hiring someone who is out of work. Apprenticeship reforms include completion bonuses, shorter minimum durations and opening schemes to people of any age. Together, the measures are presented as a way to keep pubs open and keep local social life intact.",
    ],
  },
  {
    slug: "holidays-during-school-term-time",
    title: "Holidays during school term time",
    officialTitle: "Holidays during school term time",
    category: "happiness",
    date: "24 July 2026",
    pages: 9,
    readingMinutes: 11,
    audioSeconds: 123,
    pdfPath: "/papers/holidays-during-school-term-time.pdf",
    officialUrl: "https://www.restorebritain.org.uk/policy_on_school_fines",
    gist: "This paper, listed on the official site as Policy on School Fines, argues that parents should be trusted with a small number of term-time absence days. For a family, it would mean being able to take a short holiday or a few days together in term time without a fine, where the child is otherwise attending and progressing well.",
    problem:
      "Under current rules, a term-time holiday is not treated as an exceptional circumstance. Parents can be fined £80, rising to £160 if unpaid within 21 days, or face further legal action. The paper says holiday prices rise sharply in school holidays, and that many families cannot afford peak-season travel.",
    keyPoints: [
      "The family is treated as the main authority over a child’s upbringing; schools should support parents.",
      "Attendance matters, but the paper says it should not be the only measure of good parenting.",
      "The paper notes that religious festival absences are already permitted, and argues that family time should not be treated more harshly.",
      "SEND families are highlighted as needing flexibility that peak-season holidays often cannot provide.",
    ],
    pledges: [
      "Allow five days of term-time absence for each pupil each academic year.",
      "Encourage those days, where the child is otherwise attending and progressing well, as family respite.",
      "Leave the reason for the absence to parents, rather than ranking religious observance above a family day out.",
      "End the use of fines to punish parents for a short, planned term-time break.",
    ],
    summary: [
      "The paper starts from the view that parents, not the state, are the ultimate authority in a child’s life. It says schools should support families, and that a short holiday is part of childhood rather than neglect. Restore Britain argues that many parents can only afford to travel in term time, because prices jump in the school holidays.",
      "Current Department for Education rules generally allow absence only for illness or exceptional circumstances agreed in advance. A term-time holiday does not qualify. Local councils can issue fines, parenting orders or, in the last resort, prosecute. The paper notes the standard fine of £80, rising to £160 if not paid within 21 days.",
      "The authors accept that regular attendance supports learning. They argue, however, that attendance has become a crude target. Not every school day is of equal value, teaching quality varies, and some children, including those with SEND, may benefit from quieter off-peak breaks. The paper cites a June 2025 YouGov survey in which about 45% of parents said they had taken children out of school in term time for a holiday, mainly because of cost, availability and crowds.",
      "It also points to an example in which a four-night family lodge stay cost £1,699 in late August and £679 in mid-September. For some families, paying the fine is cheaper than booking in the holidays. The paper says this has made the fine system look ineffective and has pushed parents into feeling like criminals for trying to give children time together.",
      "The pledge is specific. A Restore Britain government would make five term-time absence days available for each pupil each year, and would encourage their use where the child is otherwise attending and progressing well. Parents would decide the reason. The paper says a day missed for a family trip should not be treated as less justified than a day missed for a religious festival. Trust, it concludes, should sit with parents.",
    ],
  },
  {
    slug: "abolish-student-loan-interest",
    title: "Abolish Student Loan Interest",
    officialTitle: "Abolish Student Loan Interest",
    category: "happiness",
    date: "25 September 2026",
    pages: 24,
    readingMinutes: 23,
    audioSeconds: 142,
    pdfPath: "/papers/abolish-student-loan-interest.pdf",
    officialUrl:
      "https://www.restorebritain.org.uk/abolish_student_loan_interest",
    gist: "Restore Britain proposes to abolish interest on student loans for British nationals living in the UK. Eligible graduates could apply to have past interest removed and future interest stopped. For a borrower, repayments would go towards the original loan rather than a balance that keeps growing even while they pay.",
    problem:
      "The paper says many graduates now repay only part of the interest, so balances rise rather than fall, and the system works in practice like a graduate tax. It places this alongside weaker housing affordability and a tougher graduate jobs market, and describes the result as a generational wealth crisis.",
    keyPoints: [
      "Interest would be abolished on loans held by British nationals resident in the UK.",
      "Applicants would need to prove British citizenship and UK residence, because Student Loans Company data are organised by domicile rather than nationality.",
      "Britons living abroad could apply after they return to live here.",
      "The paper says the true Exchequer cost is lower than the face value of interest accrued, because much interest is later written off.",
    ],
    pledges: [
      "Abolish interest on all student loans held by British nationals resident in the United Kingdom.",
      "Allow eligible borrowers to apply for removal of both past and future interest.",
      "Keep applications open on an ongoing basis, including for British nationals who later return from overseas.",
      "Give the Student Loans Company extra resources so applications do not disrupt its existing work.",
    ],
    summary: [
      "The paper argues that, for the first time since the Industrial Revolution, a generation is entering adulthood likely to be worse off than the one before. It links that to housing costs, slower pay growth and student debt. Interest on some loan plans has, it says, reached levels at which repayments do not stop the balance growing.",
      "The background figures are used to show pressure on younger adults. The paper says the house-price-to-earnings ratio in England reached 7.6 in 2025, against an ONS affordability benchmark of about five. It cites IFS findings that home ownership at 25 has fallen sharply compared with earlier generations, and that a typical young family now takes longer to save a deposit. It also cites a crowded graduate jobs market.",
      "Under the proposal, interest would be abolished on loans held by British nationals resident in the UK. Borrowers would apply to the Student Loans Company with proof of citizenship and residence. The paper says domicile is not enough, because a foreign national living in England can be English-domiciled for student-finance purposes. British nationals living overseas would keep the right to apply once they return. There would be no short application window.",
      "On cost, the paper is careful. It says the precise fiscal cost cannot yet be calculated from published data, because nationality is not routinely published and repayment figures do not split interest from principal. It notes that about £13.36 billion of interest accrued across the system in 2025–26, while about £5.94 billion was repaid in total, and says the £13.36 billion figure must not be treated as the annual cost of abolition. Much accrued interest is later written off. In England, only 39% of the final Plan 2 cohort are expected to repay in full, and only 55% of full-time undergraduates entering Plan 5 repayment in 2025–26.",
      "The proper cost, the paper says, is the present value of interest-related repayments that would otherwise have been received. A full costing would need the Department for Education and the devolved administrations to model the loan book with zero interest. The policy aim is that a British graduate living here should be able to pay down the loan itself and have a realistic chance of clearing it.",
    ],
  },
  {
    slug: "philosophy-of-national-belonging",
    title: "Philosophy of National Belonging",
    officialTitle: "Restore Britain’s Philosophy of National Belonging",
    category: "happiness",
    date: "2 September 2026",
    pages: 13,
    readingMinutes: 14,
    audioSeconds: 143,
    pdfPath: "/papers/philosophy-of-national-belonging.pdf",
    officialUrl:
      "https://www.restorebritain.org.uk/restore_britain_s_philosophy_of_national_belonging",
    gist: "This statement sets out what Restore Britain thinks citizenship and belonging should mean. It says a British passport should be rare and weighty, and that the historic peoples of these islands should be able to talk openly about demographic change. For citizens, the paper draws a line between equality before the law and identical treatment in every area of policy, and it ties belonging to continuity of culture, place and family as well as to legal status.",
    problem:
      "The paper argues that mass immigration and large-scale grants of citizenship have stripped the British passport of meaning, and that communities have changed faster than integration or democratic consent can bear. It says the political class has avoided a clear answer to the question of who the British people are.",
    keyPoints: [
      "Citizenship is treated as the legal boundary of membership, with equal protection and equality before the law.",
      "National identity and ancestral continuity are described as related but distinct.",
      "The paper rejects both a purely racial definition of Britishness and the idea that Britain is merely an economic zone.",
      "Demographic security is presented as a legitimate subject of democratic politics.",
    ],
    pledges: [
      "Grant British citizenship only in very small numbers and, the paper says, only through marriage, subject to strict fraud checks.",
      "Require deep allegiance, belonging, good character, the highest English-language proficiency and a substantial commitment to Britain.",
      "Collect and publish demographic information, including internal Home Office projections, so the public can judge the scale of change.",
      "Make demographic impact an explicit consideration in immigration policy.",
      "Recognise, in appropriate areas of policy, a tangible connection where a person has at least one British-born parent, without making citizens unequal before the law.",
    ],
    summary: [
      "The statement begins with a question the authors say politicians have avoided: who are the British people? Restore Britain’s answer is that citizenship must be the legal boundary. A British citizen is entitled to the protection of the state and to equality before the law. But citizenship, the paper says, must also mean something. Britain is described as a historic national community built through family, place, language, culture, institutions and shared experience.",
      "The paper argues that the threshold for citizenship has been too low, and that a comparatively short period of residence should not make a passport almost automatic. Under a Restore Britain government, citizenship would be granted only in the most minuscule numbers and only through marriage, with strict fraud checks. It would represent allegiance, belonging, character, English-language proficiency and commitment to Britain. Until demographic change is brought under control, the paper says the pipeline must close almost entirely.",
      "The authors distinguish citizenship from identity. A certificate can confer legal membership; it cannot manufacture belonging overnight. The paper rejects the claim that Britishness is exclusively racial, and also rejects the claim that anyone can become indistinguishable from the historic national community by an administrative process. It says English, Welsh, Scottish and Northern Irish identities exist, and that acknowledging historic peoples is necessary for an honest account of demographic change.",
      "Demographic security is defined as continuity, not ethnic purity. The paper says the White British population is the historic majority, and that concern about whether that population remains a predominant part of the country should not automatically be treated as shameful. It argues that governments make choices on immigration, settlement and citizenship, and that voters are entitled to judge the long-term effects. It calls for open publication of demographic data and Home Office projections.",
      "The statement insists that equal treatment before the law is not the same as identical treatment in every public policy. It says having at least one British-born parent is a tangible inter-generational link that policy may recognise, without making citizens unequal in law. The closing position is controlled borders, lower immigration, democratic consent and national continuity, alongside equal citizenship for those who lawfully hold it.",
    ],
  },
  {
    slug: "mass-deportations",
    title: "Mass Deportations",
    officialTitle:
      "Mass Deportations: Legitimacy, Legality, and Logistics",
    category: "order",
    date: "9 October 2025",
    pages: 113,
    readingMinutes: 149,
    audioSeconds: 157,
    pdfPath: "/papers/mass-deportations.pdf",
    officialUrl:
      "https://www.restorebritain.org.uk/pp_mass_deportations_legitimacy_legality_and_logistics",
    gist: "This paper sets out Restore Britain’s plan to detain and deport every person living in Britain illegally. It combines legal changes with a practical programme of voluntary returns and forced removals. For the public, the paper presents this as a way to restore border control, reduce pressure on housing and public services, and make illegal residence impossible to sustain.",
    problem:
      "The paper describes illegal immigration as a crisis that, in its view, makes Britain poorer, less safe and less trusting of institutions. It assumes that between 1.8 and 2 million foreign nationals are living in the country without permission, and argues that existing asylum, human-rights and equality law blocks large-scale removal.",
    keyPoints: [
      "Part I deals with legal obstacles; Part II deals with logistics. The paper says neither works without the other.",
      "The plan mixes a hostile environment intended to encourage voluntary departure with forced deportations.",
      "A Great Clarification Act would let Parliament overturn court decisions by a simple majority.",
      "The paper’s preferred estimate is that removals could be completed in about two years and five months.",
    ],
    pledges: [
      "Detain and deport every person living in Britain illegally.",
      "Repeal or amend listed domestic laws, end the Equality Act 2010, and withdraw from the ECHR while repealing the Human Rights Act 1998.",
      "Pass a Great Clarification Act restating Parliament’s power to defeat court decisions by a simple majority.",
      "Make e-visas the only proof of legal residence for non-citizens, and expand Right to Work and Right to Rent checks.",
      "Aim for around 150,000 to 200,000 forced deportations a year, supported by voluntary returns.",
      "Expand detention capacity, including on sites such as former RAF bases, and use charter and other flights for removals.",
    ],
    summary: [
      "The paper is in two parts. Part I argues that domestic statutes, the 1951 Refugee Convention as embedded in UK law, the ECHR and the Human Rights Act, and judicial review currently obstruct mass deportation. Restore Britain would repeal or amend listed laws, including the Equality Act 2010, and would stop treating asylum claims made after travel through safe countries as valid. Because every neighbouring country is classed as safe, the paper says this would effectively scrap the current asylum system.",
      "On human rights law, the paper considers both selective disobedience and full withdrawal. It concludes that leaving the ECHR and repealing the Human Rights Act is the better course, while proposing to keep a small number of ECHR precedents relevant to Northern Ireland’s history. It argues that this need not breach the trade core of the post-Brexit settlement, though some non-trade arrangements might need updating. A Great Clarification Act would allow Parliament to reverse troublesome judgments by a simple majority. Other judicial reforms include tighter judicial review and a restored role for the Lord Chancellor in appointments.",
      "Part II assumes 1.8 to 2 million people living in Britain without permission. The plan seeks voluntary departure first, because it is cheaper and scales more easily, alongside forced removals. The paper says that with about 150,000 forced deportations a year and three voluntary exits for every forced exit, removal of about 1.8 million people would take three years. Its preferred estimate is two years and five months.",
      "The hostile-environment measures include e-visas as the only proof of legal residence, wider Right to Work checks, heavy penalties for non-compliant employers, Right to Rent checks with possible asset seizure, and exclusion of illegal immigrants from homelessness duties. NHS access would require proof of status, with upfront charges for non-emergency care. Bank accounts would need biometric status checks. A remittance tax is proposed for countries that refuse to take back their citizens.",
      "Forced removals would require a larger Immigration Enforcement workforce, data-sharing across councils, the NHS and other agencies, a public reporting portal, and more detention places. Deportations would use commercial seats, charter flights and military transport as needed. The paper also calls for retrospective revocation of recently granted asylum after illegal entry, sanctions on uncooperative countries, and third-country processing deals. It expects costs in the tens of billions over five years, offset in part by lower public spending, fines and remittance taxes.",
    ],
  },
  {
    slug: "illegal-arrivals-detention-estate",
    title: "The New Illegal Arrivals Detention Estate",
    officialTitle: "The New Illegal Arrivals Detention Estate",
    category: "order",
    date: "12 October 2026",
    pages: 45,
    readingMinutes: 35,
    audioSeconds: 126,
    pdfPath: "/papers/illegal-arrivals-detention-estate.pdf",
    officialUrl:
      "https://www.restorebritain.org.uk/the_new_illegal_arrivals_detention_estate",
    gist: "This paper sets out a plan to build a 30,000-place secure detention estate for people who enter Britain illegally, to be delivered within 12 months of a Restore Britain government taking office. Every detected illegal arrival would be detained until removal. For the public, the paper presents universal detention as the practical way to end the incentive to cross illegally, working alongside the mass-deportations and maritime-border papers.",
    problem:
      "The paper says the existing immigration removal estate is too small for universal detention of new illegal arrivals. It notes that Home Office capacity was about 2,200 places across seven centres in April 2024, rising towards about 3,500, and that the mass-deportations paper’s planned expansion to 15,000 places is intended for the legacy illegal population already here.",
    keyPoints: [
      "The estate would be austere and functional, used only for processing, detention and removal of new illegal arrivals.",
      "Universal detention is presented as a deterrent: illegal entry would cease to offer a practical route into ordinary life in Britain.",
      "The paper is one of three linked policies, with mass deportations and Coastal Command.",
      "Capacity would be able to expand beyond 30,000 if arrivals surge or removals are delayed.",
    ],
    pledges: [
      "Detain every detected illegal entrant on arrival and hold them pending removal.",
      "Build a 30,000-place Illegal Arrivals Detention Estate.",
      "Deliver that capacity within 12 months of programme authorisation.",
      "Keep the ability to expand beyond 30,000 places if needed.",
      "Use army engineers, defence infrastructure bodies and civilian partners under a clear command structure.",
    ],
    summary: [
      "The paper’s starting claim is that illegal entry will stop when Britain stops offering social, economic or practical incentives. Restore Britain would take every detected illegal entrant straight into secure detention and keep them there until removal. The new estate is the physical capacity needed to make that promise real, including when arrivals surge or removals are delayed.",
      "The estate is described as austere and purely functional. It is not a substitute for the other two papers. Mass Deportations deals with people already living in the UK illegally. Restoring Britain’s Maritime Domain proposes Coastal Command to patrol and secure the maritime border. This paper covers new illegal arrivals after they are detected.",
      "Capacity is the core planning problem. The paper says the current removal estate cannot hold every new illegal arrival, and that the 15,000 places planned under the mass-deportations policy are reserved for the legacy population. Additional places are therefore required. The chosen figure is 30,000, with a hard deadline of 12 months from programme authorisation. The paper says the estate must be able to grow beyond 30,000 if occupancy demands it.",
      "Delivery would use a command structure running from Cabinet and the Home Secretary through a senior responsible owner and a national programme director, with the British Army’s engineers, defence infrastructure specialists, civilian contractors and Home Office detention operations. The paper covers candidate locations, construction method, utilities, workforce readiness and the legal framework, including civil-contingency powers where needed.",
      "Success is defined as detention that is certain, secure and sustainable, and as a fall in attempted illegal entries once detention and removal are seen to be automatic. The paper also says spare capacity, as arrival numbers fall, could help manage later changes to the status of some legal migrants. The public-facing promise is that illegal arrival would lead to detention and removal, not to hotels, dispersal or a long wait in the community.",
    ],
  },
  {
    slug: "restoring-britains-maritime-domain",
    title: "Restoring Britain’s Maritime Domain",
    officialTitle: "Restoring Britain’s Maritime Domain",
    category: "order",
    date: "24 September 2026",
    pages: 74,
    readingMinutes: 67,
    audioSeconds: 125,
    pdfPath: "/papers/restoring-britains-maritime-domain.pdf",
    officialUrl:
      "https://www.restorebritain.org.uk/restoring_britain_s_maritime_domain",
    gist: "This paper proposes a new national organisation, UK Borders and Coastal Command, to watch, patrol and secure Britain’s maritime borders. A new Coastal Command would take on the sea domain, while a reformed Border Force would keep land and air duties. For coastal communities and the wider public, the aim is a single service that can stop illegal crossings, enforce the law at sea and still support the Royal Navy in a crisis.",
    problem:
      "The paper says maritime security is split across departments, agencies, contracts and devolved bodies. Assets exist, but they answer to different mandates and budgets. The result, in this account, is a weak picture of what is happening in UK waters and a slow, fragmented response.",
    keyPoints: [
      "UK Borders and Coastal Command would have two branches: Border Force and Coastal Command.",
      "Coastal Command would cover the Territorial Sea, Contiguous Zone and Exclusive Economic Zone.",
      "One Maritime Operating Picture would replace departmental tasking of ships and aircraft.",
      "Personnel would hold the Office of Constable; high-risk work would sit with a Maritime Intervention Group.",
    ],
    pledges: [
      "Create UK Borders and Coastal Command as a unified border-security organisation.",
      "Establish Coastal Command to survey, patrol and secure maritime borders, fisheries and related sea duties.",
      "Build towards about 5,000 paid personnel, plus the existing volunteer rescue network.",
      "Reach initial operating capability at about 18 months and full capability by year four.",
      "Transfer existing maritime spending with the assets; the paper estimates extra running costs of about £0.9–1.0 billion a year at full capability.",
    ],
    summary: [
      "Restore Britain would create UK Borders and Coastal Command with law-enforcement powers over land, air and sea borders, while still allowing legitimate passengers and goods to move. Border Force would keep land and air functions, including the land side of ports. Coastal Command would take the maritime domain: the UK’s sea borders, Territorial Sea, Contiguous Zone and Exclusive Economic Zone.",
      "Coastal Command would combine surveillance, patrol, interception, law enforcement, fisheries enforcement, search and rescue, and pollution response in one permanent service. In peacetime it would operate through the Home Office. In war or a defined national emergency, designated capability would pass under Royal Navy operational control. The paper says the service would be trained and equipped for both roles.",
      "The operational heart of the plan is a Maritime Operating Picture: a live picture built from surveillance, intelligence, harbour reports, patrols, aircraft and uncrewed systems. Ships and aircraft would be tasked by operational need, not by which department owns them. Harbour masters would become statutory partners in recording vessel movements. Policy would stay with specialist authorities; enforcement at sea would move to Coastal Command.",
      "Officers would hold the Office of Constable. A Maritime Intervention Group would handle high-risk boardings so that everyday enforcement does not depend on the Royal Navy. The build would run in stages: a baseline assessment in six months, initial operating capability at about 18 months, and full operating capability by year four. Planned strength is some 5,000 paid personnel plus the volunteer rescue network.",
      "Existing maritime budgets would move with the assets. Extra running costs at full capability are estimated at around £0.9–1.0 billion a year. The paper’s claim is that Britain would gain a permanent civilian maritime force able to secure the nation’s waters day and night, and already deployed around the coast if the Royal Navy needed reinforcement.",
    ],
  },
  {
    slug: "pulling-up-the-drawbridge",
    title: "Pulling Up The Drawbridge",
    officialTitle: "Pulling Up The Drawbridge (Restore Britain’s Red List)",
    category: "order",
    date: "22 December 2026",
    pages: 49,
    readingMinutes: 50,
    audioSeconds: 139,
    pdfPath: "/papers/pulling-up-the-drawbridge.pdf",
    officialUrl: "https://www.restorebritain.org.uk/restore_britain_s_red_list",
    gist: "This paper, published as Restore Britain’s Red List, would replace the current legal immigration system with five colour-coded lists: Ultra-Red, Red, Amber, Green and Ultra-Green. Each country would be placed on a list that decides how hard it is for its nationals to enter. For people already living here, the paper’s stated aim is to end what it calls replacement migration and restore a higher-trust society, with settlement and citizenship becoming rare.",
    problem:
      "The paper argues that legal mass immigration, not only illegal entry, has changed the demographic make-up of Britain without public consent. It says the current system does not discriminate carefully enough between countries, and that student and work routes have been used as a back door to settlement.",
    keyPoints: [
      "Every UN member state would be placed on one of five lists.",
      "Stateless people would be assigned to the Red List as a precaution.",
      "The Home Secretary could move countries between lists, but not at the expense of what the paper calls demographic security.",
      "Even those admitted would almost never gain permanent settlement or citizenship.",
    ],
    pledges: [
      "Introduce Ultra-Red, Red, Amber, Green and Ultra-Green lists covering every country.",
      "Ban almost all visas from Ultra-Red countries, with narrow diplomatic and sporting exceptions.",
      "Impose a near-total ban on work visas from Red List countries, with a nationwide auction capped at 500 work visas a year for roles paying £1 million or more.",
      "Restrict tourist visas from Red List countries to cases where returns agreements are in place.",
      "Cap student visas from Red List countries and limit which universities may use them.",
      "Keep an Ultra-Green route for tightly defined cases, subject to means-testing, with no automatic path to settlement.",
    ],
    summary: [
      "The paper presents legal immigration as the groundwork for the demographic change Restore Britain wants to reverse. It argues that a self-respecting nation must discriminate between countries, and that the Red List is a rejection of what it calls an open-borders free-for-all. The stated goal is to restore a high-trust society, with higher wages, easier access to housing, lower fiscal pressure and greater social cohesion among the claimed benefits of ending replacement migration.",
      "Every country would sit on one of five lists. Ultra-Red would mean a ban on almost all visas, except for diplomats and, at the Home Secretary’s discretion, athletes and support staff travelling for major sporting events, who would have to leave when the work ends. Red would mean a near-total ban on work visas. A small auction, capped at 500 work visas a year across the whole Red List, would be reserved for roles earning £1 million or more, as temporary visas with no route to indefinite leave or citizenship. Tourist visas would depend on returns agreements.",
      "The paper treats parts of the university system as a visa mill and would cap student visas from Red List countries. Amber and Green would be progressively less restrictive, while Ultra-Green would be the narrow route for favoured cases, still subject to strict means-testing. People entering by that route would not be on a path to settlement or citizenship as of right. Stateless individuals would be placed on the Red List by default.",
      "Listing is meant to guide political judgement, not replace it. A country could be moved if overseas interests change, but the paper says demographic security at home comes first. It also says inclusion on a list need not prevent good diplomatic or trade relations. Existing visa routes — visitors, transit, sponsored work, unsponsored work, temporary work, students and family — would be rewritten to fit the lists.",
      "For ordinary readers, the practical meaning is a much smaller legal immigration system, sorted by nationality, with settlement and citizenship treated as exceptional. The paper says Britain would rather resemble low-fertility Japan for a time than become, in its words, ethnically fragmented. The lists are the mechanism for pulling up the drawbridge before any wider reversal of migration is attempted.",
    ],
  },
  {
    slug: "restoring-british-policing",
    title: "Restoring British Policing",
    officialTitle: "Restoring British Policing",
    category: "order",
    date: "1 July 2026",
    pages: 140,
    readingMinutes: 115,
    audioSeconds: 143,
    pdfPath: "/papers/restoring-british-policing.pdf",
    officialUrl: "https://www.restorebritain.org.uk/policing_policy_paper",
    gist: "This paper sets out a full overhaul of policing in England and Wales. It argues that the problem is structure, culture and principle, not simply numbers or money. For the public, the promise is one law for everyone, officers focused on crime and order, and a restored Office of Constable in which each officer is personally answerable for using the law fairly.",
    problem:
      "The paper says public confidence has fallen because burglary, shoplifting and disorder often go unanswered, protests appear to be policed by different standards, and officers fear enforcing the law because of politics or ideology. It also warns that abolishing Police and Crime Commissioners could shift power to mayoral or council structures.",
    keyPoints: [
      "Policing would return to crime prevention, protection of life and property, public order, investigation and public confidence.",
      "The Office of Constable would be restored as an independent legal office, not a role directed by politicians.",
      "A Police Restoration Act would replace drifted legislation and lock in the reforms.",
      "The paper sets fourteen strategic objectives, from training and intelligence to a reserve police force.",
    ],
    pledges: [
      "Pass a Police Restoration Act restoring the Office of Constable and the earlier form of the constable’s oath.",
      "Withdraw the Police Race Action Plan, the Anti-Racism Commitment and related inclusion strategies, replacing them with an Equality Before the Law and Impartial Policing Standard.",
      "Establish Police Accountability Boards while protecting operational independence.",
      "Return training, intelligence, custody, investigation and public-order functions to police ownership.",
      "Give statutory protection to constables who use lawful force correctly.",
      "Build a reserve police force.",
    ],
    summary: [
      "The paper opens with a loss of public confidence. People, it says, see burglary treated as routine, shoplifting unanswered and disorder tolerated. Restore Britain’s principle is one law for everyone, enforced without fear, favour or prejudice. The authors say more officers and more money are not enough if the institution has lost sight of its purpose.",
      "The legal core is the Office of Constable. A constable’s powers come from a sworn oath and warrant, and each officer is personally liable for using them. The paper argues that later reforms, including the Police Reform Act 2002, weakened that independence and changed the oath. A Police Restoration Act would restore the office, repeal drifted provisions, and draw a clear line between democratic oversight and operational command.",
      "Fourteen strategic objectives organise the programme. They include restoring policing to its core purpose; reasserting the Office of Constable; removing politicised and ideological policing; rebuilding the national policing architecture; creating Police Accountability Boards; restoring equality before the law; putting training back under police control; restoring prestige to frontline work; returning key functions to the police; rebuilding intelligence and investigation; strengthening public-order policing; building a reserve; and replacing relevant legislation with the new Act.",
      "On culture, the paper would remove DEI structures, activist-aligned training and contested ideological language from policing. The only lawful concerns would be public safety, crime prevention, investigation, enforcement, public order, evidence, protection of the vulnerable and equality before the law. Inspection and targets would be tested against operational effect. The Strategic Policing Requirement would be replaced by an operational requirement focused on national threats and capability.",
      "For the public, the intended result is a force that answers burglary, theft and disorder, applies the law equally, and supports officers who act lawfully. The paper is long because it allocates tasks, timelines and command responsibilities in appendices. The short version is a return to Peel’s idea of policing by consent, with constables as independent officers of the law rather than agents of political fashion.",
    ],
  },
  {
    slug: "retaking-the-english-castle",
    title: "Retaking the English Castle",
    officialTitle: "Retaking the English Castle",
    category: "order",
    date: "25 February 2026",
    pages: 38,
    readingMinutes: 48,
    audioSeconds: 130,
    pdfPath: "/papers/retaking-the-english-castle.pdf",
    officialUrl:
      "https://www.restorebritain.org.uk/policy_paper_retaking_the_english_castle",
    gist: "This paper is about self-defence and the old idea that an Englishman’s home is his castle. It sets out five legal changes so that law-abiding people can protect themselves, their homes and others without being treated as the offender. For a householder or someone walking home, the aim is a clearer right to resist violence and a lower risk of prosecution for using reasonable force.",
    problem:
      "The paper argues that Britain has fallen into what it calls anarcho-tyranny: serious offenders go free, while law-abiding people are disarmed, can be sued by burglars, and can be prosecuted for speech in their own homes or for defending themselves. It says the state that fails to protect people is quick to punish those who protect themselves.",
    keyPoints: [
      "The five recommendations are presented as precise, inexpensive and requiring no new bureaucracy.",
      "Pepper spray would be legal for law-abiding adults.",
      "Householders would owe no duty of care to a criminal who enters to commit a crime.",
      "Trial by jury would be preserved, especially in self-defence cases.",
    ],
    pledges: [
      "Legalise pepper spray for law-abiding adults by repealing the relevant bans in the Firearms Act 1968 and the Offensive Weapons Act 2019.",
      "Enact the Stanley Amendment to the Occupiers’ Liability Act 1984.",
      "Repeal Scotland’s Hate Crime and Public Order Act 2021 in full, using Westminster’s powers under the Scotland Act 1998.",
      "Preserve trial by jury in all criminal cases, especially those involving self-defence or defence of property.",
      "Require the Attorney General’s personal consent before any prosecution for alleged excessive force in self-defence, at home or in public.",
    ],
    summary: [
      "The paper takes its name from the common-law principle that an Englishman’s home is his castle. Restore Britain says that principle has been dismantled in recent decades, and that five changes could revive it. The authors describe a state that, in their view, disarms the law-abiding while failing to restrain serious offenders.",
      "The first recommendation is to legalise pepper spray for law-abiding adults. The paper says bans under the Firearms Act 1968 and the Offensive Weapons Act 2019 should be repealed, because pepper spray gives women, older people and others a non-lethal means of defence. The second is the Stanley Amendment, first proposed in 1984, which would make clear that a householder owes no duty of care to a criminal who enters with intent to commit a crime. The paper says the current law has allowed injured burglars to sue and councils to order people to remove home security.",
      "The third recommendation is to repeal Scotland’s Hate Crime and Public Order Act 2021 in its entirety. The paper objects that the Act removed the traditional dwelling defence and allows prosecution for speech in the private home. It says Westminster can strike the Act down under the Scotland Act 1998. The fourth is to keep trial by jury in all criminal cases. The paper argues that juries are more willing than professional judges to acquit people who used force to defend themselves or others, and that plans to replace juries with single judges would damage English justice for small administrative savings.",
      "The fifth recommendation is a statutory safeguard: no prosecution for alleged excessive force in self-defence, whether at home or in public, could proceed without the personal consent of the Attorney General. The paper says householder protections added in 2013 have been weakened by later rulings, and that an Attorney General answerable to Parliament is the right gatekeeper against prosecutorial abuse.",
      "The paper stresses that these changes need no new quangos, no extra spending and no treaty change. They are presented as a restoration of ordered freedom: the law-abiding majority should be able to defend home and person, and the courts should not treat the victim as the problem.",
    ],
  },
  {
    slug: "regulating-e-bikes-for-commercial-use",
    title: "Regulating E-Bikes for commercial use",
    officialTitle: "Regulating e-bikes for commercial use",
    category: "order",
    date: "20 October 2026",
    pages: 20,
    readingMinutes: 24,
    audioSeconds: 131,
    pdfPath: "/papers/regulating-e-bikes-for-commercial-use.pdf",
    officialUrl:
      "https://www.restorebritain.org.uk/regulating_e_bikes_for_commercial_use",
    gist: "This paper proposes a licensing regime for e-bikes used to deliver food and other goods. Commercial riders would have to be trained, licensed, insured and identifiable, and platforms would face clearer duties. For pedestrians and other road users, the aim is safer pavements and streets, fewer illegal machines, and a way for the public to report reckless riding.",
    problem:
      "The paper says commercial e-bike delivery has brought dangerous riding, illegally modified bikes, blocked pavements and illegal working. It argues that delivery riders currently enjoy the freedom of cyclists without the licensing and insurance expected of other commercial drivers, while being paid to go as fast as possible.",
    keyPoints: [
      "Leisure cycling and commercial delivery are treated as different activities.",
      "The paper compares commercial e-bike work with taxi and private-hire regulation.",
      "Riders would need a commercial e-bike licence, insurance, training and visible identification.",
      "A public reporting system would allow photographic or video evidence of unlawful riding or parking.",
    ],
    pledges: [
      "Make registration, licensing and taxation mandatory for e-bikes used commercially.",
      "Require commercial riders to pass an annual training programme, carry a licence and insurance, and display registration plates.",
      "Require high-visibility clothing, a helmet showing the rider’s ID number, lights, a bell and certified batteries and kits.",
      "Ban pavement riding except when walking the bike to or from storage, and ban parking that blocks pavements or access.",
      "Limit logged platform work to 12 hours in any 24-hour period, with a 30-minute break after six consecutive hours.",
      "Create a public reporting portal, with penalty notices for breaches and a possible lifetime ban for repeat offenders.",
    ],
    summary: [
      "The paper places commercial e-bikes in the wider shift towards electrified transport and redesigned streets. It argues that blurring the line between road and pavement has created new dangers, especially for pedestrians. E-bikes, it says, are faster, heavier and quieter than ordinary bicycles, yet are often treated as if they were the same.",
      "Current law treats a compliant electrically assisted pedal cycle as a bicycle: no licence, tax or insurance, a 250-watt motor limit and a 15.5 mph assistance limit. Machines outside those rules are mopeds or motorcycles. The paper says government has not distinguished leisure use from commercial use. Delivery riders often work late, under time pressure, and the paper cites estimates of 100,000 to 150,000 riders on major platforms.",
      "Restore Britain would regulate the commercial use, not only the machine. If a bike has any motor and the rider is delivering goods from a provider to a customer, the rider would need training paid for by the rider and renewed yearly, a commercial licence, insurance, registration plates front and rear, and proof that the battery, frame, motor and conversion kit meet CE and UKCA standards. High-visibility clothing, a helmet with the rider’s ID, lights at all times, reflective markings and a bell would be compulsory.",
      "Use would be restricted. Commercial riders could not ride on pavements except to walk the bike to or from storage, could not block pavements, dropped kerbs or disabled access, and would have to obey traffic law. Logged platform work would be capped at 12 hours in 24, with a break after six hours. The paper says these rules are closer to private-hire standards than to leisure cycling.",
      "Enforcement would include a public reporting system. People could submit photos or video of unlawful riding or parking. After automated triage and human review, riders in breach would receive penalty notices, and repeat offenders could face a lifetime ban on commercial e-bike use. The paper’s claim is that streets and pavements should be safe for everyone, and that commercial delivery should be licensed like other paid transport work.",
    ],
  },
];

export function getPaper(slug: string) {
  return papers.find((paper) => paper.slug === slug);
}

export function papersIn(category: CategoryId) {
  return papers.filter((paper) => paper.category === category);
}

export function summaryWordCount(paper: Paper) {
  return paper.summary.join(" ").split(/\s+/).filter(Boolean).length;
}
