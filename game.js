/**
 * TRADER OF THE ARABIAN SEA
 * An Islamic Golden Age Trading Simulation
 * 
 * Experience the rise of Islam as a merchant traversing the Arabian Sea.
 * Learn the principles of honest trade, charity, and faith.
 */

// ==================== GAME DATA ====================

const CITIES = {
    mecca: {
        name: 'Mecca',
        nameArabic: 'مكة',
        description: 'The Sacred City, heart of trade and pilgrimage',
        icon: '<i class="fa-solid fa-kaaba"></i>',
        baseGoods: ['frankincense', 'myrrh', 'dates', 'leather'],
        specialGoods: ['zamzam_water'],
        priceModifier: 1.0,
        isCoastal: false
    },
    medina: {
        name: 'Medina',
        nameArabic: 'المدينة',
        description: 'City of Light, center of learning',
        icon: '<i class="fa-solid fa-mosque"></i>',
        baseGoods: ['dates', 'grain', 'pottery', 'textiles'],
        specialGoods: ['manuscripts'],
        priceModifier: 0.95,
        isCoastal: false
    },
    aden: {
        name: 'Aden',
        nameArabic: 'عدن',
        description: 'Gateway to the Indian Ocean trade',
        icon: '<i class="fa-solid fa-anchor"></i>',
        baseGoods: ['spices', 'silk', 'pearls', 'incense'],
        specialGoods: ['indian_gems'],
        priceModifier: 1.1,
        isCoastal: true
    },
    basra: {
        name: 'Basra',
        nameArabic: 'البصرة',
        description: 'Pearl of the Gulf, gateway to Persia',
        icon: '<i class="fa-solid fa-water"></i>',
        baseGoods: ['pearls', 'dates', 'fish', 'carpets'],
        specialGoods: ['persian_silk'],
        priceModifier: 1.05,
        isCoastal: true
    },
    muscat: {
        name: 'Muscat',
        nameArabic: 'مسقط',
        description: 'Ancient port of the Omani coast',
        icon: '<i class="fa-solid fa-sailboat"></i>',
        baseGoods: ['fish', 'frankincense', 'copper', 'dates'],
        specialGoods: ['omani_silver'],
        priceModifier: 1.0,
        isCoastal: true
    },
    jeddah: {
        name: 'Jeddah',
        nameArabic: 'جدة',
        description: 'Port of pilgrims, gateway to Mecca',
        icon: '<i class="fa-solid fa-ship"></i>',
        baseGoods: ['grain', 'textiles', 'spices', 'pottery'],
        specialGoods: ['african_ivory'],
        priceModifier: 1.15,
        isCoastal: true
    },
    sanaa: {
        name: "Sana'a",
        nameArabic: 'صنعاء',
        description: 'Ancient highland city of Yemen',
        icon: '<i class="fa-solid fa-mountain"></i>',
        baseGoods: ['coffee', 'honey', 'incense', 'textiles'],
        specialGoods: ['yemeni_coffee'],
        priceModifier: 0.9,
        isCoastal: false
    },
    damascus: {
        name: 'Damascus',
        nameArabic: 'دمشق',
        description: 'Ancient crossroads of civilizations',
        icon: '<i class="fa-solid fa-landmark"></i>',
        baseGoods: ['steel', 'textiles', 'glass', 'olive_oil'],
        specialGoods: ['damascus_steel'],
        priceModifier: 1.2,
        isCoastal: false
    }
};

const GOODS = {
    // Basic Trade Goods
    frankincense: { name: 'Frankincense', basePrice: 15, weight: 1, category: 'incense' },
    myrrh: { name: 'Myrrh', basePrice: 20, weight: 1, category: 'incense' },
    dates: { name: 'Dates', basePrice: 5, weight: 2, category: 'food' },
    grain: { name: 'Grain', basePrice: 4, weight: 3, category: 'food' },
    leather: { name: 'Leather', basePrice: 12, weight: 2, category: 'material' },
    textiles: { name: 'Textiles', basePrice: 18, weight: 1, category: 'cloth' },
    pottery: { name: 'Pottery', basePrice: 8, weight: 3, category: 'crafts' },
    spices: { name: 'Spices', basePrice: 35, weight: 1, category: 'luxury' },
    silk: { name: 'Silk', basePrice: 50, weight: 1, category: 'luxury' },
    pearls: { name: 'Pearls', basePrice: 80, weight: 0.5, category: 'luxury' },
    incense: { name: 'Incense', basePrice: 25, weight: 1, category: 'incense' },
    fish: { name: 'Dried Fish', basePrice: 6, weight: 2, category: 'food' },
    copper: { name: 'Copper', basePrice: 22, weight: 4, category: 'metal' },
    carpets: { name: 'Carpets', basePrice: 45, weight: 3, category: 'luxury' },
    steel: { name: 'Steel', basePrice: 40, weight: 4, category: 'metal' },
    glass: { name: 'Glass', basePrice: 30, weight: 2, category: 'crafts' },
    olive_oil: { name: 'Olive Oil', basePrice: 15, weight: 2, category: 'food' },
    honey: { name: 'Honey', basePrice: 20, weight: 2, category: 'food' },
    coffee: { name: 'Coffee', basePrice: 40, weight: 1, category: 'luxury' },
    
    // Special/Rare Goods
    zamzam_water: { name: 'Zamzam Water', basePrice: 100, weight: 1, category: 'sacred', special: true },
    manuscripts: { name: 'Manuscripts', basePrice: 120, weight: 1, category: 'knowledge', special: true },
    indian_gems: { name: 'Indian Gems', basePrice: 200, weight: 0.5, category: 'luxury', special: true },
    persian_silk: { name: 'Persian Silk', basePrice: 150, weight: 1, category: 'luxury', special: true },
    omani_silver: { name: 'Omani Silver', basePrice: 180, weight: 2, category: 'metal', special: true },
    african_ivory: { name: 'African Ivory', basePrice: 250, weight: 3, category: 'luxury', special: true },
    yemeni_coffee: { name: 'Yemeni Coffee', basePrice: 90, weight: 1, category: 'luxury', special: true },
    damascus_steel: { name: 'Damascus Steel', basePrice: 300, weight: 3, category: 'metal', special: true }
};

const SHIPS = {
    none: { name: 'No Ship', capacity: 0, speed: 0, cost: 0 },
    dhow_small: { name: 'Small Dhow', capacity: 20, speed: 1, cost: 200, description: 'A modest trading vessel' },
    dhow_medium: { name: 'Trading Dhow', capacity: 50, speed: 1.2, cost: 500, description: 'A reliable merchant ship' },
    dhow_large: { name: 'Large Dhow', capacity: 100, speed: 1.5, cost: 1200, description: 'A grand vessel for serious trade' },
    sambuk: { name: 'Sambuk', capacity: 150, speed: 2, cost: 2500, description: 'The finest ship of the Arabian Sea' }
};

const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];

const HISTORICAL_EVENTS = {
    610: {
        season: 'Summer',
        title: 'The First Revelation',
        text: 'In the cave of Hira, near Mecca, a merchant named Muhammad receives the first verses of divine revelation. Word spreads quietly among the people. A new faith is beginning to take root.',
        effect: { faith: 5 }
    },
    613: {
        season: 'Spring',
        title: 'Public Preaching Begins',
        text: 'The message of Islam is now being preached openly in Mecca. The wealthy merchants of Quraysh grow concerned about this new teaching that speaks of equality and charity.',
        effect: { faith: 3 }
    },
    615: {
        season: 'Autumn',
        title: 'Migration to Abyssinia',
        text: 'Persecution of the early Muslims intensifies. Many believers migrate to the Christian kingdom of Abyssinia, where the just king Negus grants them protection.',
        effect: {}
    },
    619: {
        season: 'Summer',
        title: 'Year of Sorrow',
        text: 'The Prophet loses both his beloved wife Khadijah and his protective uncle Abu Talib. These losses bring great hardship to the Muslim community.',
        effect: { faith: 2 }
    },
    620: {
        season: 'Spring',
        title: 'The Night Journey',
        text: 'Miraculous reports spread of the Prophet\'s night journey to Jerusalem and ascent through the heavens. The five daily prayers are established.',
        effect: { faith: 10, pillar_salat: 20 }
    },
    622: {
        season: 'Summer',
        title: 'The Hijra - Migration to Medina',
        text: 'The Muslim community migrates from Mecca to Medina, marking the beginning of the Islamic calendar. A new era has begun. Trade routes are shifting.',
        effect: { faith: 15 }
    },
    624: {
        season: 'Spring',
        title: 'Fasting of Ramadan Ordained',
        text: 'The month of Ramadan is established as a time of fasting from dawn to sunset. Muslims around the world will observe this sacred month.',
        effect: { faith: 10, pillar_sawm: 25 }
    },
    625: {
        season: 'Winter',
        title: 'Zakat Becomes Obligatory',
        text: 'Giving charity (zakat) to purify one\'s wealth becomes an obligation for all Muslims who are able. The poor and needy must be cared for.',
        effect: { faith: 10, pillar_zakat: 25 }
    },
    628: {
        season: 'Spring',
        title: 'Treaty of Hudaybiyyah',
        text: 'A peace treaty is signed with the Quraysh of Mecca, allowing Muslims to perform pilgrimage. Trade flourishes during this time of peace.',
        effect: { reputation: 10 }
    },
    630: {
        season: 'Winter',
        title: 'The Liberation of Mecca',
        text: 'Mecca is peacefully opened to Islam. The Kaaba is cleansed of idols and rededicated to the worship of the One God. Hajj becomes a pillar of the faith.',
        effect: { faith: 20, pillar_hajj: 30 }
    },
    632: {
        season: 'Spring',
        title: 'The Farewell Pilgrimage',
        text: 'The Prophet performs his final pilgrimage and delivers his farewell sermon, establishing the principles of equality, justice, and the rights of all people.',
        effect: { faith: 15, pillar_hajj: 20 }
    },
    632.5: {
        season: 'Summer',
        title: 'The Prophet Passes',
        text: 'The Prophet Muhammad, peace be upon him, returns to his Lord. The Muslim community mourns but the faith continues to spread across the lands.',
        effect: { faith: 10 }
    },
    634: {
        season: 'Autumn',
        title: 'Expansion of Trade Routes',
        text: 'Under the Rashidun Caliphate, trade routes expand dramatically. Muslim merchants travel further than ever before, bringing goods and faith to new lands.',
        effect: { reputation: 15 }
    },
    642: {
        season: 'Summer',
        title: 'Egypt Joins the Caliphate',
        text: 'Egypt comes under Muslim rule, opening vast new trade opportunities along the Nile and Mediterranean. Alexandria becomes a center of learning.',
        effect: { reputation: 10 }
    },
    650: {
        season: 'Winter',
        title: 'Compilation of the Quran',
        text: 'The Quran is compiled into a single, standardized text under Caliph Uthman, preserving the divine revelation for all generations.',
        effect: { faith: 15 }
    }
};

// ==================== RANDOM EVENTS ====================

const RANDOM_EVENTS = [
    // Trade Events
    {
        id: 'merchant_offer',
        title: 'A Traveling Merchant',
        text: 'A merchant from distant lands offers you a chance to buy rare goods at a special price. However, he seems eager to sell quickly...',
        conditions: { minGold: 50 },
        choices: [
            {
                text: 'Accept the deal',
                label: 'Buy the goods',
                effect: { gold: -50, addItem: 'spices', quantity: 3, reputation: -5 },
                outcome: 'You purchase the goods. Later, you discover they are of lesser quality than promised. A lesson in caution.'
            },
            {
                text: 'Politely decline',
                label: 'Decline',
                effect: { reputation: 5 },
                outcome: 'You decline respectfully. The merchant shrugs and moves on. Your caution preserves your reputation.'
            },
            {
                text: 'Negotiate a fair price after inspection',
                label: 'Inspect first',
                effect: { gold: -30, addItem: 'spices', quantity: 2 },
                outcome: 'You carefully inspect the goods and negotiate a fair price. Both parties leave satisfied with an honest deal.'
            }
        ]
    },
    {
        id: 'usury_temptation',
        title: 'An Offer of Easy Money',
        text: 'A wealthy moneylender approaches you: "I can lend you gold at interest. Pay back more later, use the money now to grow your business."',
        conditions: {},
        choices: [
            {
                text: 'Accept the loan with interest (riba)',
                label: 'Accept (Haram)',
                effect: { gold: 100, faith: -20, reputation: -10 },
                outcome: 'You take the loan, but the weight of riba (usury) burdens your conscience. Interest-based lending is forbidden in Islam, for it exploits those in need.'
            },
            {
                text: 'Firmly refuse the offer',
                label: 'Refuse',
                effect: { faith: 10, reputation: 5 },
                outcome: '"I do not deal in riba," you reply. The moneylender scoffs, but you walk away with your faith intact. Allah provides for those who are patient.'
            },
            {
                text: 'Suggest a profit-sharing partnership instead',
                label: 'Offer Mudarabah',
                effect: { faith: 5, reputation: 10 },
                outcome: 'You propose a mudarabah - a profit-sharing arrangement that is halal. The moneylender is intrigued by this ethical alternative.'
            }
        ]
    },
    {
        id: 'poor_beggar',
        title: 'A Beggar at the Market',
        text: 'A poor family approaches you in the market. The father explains they have not eaten in days and asks for any help you can give.',
        conditions: { minGold: 10 },
        choices: [
            {
                text: 'Give them generous charity (sadaqah)',
                label: 'Give 20 dinars',
                effect: { gold: -20, faith: 15, pillar_zakat: 10, reputation: 10 },
                outcome: 'You give generously, remembering that charity purifies wealth. The family prays for your success, and your heart feels light.'
            },
            {
                text: 'Give a modest amount',
                label: 'Give 5 dinars',
                effect: { gold: -5, faith: 5, pillar_zakat: 3 },
                outcome: 'You give what you can spare. Every act of kindness, no matter how small, is recorded.'
            },
            {
                text: 'Apologize and walk away',
                label: 'Walk away',
                effect: { faith: -5 },
                outcome: 'You hurry past, avoiding their eyes. A small voice reminds you of the verse: "And as for the beggar, do not repel."'
            },
            {
                text: 'Offer them work helping with your goods',
                label: 'Offer work',
                effect: { gold: -10, faith: 10, reputation: 15 },
                outcome: 'You offer the father honest work, preserving his dignity while providing for his family. He thanks you profusely and proves to be a reliable helper.'
            }
        ]
    },
    {
        id: 'dishonest_scale',
        title: 'A Crooked Scale',
        text: 'While trading, you notice another merchant using scales that cheat customers. He offers to share his "extra profits" with you if you stay silent.',
        conditions: {},
        choices: [
            {
                text: 'Accept the bribe and stay silent',
                label: 'Accept bribe',
                effect: { gold: 30, faith: -25, reputation: -20 },
                outcome: 'You take the money, but the Prophet\'s words echo: "Whoever cheats us is not one of us." Your conscience is heavy.'
            },
            {
                text: 'Refuse and warn the customers',
                label: 'Warn others',
                effect: { faith: 20, reputation: 25 },
                outcome: 'You refuse and alert the customers. The cheating merchant is exposed, and the market elder commends your integrity.'
            },
            {
                text: 'Refuse but say nothing',
                label: 'Stay silent',
                effect: { faith: -5 },
                outcome: 'You refuse the bribe but walk away. Silence in the face of injustice weighs on your heart.'
            }
        ]
    },
    {
        id: 'storm_at_sea',
        title: 'Storm Approaching',
        text: 'Dark clouds gather on the horizon. An experienced sailor warns that a powerful storm is coming. Do you risk the voyage or wait?',
        conditions: { hasShip: true },
        choices: [
            {
                text: 'Trust in Allah and set sail',
                label: 'Set sail',
                effect: { random: true, outcomes: [
                    { probability: 0.4, gold: 50, text: 'By Allah\'s mercy, you navigate through safely and find excellent trading conditions!' },
                    { probability: 0.6, health: -30, gold: -40, text: 'The storm batters your ship. You lose cargo and barely survive. Perhaps patience would have been wiser.' }
                ]},
                outcome: ''
            },
            {
                text: 'Wait for better conditions',
                label: 'Wait',
                effect: {},
                outcome: 'You wait patiently. The storm passes after two days, and you set sail in safety. "Tie your camel, then trust in Allah."'
            }
        ]
    },
    {
        id: 'prayer_time',
        title: 'The Call to Prayer',
        text: 'The adhan rings out across the city. It is time for prayer, but you are in the middle of an important negotiation.',
        conditions: { minYear: 620 },
        choices: [
            {
                text: 'Excuse yourself to pray',
                label: 'Pray first',
                effect: { faith: 10, pillar_salat: 5 },
                outcome: 'You excuse yourself respectfully. When you return, the other merchant remarks on your devotion, and the negotiation concludes favorably.'
            },
            {
                text: 'Continue the negotiation',
                label: 'Continue',
                effect: { gold: 20, faith: -10, pillar_salat: -5 },
                outcome: 'You close the deal, but miss the prayer. The gold feels heavy in your hand. "Prayer is better than sleep, prayer is better than profit."'
            },
            {
                text: 'Invite the other merchant to pray with you',
                label: 'Invite to pray',
                effect: { faith: 15, pillar_salat: 8, reputation: 10 },
                outcome: 'The merchant joins you in prayer. Afterward, your bond of brotherhood makes the negotiation smooth and blessed.'
            }
        ]
    },
    {
        id: 'ramadan_fasting',
        title: 'The Month of Ramadan',
        text: 'The blessed month of Ramadan has begun. The fast from dawn to sunset will test your endurance, especially while trading.',
        conditions: { minYear: 624 },
        choices: [
            {
                text: 'Fast with devotion',
                label: 'Observe the fast',
                effect: { health: -5, faith: 20, pillar_sawm: 15 },
                outcome: 'You fast with patience and gratitude. The hunger reminds you of those less fortunate. Your spirit feels renewed.'
            },
            {
                text: 'Make excuses and eat in secret',
                label: 'Break the fast',
                effect: { health: 5, faith: -20, pillar_sawm: -10 },
                outcome: 'You eat when no one is watching, but Allah sees all. The food tastes bitter with shame.'
            },
            {
                text: 'Fast and give extra charity',
                label: 'Fast and give',
                effect: { gold: -25, health: -5, faith: 30, pillar_sawm: 20, pillar_zakat: 10 },
                outcome: 'You fast and give generously to feed the poor at iftar. The community praises your generosity.'
            }
        ]
    },
    {
        id: 'hajj_opportunity',
        title: 'Journey to Mecca',
        text: 'The season of Hajj approaches. Muslims from all corners of the world are traveling to perform the sacred pilgrimage.',
        conditions: { minYear: 630, minGold: 100 },
        choices: [
            {
                text: 'Undertake the pilgrimage',
                label: 'Perform Hajj',
                effect: { gold: -100, faith: 50, pillar_hajj: 100, reputation: 20 },
                outcome: 'You join the sea of pilgrims circling the Kaaba. Standing on Arafat, you feel the unity of all believers. Your sins feel washed away.'
            },
            {
                text: 'Postpone - focus on business',
                label: 'Postpone',
                effect: { gold: 30 },
                outcome: 'You choose to continue trading. The caravan departs without you. Perhaps next year, insha\'Allah.'
            },
            {
                text: 'Help others afford the journey',
                label: 'Sponsor pilgrims',
                effect: { gold: -80, faith: 40, pillar_zakat: 20, reputation: 25 },
                outcome: 'You sponsor several poor Muslims who could not otherwise afford Hajj. Their prayers for you are worth more than gold.'
            }
        ]
    },
    {
        id: 'family_proposal',
        title: 'A Marriage Proposal',
        text: 'A respected family approaches you about their daughter. She is known for her piety and intelligence. Marriage would bring stability and responsibility.',
        conditions: { notMarried: true, minAge: 20, minGold: 50 },
        choices: [
            {
                text: 'Accept the proposal',
                label: 'Accept',
                effect: { gold: -50, married: true, faith: 10, reputation: 15 },
                outcome: 'You pay the mahr (dowry) and the nikah is performed. May your union be blessed with love and righteous children.'
            },
            {
                text: 'Politely decline for now',
                label: 'Decline',
                effect: { reputation: -5 },
                outcome: 'You decline respectfully, explaining you are not yet ready. The family accepts your decision gracefully.'
            }
        ]
    },
    {
        id: 'child_born',
        title: 'A New Life',
        text: 'Your wife has given birth! A healthy child has joined your family. This is a great blessing from Allah.',
        conditions: { married: true },
        choices: [
            {
                text: 'Celebrate and give thanks',
                label: 'Celebrate',
                effect: { gold: -20, faith: 15, children: 1, reputation: 10 },
                outcome: 'You host a modest aqiqah feast and give charity in gratitude. The adhan is whispered in the newborn\'s ear. Alhamdulillah!'
            },
            {
                text: 'Give generously to the poor in gratitude',
                label: 'Give charity',
                effect: { gold: -50, faith: 25, children: 1, pillar_zakat: 15, reputation: 20 },
                outcome: 'You distribute food and gifts to the poor, sharing your joy with the community. The blessings multiply.'
            }
        ]
    },
    {
        id: 'illness',
        title: 'Fever Strikes',
        text: 'You have fallen ill with a fever. The local physician offers treatment, but it is expensive.',
        conditions: {},
        choices: [
            {
                text: 'Pay for medical treatment',
                label: 'Seek treatment',
                effect: { gold: -30, health: 40 },
                outcome: 'The physician\'s remedies help. Within days, you are recovering. "Make use of medical treatment, for Allah has not created a disease without creating a cure."'
            },
            {
                text: 'Rest and trust in Allah\'s healing',
                label: 'Rest and pray',
                effect: { health: 20, faith: 5 },
                outcome: 'You rest, pray, and trust in Allah. Gradually, your strength returns, though recovery is slow.'
            },
            {
                text: 'Push through and keep working',
                label: 'Keep working',
                effect: { health: -20, gold: 20 },
                outcome: 'You force yourself to work through the illness. You earn some gold but your condition worsens.'
            }
        ]
    },
    {
        id: 'scholarly_debate',
        title: 'A Scholar\'s Question',
        text: 'A learned scholar engages you in discussion about faith and ethics in trade. He asks your thoughts on wealth and righteousness.',
        conditions: {},
        choices: [
            {
                text: '"Wealth is a test from Allah"',
                label: 'Wealth is a test',
                effect: { faith: 10, wisdom: 1 },
                outcome: 'The scholar nods approvingly. "Indeed, wealth can be a means to paradise or hellfire, depending on how it is earned and spent."'
            },
            {
                text: '"The best wealth is that shared with others"',
                label: 'Sharing is best',
                effect: { faith: 10, pillar_zakat: 5, wisdom: 1 },
                outcome: '"Well spoken," the scholar replies. "The Prophet said: The upper hand (the giver) is better than the lower hand (the receiver)."'
            },
            {
                text: 'Ask to learn more from him',
                label: 'Ask to learn',
                effect: { faith: 5, wisdom: 2 },
                outcome: 'The scholar spends hours teaching you about the principles of halal trade, honest dealing, and purification of wealth.'
            }
        ]
    },
    {
        id: 'pirates',
        title: 'Pirates Spotted!',
        text: 'Pirates have been spotted near the trade routes! Other merchants are paying for armed escorts.',
        conditions: { hasShip: true },
        choices: [
            {
                text: 'Hire armed guards',
                label: 'Hire guards',
                effect: { gold: -40 },
                outcome: 'You hire experienced guards. The journey passes without incident, your cargo safe.'
            },
            {
                text: 'Travel with other merchants for safety',
                label: 'Travel in convoy',
                effect: { gold: -15, reputation: 5 },
                outcome: 'You join a convoy of merchants. There is safety in numbers, and you make new trading contacts.'
            },
            {
                text: 'Risk traveling alone',
                label: 'Travel alone',
                effect: { random: true, outcomes: [
                    { probability: 0.3, text: 'You slip past undetected, saving money!' },
                    { probability: 0.7, gold: -60, health: -10, text: 'Pirates intercept your ship! You lose cargo and barely escape with your life.' }
                ]},
                outcome: ''
            }
        ]
    },
    {
        id: 'business_partner',
        title: 'Partnership Opportunity',
        text: 'A wealthy merchant proposes a mudarabah partnership: he will provide capital, you provide labor, and profits will be shared fairly.',
        conditions: { minReputation: 40 },
        choices: [
            {
                text: 'Accept the partnership',
                label: 'Accept',
                effect: { gold: 75, reputation: 10 },
                outcome: 'You form a halal business partnership. Working together, you both prosper through honest trade.'
            },
            {
                text: 'Decline - prefer independence',
                label: 'Decline',
                effect: {},
                outcome: 'You prefer to work independently. The merchant understands and wishes you well.'
            },
            {
                text: 'Propose different terms',
                label: 'Negotiate',
                effect: { gold: 50, reputation: 5, bargaining: 1 },
                outcome: 'You negotiate terms more favorable to you. The merchant agrees, respecting your business acumen.'
            }
        ]
    },
    {
        id: 'shahada_moment',
        title: 'The Declaration of Faith',
        text: 'You have been learning about Islam. A wise imam asks if you are ready to declare the Shahada - the testimony of faith.',
        conditions: { minFaith: 30, pillar_shahada_incomplete: true },
        choices: [
            {
                text: 'Declare: "La ilaha illallah, Muhammadur rasulullah"',
                label: 'Declare Shahada',
                effect: { faith: 50, pillar_shahada: 100 },
                outcome: 'You bear witness that there is no god but Allah, and Muhammad is His messenger. Tears of joy flow as the community embraces you as a brother in faith.'
            },
            {
                text: 'Ask for more time to learn',
                label: 'More time',
                effect: { faith: 5 },
                outcome: '"Take the time you need," the imam says kindly. "Faith must come from sincere conviction, not haste."'
            }
        ]
    }
];

// ==================== GAME STATE ====================

const game = {
    state: {
        // Player
        name: 'Merchant',
        birthplace: 'mecca',
        age: 25,
        startingYear: 610,
        trait: 'merchant',
        
        // Resources
        gold: 100,
        health: 100,
        maxHealth: 100,
        reputation: 50,
        faith: 0,
        
        // Time
        year: 610,
        season: 0, // 0-3
        turnCount: 0,
        
        // Location
        currentCity: 'mecca',
        
        // Five Pillars Progress (0-100)
        pillars: {
            shahada: 0,
            salat: 0,
            zakat: 0,
            sawm: 0,
            hajj: 0
        },
        
        // Skills (0-10)
        skills: {
            bargaining: 1,
            seamanship: 1,
            wisdom: 1,
            languages: 1
        },
        
        // Inventory
        inventory: {},
        
        // Ship
        ship: 'none',
        
        // Family
        married: false,
        spouseName: '',
        children: 0,
        
        // Game State
        isGameOver: false,
        lifeLog: [],
        processedHistoricalEvents: [],
        currentEvent: null
    },
    
    // ==================== INITIALIZATION ====================
    
    init() {
        this.setupEventListeners();
        this.showScreen('title-screen');
    },
    
    setupEventListeners() {
        // Birthplace selection
        document.querySelectorAll('.birthplace-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.birthplace-btn').forEach(b => b.classList.remove('selected'));
                e.currentTarget.classList.add('selected');
                this.state.birthplace = e.currentTarget.dataset.city;
            });
        });
    },
    
    // ==================== SCREEN MANAGEMENT ====================
    
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
        }
        // Always scroll to top on screen change
        window.scrollTo(0, 0);
    },
    
    // ==================== GAME START ====================
    
    startGame() {
        // Get player name
        const nameInput = document.getElementById('player-name');
        const name = nameInput.value.trim() || 'Merchant';
        
        // Get starting trait
        const trait = document.getElementById('starting-trait').value;
        
        // Initialize state
        this.state.name = name;
        this.state.trait = trait;
        this.state.currentCity = this.state.birthplace;
        
        // Apply trait bonuses
        this.applyTraitBonuses();
        
        // Show game screen
        this.showScreen('game-screen');
        
        // Scroll to top
        window.scrollTo(0, 0);
        
        // Update display
        this.updateDisplay();
        
        // Add initial log entry
        this.addLogEntry(`Your journey begins in ${CITIES[this.state.birthplace].name}. May Allah guide your path.`, 'neutral');
        
        // Generate first event
        this.generateEvent();
    },
    
    applyTraitBonuses() {
        switch (this.state.trait) {
            case 'merchant':
                this.state.gold = Math.floor(this.state.gold * 1.1);
                break;
            case 'sailor':
                this.state.skills.seamanship += 1;
                break;
            case 'scholar':
                this.state.skills.wisdom += 1;
                break;
            case 'craftsman':
                this.state.inventory['textiles'] = 3;
                break;
        }
    },
    
    // ==================== TURN SYSTEM ====================
    
    advanceTurn() {
        if (this.state.isGameOver) return;
        
        // Close any open modal
        this.closeModal();
        
        // Scroll to top
        window.scrollTo(0, 0);
        
        // Advance season
        this.state.season = (this.state.season + 1) % 4;
        if (this.state.season === 0) {
            this.state.year++;
            this.state.age++;
            
            // Age-related health decay
            if (this.state.age > 50) {
                this.state.health -= Math.floor((this.state.age - 50) / 5);
            }
        }
        
        this.state.turnCount++;
        
        // Check for historical events
        this.checkHistoricalEvents();
        
        // Random health fluctuation
        this.state.health += Math.floor(Math.random() * 6) - 2;
        this.state.health = Math.min(this.state.maxHealth, Math.max(0, this.state.health));
        
        // Passive income from reputation
        if (this.state.reputation > 60) {
            this.state.gold += Math.floor(this.state.reputation / 20);
        }
        
        // Check for death
        if (this.state.health <= 0 || this.state.age >= 80) {
            this.endGame();
            return;
        }
        
        // Update display
        this.updateDisplay();
        
        // Generate new event
        this.generateEvent();
    },
    
    // ==================== HISTORICAL EVENTS ====================
    
    checkHistoricalEvents() {
        const currentSeason = SEASONS[this.state.season];
        
        for (const [yearKey, event] of Object.entries(HISTORICAL_EVENTS)) {
            const eventYear = parseFloat(yearKey);
            const eventYearInt = Math.floor(eventYear);
            
            if (eventYearInt === this.state.year && 
                event.season === currentSeason && 
                !this.state.processedHistoricalEvents.includes(yearKey)) {
                
                this.state.processedHistoricalEvents.push(yearKey);
                this.showHistoricalEvent(event);
                
                // Apply effects
                if (event.effect) {
                    this.applyEffects(event.effect);
                }
                
                break; // Only one historical event per turn
            }
        }
    },
    
    showHistoricalEvent(event) {
        const banner = document.getElementById('historical-banner');
        const text = document.getElementById('historical-text');
        
        text.textContent = `📜 ${event.title}`;
        banner.classList.add('show');
        
        // Add to log
        this.addLogEntry(`[Historical] ${event.title}: ${event.text}`, 'historical');
        
        // Hide after delay
        setTimeout(() => {
            banner.classList.remove('show');
        }, 5000);
    },
    
    // ==================== EVENT SYSTEM ====================
    
    generateEvent() {
        // Filter events by conditions
        const availableEvents = RANDOM_EVENTS.filter(event => this.checkEventConditions(event.conditions));
        
        if (availableEvents.length === 0) {
            this.showDefaultEvent();
            return;
        }
        
        // Random selection
        const event = availableEvents[Math.floor(Math.random() * availableEvents.length)];
        this.state.currentEvent = event;
        this.displayEvent(event);
    },
    
    checkEventConditions(conditions) {
        if (!conditions) return true;
        
        if (conditions.minGold && this.state.gold < conditions.minGold) return false;
        if (conditions.minYear && this.state.year < conditions.minYear) return false;
        if (conditions.minAge && this.state.age < conditions.minAge) return false;
        if (conditions.minReputation && this.state.reputation < conditions.minReputation) return false;
        if (conditions.minFaith && this.state.faith < conditions.minFaith) return false;
        if (conditions.hasShip && this.state.ship === 'none') return false;
        if (conditions.notMarried && this.state.married) return false;
        if (conditions.married && !this.state.married) return false;
        if (conditions.pillar_shahada_incomplete && this.state.pillars.shahada >= 100) return false;
        
        return true;
    },
    
    showDefaultEvent() {
        const cityInfo = CITIES[this.state.currentCity];
        const seasonName = SEASONS[this.state.season];
        
        const defaultTexts = [
            `The ${seasonName.toLowerCase()} sun shines over ${cityInfo.name}. The markets bustle with activity.`,
            `${seasonName} in ${cityInfo.name} brings traders from distant lands. What opportunities await?`,
            `The caravans arrive in ${cityInfo.name}, laden with goods. The air is thick with the scent of spices and opportunity.`,
            `Life continues in ${cityInfo.name}. The call to prayer echoes across the rooftops.`
        ];
        
        document.getElementById('event-title').textContent = `${seasonName} in ${cityInfo.name}`;
        document.getElementById('event-text').innerHTML = `<p>${defaultTexts[Math.floor(Math.random() * defaultTexts.length)]}</p><p class="mt-4">What will you do this season?</p>`;
        document.getElementById('event-choices').innerHTML = '';
    },
    
    displayEvent(event) {
        document.getElementById('event-title').textContent = event.title;
        document.getElementById('event-text').innerHTML = `<p>${event.text}</p>`;
        
        const choicesContainer = document.getElementById('event-choices');
        choicesContainer.innerHTML = '';
        
        event.choices.forEach((choice, index) => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            
            // Determine styling based on effect
            if (choice.effect) {
                if (choice.effect.faith && choice.effect.faith > 0) btn.classList.add('positive');
                else if (choice.effect.faith && choice.effect.faith < 0) btn.classList.add('negative');
                else btn.classList.add('neutral');
            }
            
            btn.innerHTML = `
                <div class="choice-label">${choice.label}</div>
                <div class="choice-effect">${choice.text}</div>
            `;
            
            btn.onclick = () => this.handleChoice(index);
            choicesContainer.appendChild(btn);
        });
    },
    
    handleChoice(choiceIndex) {
        const event = this.state.currentEvent;
        if (!event) return;
        
        const choice = event.choices[choiceIndex];
        
        // Handle random outcomes
        if (choice.effect && choice.effect.random) {
            const roll = Math.random();
            let cumulative = 0;
            
            for (const outcome of choice.effect.outcomes) {
                cumulative += outcome.probability;
                if (roll <= cumulative) {
                    // Apply this outcome
                    this.applyEffects(outcome);
                    this.showOutcome(outcome.text);
                    this.addLogEntry(outcome.text, outcome.gold > 0 || outcome.faith > 0 ? 'positive' : 'negative');
                    break;
                }
            }
        } else {
            // Apply standard effects
            this.applyEffects(choice.effect);
            this.showOutcome(choice.outcome);
            
            // Add to log
            const isPositive = choice.effect && (choice.effect.faith > 0 || choice.effect.reputation > 0);
            const isNegative = choice.effect && (choice.effect.faith < 0 || choice.effect.reputation < 0);
            this.addLogEntry(choice.outcome, isPositive ? 'positive' : (isNegative ? 'negative' : 'neutral'));
        }
        
        this.state.currentEvent = null;
        this.updateDisplay();
    },
    
    applyEffects(effects) {
        if (!effects) return;
        
        if (effects.gold) {
            this.state.gold = Math.max(0, this.state.gold + effects.gold);
            if (effects.gold > 0) this.showToast(`+${effects.gold} gold`, 'success');
            else this.showToast(`${effects.gold} gold`, 'warning');
        }
        
        if (effects.health) {
            this.state.health = Math.min(this.state.maxHealth, Math.max(0, this.state.health + effects.health));
        }
        
        if (effects.reputation) {
            this.state.reputation = Math.min(100, Math.max(0, this.state.reputation + effects.reputation));
        }
        
        if (effects.faith) {
            this.state.faith = Math.max(0, this.state.faith + effects.faith);
        }
        
        // Pillar progress
        ['shahada', 'salat', 'zakat', 'sawm', 'hajj'].forEach(pillar => {
            const key = `pillar_${pillar}`;
            if (effects[key]) {
                this.state.pillars[pillar] = Math.min(100, Math.max(0, this.state.pillars[pillar] + effects[key]));
            }
        });
        
        // Skills
        ['bargaining', 'seamanship', 'wisdom', 'languages'].forEach(skill => {
            if (effects[skill]) {
                this.state.skills[skill] = Math.min(10, this.state.skills[skill] + effects[skill]);
            }
        });
        
        // Marriage and children
        if (effects.married !== undefined) {
            this.state.married = effects.married;
            if (effects.married) {
                const names = ['Fatima', 'Aisha', 'Khadijah', 'Zaynab', 'Maryam'];
                this.state.spouseName = names[Math.floor(Math.random() * names.length)];
            }
        }
        
        if (effects.children) {
            this.state.children += effects.children;
        }
        
        // Add items
        if (effects.addItem) {
            const qty = effects.quantity || 1;
            this.state.inventory[effects.addItem] = (this.state.inventory[effects.addItem] || 0) + qty;
        }
    },
    
    showOutcome(text) {
        document.getElementById('event-title').textContent = 'Outcome';
        document.getElementById('event-text').innerHTML = `<p>${text}</p>`;
        document.getElementById('event-choices').innerHTML = '';
    },
    
    // ==================== UI UPDATES ====================
    
    updateDisplay() {
        // Player info
        document.getElementById('display-name').textContent = this.state.name;
        document.getElementById('display-age').textContent = this.state.age;
        document.getElementById('display-season').textContent = SEASONS[this.state.season];
        document.getElementById('display-year').textContent = `${this.state.year} CE`;
        document.getElementById('display-location').textContent = CITIES[this.state.currentCity].name;
        
        // Resources
        document.getElementById('display-gold').textContent = this.state.gold;
        document.getElementById('display-health').textContent = this.state.health;
        document.getElementById('display-reputation').textContent = this.state.reputation;
        document.getElementById('display-faith').textContent = this.state.faith;
        
        // Pillar progress bars
        for (const [pillar, value] of Object.entries(this.state.pillars)) {
            const bar = document.getElementById(`${pillar}-bar`);
            if (bar) {
                bar.style.width = `${value}%`;
            }
            
            const card = document.getElementById(`pillar-${pillar}`);
            if (card) {
                if (value >= 100) {
                    card.classList.add('completed');
                } else {
                    card.classList.remove('completed');
                }
            }
        }
        
        // Inventory count
        const inventoryCount = Object.values(this.state.inventory).reduce((a, b) => a + b, 0);
        document.getElementById('inventory-count').textContent = inventoryCount;
        
        // Ship status
        document.getElementById('ship-status').textContent = SHIPS[this.state.ship].name;
        
        // Family status
        if (this.state.married) {
            let familyText = `Married to ${this.state.spouseName}`;
            if (this.state.children > 0) {
                familyText += `, ${this.state.children} child${this.state.children > 1 ? 'ren' : ''}`;
            }
            document.getElementById('family-status').textContent = familyText;
        } else {
            document.getElementById('family-status').textContent = 'Unmarried';
        }
    },
    
    // ==================== MODAL SYSTEM ====================
    
    showModal(type) {
        const overlay = document.getElementById('modal-overlay');
        const title = document.getElementById('modal-title');
        const body = document.getElementById('modal-body');
        
        overlay.classList.add('active');
        
        switch (type) {
            case 'trade':
                this.renderTradeModal(title, body);
                break;
            case 'travel':
                this.renderTravelModal(title, body);
                break;
            case 'inventory':
                this.renderInventoryModal(title, body);
                break;
            case 'ship':
                this.renderShipModal(title, body);
                break;
            case 'family':
                this.renderFamilyModal(title, body);
                break;
            case 'skills':
                this.renderSkillsModal(title, body);
                break;
            case 'mosque':
                this.renderMosqueModal(title, body);
                break;
        }
    },
    
    closeModal() {
        document.getElementById('modal-overlay').classList.remove('active');
    },
    
    closeModalOnOverlay(event) {
        if (event.target.id === 'modal-overlay') {
            this.closeModal();
        }
    },
    
    // ==================== TRADE MODAL ====================
    
    renderTradeModal(titleEl, bodyEl) {
        const city = CITIES[this.state.currentCity];
        titleEl.textContent = `Trade in ${city.name}`;
        
        // Get available goods for this city
        const availableGoods = [...city.baseGoods];
        if (Math.random() > 0.7) {
            availableGoods.push(...city.specialGoods);
        }
        
        let html = `
            <div class="mb-4">
                <p class="text-sand-700 mb-2">Your Gold: <span class="font-display text-gold-600">${this.state.gold} dinars</span></p>
            </div>
            
            <div class="modal-section">
                <h4 class="modal-section-title"><i class="fa-solid fa-cart-plus mr-2"></i>Buy Goods</h4>
                <div id="buy-goods-list">
        `;
        
        availableGoods.forEach(goodId => {
            const good = GOODS[goodId];
            if (!good) return;
            
            const price = this.calculatePrice(goodId, 'buy');
            
            html += `
                <div class="trade-item">
                    <div class="item-info">
                        <div class="item-name">${good.name}</div>
                        <div class="item-desc">${good.special ? '<i class="fa-solid fa-gem text-gold-500"></i> Rare Item' : good.category}</div>
                    </div>
                    <div class="item-price">${price} <i class="fa-solid fa-coins text-gold-500"></i></div>
                    <button class="btn-secondary trade-btn" onclick="game.buyGood('${goodId}', ${price})">Buy</button>
                </div>
            `;
        });
        
        html += `</div></div>`;
        
        // Sell section
        const ownedGoods = Object.entries(this.state.inventory).filter(([_, qty]) => qty > 0);
        
        if (ownedGoods.length > 0) {
            html += `
                <div class="modal-section">
                    <h4 class="modal-section-title"><i class="fa-solid fa-hand-holding-dollar mr-2"></i>Sell Goods</h4>
                    <div id="sell-goods-list">
            `;
            
            ownedGoods.forEach(([goodId, qty]) => {
                const good = GOODS[goodId];
                if (!good) return;
                
                const price = this.calculatePrice(goodId, 'sell');
                
                html += `
                    <div class="trade-item">
                        <div class="item-info">
                            <div class="item-name">${good.name} (x${qty})</div>
                            <div class="item-desc">${good.special ? '<i class="fa-solid fa-gem text-gold-500"></i> Rare Item' : good.category}</div>
                        </div>
                        <div class="item-price">${price} <i class="fa-solid fa-coins text-gold-500"></i></div>
                        <button class="btn-secondary trade-btn" onclick="game.sellGood('${goodId}', ${price})">Sell</button>
                    </div>
                `;
            });
            
            html += `</div></div>`;
        }
        
        // Islamic trading principles reminder
        html += `
            <div class="mt-6 p-4 bg-sand-100 rounded-lg border border-sand-300">
                <p class="text-sm text-sand-700 italic">
                    "O you who believe! Do not consume one another's wealth unjustly, 
                    but only in lawful business by mutual consent." — Quran 4:29
                </p>
            </div>
        `;
        
        bodyEl.innerHTML = html;
    },
    
    calculatePrice(goodId, type) {
        const good = GOODS[goodId];
        const city = CITIES[this.state.currentCity];
        
        let price = good.basePrice * city.priceModifier;
        
        // Seasonal modifiers
        const season = this.state.season;
        if (good.category === 'food' && (season === 3)) price *= 1.3; // Winter food shortage
        if (good.category === 'incense' && (season === 0 || season === 2)) price *= 1.2; // Spring/Autumn festivals
        
        // Bargaining skill discount
        const bargainMod = 1 - (this.state.skills.bargaining * 0.02);
        
        if (type === 'buy') {
            price *= bargainMod;
        } else {
            price *= (2 - bargainMod); // Better selling prices with bargaining
        }
        
        return Math.round(price);
    },
    
    buyGood(goodId, price) {
        if (this.state.gold < price) {
            this.showToast('Not enough gold!', 'error');
            return;
        }
        
        this.state.gold -= price;
        this.state.inventory[goodId] = (this.state.inventory[goodId] || 0) + 1;
        
        this.showToast(`Bought ${GOODS[goodId].name}`, 'success');
        this.updateDisplay();
        this.showModal('trade'); // Refresh modal
    },
    
    sellGood(goodId, price) {
        if (!this.state.inventory[goodId] || this.state.inventory[goodId] <= 0) {
            this.showToast('You don\'t have any!', 'error');
            return;
        }
        
        this.state.gold += price;
        this.state.inventory[goodId]--;
        
        if (this.state.inventory[goodId] <= 0) {
            delete this.state.inventory[goodId];
        }
        
        this.showToast(`Sold ${GOODS[goodId].name} for ${price} gold`, 'success');
        this.updateDisplay();
        this.showModal('trade'); // Refresh modal
    },
    
    // ==================== TRAVEL MODAL ====================
    
    renderTravelModal(titleEl, bodyEl) {
        titleEl.textContent = 'Travel';
        
        const currentCity = CITIES[this.state.currentCity];
        const hasShip = this.state.ship !== 'none';
        
        let html = `
            <p class="mb-4">Current location: <span class="font-display text-lapis-600">${currentCity.name}</span></p>
        `;
        
        Object.entries(CITIES).forEach(([cityId, city]) => {
            if (cityId === this.state.currentCity) {
                html += `
                    <div class="travel-location current">
                        <div class="location-icon text-lapis-600">${city.icon}</div>
                        <div class="location-info">
                            <div class="location-name">${city.name} ${city.nameArabic}</div>
                            <div class="location-desc"><i class="fa-solid fa-location-dot text-green-500 mr-1"></i>You are here</div>
                        </div>
                    </div>
                `;
            } else {
                const canTravel = city.isCoastal === currentCity.isCoastal || 
                                  (!city.isCoastal && !currentCity.isCoastal) ||
                                  hasShip;
                const travelCost = city.isCoastal && currentCity.isCoastal ? 15 : 10;
                
                html += `
                    <div class="travel-location ${canTravel ? '' : 'opacity-50'}" 
                         ${canTravel ? `onclick="game.travelTo('${cityId}', ${travelCost})"` : ''}>
                        <div class="location-icon text-lapis-500">${city.icon}</div>
                        <div class="location-info">
                            <div class="location-name">${city.name} ${city.nameArabic}</div>
                            <div class="location-desc">${city.description}</div>
                        </div>
                        <div class="travel-cost">
                            ${canTravel ? `${travelCost} <i class="fa-solid fa-coins text-gold-500"></i>` : (city.isCoastal ? '<i class="fa-solid fa-sailboat"></i> Need ship' : '<i class="fa-solid fa-caravan"></i> Need caravan')}
                        </div>
                    </div>
                `;
            }
        });
        
        bodyEl.innerHTML = html;
    },
    
    travelTo(cityId, cost) {
        if (this.state.gold < cost) {
            this.showToast('Not enough gold for travel!', 'error');
            return;
        }
        
        this.state.gold -= cost;
        this.state.currentCity = cityId;
        
        const city = CITIES[cityId];
        this.showToast(`Arrived in ${city.name}`, 'success');
        this.addLogEntry(`Traveled to ${city.name}.`, 'neutral');
        
        this.closeModal();
        this.updateDisplay();
        this.generateEvent();
        
        // Scroll to top
        window.scrollTo(0, 0);
    },
    
    // ==================== INVENTORY MODAL ====================
    
    renderInventoryModal(titleEl, bodyEl) {
        titleEl.textContent = 'Your Inventory';
        
        const items = Object.entries(this.state.inventory).filter(([_, qty]) => qty > 0);
        
        if (items.length === 0) {
            bodyEl.innerHTML = `
                <div class="text-center py-8">
                    <i class="fa-solid fa-box-open text-5xl text-sand-400 mb-4"></i>
                    <p class="text-sand-600">Your inventory is empty.</p>
                    <p class="text-sand-500 text-sm mt-2">Visit the market to buy goods!</p>
                </div>
            `;
            return;
        }
        
        let html = '';
        let totalValue = 0;
        
        items.forEach(([goodId, qty]) => {
            const good = GOODS[goodId];
            if (!good) return;
            
            const value = good.basePrice * qty;
            totalValue += value;
            
            html += `
                <div class="inventory-item">
                    <div class="item-info">
                        <div class="item-name">${good.name}</div>
                        <div class="item-desc">${good.special ? '<i class="fa-solid fa-gem text-gold-500"></i> Rare' : good.category} • Base value: ${good.basePrice} each</div>
                    </div>
                    <div class="text-right">
                        <div class="font-display text-lapis-600">x${qty}</div>
                        <div class="text-sm text-sand-600">~${value} <i class="fa-solid fa-coins text-gold-500"></i></div>
                    </div>
                </div>
            `;
        });
        
        html += `
            <div class="mt-4 pt-4 border-t border-sand-300 flex justify-between items-center">
                <span class="font-display text-lapis-600">Estimated Total Value:</span>
                <span class="font-display text-gold-600 text-xl">${totalValue} <i class="fa-solid fa-coins"></i></span>
            </div>
        `;
        
        bodyEl.innerHTML = html;
    },
    
    // ==================== SHIP MODAL ====================
    
    renderShipModal(titleEl, bodyEl) {
        titleEl.textContent = 'Ships';
        
        const currentShip = SHIPS[this.state.ship];
        
        let html = `
            <div class="mb-6 p-4 bg-lapis-700 text-sand-100 rounded-lg">
                <h4 class="font-display text-lg mb-2"><i class="fa-solid fa-sailboat mr-2"></i>Current Ship: ${currentShip.name}</h4>
                ${currentShip.capacity > 0 ? `
                    <p class="text-sm"><i class="fa-solid fa-boxes-stacked mr-1"></i> Capacity: ${currentShip.capacity} units</p>
                    <p class="text-sm"><i class="fa-solid fa-gauge-high mr-1"></i> Speed: ${currentShip.speed}x</p>
                    <p class="text-sm text-sand-300">${currentShip.description}</p>
                ` : `
                    <p class="text-sm text-sand-300">You need a ship for sea travel and larger cargo.</p>
                `}
            </div>
            
            <h4 class="modal-section-title"><i class="fa-solid fa-ship mr-2"></i>Available Ships</h4>
        `;
        
        Object.entries(SHIPS).forEach(([shipId, ship]) => {
            if (shipId === 'none') return;
            
            const owned = this.state.ship === shipId;
            const canAfford = this.state.gold >= ship.cost;
            
            html += `
                <div class="trade-item">
                    <div class="item-info">
                        <div class="item-name">${ship.name}</div>
                        <div class="item-desc"><i class="fa-solid fa-boxes-stacked mr-1"></i> Capacity: ${ship.capacity} • <i class="fa-solid fa-gauge-high mr-1"></i> Speed: ${ship.speed}x</div>
                        <div class="item-desc text-sand-500">${ship.description}</div>
                    </div>
                    <div class="text-right">
                        <div class="item-price">${ship.cost} <i class="fa-solid fa-coins text-gold-500"></i></div>
                        ${owned ? 
                            '<span class="text-sm text-green-600"><i class="fa-solid fa-check mr-1"></i>Owned</span>' : 
                            `<button class="btn-secondary trade-btn ${canAfford ? '' : 'opacity-50'}" 
                                     ${canAfford ? `onclick="game.buyShip('${shipId}')"` : 'disabled'}>
                                Buy
                            </button>`
                        }
                    </div>
                </div>
            `;
        });
        
        bodyEl.innerHTML = html;
    },
    
    buyShip(shipId) {
        const ship = SHIPS[shipId];
        
        if (this.state.gold < ship.cost) {
            this.showToast('Not enough gold!', 'error');
            return;
        }
        
        this.state.gold -= ship.cost;
        this.state.ship = shipId;
        
        this.showToast(`Purchased ${ship.name}!`, 'success');
        this.addLogEntry(`Purchased a ${ship.name}.`, 'positive');
        
        this.updateDisplay();
        this.showModal('ship');
    },
    
    // ==================== FAMILY MODAL ====================
    
    renderFamilyModal(titleEl, bodyEl) {
        titleEl.textContent = 'Family';
        
        let html = '';
        
        if (this.state.married) {
            html = `
                <div class="text-center mb-6">
                    <div class="text-5xl mb-4 text-henna-500"><i class="fa-solid fa-people-roof"></i></div>
                    <h4 class="font-display text-xl text-lapis-600">Your Family</h4>
                </div>
                
                <div class="space-y-4">
                    <div class="p-4 bg-sand-100 rounded-lg">
                        <div class="font-display text-lapis-600"><i class="fa-solid fa-heart text-red-400 mr-2"></i>Spouse</div>
                        <div class="text-lg">${this.state.spouseName}</div>
                    </div>
                    
                    <div class="p-4 bg-sand-100 rounded-lg">
                        <div class="font-display text-lapis-600"><i class="fa-solid fa-children text-lapis-400 mr-2"></i>Children</div>
                        <div class="text-lg">${this.state.children} child${this.state.children !== 1 ? 'ren' : ''}</div>
                    </div>
                </div>
                
                <div class="mt-6 p-4 bg-sand-100 rounded-lg border border-sand-300">
                    <p class="text-sm text-sand-700 italic">
                        <i class="fa-solid fa-quote-left text-gold-400 mr-2"></i>
                        "And of His signs is that He created for you from yourselves mates 
                        that you may find tranquility in them." — Quran 30:21
                    </p>
                </div>
            `;
        } else {
            html = `
                <div class="text-center py-8">
                    <div class="text-5xl mb-4 text-sand-400"><i class="fa-solid fa-user"></i></div>
                    <h4 class="font-display text-xl text-lapis-600 mb-2">Unmarried</h4>
                    <p class="text-sand-600">Perhaps a marriage proposal will come your way...</p>
                </div>
            `;
        }
        
        bodyEl.innerHTML = html;
    },
    
    // ==================== SKILLS MODAL ====================
    
    renderSkillsModal(titleEl, bodyEl) {
        titleEl.textContent = 'Skills & Attributes';
        
        let html = `<div class="space-y-4">`;
        
        const skillInfo = {
            bargaining: { name: 'Bargaining', desc: 'Better prices when trading' },
            seamanship: { name: 'Seamanship', desc: 'Safer and faster sea voyages' },
            wisdom: { name: 'Wisdom', desc: 'Better decisions and learning' },
            languages: { name: 'Languages', desc: 'Communicate with foreign traders' }
        };
        
        Object.entries(this.state.skills).forEach(([skillId, value]) => {
            const info = skillInfo[skillId];
            const percentage = (value / 10) * 100;
            
            html += `
                <div class="skill-row">
                    <div class="skill-name">${info.name}</div>
                    <div class="skill-bar">
                        <div class="skill-fill" style="width: ${percentage}%"></div>
                    </div>
                    <div class="skill-value">${value}/10</div>
                </div>
                <p class="text-sm text-sand-600 ml-32 -mt-2 mb-4">${info.desc}</p>
            `;
        });
        
        html += `</div>`;
        
        bodyEl.innerHTML = html;
    },
    
    // ==================== MOSQUE MODAL ====================
    
    renderMosqueModal(titleEl, bodyEl) {
        titleEl.textContent = 'The Mosque';
        
        const hasDeclaredShahada = this.state.pillars.shahada >= 100;
        
        let html = `
            <div class="text-center mb-6">
                <div class="text-5xl mb-4 text-lapis-500"><i class="fa-solid fa-mosque"></i></div>
                <p class="font-arabic text-xl text-lapis-600">بِسْمِ اللهِ</p>
            </div>
        `;
        
        if (!hasDeclaredShahada && this.state.faith >= 20) {
            html += `
                <div class="p-4 bg-gold-100 rounded-lg border border-gold-400 mb-6">
                    <h4 class="font-display text-lapis-600 mb-2"><i class="fa-solid fa-star-and-crescent mr-2"></i>The Shahada</h4>
                    <p class="text-sm mb-4">You may declare your faith: "There is no god but Allah, and Muhammad is His messenger."</p>
                    <button class="btn-primary w-full" onclick="game.declareShahada()">Declare Shahada</button>
                </div>
            `;
        }
        
        html += `
            <div class="space-y-3">
                <button class="btn-secondary w-full py-4 ${!hasDeclaredShahada ? 'opacity-50' : ''}" 
                        ${hasDeclaredShahada ? 'onclick="game.pray()"' : 'disabled'}>
                    <i class="fa-solid fa-person-praying text-2xl"></i>
                    <span class="font-display ml-2">Perform Salat (Prayer)</span>
                </button>
                
                <button class="btn-secondary w-full py-4 ${!hasDeclaredShahada || this.state.gold < 10 ? 'opacity-50' : ''}"
                        ${hasDeclaredShahada && this.state.gold >= 10 ? 'onclick="game.giveZakat()"' : 'disabled'}>
                    <i class="fa-solid fa-hand-holding-heart text-2xl"></i>
                    <span class="font-display ml-2">Give Zakat (Charity) - 10 gold</span>
                </button>
                
                <button class="btn-secondary w-full py-4" onclick="game.seekKnowledge()">
                    <i class="fa-solid fa-book-open-reader text-2xl"></i>
                    <span class="font-display ml-2">Seek Knowledge</span>
                </button>
            </div>
            
            <div class="mt-6 p-4 bg-sand-100 rounded-lg">
                <h4 class="font-display text-lapis-600 mb-2"><i class="fa-solid fa-moon mr-2"></i>Your Faith Journey</h4>
                <p class="text-sm text-sand-700">Faith Points: <span class="font-display text-gold-600">${this.state.faith}</span></p>
            </div>
        `;
        
        bodyEl.innerHTML = html;
    },
    
    declareShahada() {
        this.state.pillars.shahada = 100;
        this.state.faith += 50;
        
        this.showToast('You have declared the Shahada!', 'success');
        this.addLogEntry('You declared the Shahada, bearing witness to the Oneness of Allah and the prophethood of Muhammad (peace be upon him).', 'positive');
        
        this.closeModal();
        this.updateDisplay();
    },
    
    pray() {
        this.state.pillars.salat = Math.min(100, this.state.pillars.salat + 5);
        this.state.faith += 3;
        
        this.showToast('Prayer completed', 'success');
        this.addLogEntry('You performed the salat, turning towards Mecca in devotion.', 'positive');
        
        this.updateDisplay();
        this.showModal('mosque');
    },
    
    giveZakat() {
        if (this.state.gold < 10) {
            this.showToast('Not enough gold', 'error');
            return;
        }
        
        this.state.gold -= 10;
        this.state.pillars.zakat = Math.min(100, this.state.pillars.zakat + 8);
        this.state.faith += 5;
        this.state.reputation += 3;
        
        this.showToast('Zakat given', 'success');
        this.addLogEntry('You gave zakat, purifying your wealth and helping those in need.', 'positive');
        
        this.updateDisplay();
        this.showModal('mosque');
    },
    
    seekKnowledge() {
        this.state.faith += 2;
        this.state.skills.wisdom = Math.min(10, this.state.skills.wisdom + 0.1);
        
        const teachings = [
            '"Seek knowledge from the cradle to the grave."',
            '"The ink of the scholar is more sacred than the blood of the martyr."',
            '"Whoever follows a path seeking knowledge, Allah will make easy for him the path to Paradise."',
            '"The best among you are those who learn the Quran and teach it."',
            '"An hour\'s contemplation is better than a year\'s worship."'
        ];
        
        const teaching = teachings[Math.floor(Math.random() * teachings.length)];
        
        this.showToast('Knowledge gained', 'info');
        this.addLogEntry(`You studied at the mosque. The imam taught: ${teaching}`, 'positive');
        
        this.updateDisplay();
        this.showModal('mosque');
    },
    
    // ==================== LIFE LOG ====================
    
    addLogEntry(text, type = 'neutral') {
        const entry = {
            text,
            type,
            year: this.state.year,
            season: SEASONS[this.state.season]
        };
        
        this.state.lifeLog.unshift(entry);
        
        // Keep only last 50 entries
        if (this.state.lifeLog.length > 50) {
            this.state.lifeLog.pop();
        }
        
        this.renderLogEntries();
    },
    
    renderLogEntries() {
        const container = document.getElementById('log-entries');
        if (!container) return;
        
        container.innerHTML = this.state.lifeLog.map(entry => `
            <div class="log-entry ${entry.type}">
                <div class="log-date">${entry.season} ${entry.year} CE</div>
                <div>${entry.text}</div>
            </div>
        `).join('');
    },
    
    // ==================== NOTIFICATIONS ====================
    
    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
    },
    
    // ==================== GAME OVER ====================
    
    endGame() {
        this.state.isGameOver = true;
        this.showScreen('game-over');
        
        const summary = document.getElementById('game-over-summary');
        
        // Calculate achievements
        const pillarsCompleted = Object.values(this.state.pillars).filter(v => v >= 100).length;
        const totalWealth = this.state.gold + Object.entries(this.state.inventory)
            .reduce((sum, [id, qty]) => sum + (GOODS[id]?.basePrice || 0) * qty, 0);
        
        let deathReason = 'old age';
        if (this.state.health <= 0) deathReason = 'illness';
        
        summary.innerHTML = `
            <div class="p-4 bg-sand-100 rounded-lg space-y-3">
                <div class="flex justify-between">
                    <span>Name:</span>
                    <span class="font-display text-lapis-600">${this.state.name}</span>
                </div>
                <div class="flex justify-between">
                    <span>Lived:</span>
                    <span>${this.state.age} years</span>
                </div>
                <div class="flex justify-between">
                    <span>Cause:</span>
                    <span>${deathReason}</span>
                </div>
                <div class="flex justify-between">
                    <span>Final Wealth:</span>
                    <span class="text-gold-600">${totalWealth} dinars</span>
                </div>
                <div class="flex justify-between">
                    <span>Pillars Completed:</span>
                    <span>${pillarsCompleted}/5</span>
                </div>
                <div class="flex justify-between">
                    <span>Faith:</span>
                    <span>${this.state.faith}</span>
                </div>
                <div class="flex justify-between">
                    <span>Reputation:</span>
                    <span>${this.state.reputation}</span>
                </div>
                ${this.state.married ? `
                    <div class="flex justify-between">
                        <span>Family:</span>
                        <span>Spouse + ${this.state.children} children</span>
                    </div>
                ` : ''}
            </div>
            
            <div class="mt-4 text-center text-sand-600">
                <p>${pillarsCompleted >= 5 ? 
                    'You completed all Five Pillars of Islam. May your soul find peace in Jannah.' :
                    'Your journey through life has ended. What legacy will you leave behind?'
                }</p>
            </div>
        `;
    },
    
    restart() {
        // Reset state
        this.state = {
            name: 'Merchant',
            birthplace: 'mecca',
            age: 25,
            startingYear: 610,
            trait: 'merchant',
            gold: 100,
            health: 100,
            maxHealth: 100,
            reputation: 50,
            faith: 0,
            year: 610,
            season: 0,
            turnCount: 0,
            currentCity: 'mecca',
            pillars: { shahada: 0, salat: 0, zakat: 0, sawm: 0, hajj: 0 },
            skills: { bargaining: 1, seamanship: 1, wisdom: 1, languages: 1 },
            inventory: {},
            ship: 'none',
            married: false,
            spouseName: '',
            children: 0,
            isGameOver: false,
            lifeLog: [],
            processedHistoricalEvents: [],
            currentEvent: null
        };
        
        // Reset UI
        document.getElementById('player-name').value = '';
        document.querySelectorAll('.birthplace-btn').forEach(btn => {
            btn.classList.remove('selected');
            if (btn.dataset.city === 'mecca') btn.classList.add('selected');
        });
        document.getElementById('starting-trait').value = 'merchant';
        
        this.showScreen('title-screen');
    }
};

// ==================== HELPER FUNCTIONS ====================

function toggleLifeLog() {
    const log = document.getElementById('life-log');
    const toggle = document.getElementById('log-toggle');
    
    log.classList.toggle('expanded');
    toggle.textContent = log.classList.contains('expanded') ? '▲' : '▼';
}

// ==================== INITIALIZE GAME ====================

document.addEventListener('DOMContentLoaded', () => {
    game.init();
});
