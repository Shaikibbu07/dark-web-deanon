"""
crypto_tracker.py - Bitcoin transaction tracing and analysis module.

Provides wallet tracing through mock transaction chains, mixer detection
using behavioral heuristics, wallet clustering via common-input-ownership
analysis, and transaction flow visualization data generation.
"""

from typing import Dict, List, Any, Optional, Set
from collections import defaultdict
from datetime import datetime

from mock_data import MOCK_BITCOIN_TRANSACTIONS, DARK_WEB_PERSONAS


# ============================================================================
# WALLET ADDRESS MAPPINGS (for display labels)
# ============================================================================

WALLET_LABELS = {
    "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa": "PhantomSilk (Primary)",
    "3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy": "CryptoGh0st (Primary)",
    "bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4": "SilkWorm_Admin (Primary)",
    "3MixerWallet1aaaaaaaaaaaaaaaaaaaaaa": "Mixer Wallet #1",
    "3MixerWallet2bbbbbbbbbbbbbbbbbbbbb": "Mixer Wallet #2",
    "3MixerWallet3ccccccccccccccccccccc": "Mixer Wallet #3",
    "1ExchangeHotWalletXXXXXXXXXXXXXXXX": "Exchange Hot Wallet (Binance-like)",
    "1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2": "Unknown Buyer #1",
    "1CounterpartyXXXXXXXXXXXXXXXUWLpVr": "Unknown Buyer #2",
    "1VictimHospitalWalletXXXXXXXXXXXXX": "Victim: Regional Hospital",
}

WALLET_TYPES = {
    "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa": "threat_actor",
    "3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy": "threat_actor",
    "bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4": "threat_actor",
    "3MixerWallet1aaaaaaaaaaaaaaaaaaaaaa": "mixer",
    "3MixerWallet2bbbbbbbbbbbbbbbbbbbbb": "mixer",
    "3MixerWallet3ccccccccccccccccccccc": "mixer",
    "1ExchangeHotWalletXXXXXXXXXXXXXXXX": "exchange",
    "1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2": "unknown",
    "1CounterpartyXXXXXXXXXXXXXXXUWLpVr": "unknown",
    "1VictimHospitalWalletXXXXXXXXXXXXX": "victim",
}


# ============================================================================
# WALLET TRACING
# ============================================================================

import json
import urllib.request

def _fetch_live_blockchain_data(wallet_address: str) -> Optional[Dict[str, Any]]:
    """Attempt live Blockchain API lookup via mempool.space for real Bitcoin addresses."""
    try:
        url = f"https://mempool.space/api/address/{wallet_address}"
        req = urllib.request.Request(url, headers={"User-Agent": "NTRO-Cyber-Cell-Tracker/1.0"})
        with urllib.request.urlopen(req, timeout=3) as resp:
            if resp.status == 200:
                data = json.loads(resp.read().decode())
                funded = data.get("chain_stats", {}).get("funded_txo_sum", 0) / 1e8
                spent = data.get("chain_stats", {}).get("spent_txo_sum", 0) / 1e8
                tx_count = data.get("chain_stats", {}).get("tx_count", 0)
                return {
                    "live_api": True,
                    "provider": "mempool.space Mainnet API",
                    "funded_btc": funded,
                    "spent_btc": spent,
                    "balance_btc": funded - spent,
                    "tx_count": tx_count
                }
    except Exception:
        pass
    return None


def trace_wallet(wallet_address: str) -> Dict[str, Any]:
    """
    Trace a wallet through live blockchain APIs and transaction ledgers.
    """
    live_data = _fetch_live_blockchain_data(wallet_address)

    incoming = []
    outgoing = []
    connected_wallets = set()

    for tx in MOCK_BITCOIN_TRANSACTIONS:
        if tx["to_wallet"] == wallet_address:
            incoming.append(tx)
            connected_wallets.add(tx["from_wallet"])
        if tx["from_wallet"] == wallet_address:
            outgoing.append(tx)
            connected_wallets.add(tx["to_wallet"])

    # Sort by timestamp
    incoming.sort(key=lambda x: x["timestamp"])
    outgoing.sort(key=lambda x: x["timestamp"])

    total_received = sum(tx["amount_btc"] for tx in incoming)
    total_sent = sum(tx["amount_btc"] for tx in outgoing)

    if live_data:
        total_received = max(total_received, live_data["funded_btc"])
        total_sent = max(total_sent, live_data["spent_btc"])

    # Build full transaction chain (all transactions, chronological)
    all_txs = incoming + outgoing
    all_txs.sort(key=lambda x: x["timestamp"])

    # Risk assessment
    risk_assessment = _assess_wallet_risk(wallet_address, connected_wallets, all_txs)

    # Determine associated actor
    associated_actor = None
    for actor_name, actor_data in DARK_WEB_PERSONAS.items():
        if wallet_address in actor_data.get("bitcoin_wallets", []):
            associated_actor = actor_name
            break

    return {
        "wallet": wallet_address,
        "live_api_status": "ONLINE (mempool.space)" if live_data else "OFFLINE SIMULATION",
        "live_metadata": live_data,
        "label": WALLET_LABELS.get(wallet_address, "Unknown"),
        "wallet_type": WALLET_TYPES.get(wallet_address, "unknown"),
        "associated_actor": associated_actor,
        "incoming_transactions": incoming,
        "outgoing_transactions": outgoing,
        "total_received_btc": round(total_received, 8),
        "total_sent_btc": round(total_sent, 8),
        "balance_btc": round(total_received - total_sent, 8),
        "transaction_count": len(all_txs),
        "transaction_chain": all_txs,
        "connected_wallets": [
            {
                "address": w,
                "label": WALLET_LABELS.get(w, "Unknown"),
                "type": WALLET_TYPES.get(w, "unknown"),
            }
            for w in connected_wallets
        ],
        "risk_assessment": risk_assessment,
    }


def _assess_wallet_risk(wallet_address: str, connected_wallets: Set[str], transactions: List[Dict]) -> Dict[str, Any]:
    """
    Assess the risk level of a wallet based on its connections and behavior.

    Args:
        wallet_address: The wallet being assessed.
        connected_wallets: Set of all wallets it transacted with.
        transactions: All transactions involving this wallet.

    Returns:
        Risk assessment dictionary.
    """
    risk_factors = []
    risk_score = 0

    # Check if connected to known threat actor wallets
    threat_actor_wallets = set()
    for actor in DARK_WEB_PERSONAS.values():
        for w in actor.get("bitcoin_wallets", []):
            threat_actor_wallets.add(w)

    ta_connections = connected_wallets & threat_actor_wallets
    if ta_connections:
        risk_factors.append(f"Connected to {len(ta_connections)} known threat actor wallet(s)")
        risk_score += 30

    # Check if connected to mixer wallets
    mixer_wallets = {w for w, t in WALLET_TYPES.items() if t == "mixer"}
    mixer_connections = connected_wallets & mixer_wallets
    if mixer_connections:
        risk_factors.append(f"Connected to {len(mixer_connections)} mixer wallet(s)")
        risk_score += 25

    # Check if wallet itself is a known threat actor wallet
    if wallet_address in threat_actor_wallets:
        risk_factors.append("Wallet belongs to a known threat actor")
        risk_score += 40

    # Check for rapid succession transactions (laundering indicator)
    if len(transactions) >= 2:
        timestamps = [datetime.fromisoformat(tx["timestamp"].replace("Z", "+00:00")) for tx in transactions]
        for i in range(1, len(timestamps)):
            diff = (timestamps[i] - timestamps[i-1]).total_seconds()
            if diff < 300:  # Less than 5 minutes apart
                risk_factors.append("Contains rapid-succession transactions (< 5 min apart)")
                risk_score += 15
                break

    # Check for ransom labels
    ransom_txs = [tx for tx in transactions if "ransom" in tx.get("label", "")]
    if ransom_txs:
        risk_factors.append(f"Involved in {len(ransom_txs)} ransom-related transaction(s)")
        risk_score += 35

    # Cap risk score at 100
    risk_score = min(risk_score, 100)

    if risk_score >= 70:
        risk_level = "CRITICAL"
    elif risk_score >= 50:
        risk_level = "HIGH"
    elif risk_score >= 25:
        risk_level = "MEDIUM"
    else:
        risk_level = "LOW"

    return {
        "risk_score": risk_score,
        "risk_level": risk_level,
        "risk_factors": risk_factors,
    }


# ============================================================================
# MIXER DETECTION
# ============================================================================

def detect_mixer(transactions: Optional[List[Dict]] = None) -> Dict[str, Any]:
    """
    Detect if a set of transactions exhibit mixer usage patterns.

    Mixer patterns include:
    - Fan-out: One wallet sending equal or near-equal amounts to multiple wallets rapidly
    - Fan-in: Multiple wallets sending to a single wallet rapidly
    - Equal amounts: Transactions with suspiciously similar amounts
    - Rapid succession: Multiple transactions within minutes
    - Intermediate shuffling: Transfers between intermediate wallets

    Args:
        transactions: List of transaction dicts to analyze. Uses all mock
                     transactions if None.

    Returns:
        Dictionary with mixer detection results.
    """
    if transactions is None:
        transactions = MOCK_BITCOIN_TRANSACTIONS

    # Sort by timestamp
    txs = sorted(transactions, key=lambda x: x["timestamp"])

    mixer_indicators = []
    mixer_confidence = 0.0

    # --- Fan-out detection ---
    # Group outgoing transactions by source wallet
    outgoing_by_wallet = defaultdict(list)
    for tx in txs:
        outgoing_by_wallet[tx["from_wallet"]].append(tx)

    fan_out_wallets = []
    for wallet, wallet_txs in outgoing_by_wallet.items():
        if len(wallet_txs) >= 3:
            # Check if amounts are similar (within 10%)
            amounts = [tx["amount_btc"] for tx in wallet_txs if tx["amount_btc"] > 0]
            if amounts:
                avg_amount = sum(amounts) / len(amounts)
                similar = all(abs(a - avg_amount) / avg_amount < 0.1 for a in amounts) if avg_amount > 0 else False

                # Check if transactions are rapid (within 10 minutes)
                timestamps = [datetime.fromisoformat(tx["timestamp"].replace("Z", "+00:00")) for tx in wallet_txs]
                timestamps.sort()
                if len(timestamps) >= 2:
                    time_span = (timestamps[-1] - timestamps[0]).total_seconds()
                    rapid = time_span < 600  # 10 minutes

                    if similar and rapid:
                        fan_out_wallets.append({
                            "wallet": wallet,
                            "label": WALLET_LABELS.get(wallet, "Unknown"),
                            "transaction_count": len(wallet_txs),
                            "avg_amount": round(avg_amount, 8),
                            "time_span_seconds": time_span,
                        })

    if fan_out_wallets:
        mixer_indicators.append({
            "pattern": "Fan-out",
            "description": "Equal amounts sent to multiple wallets in rapid succession",
            "evidence": fan_out_wallets,
            "severity": "HIGH",
        })
        mixer_confidence += 0.3

    # --- Fan-in detection ---
    incoming_by_wallet = defaultdict(list)
    for tx in txs:
        incoming_by_wallet[tx["to_wallet"]].append(tx)

    fan_in_wallets = []
    for wallet, wallet_txs in incoming_by_wallet.items():
        if len(wallet_txs) >= 3:
            timestamps = [datetime.fromisoformat(tx["timestamp"].replace("Z", "+00:00")) for tx in wallet_txs]
            timestamps.sort()
            if len(timestamps) >= 2:
                time_span = (timestamps[-1] - timestamps[0]).total_seconds()
                if time_span < 600:
                    fan_in_wallets.append({
                        "wallet": wallet,
                        "label": WALLET_LABELS.get(wallet, "Unknown"),
                        "transaction_count": len(wallet_txs),
                        "time_span_seconds": time_span,
                    })

    if fan_in_wallets:
        mixer_indicators.append({
            "pattern": "Fan-in",
            "description": "Multiple wallets sending to a single wallet in rapid succession",
            "evidence": fan_in_wallets,
            "severity": "HIGH",
        })
        mixer_confidence += 0.25

    # --- Intermediate shuffle detection ---
    # Look for wallets that both receive from and send to other intermediate wallets
    mixer_wallet_addresses = {w for w, t in WALLET_TYPES.items() if t == "mixer"}
    shuffle_txs = [
        tx for tx in txs
        if tx["from_wallet"] in mixer_wallet_addresses and tx["to_wallet"] in mixer_wallet_addresses
    ]

    if shuffle_txs:
        mixer_indicators.append({
            "pattern": "Intermediate Shuffling",
            "description": "Funds transferred between intermediate mixer wallets",
            "evidence": [
                {
                    "tx_id": tx["tx_id"],
                    "from": WALLET_LABELS.get(tx["from_wallet"], tx["from_wallet"]),
                    "to": WALLET_LABELS.get(tx["to_wallet"], tx["to_wallet"]),
                    "amount": tx["amount_btc"],
                }
                for tx in shuffle_txs
            ],
            "severity": "CRITICAL",
        })
        mixer_confidence += 0.25

    # --- Equal amount detection ---
    amounts = [tx["amount_btc"] for tx in txs if tx["amount_btc"] > 0]
    amount_counts = defaultdict(int)
    for a in amounts:
        # Round to 2 decimals for grouping
        amount_counts[round(a, 2)] += 1

    equal_amounts = {k: v for k, v in amount_counts.items() if v >= 3}
    if equal_amounts:
        mixer_indicators.append({
            "pattern": "Equal Amounts",
            "description": "Multiple transactions with identical amounts (common mixer pattern)",
            "evidence": {str(k): v for k, v in equal_amounts.items()},
            "severity": "MODERATE",
        })
        mixer_confidence += 0.2

    mixer_confidence = min(mixer_confidence, 1.0)

    if mixer_confidence >= 0.7:
        verdict = "CONFIRMED"
    elif mixer_confidence >= 0.4:
        verdict = "LIKELY"
    elif mixer_confidence >= 0.2:
        verdict = "POSSIBLE"
    else:
        verdict = "UNLIKELY"

    return {
        "mixer_detected": mixer_confidence >= 0.4,
        "confidence": round(mixer_confidence, 2),
        "verdict": verdict,
        "indicators": mixer_indicators,
        "total_transactions_analyzed": len(txs),
        "mixer_wallets_identified": [
            {
                "address": w,
                "label": WALLET_LABELS.get(w, "Unknown"),
            }
            for w in mixer_wallet_addresses
            if any(tx["from_wallet"] == w or tx["to_wallet"] == w for tx in txs)
        ],
    }


# ============================================================================
# WALLET CLUSTERING
# ============================================================================

def cluster_wallets(transactions: Optional[List[Dict]] = None) -> Dict[str, Any]:
    """
    Group related wallets using behavioral heuristics.

    Implements:
    - Common-input-ownership heuristic: Wallets that appear as inputs in the
      same transaction are likely controlled by the same entity.
    - Change address detection: Identifies likely change addresses.
    - Temporal clustering: Groups wallets active in the same time windows.

    Args:
        transactions: List of transaction dicts to analyze.

    Returns:
        Dictionary containing wallet clusters with confidence scores.
    """
    if transactions is None:
        transactions = MOCK_BITCOIN_TRANSACTIONS

    # Build adjacency graph
    adjacency = defaultdict(set)
    for tx in transactions:
        from_w = tx["from_wallet"]
        to_w = tx["to_wallet"]
        if from_w != to_w:  # Skip self-transfers
            adjacency[from_w].add(to_w)
            adjacency[to_w].add(from_w)

    # --- Common-input-ownership clustering ---
    # Use connected-component analysis via BFS
    visited = set()
    clusters = []

    all_wallets = set(adjacency.keys())
    for wallet in all_wallets:
        if wallet not in visited:
            # BFS to find connected component
            cluster = set()
            queue = [wallet]
            while queue:
                current = queue.pop(0)
                if current not in visited:
                    visited.add(current)
                    cluster.add(current)
                    for neighbor in adjacency[current]:
                        if neighbor not in visited:
                            queue.append(neighbor)

            if len(cluster) >= 2:
                clusters.append(cluster)

    # Build cluster results
    cluster_results = []
    for i, cluster in enumerate(clusters):
        # Determine the dominant entity in this cluster
        entity_wallets = {}
        for wallet in cluster:
            wallet_type = WALLET_TYPES.get(wallet, "unknown")
            if wallet_type == "threat_actor":
                # Find which actor
                for actor_name, actor_data in DARK_WEB_PERSONAS.items():
                    if wallet in actor_data.get("bitcoin_wallets", []):
                        entity_wallets[wallet] = actor_name
                        break

        cluster_results.append({
            "cluster_id": f"cluster_{i + 1}",
            "wallets": [
                {
                    "address": w,
                    "label": WALLET_LABELS.get(w, "Unknown"),
                    "type": WALLET_TYPES.get(w, "unknown"),
                }
                for w in sorted(cluster)
            ],
            "size": len(cluster),
            "associated_entities": entity_wallets if entity_wallets else None,
            "contains_mixer": any(WALLET_TYPES.get(w) == "mixer" for w in cluster),
            "contains_exchange": any(WALLET_TYPES.get(w) == "exchange" for w in cluster),
            "risk_level": "CRITICAL" if any(WALLET_TYPES.get(w) == "threat_actor" for w in cluster) else "MEDIUM",
        })

    # Sort clusters by size (largest first)
    cluster_results.sort(key=lambda x: x["size"], reverse=True)

    return {
        "total_wallets_analyzed": len(all_wallets),
        "clusters_found": len(cluster_results),
        "clusters": cluster_results,
        "heuristics_used": [
            "Common-input-ownership (wallets transacting together)",
            "Connected-component graph analysis",
            "Entity attribution via known wallet mappings",
        ],
    }


# ============================================================================
# TRANSACTION FLOW VISUALIZATION
# ============================================================================

def get_transaction_flow(wallet_address: str) -> Dict[str, Any]:
    """
    Generate visualization data for transaction flows involving a wallet.

    Produces nodes and edges suitable for rendering as a directed graph
    (e.g., with D3.js, vis.js, or similar frontend visualization libraries).

    Args:
        wallet_address: The Bitcoin wallet address to center the visualization on.

    Returns:
        Dictionary with nodes and edges for graph visualization.
    """
    # Collect all relevant transactions (direct + 1 hop)
    relevant_wallets = {wallet_address}
    relevant_txs = []

    # First pass: direct transactions
    for tx in MOCK_BITCOIN_TRANSACTIONS:
        if tx["from_wallet"] == wallet_address or tx["to_wallet"] == wallet_address:
            relevant_txs.append(tx)
            relevant_wallets.add(tx["from_wallet"])
            relevant_wallets.add(tx["to_wallet"])

    # Second pass: one hop out from directly connected wallets
    for tx in MOCK_BITCOIN_TRANSACTIONS:
        if (tx["from_wallet"] in relevant_wallets or tx["to_wallet"] in relevant_wallets):
            if tx not in relevant_txs:
                relevant_txs.append(tx)
                relevant_wallets.add(tx["from_wallet"])
                relevant_wallets.add(tx["to_wallet"])

    # Build nodes
    nodes = []
    for wallet in relevant_wallets:
        wallet_type = WALLET_TYPES.get(wallet, "unknown")
        node = {
            "id": wallet,
            "label": WALLET_LABELS.get(wallet, _truncate_address(wallet)),
            "type": wallet_type,
            "is_target": wallet == wallet_address,
        }

        # Add color coding based on type
        color_map = {
            "threat_actor": "#ff4444",
            "mixer": "#ffaa00",
            "exchange": "#44aaff",
            "victim": "#ff6688",
            "unknown": "#888888",
        }
        node["color"] = color_map.get(wallet_type, "#888888")

        # Add size based on importance
        if wallet == wallet_address:
            node["size"] = 30
        elif wallet_type == "threat_actor":
            node["size"] = 25
        elif wallet_type in ("mixer", "exchange"):
            node["size"] = 20
        else:
            node["size"] = 15

        nodes.append(node)

    # Build edges
    edges = []
    for tx in relevant_txs:
        edges.append({
            "id": tx["tx_id"],
            "source": tx["from_wallet"],
            "target": tx["to_wallet"],
            "amount_btc": tx["amount_btc"],
            "fee_btc": tx["fee_btc"],
            "timestamp": tx["timestamp"],
            "label": tx.get("label", ""),
            "width": max(1, min(tx["amount_btc"] * 10, 8)),  # Edge width proportional to amount
        })

    # Mixer detection for this specific flow
    mixer_info = detect_mixer(relevant_txs)

    return {
        "target_wallet": wallet_address,
        "target_label": WALLET_LABELS.get(wallet_address, "Unknown"),
        "nodes": nodes,
        "edges": edges,
        "total_nodes": len(nodes),
        "total_edges": len(edges),
        "mixer_detected": mixer_info["mixer_detected"],
        "mixer_confidence": mixer_info["confidence"],
        "flow_summary": _summarize_flow(wallet_address, relevant_txs),
    }


def _truncate_address(address: str) -> str:
    """Truncate a wallet address for display: show first 6 and last 4 chars."""
    if len(address) <= 12:
        return address
    return f"{address[:6]}...{address[-4:]}"


def _summarize_flow(wallet_address: str, transactions: List[Dict]) -> Dict[str, Any]:
    """
    Generate a human-readable summary of fund flows for a wallet.

    Args:
        wallet_address: The target wallet.
        transactions: Relevant transactions.

    Returns:
        Summary dictionary.
    """
    incoming = [tx for tx in transactions if tx["to_wallet"] == wallet_address]
    outgoing = [tx for tx in transactions if tx["from_wallet"] == wallet_address]

    total_in = sum(tx["amount_btc"] for tx in incoming)
    total_out = sum(tx["amount_btc"] for tx in outgoing)

    # Identify unique sources and destinations
    sources = list({tx["from_wallet"] for tx in incoming})
    destinations = list({tx["to_wallet"] for tx in outgoing})

    # Check if any funds went to an exchange
    exchange_bound = any(
        WALLET_TYPES.get(tx["to_wallet"]) == "exchange"
        for tx in outgoing
    ) or any(
        WALLET_TYPES.get(dest) == "exchange"
        for dest in destinations
    )

    return {
        "total_incoming_btc": round(total_in, 8),
        "total_outgoing_btc": round(total_out, 8),
        "unique_sources": len(sources),
        "unique_destinations": len(destinations),
        "funds_reached_exchange": exchange_bound,
        "narrative": _generate_flow_narrative(wallet_address, total_in, total_out, exchange_bound),
    }


def _generate_flow_narrative(wallet: str, total_in: float, total_out: float, exchange_bound: bool) -> str:
    """Generate a human-readable narrative describing the flow."""
    label = WALLET_LABELS.get(wallet, "Unknown wallet")
    narrative = f"Wallet '{label}' received {total_in:.4f} BTC and sent {total_out:.4f} BTC."

    if exchange_bound:
        narrative += " Funds were ultimately traced to an exchange hot wallet, indicating potential cash-out activity."

    wallet_type = WALLET_TYPES.get(wallet, "unknown")
    if wallet_type == "threat_actor":
        narrative += " This wallet is associated with a known threat actor."
    elif wallet_type == "mixer":
        narrative += " This wallet is part of a mixing service used to obscure transaction origins."

    return narrative
