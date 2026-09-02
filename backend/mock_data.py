"""
mock_data.py - Comprehensive mock data for the NTRO Dark Web Threat Actor De-anonymization system.

Contains dark web personas, clearnet profiles, bitcoin transactions, forum posts,
and knowledge graph edges used across all analysis modules.
"""

from datetime import datetime, timedelta
import random

# ============================================================================
# DARK WEB PERSONAS
# ============================================================================

DARK_WEB_PERSONAS = {
    "PhantomSilk": {
        "username": "PhantomSilk",
        "aliases": ["pSilk", "Ph4nt0m", "silk_vendor"],
        "description": "Dark web vendor specializing in counterfeit documents and digital goods.",
        "risk_level": "HIGH",
        "first_seen": "2023-03-15",
        "last_seen": "2026-08-28",
        "bitcoin_wallets": ["1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"],
        "pgp_fingerprint": "4A3B C8D9 EF01 2345 6789 ABCD EF01 2345 6789 ABCD",
        "pgp_key_id": "PGP_KEY_1",
        "activity_times": [
            "02:00-06:00 UTC",  # This maps to UTC-5 evening hours (9pm-1am EST)
            "14:00-18:00 UTC",  # This maps to UTC-5 morning hours (9am-1pm EST)
        ],
        "inferred_timezone": "UTC-5",
        "known_forums": ["DarkMarket Forum", "Dread", "BlackHat Bazaar"],
        "writing_style": {
            "capitalization": "rarely capitalizes sentences",
            "emphasis": "uses '!!!' for emphasis",
            "trailing": "uses trailing '...'",
            "sign_off": "peace out.",
            "warnings": "ends warnings with 'no exceptions.'",
        },
        "forum_posts": [
            {
                "forum": "DarkMarket Forum",
                "timestamp": "2026-08-15T03:22:00Z",
                "title": "new batch available",
                "content": (
                    "hey everyone... got a fresh batch of premium docs ready to go!!!\n"
                    "quality is top notch as always... took me weeks to perfect the templates\n"
                    "pricing:\n"
                    "- standard package: 150 usd\n"
                    "- premium package: 300 usd\n"
                    "- bulk orders: dm me for rates\n\n"
                    "all orders ship within 48 hours... no exceptions.\n"
                    "escrow only... don't even ask for direct pay\n"
                    "peace out."
                ),
            },
            {
                "forum": "DarkMarket Forum",
                "timestamp": "2026-08-10T15:45:00Z",
                "title": "re: shipping delays",
                "content": (
                    "look i know some of you have been waiting... and i get it\n"
                    "but the postal service has been cracking down hard lately!!!\n"
                    "i've had to switch up my methods... which takes time\n"
                    "every order from last week will be out by friday... no exceptions.\n"
                    "if you haven't received tracking by then dm me\n"
                    "peace out."
                ),
            },
            {
                "forum": "Dread",
                "timestamp": "2026-07-28T04:12:00Z",
                "title": "warning about scammers",
                "content": (
                    "heads up everyone... there's someone impersonating me on the new market\n"
                    "my pgp key is the ONLY way to verify it's really me!!!\n"
                    "don't trust anyone who can't sign a message with my key...\n"
                    "report them to the admins immediately... no exceptions.\n"
                    "stay safe out there\n"
                    "peace out."
                ),
            },
            {
                "forum": "BlackHat Bazaar",
                "timestamp": "2026-07-15T16:30:00Z",
                "title": "looking for suppliers",
                "content": (
                    "expanding operations and need reliable suppliers...\n"
                    "requirements:\n"
                    "- must have established rep on at least 2 markets\n"
                    "- must accept escrow... no exceptions.\n"
                    "- consistent quality and turnaround\n"
                    "serious inquiries only!!!\n"
                    "peace out."
                ),
            },
        ],
    },
    "CryptoGh0st": {
        "username": "CryptoGh0st",
        "aliases": ["cGh0st", "Gh0st_Op", "cr7pt0"],
        "description": "Ransomware operator known for targeting healthcare and education sectors.",
        "risk_level": "CRITICAL",
        "first_seen": "2022-11-20",
        "last_seen": "2026-08-30",
        "bitcoin_wallets": ["3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy"],
        "pgp_fingerprint": "9F8E D7C6 B5A4 3210 FEDC BA98 7654 3210 FEDC BA98",
        "pgp_key_id": "PGP_KEY_2",
        "activity_times": [
            "06:00-10:00 UTC",  # Maps to UTC+3 morning (9am-1pm MSK)
            "18:00-23:00 UTC",  # Maps to UTC+3 evening (9pm-2am MSK)
        ],
        "inferred_timezone": "UTC+3",
        "known_forums": ["RaidForums Archive", "XSS.is", "Exploit.in"],
        "writing_style": {
            "jargon": "heavy technical jargon",
            "leetspeak": "uses l33tspeak (0 for o, 3 for e, 1 for i, etc.)",
            "parentheses": "excessive parenthetical asides",
        },
        "forum_posts": [
            {
                "forum": "XSS.is",
                "timestamp": "2026-08-20T07:15:00Z",
                "title": "N3w Ransomwar3 Build - V4.2",
                "content": (
                    "just dr0pp3d the lat3st build (v4.2) and it's an abs0lute b3ast\n"
                    "f3atures:\n"
                    "- AES-256 + RSA-4096 hybrid encrypt10n (unbreakable obv)\n"
                    "- p0lymorphic c0de gen (evades all maj0r AVs including CrowdStr1ke)\n"
                    "- lat3ral m0vement module (uses psexec and wmi for propagat10n)\n"
                    "- aut0 exf1ltrat10n (before encrypt10n for d0uble extort10n)\n\n"
                    "pr1cing is n3gotiable (but d0n't waste my t1me with lowball 0ffers)\n"
                    "pr00f of c0ncept available (dm for d3tails)\n"
                    "0nly s3ri0us buy3rs"
                ),
            },
            {
                "forum": "Exploit.in",
                "timestamp": "2026-08-05T19:30:00Z",
                "title": "T4rget Acquis1tion - H3althcare Sect0r",
                "content": (
                    "g0t acc3ss to a maj0r h3althcare n3twork (th1nk 500+ endp01nts)\n"
                    "th3y're runn1ng unp4tched exch4nge serv3rs (lmao)\n"
                    "l00king f0r a t3am to h3lp w1th the 0perat10n (split 60/40)\n"
                    "requ1rem3nts:\n"
                    "- exp3rience w1th AD expl01tat10n (k3rberoasting etc)\n"
                    "- kn0wledge of HIPAA syst3ms (for targ3ted data exf1l)\n"
                    "- 0PSec awar3ness (n0 n00bs)\n"
                    "dm m3 w1th y0ur r3sum3 (and prev10us 0ps)"
                ),
            },
            {
                "forum": "XSS.is",
                "timestamp": "2026-07-22T08:45:00Z",
                "title": "0Day Market - Flash Sal3",
                "content": (
                    "cl3aring 0ut s0me 0days (need l1quidity for a b1g 0p)\n"
                    "- Wind0ws LPE (unpatched, w0rks on 11 23H2) - 50k\n"
                    "- Chr0me RCE (sandbox 3scape included) - 80k\n"
                    "- Cisc0 ASA auth byp4ss (rem0te, pr3-auth) - 35k\n\n"
                    "all c0me w1th PoC and d0cumentat10n (d3tailed writeups)\n"
                    "escr0w thr0ugh f0rum (or trusted middl3man)\n"
                    "pr1ces are f1rm (d0n't try to hagg1e)"
                ),
            },
        ],
    },
    "SilkWorm_Admin": {
        "username": "SilkWorm_Admin",
        "aliases": ["SW_Admin", "TheSilkWorm", "Admin_SW"],
        "description": "Administrator of the SilkWorm marketplace, known for operational security.",
        "risk_level": "HIGH",
        "first_seen": "2024-01-10",
        "last_seen": "2026-08-25",
        "bitcoin_wallets": ["bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4"],
        "pgp_fingerprint": "1234 5678 9ABC DEF0 1234 5678 9ABC DEF0 1234 5678",
        "pgp_key_id": "PGP_KEY_3",
        "activity_times": [
            "08:00-12:00 UTC",
            "20:00-00:00 UTC",
        ],
        "inferred_timezone": "UTC+0",
        "known_forums": ["SilkWorm Market", "Dread", "Envoy Forum"],
        "writing_style": {
            "tone": "formal and administrative",
            "formatting": "uses bullet points extensively",
            "verbosity": "verbose and detailed explanations",
        },
        "forum_posts": [
            {
                "forum": "Dread",
                "timestamp": "2026-08-22T09:00:00Z",
                "title": "SilkWorm Market - Official Update v3.8",
                "content": (
                    "Dear SilkWorm Community,\n\n"
                    "We are pleased to announce the release of SilkWorm Market version 3.8. "
                    "This update incorporates several significant improvements to our platform:\n\n"
                    "Security Enhancements:\n"
                    "  • Implementation of a new multi-signature escrow system utilizing 2-of-3 signatures\n"
                    "  • Enhanced DDoS protection through integration with our proprietary mitigation infrastructure\n"
                    "  • Mandatory PGP verification for all vendor accounts effective immediately\n\n"
                    "User Experience Improvements:\n"
                    "  • Redesigned vendor dashboard with comprehensive analytics capabilities\n"
                    "  • Improved search functionality with advanced filtering options\n"
                    "  • Streamlined dispute resolution workflow\n\n"
                    "We strongly encourage all users to review the complete changelog available "
                    "in the documentation section of the marketplace.\n\n"
                    "Best regards,\n"
                    "The SilkWorm Administration Team"
                ),
            },
            {
                "forum": "SilkWorm Market",
                "timestamp": "2026-08-18T20:30:00Z",
                "title": "Vendor Application Guidelines - Updated",
                "content": (
                    "To all prospective vendors,\n\n"
                    "We have updated our vendor application process to ensure the highest "
                    "standards of quality and security on our platform. Please review the "
                    "following requirements carefully before submitting your application:\n\n"
                    "Eligibility Criteria:\n"
                    "  • Minimum of 6 months verifiable history on at least one established marketplace\n"
                    "  • A minimum of 50 completed transactions with a satisfaction rating of 95% or above\n"
                    "  • Active PGP key with a minimum key length of 4096 bits\n"
                    "  • Willingness to comply with our prohibited items policy\n\n"
                    "Application Process:\n"
                    "  • Submit your application through the designated portal on the marketplace\n"
                    "  • Include your PGP-signed vendor history from previous platforms\n"
                    "  • Provide a detailed description of your product offerings\n"
                    "  • Deposit the refundable vendor bond of 0.05 BTC\n\n"
                    "Applications are reviewed within 72 hours. Incomplete applications "
                    "will be rejected without further correspondence.\n\n"
                    "Respectfully,\n"
                    "The SilkWorm Administration Team"
                ),
            },
        ],
    },
}

# ============================================================================
# CLEARNET PROFILES
# ============================================================================

CLEARNET_PROFILES = {
    "User_A": {
        "real_name": "Sarah Chen",
        "username": "User_A",
        "handle": "@sarahchen_sec",
        "platforms": ["Twitter/X", "LinkedIn", "Personal Blog"],
        "occupation": "Cybersecurity Blogger & Analyst",
        "location": "San Francisco, CA",
        "timezone": "UTC-8",
        "email_pattern": "s.chen@securityweekly.com",
        "github": "sarahchen-sec",
        "writing_samples": [
            (
                "The recent surge in ransomware attacks targeting critical infrastructure "
                "underscores the need for a paradigm shift in our approach to cybersecurity. "
                "Organizations must move beyond reactive measures and adopt a proactive, "
                "threat-informed defense strategy.\n\n"
                "Key recommendations:\n"
                "1. Implement Zero Trust Architecture across all network segments.\n"
                "2. Conduct regular tabletop exercises simulating ransomware scenarios.\n"
                "3. Establish and test offline backup procedures quarterly.\n"
                "4. Invest in threat intelligence platforms that provide actionable insights.\n\n"
                "The cost of prevention is always less than the cost of recovery. "
                "Let's learn from these incidents and build more resilient systems."
            ),
            (
                "I've been analyzing the latest APT campaign attributed to a state-sponsored "
                "group, and the level of sophistication is remarkable. The use of living-off-the-land "
                "binaries combined with novel persistence mechanisms demonstrates a clear evolution "
                "in their tradecraft.\n\n"
                "What stands out is the operational security discipline — minimal footprint, "
                "encrypted C2 channels, and careful target selection. This is not the work of "
                "script kiddies. This is a well-resourced, highly motivated adversary."
            ),
        ],
    },
    "User_B": {
        "real_name": "Marcus Webb",
        "username": "User_B",
        "handle": "@mwebb_dev",
        "platforms": ["GitHub", "Reddit", "Stack Overflow", "Discord"],
        "occupation": "Freelance Developer",
        "location": "Atlanta, GA",
        "timezone": "UTC-5",
        "email_pattern": "m.webb@protonmail.com",
        "github": "mwebb-dev",
        "writing_samples": [
            (
                "hey all... just pushed a new update to the repo and i think you'll like it!!!\n"
                "been working on this for weeks and it's finally ready\n"
                "changes:\n"
                "- rewrote the auth module from scratch... way more secure now\n"
                "- added rate limiting to all api endpoints\n"
                "- fixed that annoying bug with the session tokens\n\n"
                "make sure you pull the latest before submitting any PRs... no exceptions.\n"
                "if you find any bugs just open an issue and tag me\n"
                "peace out."
            ),
            (
                "so i've been looking into this web3 stuff... and honestly it's pretty interesting\n"
                "the smart contract architecture is actually elegant once you get past the hype!!!\n"
                "spent the weekend building a prototype... and i'm hooked\n"
                "some thoughts:\n"
                "- solidity is weird but learnable... reminds me of early javascript\n"
                "- gas optimization is a whole art form\n"
                "- testing is crucial... one bug can cost millions\n\n"
                "i'll be posting a tutorial series starting next week... stay tuned\n"
                "no hand-holding though... you need to know basic programming... no exceptions.\n"
                "peace out."
            ),
            (
                "quick update on the project... we hit a major milestone today!!!\n"
                "the new caching layer reduced response times by 60 percent\n"
                "here's what changed:\n"
                "- switched from redis to a custom in-memory solution\n"
                "- implemented lazy loading for the dashboard components\n"
                "- database queries are now batched... way fewer round trips\n\n"
                "don't merge anything to main without running the full test suite... no exceptions.\n"
                "i'll review PRs tomorrow morning\n"
                "peace out."
            ),
        ],
    },
    "User_C": {
        "real_name": "Alex Kovalev",
        "username": "User_C",
        "handle": "@ak0valev",
        "platforms": ["Reddit", "HackerNews", "Tech Forums", "Telegram"],
        "occupation": "Security Researcher (Independent)",
        "location": "Berlin, Germany",
        "timezone": "UTC+1",
        "email_pattern": "a.kovalev@tutanota.com",
        "github": "ak0valev",
        "writing_samples": [
            (
                "just t3sted th3 lat3st patch and it's still vuln3rable (not surpr1sed tbh)\n"
                "the f1x they push3d only addr3sses the sympt0m (not the r00t caus3)\n"
                "h3re's what I f0und:\n"
                "- th3 input val1dat10n is still bypassabl3 (us1ng un1code norm4lizat10n)\n"
                "- th3 auth ch3ck can b3 rac3d (t0cttou vuln3rability)\n"
                "- m3mory c0rrupt10n in th3 pars3r (h3ap 0verfl0w)\n\n"
                "r3ported to th3 vend0r (aga1n) but d0n't h0ld your br3ath\n"
                "th3y t00k 6 m0nths t0 f1x th3 last 0ne (and did it wr0ng)"
            ),
            (
                "an0ther day an0ther br3ach (when w1ll c0mpan13s l3arn)\n"
                "th1s t1me it's a maj0r r3tailer (you pr0bably us3 th3ir s3rvice)\n"
                "r00t caus3: hardcod3d cr3dent1als 1n th3ir m0bile app (s3ri0usly)\n"
                "th3y had an API k3y (w1th full admin acc3ss) just s1tting in th3 APK\n"
                "d3compiled it 1n 5 minut3s (us3d jadx and fr1da)\n\n"
                "th3 r3sp0ns1ble d1sclosure pr0cess was a j0ke (as usual)\n"
                "t00k 3 w33ks just t0 f1nd s0meone wh0 und3rst00d th3 r3port"
            ),
        ],
    },
}

# ============================================================================
# MOCK BITCOIN TRANSACTIONS
# ============================================================================

# PhantomSilk's wallet -> Mixer -> Exchange
# Showing a typical mixing pattern: fan-out then fan-in
MOCK_BITCOIN_TRANSACTIONS = [
    # Direct incoming to PhantomSilk's wallet (marketplace earnings)
    {
        "tx_id": "tx_001",
        "timestamp": "2026-08-01T14:22:00Z",
        "from_wallet": "1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2",
        "to_wallet": "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",  # PhantomSilk
        "amount_btc": 0.5,
        "fee_btc": 0.00012,
        "confirmations": 847,
        "label": "marketplace_payment",
    },
    {
        "tx_id": "tx_002",
        "timestamp": "2026-08-03T09:15:00Z",
        "from_wallet": "1CounterpartyXXXXXXXXXXXXXXXUWLpVr",
        "to_wallet": "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",  # PhantomSilk
        "amount_btc": 0.25,
        "fee_btc": 0.00008,
        "confirmations": 820,
        "label": "marketplace_payment",
    },
    {
        "tx_id": "tx_003",
        "timestamp": "2026-08-05T03:45:00Z",
        "from_wallet": "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",  # PhantomSilk
        "to_wallet": "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",  # PhantomSilk (consolidation)
        "amount_btc": 0.0,
        "fee_btc": 0.0001,
        "confirmations": 795,
        "label": "internal_consolidation",
    },
    # PhantomSilk sends to mixer (fan-out pattern — rapid succession, similar amounts)
    {
        "tx_id": "tx_004",
        "timestamp": "2026-08-10T02:00:00Z",
        "from_wallet": "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",  # PhantomSilk
        "to_wallet": "3MixerWallet1aaaaaaaaaaaaaaaaaaaaaa",  # Mixer intermediate 1
        "amount_btc": 0.2,
        "fee_btc": 0.00015,
        "confirmations": 650,
        "label": "mixer_input",
    },
    {
        "tx_id": "tx_005",
        "timestamp": "2026-08-10T02:01:30Z",
        "from_wallet": "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",  # PhantomSilk
        "to_wallet": "3MixerWallet2bbbbbbbbbbbbbbbbbbbbb",  # Mixer intermediate 2
        "amount_btc": 0.2,
        "fee_btc": 0.00015,
        "confirmations": 650,
        "label": "mixer_input",
    },
    {
        "tx_id": "tx_006",
        "timestamp": "2026-08-10T02:03:00Z",
        "from_wallet": "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",  # PhantomSilk
        "to_wallet": "3MixerWallet3ccccccccccccccccccccc",  # Mixer intermediate 3
        "amount_btc": 0.2,
        "fee_btc": 0.00015,
        "confirmations": 650,
        "label": "mixer_input",
    },
    # Mixer intermediates shuffle (fan-in/fan-out within mixer)
    {
        "tx_id": "tx_007",
        "timestamp": "2026-08-10T03:15:00Z",
        "from_wallet": "3MixerWallet1aaaaaaaaaaaaaaaaaaaaaa",
        "to_wallet": "3MixerWallet2bbbbbbbbbbbbbbbbbbbbb",
        "amount_btc": 0.1,
        "fee_btc": 0.0001,
        "confirmations": 648,
        "label": "mixer_shuffle",
    },
    {
        "tx_id": "tx_008",
        "timestamp": "2026-08-10T03:17:00Z",
        "from_wallet": "3MixerWallet3ccccccccccccccccccccc",
        "to_wallet": "3MixerWallet1aaaaaaaaaaaaaaaaaaaaaa",
        "amount_btc": 0.1,
        "fee_btc": 0.0001,
        "confirmations": 648,
        "label": "mixer_shuffle",
    },
    {
        "tx_id": "tx_009",
        "timestamp": "2026-08-10T03:20:00Z",
        "from_wallet": "3MixerWallet2bbbbbbbbbbbbbbbbbbbbb",
        "to_wallet": "3MixerWallet3ccccccccccccccccccccc",
        "amount_btc": 0.15,
        "fee_btc": 0.0001,
        "confirmations": 647,
        "label": "mixer_shuffle",
    },
    # Mixer outputs to exchange (fan-in pattern)
    {
        "tx_id": "tx_010",
        "timestamp": "2026-08-10T06:30:00Z",
        "from_wallet": "3MixerWallet1aaaaaaaaaaaaaaaaaaaaaa",
        "to_wallet": "1ExchangeHotWalletXXXXXXXXXXXXXXXX",
        "amount_btc": 0.18,
        "fee_btc": 0.00012,
        "confirmations": 640,
        "label": "mixer_output_to_exchange",
    },
    {
        "tx_id": "tx_011",
        "timestamp": "2026-08-10T06:32:00Z",
        "from_wallet": "3MixerWallet2bbbbbbbbbbbbbbbbbbbbb",
        "to_wallet": "1ExchangeHotWalletXXXXXXXXXXXXXXXX",
        "amount_btc": 0.15,
        "fee_btc": 0.00012,
        "confirmations": 640,
        "label": "mixer_output_to_exchange",
    },
    {
        "tx_id": "tx_012",
        "timestamp": "2026-08-10T06:35:00Z",
        "from_wallet": "3MixerWallet3ccccccccccccccccccccc",
        "to_wallet": "1ExchangeHotWalletXXXXXXXXXXXXXXXX",
        "amount_btc": 0.22,
        "fee_btc": 0.00012,
        "confirmations": 640,
        "label": "mixer_output_to_exchange",
    },
    # Additional transaction — CryptoGh0st ransomware payment
    {
        "tx_id": "tx_013",
        "timestamp": "2026-08-12T18:00:00Z",
        "from_wallet": "1VictimHospitalWalletXXXXXXXXXXXXX",
        "to_wallet": "3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy",  # CryptoGh0st
        "amount_btc": 2.5,
        "fee_btc": 0.0002,
        "confirmations": 580,
        "label": "ransom_payment",
    },
    {
        "tx_id": "tx_014",
        "timestamp": "2026-08-14T22:10:00Z",
        "from_wallet": "3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy",  # CryptoGh0st
        "to_wallet": "3MixerWallet1aaaaaaaaaaaaaaaaaaaaaa",
        "amount_btc": 2.0,
        "fee_btc": 0.00025,
        "confirmations": 550,
        "label": "ransom_laundering",
    },
    {
        "tx_id": "tx_015",
        "timestamp": "2026-08-20T11:45:00Z",
        "from_wallet": "bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4",  # SilkWorm_Admin
        "to_wallet": "1ExchangeHotWalletXXXXXXXXXXXXXXXX",
        "amount_btc": 0.05,
        "fee_btc": 0.00008,
        "confirmations": 420,
        "label": "vendor_bond_withdrawal",
    },
]

# ============================================================================
# KNOWLEDGE GRAPH EDGES
# ============================================================================

KNOWLEDGE_GRAPH_NODES = [
    # Dark web personas
    {"id": "PhantomSilk", "type": "dark_web_persona", "label": "PhantomSilk", "risk_level": "HIGH"},
    {"id": "CryptoGh0st", "type": "dark_web_persona", "label": "CryptoGh0st", "risk_level": "CRITICAL"},
    {"id": "SilkWorm_Admin", "type": "dark_web_persona", "label": "SilkWorm_Admin", "risk_level": "HIGH"},
    # Clearnet profiles
    {"id": "User_A", "type": "clearnet_profile", "label": "Sarah Chen (User_A)"},
    {"id": "User_B", "type": "clearnet_profile", "label": "Marcus Webb (User_B)"},
    {"id": "User_C", "type": "clearnet_profile", "label": "Alex Kovalev (User_C)"},
    # Wallets
    {"id": "wallet_ps", "type": "bitcoin_wallet", "label": "1A1zP1...ivfNa"},
    {"id": "wallet_cg", "type": "bitcoin_wallet", "label": "3J98t1...hWNLy"},
    {"id": "wallet_sw", "type": "bitcoin_wallet", "label": "bc1qw5...8f3t4"},
    {"id": "wallet_exchange", "type": "bitcoin_wallet", "label": "Exchange Hot Wallet"},
    {"id": "wallet_mixer1", "type": "bitcoin_wallet", "label": "Mixer Wallet 1"},
    {"id": "wallet_mixer2", "type": "bitcoin_wallet", "label": "Mixer Wallet 2"},
    {"id": "wallet_mixer3", "type": "bitcoin_wallet", "label": "Mixer Wallet 3"},
    # PGP Keys
    {"id": "PGP_KEY_1", "type": "pgp_key", "label": "PGP Key 4A3B...ABCD"},
    {"id": "PGP_KEY_2", "type": "pgp_key", "label": "PGP Key 9F8E...BA98"},
    {"id": "PGP_KEY_3", "type": "pgp_key", "label": "PGP Key 1234...5678"},
    # Forums
    {"id": "darkmarket_forum", "type": "forum", "label": "DarkMarket Forum"},
    {"id": "dread", "type": "forum", "label": "Dread"},
    {"id": "blackhat_bazaar", "type": "forum", "label": "BlackHat Bazaar"},
    {"id": "xss_is", "type": "forum", "label": "XSS.is"},
    {"id": "exploit_in", "type": "forum", "label": "Exploit.in"},
    {"id": "silkworm_market", "type": "forum", "label": "SilkWorm Market"},
    {"id": "envoy_forum", "type": "forum", "label": "Envoy Forum"},
    {"id": "reddit", "type": "forum", "label": "Reddit"},
    {"id": "github", "type": "forum", "label": "GitHub"},
    {"id": "hackernews", "type": "forum", "label": "HackerNews"},
    {"id": "twitter", "type": "forum", "label": "Twitter/X"},
    {"id": "linkedin", "type": "forum", "label": "LinkedIn"},
    # Timezones
    {"id": "tz_utc-5", "type": "timezone", "label": "UTC-5 (EST)"},
    {"id": "tz_utc+3", "type": "timezone", "label": "UTC+3 (MSK)"},
    {"id": "tz_utc+0", "type": "timezone", "label": "UTC+0 (GMT)"},
    {"id": "tz_utc-8", "type": "timezone", "label": "UTC-8 (PST)"},
    {"id": "tz_utc+1", "type": "timezone", "label": "UTC+1 (CET)"},
    # Emails
    {"id": "email_webb", "type": "email", "label": "m.webb@protonmail.com"},
    {"id": "email_chen", "type": "email", "label": "s.chen@securityweekly.com"},
    {"id": "email_kovalev", "type": "email", "label": "a.kovalev@tutanota.com"},
]

KNOWLEDGE_GRAPH_EDGES = [
    # PhantomSilk relationships
    {"source": "PhantomSilk", "target": "wallet_ps", "relationship": "uses_wallet", "confidence": 0.95},
    {"source": "PhantomSilk", "target": "PGP_KEY_1", "relationship": "uses_pgp", "confidence": 0.99},
    {"source": "PhantomSilk", "target": "darkmarket_forum", "relationship": "posts_on", "confidence": 0.98},
    {"source": "PhantomSilk", "target": "dread", "relationship": "posts_on", "confidence": 0.90},
    {"source": "PhantomSilk", "target": "blackhat_bazaar", "relationship": "posts_on", "confidence": 0.85},
    {"source": "PhantomSilk", "target": "tz_utc-5", "relationship": "active_timezone", "confidence": 0.82},
    # CryptoGh0st relationships
    {"source": "CryptoGh0st", "target": "wallet_cg", "relationship": "uses_wallet", "confidence": 0.97},
    {"source": "CryptoGh0st", "target": "PGP_KEY_2", "relationship": "uses_pgp", "confidence": 0.99},
    {"source": "CryptoGh0st", "target": "xss_is", "relationship": "posts_on", "confidence": 0.95},
    {"source": "CryptoGh0st", "target": "exploit_in", "relationship": "posts_on", "confidence": 0.92},
    {"source": "CryptoGh0st", "target": "tz_utc+3", "relationship": "active_timezone", "confidence": 0.78},
    # SilkWorm_Admin relationships
    {"source": "SilkWorm_Admin", "target": "wallet_sw", "relationship": "uses_wallet", "confidence": 0.93},
    {"source": "SilkWorm_Admin", "target": "PGP_KEY_3", "relationship": "uses_pgp", "confidence": 0.99},
    {"source": "SilkWorm_Admin", "target": "silkworm_market", "relationship": "administers", "confidence": 0.99},
    {"source": "SilkWorm_Admin", "target": "dread", "relationship": "posts_on", "confidence": 0.88},
    {"source": "SilkWorm_Admin", "target": "envoy_forum", "relationship": "posts_on", "confidence": 0.80},
    {"source": "SilkWorm_Admin", "target": "tz_utc+0", "relationship": "active_timezone", "confidence": 0.75},
    # User_A (Sarah Chen) relationships
    {"source": "User_A", "target": "twitter", "relationship": "posts_on", "confidence": 0.99},
    {"source": "User_A", "target": "linkedin", "relationship": "posts_on", "confidence": 0.99},
    {"source": "User_A", "target": "tz_utc-8", "relationship": "active_timezone", "confidence": 0.95},
    {"source": "User_A", "target": "email_chen", "relationship": "uses_email", "confidence": 0.99},
    # User_B (Marcus Webb) relationships
    {"source": "User_B", "target": "reddit", "relationship": "posts_on", "confidence": 0.99},
    {"source": "User_B", "target": "github", "relationship": "posts_on", "confidence": 0.99},
    {"source": "User_B", "target": "tz_utc-5", "relationship": "active_timezone", "confidence": 0.95},
    {"source": "User_B", "target": "email_webb", "relationship": "uses_email", "confidence": 0.99},
    # User_C (Alex Kovalev) relationships
    {"source": "User_C", "target": "reddit", "relationship": "posts_on", "confidence": 0.99},
    {"source": "User_C", "target": "hackernews", "relationship": "posts_on", "confidence": 0.95},
    {"source": "User_C", "target": "tz_utc+1", "relationship": "active_timezone", "confidence": 0.90},
    {"source": "User_C", "target": "email_kovalev", "relationship": "uses_email", "confidence": 0.99},
    # Wallet transaction relationships
    {"source": "wallet_ps", "target": "wallet_mixer1", "relationship": "transacted_with", "confidence": 0.99},
    {"source": "wallet_ps", "target": "wallet_mixer2", "relationship": "transacted_with", "confidence": 0.99},
    {"source": "wallet_ps", "target": "wallet_mixer3", "relationship": "transacted_with", "confidence": 0.99},
    {"source": "wallet_mixer1", "target": "wallet_exchange", "relationship": "transacted_with", "confidence": 0.99},
    {"source": "wallet_mixer2", "target": "wallet_exchange", "relationship": "transacted_with", "confidence": 0.99},
    {"source": "wallet_mixer3", "target": "wallet_exchange", "relationship": "transacted_with", "confidence": 0.99},
    {"source": "wallet_cg", "target": "wallet_mixer1", "relationship": "transacted_with", "confidence": 0.99},
    {"source": "wallet_sw", "target": "wallet_exchange", "relationship": "transacted_with", "confidence": 0.99},
    # Cross-platform potential links (these represent hypotheses)
    {"source": "PhantomSilk", "target": "User_B", "relationship": "suspected_identity", "confidence": 0.87},
    {"source": "CryptoGh0st", "target": "User_C", "relationship": "suspected_identity", "confidence": 0.79},
]

# ============================================================================
# SAMPLE FORUM POSTS FOR STYLOMETRY TESTING
# ============================================================================

STYLOMETRY_TEST_POSTS = {
    "PhantomSilk_combined": "\n\n".join(
        post["content"] for post in DARK_WEB_PERSONAS["PhantomSilk"]["forum_posts"]
    ),
    "CryptoGh0st_combined": "\n\n".join(
        post["content"] for post in DARK_WEB_PERSONAS["CryptoGh0st"]["forum_posts"]
    ),
    "SilkWorm_Admin_combined": "\n\n".join(
        post["content"] for post in DARK_WEB_PERSONAS["SilkWorm_Admin"]["forum_posts"]
    ),
    "User_A_combined": "\n\n".join(
        CLEARNET_PROFILES["User_A"]["writing_samples"]
    ),
    "User_B_combined": "\n\n".join(
        CLEARNET_PROFILES["User_B"]["writing_samples"]
    ),
    "User_C_combined": "\n\n".join(
        CLEARNET_PROFILES["User_C"]["writing_samples"]
    ),
}

# ============================================================================
# ACTIVITY TIMELINES
# ============================================================================

ACTIVITY_TIMELINES = {
    "PhantomSilk": [
        {"timestamp": "2026-08-28T03:10:00Z", "event": "Forum post on DarkMarket Forum", "type": "post"},
        {"timestamp": "2026-08-25T15:22:00Z", "event": "PGP-signed message verified", "type": "verification"},
        {"timestamp": "2026-08-20T04:05:00Z", "event": "New listing created on DarkMarket", "type": "listing"},
        {"timestamp": "2026-08-15T03:22:00Z", "event": "Forum post: 'new batch available'", "type": "post"},
        {"timestamp": "2026-08-10T15:45:00Z", "event": "Forum post: 're: shipping delays'", "type": "post"},
        {"timestamp": "2026-08-10T02:00:00Z", "event": "Bitcoin sent to mixer (0.6 BTC total)", "type": "transaction"},
        {"timestamp": "2026-08-05T03:45:00Z", "event": "Wallet consolidation transaction", "type": "transaction"},
        {"timestamp": "2026-08-03T09:15:00Z", "event": "Received 0.25 BTC payment", "type": "transaction"},
        {"timestamp": "2026-08-01T14:22:00Z", "event": "Received 0.5 BTC payment", "type": "transaction"},
        {"timestamp": "2026-07-28T04:12:00Z", "event": "Forum post: 'warning about scammers'", "type": "post"},
        {"timestamp": "2026-07-15T16:30:00Z", "event": "Forum post: 'looking for suppliers'", "type": "post"},
    ],
    "CryptoGh0st": [
        {"timestamp": "2026-08-30T07:00:00Z", "event": "New ransomware sample detected", "type": "malware"},
        {"timestamp": "2026-08-20T07:15:00Z", "event": "Forum post: 'N3w Ransomwar3 Build'", "type": "post"},
        {"timestamp": "2026-08-14T22:10:00Z", "event": "Bitcoin sent to mixer (2.0 BTC)", "type": "transaction"},
        {"timestamp": "2026-08-12T18:00:00Z", "event": "Received ransom payment (2.5 BTC)", "type": "transaction"},
        {"timestamp": "2026-08-05T19:30:00Z", "event": "Forum post: 'T4rget Acquis1tion'", "type": "post"},
        {"timestamp": "2026-07-22T08:45:00Z", "event": "Forum post: '0Day Market - Flash Sal3'", "type": "post"},
    ],
    "SilkWorm_Admin": [
        {"timestamp": "2026-08-25T09:15:00Z", "event": "Market maintenance announcement", "type": "admin"},
        {"timestamp": "2026-08-22T09:00:00Z", "event": "Forum post: 'Official Update v3.8'", "type": "post"},
        {"timestamp": "2026-08-20T11:45:00Z", "event": "Vendor bond withdrawal (0.05 BTC)", "type": "transaction"},
        {"timestamp": "2026-08-18T20:30:00Z", "event": "Forum post: 'Vendor Application Guidelines'", "type": "post"},
        {"timestamp": "2026-08-15T10:00:00Z", "event": "New vendor approved", "type": "admin"},
        {"timestamp": "2026-08-10T21:30:00Z", "event": "Dispute resolved (Order #4521)", "type": "admin"},
    ],
}

# ============================================================================
# DASHBOARD STATISTICS
# ============================================================================

DASHBOARD_STATS = {
    "total_actors_tracked": 147,
    "wallets_monitored": 2834,
    "forums_scraped": 23,
    "active_investigations": 12,
    "total_transactions_analyzed": 48291,
    "cross_platform_links_found": 34,
    "stylometry_matches": 8,
    "high_confidence_identifications": 3,
    "last_updated": "2026-09-02T05:00:00Z",
}

# ============================================================================
# DARK WEB DUMP SAMPLES
# ============================================================================

DARK_WEB_DUMP_SAMPLES = {
    "ransomware_forum_leak": {
        "title": "LockBit 3.0 Operations & Ransom Demand Leak",
        "target_url": "http://lockbit77777777777777777777777777777777777777777777.onion/leak/sample1",
        "raw_content": (
            "<html><head><title>LockBit 3.0 Operations Leaked Thread</title></head><body>"
            "<h1>Ransomware Operation Threat Update</h1>"
            "<p>We have encrypted corporate infrastructure. To obtain decryption key, submit payment of 15.5 BTC to "
            "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa or send 120 XMR to "
            "44AFFq5kSiGBoG4NMDwYtN18obc8AemS33DBLWs3H7otXFT3XjrpDtQGv7SqSsaBYBb9iFv52sF7J84t883zR6bS1532zR6 "
            "before 72 hours expiration. Contact operator via Telegram @ghost_operator_x or PGP message.</p>"
            "<pre>\n-----BEGIN PGP PUBLIC KEY BLOCK-----\n"
            "mQENBF2X...LockBitPublicKeyBlockForNTROHackathonTesting...=\n"
            "-----END PGP PUBLIC KEY BLOCK-----\n</pre>"
            "<p>For support and negotiations email support@darklock.net. Backup payment wallet eth 0x71C7656EC7ab88b098defB751B7401B5f6d8976F. "
            "Our exploit chain uses polymorphic ransomware payloads and escrow is strictly forbidden... peace out.</p>"
            "</body></html>"
        )
    },
    "carding_market_vendor": {
        "title": "BlackHat Bazaar - Premium CVV & Dumps Vendor Listing",
        "target_url": "http://blackhatbazaar555555555555555555555555555555555.onion/vendor/mwebb",
        "raw_content": (
            "<html><head><title>BlackHat Bazaar - Vendor Listing</title></head><body>"
            "<h2>Fresh dumps & CVVs ready for immediate delivery!!!</h2>"
            "<p>hey everyone... got a fresh batch of premium credit card dumps and fullz ready to go!!! "
            "pricing starts at 50 usd per record. bulk discounts available on orders above 1000 usd.</p>"
            "<p>Accepting payments to BTC address 3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy or Monero address "
            "888t2512111111111111111111111111111111111111111111111111111111111111111111111111111111111111111. "
            "Contact on Telegram @pSilk_vendor or admin email vendor@bazaar.onion.</p>"
            "<p>All sales go through market escrow... no exceptions. If you need custom tools, peace out.</p>"
            "</body></html>"
        )
    },
    "malware_c2_forum": {
        "title": "XSS.is - Botnet C2 Infrastructure & Exploit Kit Discussion",
        "target_url": "http://xssforum333333333333333333333333333333333333333333.onion/thread/99201",
        "raw_content": (
            "<html><head><title>Botnet C2 Infrastructure Release</title></head><body>"
            "<h1>N3w Botnet C2 Controller (v5.0)</h1>"
            "<p>just dr0pp3d the lat3st build (v5.0) for C2 botnet management and exploit deployment... "
            "Features automated botnet command distribution, zero-day exploit integration, and instant stolen credentials exfiltration.</p>"
            "<p>Send 0.5 BTC to bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4 or ETH to 0x1111111111111111111111111111111111111111. "
            "Reach out to admin @botnet_master_c2 or c2dev@xss.is.</p>"
            "<p>Includes full source code and setup manual. Escrow available through forum staff.</p>"
            "</body></html>"
        )
    }
}
