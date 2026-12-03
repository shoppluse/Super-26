const QUALITIES_DATA = [
  {
    id: 1,
    sanskrit: "Kripalu",
    english: "Merciful to Everyone",
    essence: "Feeling genuine compassion for conditioned souls forgetting Krishna, seeking their eternal spiritual welfare beyond temporary relief.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 12.13–14", text: "One who is not envious but is a kind friend to all living entities is very dear to Me." },
      sb: { ref: "Srimad-Bhagavatam 5.18.12", text: "In one who has unflinching devotional faith in Krishna, all the good qualities of the demigods consistently manifest." },
      noi: { ref: "Nectar of Instruction, Text 1", text: "A sober person who tolerates the urges of speech, mind, and anger is qualified to make disciples all over the world." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Compassion (kripaluta) heads the twenty-six symptoms of a devotee surrendered to the Supreme Personality of Godhead." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.78", text: "Krishnadasa Kaviraja Goswami begins the list of twenty-six Vaishnava qualities with kripalu—always merciful to every living entity." }
    },
    days: [
      "Day 1 (Hear): Study the 5 verse references and recall Vasudeva Datta's prayer to Lord Chaitanya for the deliverance of all living beings.",
      "Day 2 (Apply): Pray sincerely for the spiritual well-being of someone you find difficult to deal with today.",
      "Day 3 (Realize): Share prasadam, a transcendental verse, or a helpful service without expecting recognition."
    ],
    prompt: "How did your perspective shift when you viewed a difficult person as a spirit soul separated from Krishna?"
  },
  {
    id: 2,
    sanskrit: "Akrta-droha",
    english: "Not Defiant / Friendly to All",
    essence: "Harboring no animosity or desire to quarrel with anyone, remaining non-envious even when provoked.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 11.55", text: "One who is engaged in pure devotional service, free from enmity toward any living being, certainly comes to Me." },
      sb: { ref: "Srimad-Bhagavatam 7.9.43", text: "Prahlada Maharaja prayed for the deliverance of even his envious father Hiranyakashipu without harboring malice." },
      noi: { ref: "Nectar of Instruction, Text 4", text: "Loving exchanges among devotees are nourished by confidential sharing and freedom from fault-finding." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "A devotee never acts as an enemy to any creature, recognizing the Supersoul within every heart." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.78", text: "Akrta-droha signifies that a Vaishnava never initiates hostility or retaliates with hatred." }
    },
    days: [
      "Day 1 (Hear): Read Prahlada Maharaja's response to provocation in Srimad-Bhagavatam Canto 7.",
      "Day 2 (Apply): Refuse to enter any argument, gossip, or defensive debate for the entire day.",
      "Day 3 (Realize): Offer a warm, respectful greeting to someone with whom you recently had friction."
    ],
    prompt: "Where did the urge to defend your ego arise over these three days, and how did you diffuse it?"
  },
  {
    id: 3,
    sanskrit: "Satya-sara",
    english: "Truthful / Fixed in Absolute Truth",
    essence: "Speaking pleasing, beneficial truth rooted in shastra and keeping one's spiritual vows with complete integrity.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 17.15", text: "Austerity of speech consists in speaking words that are truthful, pleasing, beneficial, and not agitating to others." },
      sb: { ref: "Srimad-Bhagavatam 1.17.24", text: "Truthfulness is the last remaining leg of religion in Kali-yuga, upheld by strict adherence to spiritual principles." },
      noi: { ref: "Nectar of Instruction, Text 2", text: "Talking unnecessarily on mundane topics (prajalpa) weakens adherence to the Absolute Truth." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "A Vaishnava is satya-sara—having the Supreme Truth, Krishna, as the sole essence of life." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.78", text: "Truthfulness in a devotee means aligning thought, word, and daily sadhana with guru and shastra." }
    },
    days: [
      "Day 1 (Hear): Reflect on Bhagavad-gita 17.15—how truth must be both accurate and compassionate.",
      "Day 2 (Apply): Eliminate all exaggeration, white lies, and careless promises from your conversations.",
      "Day 3 (Realize): Audit your daily japa and reading vows to ensure complete honesty in your sadhana."
    ],
    prompt: "Did you notice any subtle habit of exaggeration or avoidance of truth in daily conversation?"
  },
  {
    id: 4,
    sanskrit: "Sama",
    english: "Equal to Everyone",
    essence: "Seeing every living being through spiritual vision (panditah sama-darshinah) regardless of external body, status, or species.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 5.18", text: "The humble sages, by virtue of true knowledge, see with equal vision a learned brahmana, a cow, an elephant, a dog, and an outcaste." },
      sb: { ref: "Srimad-Bhagavatam 4.11.13", text: "Dhruva Maharaja was instructed by Manu to see the Supreme Lord residing equally within all moving and nonmoving beings." },
      noi: { ref: "Nectar of Instruction, Text 5", text: "While respecting all living entities equally on the spiritual platform, a devotee associates appropriately according to advancement." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Equipoise toward praise and criticism, friend and stranger, marks a mature practitioner." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.78", text: "Sama denotes steady equilibrium of mind grounded in spiritual equality." }
    },
    days: [
      "Day 1 (Hear): Memorize Bhagavad-gita 5.18 and Srila Prabhupada's explanation of spiritual equality.",
      "Day 2 (Apply): Treat a service worker, stranger, and senior colleague with the exact same attentiveness and dignity.",
      "Day 3 (Realize): Observe your emotional reaction to praise versus criticism without letting either disturb your steadiness."
    ],
    prompt: "How do external labels (status, appearance, familiarity) usually bias how warmly you treat people?"
  },
  {
    id: 5,
    sanskrit: "Nidosa",
    english: "Faultless",
    essence: "Remaining free from duplicity, selfish motives, and offensive behavior by acting purely for Krishna's pleasure.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 9.30", text: "Even if one commits the most abominable action, if engaged in uninterrupted devotional service he is saintly because he is properly situated." },
      sb: { ref: "Srimad-Bhagavatam 11.2.45", text: "A first-class devotee sees the presence of the Lord everywhere and finds no fault in the Lord's arrangement." },
      noi: { ref: "Nectar of Instruction, Text 6", text: "One should not judge a pure Vaishnava by external bodily appearances or minor material calculations." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Surrender to Krishna cleanses the heart of ulterior motives, rendering the devotee nidosa." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.78", text: "Because a Vaishnava serves without selfish ambition, no real fault can stain their character." }
    },
    days: [
      "Day 1 (Hear): Study Srimad-Bhagavatam 11.2.45 on seeing Krishna's hand in every circumstance.",
      "Day 2 (Apply): Fast completely from fault-finding—whenever a critical thought arises, consciously list two good qualities of that person.",
      "Day 3 (Realize): Check your intentions before performing any task: is it for personal credit or genuine service?"
    ],
    prompt: "What happens to your inner peace when you replace fault-finding with appreciation for 48 hours?"
  },
  {
    id: 6,
    sanskrit: "Vadanya",
    english: "Magnanimous",
    essence: "Generous in sharing time, resources, encouragement, and transcendental knowledge without stinginess.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 18.68–69", text: "For one who explains this supreme secret to the devotees, pure devotional service is guaranteed, and no one is dearer to Me." },
      sb: { ref: "Srimad-Bhagavatam 8.19.36", text: "Bali Maharaja gave everything he possessed to Lord Vamanadeva without hesitation." },
      noi: { ref: "Nectar of Instruction, Text 4", text: "Dadati pratigrhnati—offering gifts in charity and accepting gifts in return builds loving devotional bonds." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Magnanimity means giving freely both materially and spiritually to uplift others." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.78", text: "Sri Chaitanya Mahaprabhu exemplified supreme magnanimity by freely distributing Krishna-prema." }
    },
    days: [
      "Day 1 (Hear): Reflect on Sri Chaitanya Mahaprabhu's title 'Maha-vadanyaya'—the most munificent incarnation.",
      "Day 2 (Apply): Give generously of your time, patience, or resources to help someone without calculating return.",
      "Day 3 (Realize): Overlook someone's minor mistake with large-hearted grace instead of pointing it out."
    ],
    prompt: "Where do you tend to hold back—time, patience, praise, or resources—and how did practicing generosity feel?"
  },
  {
    id: 7,
    sanskrit: "Mrdu",
    english: "Mild and Gentle",
    essence: "Possessing a soft, approachable, non-abrasive demeanor in tone, posture, and correction.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 16.2", text: "Nonviolence, truthfulness, freedom from anger, gentleness, and modesty are transcendental qualities of godly nature." },
      sb: { ref: "Srimad-Bhagavatam 1.18.22", text: "True brahminical culture is characterized by mildness and self-restraint even under provocation." },
      noi: { ref: "Nectar of Instruction, Text 1", text: "Controlling the urge of anger allows a devotee to remain gentle in every interaction." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "A devotee's speech and demeanor are soothing rather than harsh or intimidating." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.78", text: "Mrdu indicates softness of heart that avoids causing unnecessary distress to any creature." }
    },
    days: [
      "Day 1 (Hear): Read Bhagavad-gita 16.1–3 and note how gentleness pairs with inner strength.",
      "Day 2 (Apply): Consciously lower your speaking volume and soften your tone during busy or stressful moments.",
      "Day 3 (Realize): If you must give feedback or correction today, frame it with genuine warmth and encouragement."
    ],
    prompt: "How did softening your tone of voice affect the atmosphere around you today?"
  },
  {
    id: 8,
    sanskrit: "Suci",
    english: "Always Clean (Internally & Externally)",
    essence: "Maintaining spotless external hygiene, orderly surroundings, and internal purity through mantra meditation.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 13.8", text: "Cleanliness, steadiness, and self-control are declared by Krishna to be essential items of true knowledge." },
      sb: { ref: "Srimad-Bhagavatam 11.19.36", text: "Internal cleanliness means freedom from attachment and aversion; external cleanliness means regular bathing and neatness." },
      noi: { ref: "Nectar of Instruction, Text 7", text: "Chanting the holy names cleanses the jaundice of material ignorance from the tongue and heart." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "A Vaishnava keeps body, clothing, dwelling, and thoughts pure for the service of the Lord." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.78", text: "Suci encompasses both outward neatness and inward freedom from lust, greed, and envy." }
    },
    days: [
      "Day 1 (Hear): Study Srila Prabhupada's purport on cleanliness in Bhagavad-gita 13.8–12.",
      "Day 2 (Apply): Declutter and clean your study desk, altar, or digital workspace so it reflects clarity and reverence.",
      "Day 3 (Realize): Guard your mind against impure media or negative thoughts, replacing them with attentive japa."
    ],
    prompt: "How does external orderliness in your workspace directly influence your mental focus?"
  },
  {
    id: 9,
    sanskrit: "Akincana",
    english: "Without Material Possessions / Simple Living",
    essence: "Recognizing Krishna as the true proprietor of everything and living simply without possessive attachment.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 5.29", text: "Knowing Me as the ultimate beneficiary and proprietor of all planets, the sage attains peace." },
      sb: { ref: "Srimad-Bhagavatam 1.8.26", text: "Queen Kunti addresses Krishna as akincana-gocara—easily approached by those who are materially exhausted and unattached." },
      noi: { ref: "Nectar of Instruction, Text 2", text: "Atiyahara—over-accumulating beyond one's real needs—destroys devotional focus." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "An akincana devotee uses resources in Krishna's service as a caretaker rather than an owner." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.78", text: "The Six Goswamis of Vrindavan lived as akincana models of voluntary simplicity." }
    },
    days: [
      "Day 1 (Hear): Read Queen Kunti's prayer in Srimad-Bhagavatam 1.8.26 on the beauty of simplicity.",
      "Day 2 (Apply): Practice a 24-hour 'no unnecessary purchases' fast and donate or share an unused item.",
      "Day 3 (Realize): View your tools, device, and home as Krishna's property entrusted to you for service."
    ],
    prompt: "Which material possession or comfort do you feel most possessive about, and how can you dovetail it in service?"
  },
  {
    id: 10,
    sanskrit: "Sarvopakaraka",
    english: "Works for Everyone's Welfare",
    essence: "Dedicating energy to permanent spiritual and holistic upliftment of society rather than narrow self-interest.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 5.25", text: "Those beyond duality, whose minds are engaged within, who are always busy working for the welfare of all living beings, achieve liberation." },
      sb: { ref: "Srimad-Bhagavatam 10.22.35", text: "Krishna praised trees for dedicating their entire existence—leaves, shade, fruit, and wood—to the welfare of others." },
      noi: { ref: "Nectar of Instruction, Text 3", text: "Determination and enthusiasm in devotional service empower a devotee to uplift others." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Genuine welfare work awakens dormant love of God in the hearts of all." },
      cc: { ref: "Sri Chaitanya Charitamrita, Adi 9.41", text: "One who has taken birth in Bharata-varsha should make their life successful and work for the benefit of all others." }
    },
    days: [
      "Day 1 (Hear): Reflect on Sri Chaitanya Mahaprabhu's instruction in CC Adi 9.41 (para-upakara).",
      "Day 2 (Apply): Perform one deliberate act of selfless service today without telling anyone about it.",
      "Day 3 (Realize): Align one of your personal projects or skills so that it genuinely benefits others."
    ],
    prompt: "How can your daily studies, work, or technical skills become an instrument for others' spiritual or practical welfare?"
  },
  {
    id: 11,
    sanskrit: "Santa",
    english: "Very Peaceful",
    essence: "Anchored in unshakable inner tranquility born from full faith in Krishna's protection and control.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 2.70", text: "A person who is not disturbed by the incessant flow of desires—that enter like rivers into the ocean—can alone achieve peace." },
      sb: { ref: "Srimad-Bhagavatam 9.4.18", text: "Ambarisha Maharaja fixed his mind on Krishna's lotus feet, remaining completely peaceful even when cursed by Durvasa Muni." },
      noi: { ref: "Nectar of Instruction, Text 1", text: "Peacefulness is the natural fruit of controlling the six urges of body and mind." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Freedom from material anxieties gives a devotee natural serenity." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.78", text: "Santa signifies complete freedom from mental agitation and restlessness." }
    },
    days: [
      "Day 1 (Hear): Study Bhagavad-gita 2.70–71 and Ambarisha Maharaja's calm response in SB 9.4.",
      "Day 2 (Apply): Take three 2-minute silent pauses today to breathe, chant Hare Krishna, and release urgency.",
      "Day 3 (Realize): When an unexpected delay or plan change occurs, respond with calm acceptance rather than frustration."
    ],
    prompt: "What triggered restlessness in your mind today, and how quickly were you able to return to inner stillness?"
  },
  {
    id: 12,
    sanskrit: "Krishnaika-sarana",
    english: "Exclusively Surrendered to Krishna",
    essence: "Taking sole shelter in Krishna as one's only maintainer, protector, and ultimate goal of life.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 18.66", text: "Abandon all varieties of religion and just surrender unto Me. I shall deliver you from all sinful reactions. Do not fear." },
      sb: { ref: "Srimad-Bhagavatam 11.29.34", text: "A mortal who gives up all fruitive activities and offers themselves fully to Me attains immortality." },
      noi: { ref: "Nectar of Instruction, Text 3", text: "Firm faith (nishchaya) that Krishna will always protect His devotee sustains surrender." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Exclusive surrender (saranagati) is the foundational root from which all 26 qualities blossom." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.79", text: "Krishnaika-sarana is the central defining symptom (svarupa-lakshana) of a pure Vaishnava." }
    },
    days: [
      "Day 1 (Hear): Read the six limbs of surrender (saranagati) described in CC Madhya 22.100.",
      "Day 2 (Apply): Begin each major task today with a conscious prayer offering the effort and outcome to Krishna.",
      "Day 3 (Realize): Identify one worry you are trying to control alone and consciously entrust it to Krishna."
    ],
    prompt: "In which area of life do you still rely solely on your own calculation rather than praying for Krishna's guidance?"
  },
  {
    id: 13,
    sanskrit: "Akama",
    english: "Free from Material Desires",
    essence: "Purifying personal ambitions so that pleasing Krishna replaces craving for prestige, wealth, or sense enjoyment.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 2.55", text: "When a man gives up all varieties of desire for sense gratification and is satisfied in the self alone, he is situated in pure consciousness." },
      sb: { ref: "Srimad-Bhagavatam 2.3.10", text: "Whether one is full of material desires, desireless, or desiring liberation, one should worship the Supreme Lord with intense devotion." },
      noi: { ref: "Nectar of Instruction, Text 2", text: "Greed (laulyam) for material acquisitions is one of the six faults that spoil devotional service." },
      nod: { ref: "Nectar of Devotion, Ch. 1", text: "Pure bhakti (uttama-bhakti) is completely devoid of desires for karma or jnana." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.79", text: "Akama means having no selfish demand apart from rendering loving service." }
    },
    days: [
      "Day 1 (Hear): Reflect on the definition of pure devotion in Nectar of Devotion Chapter 1.",
      "Day 2 (Apply): Notice every impulse to buy, scroll, or seek validation today, and pause before acting on it.",
      "Day 3 (Realize): Transform one personal goal into a devotional offering by defining how it serves a higher purpose."
    ],
    prompt: "Which subtle material desire demanded the most mental energy from you over these three days?"
  },
  {
    id: 14,
    sanskrit: "Aniha",
    english: "Indifferent to Material Acquisitions",
    essence: "Remaining unattached to worldly gain or loss, neither chasing mundane fame nor lamenting its absence.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 12.16", text: "My devotee who is not dependent on the ordinary course of activities, who is pure, expert, and without cares, is very dear to Me." },
      sb: { ref: "Srimad-Bhagavatam 7.13.8", text: "The python-like saint accepts whatever comes of its own accord without straining for worldly accumulation." },
      noi: { ref: "Nectar of Instruction, Text 2", text: "Over-endeavoring for mundane things (prayasah) drains the energy meant for spiritual realization." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Aniha reflects complete contentment in whatever Krishna provides." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.79", text: "A Vaishnava does not hanker for worldly position, remaining absorbed in chanting and service." }
    },
    days: [
      "Day 1 (Hear): Study Srimad-Bhagavatam 7.13 on contentment and freedom from unnecessary worldly struggle.",
      "Day 2 (Apply): Practice gratitude for three ordinary things you already have instead of planning the next upgrade.",
      "Day 3 (Realize): Limit non-essential news and social media consumption to protect your inner contentment."
    ],
    prompt: "What happens to your daily stress level when you stop comparing your progress or possessions with others?"
  },
  {
    id: 15,
    sanskrit: "Sthira",
    english: "Steady and Fixed",
    essence: "Maintaining unwavering consistency in daily sadhana, duties, and vows regardless of mood or weather.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 2.41", text: "Those who are on this path are resolute in purpose, and their aim is one (vyavasayatmika buddhih)." },
      sb: { ref: "Srimad-Bhagavatam 11.2.37", text: "Fearlessness and steadiness arise when one fixes intelligence firmly on the Supreme Lord." },
      noi: { ref: "Nectar of Instruction, Text 3", text: "Patience (dhairya) and determination (utsaha) keep a practitioner steady even when results seem gradual." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Sthira means unshakable fidelity to regulative principles and daily spiritual practice." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.79", text: "Haridasa Thakura's daily vow of chanting 300,000 names exemplifies supreme steadiness." }
    },
    days: [
      "Day 1 (Hear): Read about Haridasa Thakura's unwavering daily vow in Sri Chaitanya Charitamrita.",
      "Day 2 (Apply): Complete your morning routine and primary priority task at the exact scheduled time without delay.",
      "Day 3 (Realize): Maintain full focus during your study or work block without switching tabs or checking notifications."
    ],
    prompt: "Which daily habit anchors your steadiness best when your schedule becomes demanding?"
  },
  {
    id: 16,
    sanskrit: "Vijita-sad-guna",
    english: "Conqueror of the Six Faults",
    essence: "Mastering lust, anger, greed, illusion, madness, and envy through higher spiritual taste.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 3.43", text: "Knowing oneself to be transcendental to the material senses, mind, and intelligence, one should steady the mind by deliberate spiritual intelligence." },
      sb: { ref: "Srimad-Bhagavatam 9.4.20", text: "Ambarisha Maharaja engaged all his senses in Krishna's service, leaving no room for the six enemies." },
      noi: { ref: "Nectar of Instruction, Text 1", text: "Tolerating the urges of speech, mind, anger, tongue, belly, and genitals conquers the six faults." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Sense control in bhakti is achieved not by dry suppression, but by engaging every sense in devotion." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.79", text: "Vijita-sad-guna marks victory over kama, krodha, lobha, moha, mada, and matsarya." }
    },
    days: [
      "Day 1 (Hear): Study Ambarisha Maharaja's engagement of every sense in Srimad-Bhagavatam 9.4.18–20.",
      "Day 2 (Apply): Identify which of the six faults (anger, greed, envy, etc.) tests you most and practice its opposite.",
      "Day 3 (Realize): Engage eyes, ears, hands, and speech actively in constructive study and devotional service."
    ],
    prompt: "Which of the six internal enemies appeared most subtly today, and what higher engagement neutralized it?"
  },
  {
    id: 17,
    sanskrit: "Mita-bhuk",
    english: "Eats Only as Much as Required",
    essence: "Practicing mindful moderation in diet—honoring sanctified prasadam for health and clarity rather than overindulgence.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 6.16–17", text: "There is no possibility of one's becoming a yogi if one eats too much or eats too little, sleeps too much or does not sleep enough." },
      sb: { ref: "Srimad-Bhagavatam 11.8.19", text: "Control of the tongue is the key to conquering all other senses." },
      noi: { ref: "Nectar of Instruction, Text 2", text: "Overeating (atiyahara) dulls intelligence and weakens spiritual alertness." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "A devotee accepts simple, pure prasadam in regulated measure to keep body and mind fit for service." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.79", text: "Mita-bhuk reflects disciplined moderation in eating and resting." }
    },
    days: [
      "Day 1 (Hear): Read Bhagavad-gita 6.16–17 on balanced regulation in eating and sleeping.",
      "Day 2 (Apply): Eat slowly without screens today, stopping at 75% fullness with gratitude.",
      "Day 3 (Realize): Offer your food with prayer before eating and observe how lightness improves your afternoon clarity."
    ],
    prompt: "How did mindful moderation in meals impact your energy and mental alertness?"
  },
  {
    id: 18,
    sanskrit: "Apramatta",
    english: "Not Intoxicated by Illusion / Sober",
    essence: "Remaining spiritually alert, clear-headed, and free from intoxication or infatuation with fleeting power and praise.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 2.69", text: "What is night for all beings is the time of awakening for the self-controlled." },
      sb: { ref: "Srimad-Bhagavatam 1.17.38", text: "Intoxication is one of the four pillars of irreligion that cloud discrimination and truthfulness." },
      noi: { ref: "Nectar of Instruction, Text 1", text: "A dhira (sober person) is undisturbed by illusion and remains awake to eternal reality." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Apramatta means remaining vigilant against maya's distractions at every step." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.79", text: "A Vaishnava is never deluded by false bodily identification or temporary success." }
    },
    days: [
      "Day 1 (Hear): Reflect on Bhagavad-gita 2.69—staying awake to what truly matters.",
      "Day 2 (Apply): Eliminate mindless digital scrolling and passive distraction during your evening hours.",
      "Day 3 (Realize): Perform a conscious evening review of how you invested your time and attention today."
    ],
    prompt: "Where did distraction or mental fog steal your focus today, and how can you stay more vigilant tomorrow?"
  },
  {
    id: 19,
    sanskrit: "Manada",
    english: "Offers Respect to Everyone",
    essence: "Honoring every living being wholeheartedly, recognizing the presence of the Lord within everyone's heart.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 13.8", text: "Humility and pridelessness (amanitvam) are foundational items of transcendental knowledge." },
      sb: { ref: "Srimad-Bhagavatam 3.29.27", text: "One should offer respects to all living beings, knowing that the Supreme Lord has entered their bodies as the Supersoul." },
      noi: { ref: "Nectar of Instruction, Text 5", text: "A devotee offers appropriate respect mentally, verbally, and physically according to each person's spiritual position." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Manada means appreciating the service and sincerity of others without hesitation." },
      cc: { ref: "Sri Chaitanya Charitamrita, Antya 20.21", text: "Amanina manadena—one should be ready to offer all respect to others without expecting any in return." }
    },
    days: [
      "Day 1 (Hear): Meditate on Lord Chaitanya's Siksastakam Verse 3 (amanina manadena).",
      "Day 2 (Apply): Express specific, genuine appreciation to at least three people today—especially those whose efforts go unnoticed.",
      "Day 3 (Realize): Listen with full, undivided attention when someone speaks, without interrupting or checking your phone."
    ],
    prompt: "How did offering deliberate respect change the depth of your conversations today?"
  },
  {
    id: 20,
    sanskrit: "Amani",
    english: "Does Not Desire Respect for Himself",
    essence: "Remaining completely free from hankering for praise, titles, or recognition, deflecting all credit to guru and Krishna.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 16.4", text: "Pride, arrogance, and conceit belong to the demoniac nature and bind the soul." },
      sb: { ref: "Srimad-Bhagavatam 10.14.8", text: "Lord Brahma prayed for even a tiny drop of mercy, giving up all pride in his universal position." },
      noi: { ref: "Nectar of Instruction, Text 1", text: "Freedom from the urge for prestige allows a devotee to remain genuinely humble." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Amani means feeling oneself to be an insignificant servant even when praised by the whole world." },
      cc: { ref: "Sri Chaitanya Charitamrita, Antya 20.21", text: "Thinking oneself lower than a blade of grass and more tolerant than a tree enables constant chanting." }
    },
    days: [
      "Day 1 (Hear): Read Srila Prabhupada's commentary on Siksastakam Verse 3.",
      "Day 2 (Apply): Do good work today without mentioning your contribution or seeking credit.",
      "Day 3 (Realize): Whenever praised today, mentally offer that appreciation to your teachers, parents, and Krishna."
    ],
    prompt: "Did you catch yourself hoping for praise or feeling slighted when overlooked? How did you release it?"
  },
  {
    id: 21,
    sanskrit: "Gambhira",
    english: "Very Grave and Deep",
    essence: "Possessing emotional depth and composure—neither elated by fleeting gains nor shattered by sudden setbacks.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 2.14", text: "Happiness and distress appear and disappear like winter and summer seasons; one must learn to tolerate them without being disturbed." },
      sb: { ref: "Srimad-Bhagavatam 1.19.15", text: "Maharaja Parikshit faced the seven-day curse with deep, ocean-like gravity and spiritual focus." },
      noi: { ref: "Nectar of Instruction, Text 1", text: "Inner gravity prevents impulsive reactions in speech and behavior." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Gambhira compares a devotee's heart to a deep ocean whose surface remains calm despite great depths." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.80", text: "A grave devotee does not broadcast every passing emotion, remaining thoughtful and composed." }
    },
    days: [
      "Day 1 (Hear): Study Maharaja Parikshit's composed response to adversity in Srimad-Bhagavatam 1.19.",
      "Day 2 (Apply): Pause for five seconds before reacting to any surprising news, message, or annoyance today.",
      "Day 3 (Realize): Avoid complaining about minor inconveniences (weather, traffic, delays) for the entire day."
    ],
    prompt: "How did pausing before reacting help you maintain ocean-like composure today?"
  },
  {
    id: 22,
    sanskrit: "Karuna",
    english: "Compassionate",
    essence: "Tender-hearted empathy that feels the distress of others and acts practically to relieve their suffering.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 6.32", text: "He is a perfect yogi who, by comparison to his own self, sees the true equality of all beings in both their happiness and distress." },
      sb: { ref: "Srimad-Bhagavatam 9.21.12", text: "King Rantideva prayed to take upon himself the suffering of all distressed living entities." },
      noi: { ref: "Nectar of Instruction, Text 6", text: "A compassionate Vaishnava looks past external shortcomings to encourage every soul's spiritual spark." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Karuna moves a devotee to share Krishna consciousness even at personal inconvenience." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.80", text: "Compassion is the natural heartbeat of those who understand the temporary nature of material life." }
    },
    days: [
      "Day 1 (Hear): Read King Rantideva's famous prayer of compassion in Srimad-Bhagavatam 9.21.12.",
      "Day 2 (Apply): Reach out to a friend, classmate, or family member who may be carrying silent stress.",
      "Day 3 (Realize): Show kindness to animals, plants, and the environment around you with mindful care."
    ],
    prompt: "Whose silent burden were you able to notice and lighten during these three days?"
  },
  {
    id: 23,
    sanskrit: "Maitra",
    english: "Friendly",
    essence: "Being a sincere, trustworthy well-wisher (suhrdam sarva-bhutanam) who inspires trust and warmth.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 5.29", text: "Krishna is the supreme well-wishing friend (suhrdam) of all living entities, and His devotee reflects that friendliness." },
      sb: { ref: "Srimad-Bhagavatam 10.80.19", text: "Krishna's loving reception of His childhood friend Sudama exemplifies selfless, enduring friendship." },
      noi: { ref: "Nectar of Instruction, Text 4", text: "Six loving exchanges—giving, accepting, revealing one's mind, inquiring confidentially, and honoring prasadam together—define spiritual friendship." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Maitra means wishing everyone genuine success in spiritual life without rivalry." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.80", text: "A devotee is naturally approachable, warm, and encouraging to newcomers and peers alike." }
    },
    days: [
      "Day 1 (Hear): Study the six loving exchanges of devotees in Nectar of Instruction Text 4.",
      "Day 2 (Apply): Initiate a warm, encouraging conversation with someone you haven't spoken to recently.",
      "Day 3 (Realize): Celebrate someone else's achievement wholeheartedly without a trace of comparison."
    ],
    prompt: "How can you practice the six loving exchanges (NOI 4) more intentionally in your daily circle?"
  },
  {
    id: 24,
    sanskrit: "Kavi",
    english: "Poetic / Wise Seer",
    essence: "Seeing the deeper spiritual beauty behind creation and expressing transcendental truth with clarity and grace.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 8.9", text: "One should meditate upon the Supreme Person as the omniscient seer (kavim), older than all, and maintainer of everything." },
      sb: { ref: "Srimad-Bhagavatam 1.1.1", text: "The Supreme Lord imparted Vedic wisdom into the heart of Brahma, the adi-kavi (first seer and poet)." },
      noi: { ref: "Nectar of Instruction, Text 8", text: "The essence of all advice is to utilize one's full time and creativity in glorifying Krishna's names, forms, and pastimes." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Kavi signifies thoughtful insight and aesthetic appreciation of Krishna's creation." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.80", text: "A Vaishnava sees poetry in Krishna's creation rather than dead matter." }
    },
    days: [
      "Day 1 (Hear): Read Srimad-Bhagavatam 1.1.1 and note how spiritual wisdom awakens creative perception.",
      "Day 2 (Apply): Observe nature, sunrise, or a scriptural verse closely and write a short reflection or poem.",
      "Day 3 (Realize): Communicate an idea today with clarity, beauty, and thoughtful structure."
    ],
    prompt: "What glimpse of divine design or beauty did you notice in nature or scripture today?"
  },
  {
    id: 25,
    sanskrit: "Daksa",
    english: "Expert",
    essence: "Executing every responsibility with thoroughness, skill, punctuality, and intelligence as an offering to Krishna.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 2.50", text: "Yoga is the art of all work (yogah karmasu kaushalam)—acting with skill and detachment from fruitive anxiety." },
      sb: { ref: "Srimad-Bhagavatam 11.19.37", text: "Skillfulness (dakshyam) means executing prescribed duties promptly, intelligently, and without laziness." },
      noi: { ref: "Nectar of Instruction, Text 3", text: "Following favorable principles with intelligence leads to mastery in devotional service." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "A devotee is not negligent or sloppy, but manages resources and tasks with excellence." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.80", text: "Rupa and Sanatana Goswamis demonstrated supreme expertise in both administration and scholarship." }
    },
    days: [
      "Day 1 (Hear): Reflect on Bhagavad-gita 2.50—how excellence in work becomes yoga when offered to Krishna.",
      "Day 2 (Apply): Complete your most important technical, academic, or household task to the highest standard without cutting corners.",
      "Day 3 (Realize): Organize your schedule and tools so you waste zero time searching or procrastinating."
    ],
    prompt: "Where did bringing extra care and craftsmanship into a routine task elevate its quality?"
  },
  {
    id: 26,
    sanskrit: "Mauni",
    english: "Silent (Abstaining from Nonsense)",
    essence: "Guarding speech from mundane gossip and harsh words, speaking only what is meaningful, kind, and Krishna-centered.",
    references: {
      bg: { ref: "Bhagavad-gita As It Is 10.38", text: "Of secret things I am silence (maunam), and of the wise I am the wisdom." },
      sb: { ref: "Srimad-Bhagavatam 11.9.10", text: "Control of speech (vag-yama) preserves spiritual energy and prevents unnecessary entanglement." },
      noi: { ref: "Nectar of Instruction, Text 1 & 2", text: "Controlling the urge of speech (vacho-vegam) and avoiding mundane talk (prajalpa) protect bhakti." },
      nod: { ref: "Nectar of Devotion, Ch. 21", text: "Mauni does not mean mute inactivity, but abstaining from frivolous talk while glorifying the Lord." },
      cc: { ref: "Sri Chaitanya Charitamrita, Madhya 22.80", text: "Krishnadasa Kaviraja concludes the 26 qualities with mauni—speaking only what is spiritually beneficial." }
    },
    days: [
      "Day 1 (Hear): Study Nectar of Instruction Text 1 on the urge of speech (vacho-vegam).",
      "Day 2 (Apply): Practice 30 minutes of complete vocal silence today, using the time for reading or reflection.",
      "Day 3 (Realize): Before speaking in any conversation today, ask: 'Is this true, necessary, and kind?'"
    ],
    prompt: "How much mental energy did you conserve by refraining from unnecessary commentary today?"
  }
];

const STORAGE_KEY = "guna_sadhana_state_v1";

const DEFAULT_STATE = {
  selectedId: 1,
  activeId: null,
  activeDay: 1,
  activeBook: "bg",
  completedIds: [],
  checkedSteps: {}, // e.g., { "1-0": true }
  notes: {}         // e.g., { "1": "Personal realization..." }
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch (e) {
    return { ...DEFAULT_STATE };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function getQualityById(id) {
  return QUALITIES_DATA.find((q) => q.id === id) || QUALITIES_DATA[0];
}

function getQualityStatus(id) {
  if (state.completedIds.includes(id)) return "completed";
  if (state.activeId === id) return "active";
  return "unstarted";
}

/* Render 26-Petal SVG Lotus Mandala */
function renderLotus() {
  const svg = document.getElementById("lotusSvg");
  svg.innerHTML = "";

  const cx = 260;
  const cy = 260;
  const total = QUALITIES_DATA.length;
  const angleStep = 360 / total;

  // Outer decorative ring
  const outerRing = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  outerRing.setAttribute("cx", cx);
  outerRing.setAttribute("cy", cy);
  outerRing.setAttribute("r", "246");
  outerRing.setAttribute("fill", "none");
  outerRing.setAttribute("stroke", "#E2E8F0");
  outerRing.setAttribute("stroke-width", "1.5");
  outerRing.setAttribute("stroke-dasharray", "4 4");
  svg.appendChild(outerRing);

  QUALITIES_DATA.forEach((q, idx) => {
    const angle = idx * angleStep - 90;
    const status = getQualityStatus(q.id);
    const isSelected = state.selectedId === q.id;

    let fill = "#F1F5F9";
    let stroke = "#CBD5E1";
    let textColor = "#475569";

    if (status === "active") {
      fill = "#BAE6FD";
      stroke = "#0284C7";
      textColor = "#0369A1";
    } else if (status === "completed") {
      fill = "#0284C7";
      stroke = "#0369A1";
      textColor = "#FFFFFF";
    }

    if (isSelected && status === "unstarted") {
      fill = "#E0F2FE";
      stroke = "#0284C7";
    }

    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("class", "lotus-petal");
    group.setAttribute("transform", `rotate(${angle + 90} ${cx} ${cy})`);
    group.setAttribute("tabindex", "0");
    group.setAttribute("role", "button");
    group.setAttribute("aria-label", `${q.id}. ${q.sanskrit} - ${q.english}`);

    // Petal shape extending upward from center
    const petalPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    petalPath.setAttribute(
      "d",
      `M ${cx} ${cy - 68}
       C ${cx - 21} ${cy - 125}, ${cx - 17} ${cy - 205}, ${cx} ${cy - 236}
       C ${cx + 17} ${cy - 205}, ${cx + 21} ${cy - 125}, ${cx} ${cy - 68} Z`
    );
    petalPath.setAttribute("fill", fill);
    petalPath.setAttribute("stroke", isSelected ? "#0F172A" : stroke);
    petalPath.setAttribute("stroke-width", isSelected ? "2" : "1.2");

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", cx);
    label.setAttribute("y", cy - 196);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("font-size", "10.5");
    label.setAttribute("font-weight", "700");
    label.setAttribute("fill", textColor);
    label.textContent = q.id;

    group.appendChild(petalPath);
    group.appendChild(label);

    group.addEventListener("click", () => {
      state.selectedId = q.id;
      saveState();
      renderAll();
    });

    group.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        state.selectedId = q.id;
        saveState();
        renderAll();
      }
    });

    svg.appendChild(group);
  });

  // Update center badge
  const selectedQuality = getQualityById(state.selectedId);
  document.getElementById("centerNum").textContent = `#${selectedQuality.id}`;
  document.getElementById("centerLabel").textContent = selectedQuality.sanskrit;
}

/* Render Filterable Grid Directory */
function renderDirectory() {
  const grid = document.getElementById("qualityGrid");
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const filter = document.getElementById("statusFilter").value;

  grid.innerHTML = "";

  const filtered = QUALITIES_DATA.filter((q) => {
    const matchesText =
      q.sanskrit.toLowerCase().includes(query) ||
      q.english.toLowerCase().includes(query) ||
      String(q.id) === query;
    const status = getQualityStatus(q.id);
    const matchesStatus = filter === "all" || status === filter;
    return matchesText && matchesStatus;
  });

  filtered.forEach((q) => {
    const status = getQualityStatus(q.id);
    const card = document.createElement("button");
    card.type = "button";
    card.className = `quality-chip ${status} ${state.selectedId === q.id ? "selected" : ""}`;

    const statusLabel =
      status === "completed" ? "Cultivated" : status === "active" ? "Active" : `#${q.id}`;

    card.innerHTML = `
      <span class="chip-top">
        <span>#${q.id}</span>
        <span>${statusLabel}</span>
      </span>
      <span class="chip-sanskrit">${q.sanskrit}</span>
      <span class="chip-english">${q.english}</span>
    `;

    card.addEventListener("click", () => {
      state.selectedId = q.id;
      saveState();
      renderAll();
    });

    grid.appendChild(card);
  });
}

/* Render Active 3-Day Sprint Banner */
function renderActiveSprint() {
  const emptyEl = document.getElementById("sprintEmptyState");
  const activeEl = document.getElementById("sprintActiveState");
  const pill = document.getElementById("overallProgressPill");

  pill.textContent = `${state.completedIds.length} / 26 Cultivated`;

  if (!state.activeId) {
    emptyEl.classList.remove("hidden");
    activeEl.classList.add("hidden");
    return;
  }

  const q = getQualityById(state.activeId);
  emptyEl.classList.add("hidden");
  activeEl.classList.remove("hidden");

  document.getElementById("activeSprintTag").textContent =
    `ACTIVE 3-DAY SPRINT • QUALITY #${q.id} • DAY ${state.activeDay} OF 3`;
  document.getElementById("activeSprintTitle").textContent = `${q.sanskrit} — ${q.english}`;
  document.getElementById("activeSprintEssence").textContent = q.essence;

  document.querySelectorAll(".day-btn").forEach((btn) => {
    const day = Number(btn.dataset.day);
    btn.classList.toggle("active", day === state.activeDay);
  });
}

/* Render Selected Quality Detail Panel */
function renderDetailPanel() {
  const q = getQualityById(state.selectedId);
  const status = getQualityStatus(q.id);

  document.getElementById("detailNumber").textContent = `QUALITY ${String(q.id).padStart(2, "0")} OF 26`;
  document.getElementById("detailTitle").textContent = q.sanskrit;
  document.getElementById("detailSubtitle").textContent = q.english;
  document.getElementById("detailEssence").textContent = q.essence;

  const startBtn = document.getElementById("startFocusBtn");
  if (status === "active") {
    startBtn.textContent = "Currently Active (3-Day Focus)";
    startBtn.disabled = true;
  } else if (status === "completed") {
    startBtn.textContent = "Practice Again (3-Day Focus)";
    startBtn.disabled = false;
  } else {
    startBtn.textContent = "Start 3-Day Focus";
    startBtn.disabled = false;
  }

  // Book Tabs
  document.querySelectorAll(".book-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.book === state.activeBook);
  });
  const refObj = q.references[state.activeBook];
  document.getElementById("verseRef").textContent = refObj.ref;
  document.getElementById("verseText").textContent = refObj.text;

  // 3-Day Protocol Checklist
  const protocolList = document.getElementById("protocolList");
  protocolList.innerHTML = "";
  q.days.forEach((stepText, idx) => {
    const stepKey = `${q.id}-${idx}`;
    const isChecked = Boolean(state.checkedSteps[stepKey]);

    const label = document.createElement("label");
    label.className = `protocol-item ${isChecked ? "checked" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isChecked;
    checkbox.addEventListener("change", () => {
      state.checkedSteps[stepKey] = checkbox.checked;
      saveState();
      renderDetailPanel();
    });

    const content = document.createElement("div");
    const splitIdx = stepText.indexOf(":");
    const dayTag = splitIdx > -1 ? stepText.slice(0, splitIdx) : `Day ${idx + 1}`;
    const bodyText = splitIdx > -1 ? stepText.slice(splitIdx + 1).trim() : stepText;

    content.innerHTML = `
      <span class="protocol-day-badge">${dayTag}</span>
      <span class="protocol-text">${bodyText}</span>
    `;

    label.appendChild(checkbox);
    label.appendChild(content);
    protocolList.appendChild(label);
  });

  // Reflection Journal
  document.getElementById("reflectionPrompt").textContent = `Reflection Prompt: ${q.prompt}`;
  document.getElementById("journalInput").value = state.notes[q.id] || "";
  document.getElementById("saveStatus").textContent = state.notes[q.id]
    ? "Saved in browser storage"
    : "No notes recorded yet";
}

function renderAll() {
  renderActiveSprint();
  renderLotus();
  renderDirectory();
  renderDetailPanel();
}

/* Event Bindings */
document.getElementById("startFocusBtn").addEventListener("click", () => {
  state.activeId = state.selectedId;
  state.activeDay = 1;
  saveState();
  renderAll();
  const q = getQualityById(state.activeId);
  showToast(`Started 3-Day Focus on ${q.sanskrit}`);
});

document.querySelectorAll(".day-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.activeDay = Number(btn.dataset.day);
    saveState();
    renderActiveSprint();
  });
});

document.getElementById("completeCycleBtn").addEventListener("click", () => {
  if (!state.activeId) return;
  const completedId = state.activeId;
  if (!state.completedIds.includes(completedId)) {
    state.completedIds.push(completedId);
  }
  state.activeId = null;
  state.activeDay = 1;
  saveState();
  renderAll();
  const q = getQualityById(completedId);
  showToast(`${q.sanskrit} marked as Cultivated.`);
});

document.querySelectorAll(".book-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    state.activeBook = tab.dataset.book;
    saveState();
    renderDetailPanel();
  });
});

document.getElementById("saveJournalBtn").addEventListener("click", () => {
  const val = document.getElementById("journalInput").value.trim();
  state.notes[state.selectedId] = val;
  saveState();
  document.getElementById("saveStatus").textContent = "Saved just now";
  showToast("Reflection note saved.");
});

document.getElementById("randomDrawBtn").addEventListener("click", () => {
  const unstarted = QUALITIES_DATA.filter((q) => !state.completedIds.includes(q.id));
  const pool = unstarted.length > 0 ? unstarted : QUALITIES_DATA;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  state.selectedId = pick.id;
  state.activeId = pick.id;
  state.activeDay = 1;
  saveState();
  renderAll();
  showToast(`Drawn #${pick.id} ${pick.sanskrit} for your 3-day focus.`);
});

document.getElementById("shareCardBtn").addEventListener("click", async () => {
  const q = getQualityById(state.selectedId);
  const ref = q.references[state.activeBook];
  const note = state.notes[q.id] ? `\nMy Realization: ${state.notes[q.id]}` : "";
  const summary = `Guna-Sadhana (3-Day Quality Practice)\nQuality #${q.id}: ${q.sanskrit} — ${q.english}\n${ref.ref}: "${ref.text}"${note}`;

  try {
    await navigator.clipboard.writeText(summary);
    showToast("Study card copied to clipboard.");
  } catch (e) {
    showToast("Unable to copy automatically.");
  }
});

document.getElementById("exportDataBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "guna-sadhana-journal.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Journal exported as JSON.");
});

document.getElementById("searchInput").addEventListener("input", renderDirectory);
document.getElementById("statusFilter").addEventListener("change", renderDirectory);

// Initialize App
renderAll();
