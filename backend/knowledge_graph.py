"""
knowledge_graph.py - Knowledge graph construction and traversal for threat intelligence.

Builds and queries a graph structure connecting dark web personas, clearnet
profiles, bitcoin wallets, PGP keys, forums, timezones, and other entities.
Supports entity search, connection traversal, and cross-platform identity linking.
"""

from typing import Dict, List, Any, Optional, Set
from collections import defaultdict, deque

from mock_data import (
    KNOWLEDGE_GRAPH_NODES,
    KNOWLEDGE_GRAPH_EDGES,
    DARK_WEB_PERSONAS,
    CLEARNET_PROFILES,
    STYLOMETRY_TEST_POSTS,
)
from stylometry import compare_texts


# ============================================================================
# GRAPH CONSTRUCTION
# ============================================================================

def build_graph() -> Dict[str, Any]:
    """
    Build the full knowledge graph from mock data.

    Constructs a graph with typed nodes and weighted, labeled edges suitable
    for visualization (e.g., with D3.js force-directed layouts) and traversal.

    Returns:
        Dictionary containing:
        - nodes: List of node objects with id, type, label, and metadata
        - edges: List of edge objects with source, target, relationship, and confidence
        - stats: Summary statistics about the graph
    """
    nodes = []
    for node_data in KNOWLEDGE_GRAPH_NODES:
        node = {
            "id": node_data["id"],
            "type": node_data["type"],
            "label": node_data["label"],
        }

        # Add type-specific styling
        node["color"] = _get_node_color(node_data["type"])
        node["size"] = _get_node_size(node_data["type"])
        node["icon"] = _get_node_icon(node_data["type"])

        # Add extra metadata if available
        if "risk_level" in node_data:
            node["risk_level"] = node_data["risk_level"]

        nodes.append(node)

    edges = []
    for edge_data in KNOWLEDGE_GRAPH_EDGES:
        edge = {
            "source": edge_data["source"],
            "target": edge_data["target"],
            "relationship": edge_data["relationship"],
            "confidence": edge_data["confidence"],
            "label": edge_data["relationship"].replace("_", " ").title(),
            "style": "dashed" if edge_data["confidence"] < 0.85 else "solid",
            "color": _get_edge_color(edge_data["relationship"]),
            "width": max(1, int(edge_data["confidence"] * 5)),
        }
        edges.append(edge)

    # Compute stats
    type_counts = defaultdict(int)
    for node in KNOWLEDGE_GRAPH_NODES:
        type_counts[node["type"]] += 1

    relationship_counts = defaultdict(int)
    for edge in KNOWLEDGE_GRAPH_EDGES:
        relationship_counts[edge["relationship"]] += 1

    stats = {
        "total_nodes": len(nodes),
        "total_edges": len(edges),
        "node_types": dict(type_counts),
        "relationship_types": dict(relationship_counts),
        "avg_confidence": round(
            sum(e["confidence"] for e in KNOWLEDGE_GRAPH_EDGES) / len(KNOWLEDGE_GRAPH_EDGES), 3
        ) if KNOWLEDGE_GRAPH_EDGES else 0,
    }

    return {
        "nodes": nodes,
        "edges": edges,
        "stats": stats,
    }


def _get_node_color(node_type: str) -> str:
    """Return a color hex code for a given node type."""
    color_map = {
        "dark_web_persona": "#ff4444",
        "clearnet_profile": "#44cc44",
        "bitcoin_wallet": "#ffaa00",
        "pgp_key": "#aa66ff",
        "forum": "#4488ff",
        "timezone": "#ff8844",
        "email": "#66cccc",
    }
    return color_map.get(node_type, "#888888")


def _get_node_size(node_type: str) -> int:
    """Return a display size for a given node type."""
    size_map = {
        "dark_web_persona": 30,
        "clearnet_profile": 28,
        "bitcoin_wallet": 22,
        "pgp_key": 18,
        "forum": 24,
        "timezone": 16,
        "email": 16,
    }
    return size_map.get(node_type, 15)


def _get_node_icon(node_type: str) -> str:
    """Return an icon identifier for a given node type."""
    icon_map = {
        "dark_web_persona": "skull",
        "clearnet_profile": "user",
        "bitcoin_wallet": "bitcoin",
        "pgp_key": "key",
        "forum": "message-circle",
        "timezone": "clock",
        "email": "mail",
    }
    return icon_map.get(node_type, "circle")


def _get_edge_color(relationship: str) -> str:
    """Return a color hex code for a given edge relationship type."""
    color_map = {
        "uses_wallet": "#ffaa00",
        "uses_pgp": "#aa66ff",
        "posts_on": "#4488ff",
        "active_timezone": "#ff8844",
        "uses_email": "#66cccc",
        "administers": "#ff4444",
        "transacted_with": "#ffcc00",
        "suspected_identity": "#ff0066",
    }
    return color_map.get(relationship, "#999999")


# ============================================================================
# ENTITY SEARCH
# ============================================================================

def search_entity(query: str) -> Dict[str, Any]:
    """
    Search for entities in the knowledge graph by name, label, or ID.

    Performs case-insensitive partial matching across node IDs, labels,
    and types. Returns matching nodes along with their direct connections.

    Args:
        query: Search query string.

    Returns:
        Dictionary with matching nodes and their connections.
    """
    query_lower = query.lower().strip()
    matches = []

    for node in KNOWLEDGE_GRAPH_NODES:
        # Search across id, label, and type
        searchable = f"{node['id']} {node['label']} {node['type']}".lower()
        if query_lower in searchable:
            # Get connections for this node
            connections = _get_direct_connections(node["id"])
            match_entry = {
                "node": {
                    "id": node["id"],
                    "type": node["type"],
                    "label": node["label"],
                    "color": _get_node_color(node["type"]),
                    "icon": _get_node_icon(node["type"]),
                },
                "connections": connections,
                "connection_count": len(connections),
            }

            # Add extra profile data if available
            if node["id"] in DARK_WEB_PERSONAS:
                persona = DARK_WEB_PERSONAS[node["id"]]
                match_entry["profile"] = {
                    "description": persona.get("description"),
                    "risk_level": persona.get("risk_level"),
                    "first_seen": persona.get("first_seen"),
                    "last_seen": persona.get("last_seen"),
                    "aliases": persona.get("aliases"),
                }
            elif node["id"] in CLEARNET_PROFILES:
                profile = CLEARNET_PROFILES[node["id"]]
                match_entry["profile"] = {
                    "real_name": profile.get("real_name"),
                    "occupation": profile.get("occupation"),
                    "platforms": profile.get("platforms"),
                    "location": profile.get("location"),
                }

            # Add risk level if available
            if "risk_level" in node:
                match_entry["node"]["risk_level"] = node["risk_level"]

            matches.append(match_entry)

    return {
        "query": query,
        "results_count": len(matches),
        "results": matches,
    }


def _get_direct_connections(entity_id: str) -> List[Dict[str, Any]]:
    """
    Get all direct connections (1 hop) for an entity.

    Args:
        entity_id: The node ID to find connections for.

    Returns:
        List of connection dictionaries.
    """
    connections = []

    for edge in KNOWLEDGE_GRAPH_EDGES:
        if edge["source"] == entity_id:
            # Outgoing edge
            target_node = _find_node(edge["target"])
            connections.append({
                "direction": "outgoing",
                "relationship": edge["relationship"],
                "confidence": edge["confidence"],
                "connected_node": target_node,
            })
        elif edge["target"] == entity_id:
            # Incoming edge
            source_node = _find_node(edge["source"])
            connections.append({
                "direction": "incoming",
                "relationship": edge["relationship"],
                "confidence": edge["confidence"],
                "connected_node": source_node,
            })

    return connections


def _find_node(node_id: str) -> Optional[Dict[str, Any]]:
    """Find a node by its ID and return its basic info."""
    for node in KNOWLEDGE_GRAPH_NODES:
        if node["id"] == node_id:
            return {
                "id": node["id"],
                "type": node["type"],
                "label": node["label"],
                "color": _get_node_color(node["type"]),
            }
    return {"id": node_id, "type": "unknown", "label": node_id, "color": "#888888"}


# ============================================================================
# CONNECTION TRAVERSAL
# ============================================================================

def get_connections(entity_id: str, depth: int = 2) -> Dict[str, Any]:
    """
    Get all connections up to N hops from an entity.

    Uses BFS to traverse the knowledge graph and collect all reachable
    nodes and edges within the specified depth.

    Args:
        entity_id: Starting node ID.
        depth: Maximum traversal depth (default: 2).

    Returns:
        Subgraph containing reachable nodes and edges.
    """
    # Build adjacency list for BFS
    adjacency = defaultdict(list)
    for edge in KNOWLEDGE_GRAPH_EDGES:
        adjacency[edge["source"]].append(edge)
        adjacency[edge["target"]].append({
            **edge,
            "source": edge["target"],
            "target": edge["source"],
            "_reversed": True,
        })

    # BFS traversal
    visited_nodes: Set[str] = set()
    visited_edges: Set[str] = set()
    collected_nodes = []
    collected_edges = []

    queue = deque([(entity_id, 0)])  # (node_id, current_depth)
    visited_nodes.add(entity_id)

    while queue:
        current_id, current_depth = queue.popleft()

        # Add node
        node_info = _find_node(current_id)
        if node_info:
            node_info["depth"] = current_depth
            node_info["is_root"] = current_id == entity_id
            node_info["size"] = _get_node_size(node_info.get("type", "unknown"))
            node_info["icon"] = _get_node_icon(node_info.get("type", "unknown"))
            collected_nodes.append(node_info)

        # Stop expanding at max depth
        if current_depth >= depth:
            continue

        # Explore neighbors
        for edge in adjacency.get(current_id, []):
            neighbor_id = edge["target"]
            edge_key = f"{edge['source']}-{edge['relationship']}-{edge['target']}"

            # Don't use reversed edge keys for dedup — use original direction
            original_key = edge_key
            if edge.get("_reversed"):
                original_key = f"{edge['target']}-{edge['relationship']}-{edge['source']}"

            if original_key not in visited_edges:
                visited_edges.add(original_key)
                # Add edge in original (non-reversed) direction
                if edge.get("_reversed"):
                    collected_edges.append({
                        "source": edge["target"],
                        "target": edge["source"],
                        "relationship": edge["relationship"],
                        "confidence": edge["confidence"],
                        "label": edge["relationship"].replace("_", " ").title(),
                        "color": _get_edge_color(edge["relationship"]),
                    })
                else:
                    collected_edges.append({
                        "source": edge["source"],
                        "target": edge["target"],
                        "relationship": edge["relationship"],
                        "confidence": edge["confidence"],
                        "label": edge["relationship"].replace("_", " ").title(),
                        "color": _get_edge_color(edge["relationship"]),
                    })

            if neighbor_id not in visited_nodes:
                visited_nodes.add(neighbor_id)
                queue.append((neighbor_id, current_depth + 1))

    return {
        "root_entity": entity_id,
        "depth": depth,
        "nodes": collected_nodes,
        "edges": collected_edges,
        "total_nodes": len(collected_nodes),
        "total_edges": len(collected_edges),
    }


# ============================================================================
# CROSS-PLATFORM IDENTITY LINKING
# ============================================================================

def find_cross_platform_links() -> Dict[str, Any]:
    """
    Find potential links between dark web personas and clearnet profiles.

    Analyzes multiple correlation signals:
    1. Timezone overlap
    2. Stylometric similarity (writing style analysis)
    3. Shared knowledge graph connections
    4. Behavioral pattern matching

    Returns:
        Dictionary containing potential identity links with evidence and confidence.
    """
    links = []

    # Compare each dark web persona against each clearnet profile
    for dw_name, dw_data in DARK_WEB_PERSONAS.items():
        for cn_name, cn_data in CLEARNET_PROFILES.items():
            evidence = []
            confidence_signals = []

            # --- 1. Timezone correlation ---
            dw_tz = dw_data.get("inferred_timezone", "")
            cn_tz = cn_data.get("timezone", "")
            if dw_tz and cn_tz and dw_tz == cn_tz:
                evidence.append({
                    "type": "timezone_match",
                    "description": f"Both active in {dw_tz} timezone",
                    "confidence": 0.60,
                })
                confidence_signals.append(0.60)

            # --- 2. Stylometric analysis ---
            dw_text = STYLOMETRY_TEST_POSTS.get(f"{dw_name}_combined", "")
            cn_text = STYLOMETRY_TEST_POSTS.get(f"{cn_name}_combined", "")

            if dw_text and cn_text:
                stylometry_result = compare_texts(dw_text, cn_text)
                evidence.append({
                    "type": "stylometry",
                    "description": (
                        f"Writing style similarity: {stylometry_result['overall_match_probability']:.1%} "
                        f"(Confidence: {stylometry_result['confidence_level']})"
                    ),
                    "confidence": stylometry_result["overall_match_probability"],
                    "matching_quirks": stylometry_result["matching_quirks"],
                    "cosine_similarity": stylometry_result["cosine_similarity"],
                })
                confidence_signals.append(stylometry_result["overall_match_probability"])

            # --- 3. Shared graph connections ---
            shared_connections = _find_shared_connections(dw_name, cn_name)
            if shared_connections:
                evidence.append({
                    "type": "shared_connections",
                    "description": f"Share {len(shared_connections)} common graph connections",
                    "connections": shared_connections,
                    "confidence": min(0.5 + len(shared_connections) * 0.1, 0.85),
                })
                confidence_signals.append(min(0.5 + len(shared_connections) * 0.1, 0.85))

            # --- 4. Existing suspected_identity edges ---
            for edge in KNOWLEDGE_GRAPH_EDGES:
                if (edge["relationship"] == "suspected_identity" and
                    ((edge["source"] == dw_name and edge["target"] == cn_name) or
                     (edge["source"] == cn_name and edge["target"] == dw_name))):
                    evidence.append({
                        "type": "prior_intelligence",
                        "description": f"Pre-existing intelligence link (confidence: {edge['confidence']:.0%})",
                        "confidence": edge["confidence"],
                    })
                    confidence_signals.append(edge["confidence"])

            # Calculate overall confidence (weighted average with bias toward strongest signal)
            if confidence_signals:
                max_signal = max(confidence_signals)
                avg_signal = sum(confidence_signals) / len(confidence_signals)
                overall_confidence = max_signal * 0.6 + avg_signal * 0.4
            else:
                overall_confidence = 0.0

            # Only include links with non-trivial confidence
            if overall_confidence >= 0.25:
                if overall_confidence >= 0.70:
                    verdict = "PROBABLE MATCH"
                elif overall_confidence >= 0.50:
                    verdict = "POSSIBLE MATCH"
                elif overall_confidence >= 0.35:
                    verdict = "WEAK LINK"
                else:
                    verdict = "UNLIKELY"

                links.append({
                    "dark_web_persona": {
                        "id": dw_name,
                        "aliases": dw_data.get("aliases", []),
                        "risk_level": dw_data.get("risk_level"),
                    },
                    "clearnet_profile": {
                        "id": cn_name,
                        "real_name": cn_data.get("real_name"),
                        "platforms": cn_data.get("platforms"),
                    },
                    "overall_confidence": round(overall_confidence, 4),
                    "verdict": verdict,
                    "evidence": evidence,
                    "evidence_count": len(evidence),
                })

    # Sort by confidence (highest first)
    links.sort(key=lambda x: x["overall_confidence"], reverse=True)

    # Summary statistics
    probable_matches = sum(1 for l in links if l["verdict"] == "PROBABLE MATCH")
    possible_matches = sum(1 for l in links if l["verdict"] == "POSSIBLE MATCH")

    return {
        "total_links_analyzed": len(DARK_WEB_PERSONAS) * len(CLEARNET_PROFILES),
        "significant_links_found": len(links),
        "probable_matches": probable_matches,
        "possible_matches": possible_matches,
        "links": links,
    }


def _find_shared_connections(entity1_id: str, entity2_id: str) -> List[Dict[str, Any]]:
    """
    Find nodes that both entities connect to in the knowledge graph.

    Args:
        entity1_id: First entity ID.
        entity2_id: Second entity ID.

    Returns:
        List of shared connection details.
    """
    # Get neighbors of each entity
    neighbors1 = set()
    neighbors2 = set()

    for edge in KNOWLEDGE_GRAPH_EDGES:
        if edge["source"] == entity1_id:
            neighbors1.add((edge["target"], edge["relationship"]))
        if edge["target"] == entity1_id:
            neighbors1.add((edge["source"], edge["relationship"]))
        if edge["source"] == entity2_id:
            neighbors2.add((edge["target"], edge["relationship"]))
        if edge["target"] == entity2_id:
            neighbors2.add((edge["source"], edge["relationship"]))

    # Find shared target nodes (not shared relationship labels)
    shared_targets_1 = {target for target, rel in neighbors1}
    shared_targets_2 = {target for target, rel in neighbors2}
    common_targets = shared_targets_1 & shared_targets_2

    # Exclude the entities themselves from shared connections
    common_targets -= {entity1_id, entity2_id}

    shared = []
    for target in common_targets:
        node = _find_node(target)
        # Get the relationship each entity has to this shared node
        rels1 = [rel for t, rel in neighbors1 if t == target]
        rels2 = [rel for t, rel in neighbors2 if t == target]
        shared.append({
            "shared_node": node,
            "entity1_relationship": rels1[0] if rels1 else "connected",
            "entity2_relationship": rels2[0] if rels2 else "connected",
        })

    return shared
