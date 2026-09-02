"""
scraper_simulator.py - Onion scraper and dark web content analysis engine.

Simulates dark web forum / marketplace scraping, extracts intelligence indicators
(crypto addresses, PGP keys, handles, emails), performs threat scoring,
computes stylometric fingerprints, and generates graph nodes for correlation.
"""

import re
import html
from typing import Dict, List, Any, Optional

from mock_data import DARK_WEB_DUMP_SAMPLES
from stylometry import extract_features


def simulate_onion_scrape(url_or_raw_html: str, target_url: Optional[str] = None) -> Dict[str, Any]:
    """
    Simulate dark web page scraping and extract threat intelligence indicators.

    Args:
        url_or_raw_html: A URL (e.g. http://....onion) or sample key or raw HTML/text content.
        target_url: Optional explicit URL if url_or_raw_html contains raw content.

    Returns:
        Dictionary containing extracted metadata, crypto wallets, PGP keys, handles,
        emails, threat risk assessment, stylometric fingerprint, and graph nodes.
    """
    raw_content = url_or_raw_html
    resolved_url = target_url or "http://darkweb.onion/scraped_page"

    # Check if input matches pre-configured dump sample key or URL
    if url_or_raw_html in DARK_WEB_DUMP_SAMPLES:
        sample = DARK_WEB_DUMP_SAMPLES[url_or_raw_html]
        raw_content = sample["raw_content"]
        resolved_url = target_url or sample["target_url"]
    elif url_or_raw_html.startswith("http://") or url_or_raw_html.startswith("https://"):
        resolved_url = url_or_raw_html
        # Search if any sample matches the URL
        for key, sample in DARK_WEB_DUMP_SAMPLES.items():
            if sample["target_url"] == url_or_raw_html:
                raw_content = sample["raw_content"]
                break

    # Extract HTML title
    title_match = re.search(r'<title>(.*?)</title>', raw_content, re.IGNORECASE | re.DOTALL)
    if title_match:
        title = html.unescape(title_match.group(1)).strip()
    else:
        title = "Dark Web Page Analysis"

    # Extract raw text (strip HTML tags)
    clean_text = re.sub(r'<[^>]+>', ' ', raw_content)
    clean_text = html.unescape(clean_text)
    clean_text = re.sub(r'\s+', ' ', clean_text).strip()

    # --- REGEX ENTITY EXTRACTIONS ---

    # Bitcoin addresses (1..., 3..., bc1...)
    btc_pattern = r'\b(?:1[a-km-zA-HJ-NP-Z1-9]{25,34}|3[a-km-zA-HJ-NP-Z1-9]{25,34}|bc1[a-zA-Z0-9]{25,59})\b'
    btc_addresses = list(dict.fromkeys(re.findall(btc_pattern, raw_content)))

    # Monero XMR addresses (starts with 4 or 8, length 95-106 base58 chars)
    xmr_pattern = r'\b[48][0-9a-zA-Z]{94,105}\b'
    xmr_addresses = list(dict.fromkeys(re.findall(xmr_pattern, raw_content)))

    # Ethereum addresses (0x...)
    eth_pattern = r'\b0x[a-fA-F0-9]{40}\b'
    eth_addresses = list(dict.fromkeys(re.findall(eth_pattern, raw_content)))

    # PGP Public Key Blocks
    pgp_pattern = r'-----BEGIN PGP PUBLIC KEY BLOCK-----[\s\S]*?-----END PGP PUBLIC KEY BLOCK-----'
    pgp_keys = re.findall(pgp_pattern, raw_content)

    # Emails
    email_pattern = r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b'
    emails = list(dict.fromkeys(re.findall(email_pattern, raw_content)))

    # Telegram handles (@handle, 5-32 chars, exclude emails)
    # Match @ handle not immediately preceded by alphanumeric or dot/hyphen
    raw_tg = re.findall(r'(?<![A-Za-z0-9._%+-])@([A-Za-z0-9_]{5,32})\b', raw_content)
    # Filter out domain names or parts of email
    telegram_handles = list(dict.fromkeys([f"@{h}" for h in raw_tg if not any(email.endswith(h) for email in emails)]))

    # --- THREAT ASSESSMENT (0-100 Score) ---
    threat_assessment = _calculate_threat_assessment(clean_text)

    # --- STYLOMETRIC FINGERPRINT SUMMARY ---
    stylometric_fingerprint = _extract_stylometric_summary(clean_text)

    # --- KNOWLEDGE GRAPH NODES MERGE-READY ---
    graph_nodes, graph_edges = _generate_knowledge_graph_elements(
        target_url=resolved_url,
        title=title,
        btc_addresses=btc_addresses,
        xmr_addresses=xmr_addresses,
        eth_addresses=eth_addresses,
        pgp_keys=pgp_keys,
        emails=emails,
        telegram_handles=telegram_handles,
        threat_score=threat_assessment["risk_score"]
    )

    return {
        "target_url": resolved_url,
        "title": title,
        "raw_text_preview": clean_text[:300] + ("..." if len(clean_text) > 300 else ""),
        "extracted_entities": {
            "bitcoin_addresses": btc_addresses,
            "monero_addresses": xmr_addresses,
            "ethereum_addresses": eth_addresses,
            "pgp_keys": pgp_keys,
            "telegram_handles": telegram_handles,
            "emails": emails,
        },
        "threat_assessment": threat_assessment,
        "stylometric_fingerprint": stylometric_fingerprint,
        "knowledge_graph": {
            "nodes": graph_nodes,
            "edges": graph_edges,
        },
    }


def _calculate_threat_assessment(text: str) -> Dict[str, Any]:
    """Calculate threat risk score (0-100) based on dark web activity keywords."""
    lower_text = text.lower()

    keywords_weights = {
        'ransomware': 25,
        'extortion': 25,
        'locker': 20,
        'exploit': 20,
        '0day': 20,
        'zero-day': 20,
        'rce': 20,
        'lpe': 15,
        'botnet': 20,
        'c2': 20,
        'ddos': 15,
        'mirai': 15,
        'carding': 15,
        'cvv': 15,
        'fullz': 15,
        'dump': 10,
        'escrow': 10,
        'vendor': 10,
        'market': 10,
        'counterfeit': 10,
        'payload': 15,
        'malware': 15,
    }

    matched_keywords = {}
    total_score = 0

    for kw, weight in keywords_weights.items():
        count = lower_text.count(kw)
        if count > 0:
            matched_keywords[kw] = count
            # Give weight for first hit + small bonus for repeat hits
            total_score += weight + min((count - 1) * 3, 10)

    # Cap risk score at 100
    risk_score = min(total_score, 100)

    if risk_score >= 75:
        risk_level = "CRITICAL"
        description = "High probability of active cybercrime / malware / ransomware operations"
    elif risk_score >= 50:
        risk_level = "HIGH"
        description = "Significant indicators of dark web market or exploit trading"
    elif risk_score >= 25:
        risk_level = "MEDIUM"
        description = "Moderate risk content with commercial or technical dark web activity"
    else:
        risk_level = "LOW"
        description = "Low threat severity or informational text"

    return {
        "risk_score": risk_score,
        "risk_level": risk_level,
        "description": description,
        "matched_keywords": matched_keywords,
        "total_keywords_detected": len(matched_keywords),
    }


def _extract_stylometric_summary(text: str) -> Dict[str, Any]:
    """Extract linguistic fingerprint summary using stylometry engine."""
    full_features = extract_features(text)

    # Formulate human-readable dominant traits
    traits = []
    if full_features.get("capitalization_ratio", 0) < 0.05:
        traits.append("Rarely capitalizes sentences (lowercase bias)")
    if full_features.get("exclamation_patterns", {}).get("!!!", 0) > 0:
        traits.append("Uses triple exclamation marks (!!!) for emphasis")
    if full_features.get("ellipsis_count", 0) >= 2:
        traits.append("Frequent trailing ellipses (...)")
    if full_features.get("leetspeak_ratio", 0) > 0.05:
        traits.append("Noticeable leetspeak number-letter substitution")
    if full_features.get("sign_off_patterns"):
        traits.append(f"Distinctive sign-offs detected: {', '.join(full_features['sign_off_patterns'])}")

    return {
        "avg_sentence_length": full_features.get("avg_sentence_length", 0),
        "avg_word_length": full_features.get("avg_word_length", 0),
        "vocabulary_richness": full_features.get("vocabulary_richness", 0),
        "capitalization_ratio": full_features.get("capitalization_ratio", 0),
        "leetspeak_ratio": full_features.get("leetspeak_ratio", 0),
        "sign_offs": full_features.get("sign_off_patterns", []),
        "dominant_stylometric_traits": traits if traits else ["Standard prose formatting"],
    }


def _generate_knowledge_graph_elements(
    target_url: str,
    title: str,
    btc_addresses: List[str],
    xmr_addresses: List[str],
    eth_addresses: List[str],
    pgp_keys: List[str],
    emails: List[str],
    telegram_handles: List[str],
    threat_score: int
) -> tuple:
    """Generate Knowledge Graph nodes and edges for the scraped target."""
    nodes = []
    edges = []

    source_node_id = f"scraped_{abs(hash(target_url)) % 100000}"
    nodes.append({
        "id": source_node_id,
        "type": "scraped_target",
        "label": title,
        "url": target_url,
        "threat_score": threat_score,
    })

    # Bitcoin wallets
    for idx, btc in enumerate(btc_addresses):
        w_id = f"btc_{btc[:8]}"
        nodes.append({
            "id": w_id,
            "type": "bitcoin_wallet",
            "label": f"{btc[:6]}...{btc[-4:]}",
            "address": btc,
        })
        edges.append({
            "source": source_node_id,
            "target": w_id,
            "relationship": "contains_btc_wallet",
            "confidence": 0.95,
        })

    # Monero wallets
    for idx, xmr in enumerate(xmr_addresses):
        w_id = f"xmr_{xmr[:8]}"
        nodes.append({
            "id": w_id,
            "type": "monero_wallet",
            "label": f"XMR:{xmr[:6]}...{xmr[-4:]}",
            "address": xmr,
        })
        edges.append({
            "source": source_node_id,
            "target": w_id,
            "relationship": "contains_xmr_wallet",
            "confidence": 0.95,
        })

    # Ethereum wallets
    for idx, eth in enumerate(eth_addresses):
        w_id = f"eth_{eth[:8]}"
        nodes.append({
            "id": w_id,
            "type": "ethereum_wallet",
            "label": f"ETH:{eth[:6]}...{eth[-4:]}",
            "address": eth,
        })
        edges.append({
            "source": source_node_id,
            "target": w_id,
            "relationship": "contains_eth_wallet",
            "confidence": 0.95,
        })

    # PGP Keys
    for idx, pgp in enumerate(pgp_keys):
        pgp_id = f"pgp_{idx+1}_{source_node_id}"
        nodes.append({
            "id": pgp_id,
            "type": "pgp_key",
            "label": f"PGP Key #{idx+1}",
        })
        edges.append({
            "source": source_node_id,
            "target": pgp_id,
            "relationship": "contains_pgp_key",
            "confidence": 0.99,
        })

    # Emails
    for email in emails:
        e_id = f"email_{email}"
        nodes.append({
            "id": e_id,
            "type": "email",
            "label": email,
        })
        edges.append({
            "source": source_node_id,
            "target": e_id,
            "relationship": "contains_email",
            "confidence": 0.95,
        })

    # Telegram handles
    for tg in telegram_handles:
        tg_id = f"tg_{tg.replace('@', '')}"
        nodes.append({
            "id": tg_id,
            "type": "telegram_handle",
            "label": tg,
        })
        edges.append({
            "source": source_node_id,
            "target": tg_id,
            "relationship": "contains_telegram",
            "confidence": 0.90,
        })

    return nodes, edges
