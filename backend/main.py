"""
main.py - FastAPI application for the NTRO Dark Web Threat Actor De-anonymization system.

Provides REST API endpoints for:
- Dashboard statistics
- Stylometric text comparison and batch analysis
- Bitcoin transaction tracing and flow visualization
- Knowledge graph queries and cross-platform identity linking
- Threat actor profiles and activity timelines

All endpoints return well-structured JSON responses with proper error handling.
"""

from typing import Optional, List
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from mock_data import (
    DARK_WEB_PERSONAS,
    CLEARNET_PROFILES,
    MOCK_BITCOIN_TRANSACTIONS,
    STYLOMETRY_TEST_POSTS,
    ACTIVITY_TIMELINES,
    DASHBOARD_STATS,
)
from stylometry import compare_texts, batch_compare, extract_features
from crypto_tracker import trace_wallet, detect_mixer, cluster_wallets, get_transaction_flow
from knowledge_graph import build_graph, search_entity, get_connections, find_cross_platform_links


# ============================================================================
# PYDANTIC MODELS
# ============================================================================

class TextCompareRequest(BaseModel):
    """Request body for comparing two texts."""
    text1: str = Field(..., min_length=10, description="First text sample (e.g., dark web post)")
    text2: str = Field(..., min_length=10, description="Second text sample (e.g., clearnet writing)")


class BatchCompareRequest(BaseModel):
    """Request body for comparing one text against multiple candidates."""
    suspect_text: str = Field(..., min_length=10, description="The suspect text to attribute")
    candidate_texts: dict = Field(
        ...,
        description="Dictionary mapping candidate IDs to their text samples",
        examples=[{"candidate_1": "sample text...", "candidate_2": "another sample..."}],
    )


class APIResponse(BaseModel):
    """Standard API response wrapper."""
    status: str = "success"
    data: dict = {}
    message: str = ""


# ============================================================================
# APPLICATION SETUP
# ============================================================================

app = FastAPI(
    title="NTRO Dark Web Threat Actor De-anonymization API",
    description=(
        "Prototype API for de-anonymizing dark web threat actors through "
        "stylometric analysis, cryptocurrency tracing, and knowledge graph correlation. "
        "⚠️ This is a prototype using mock data for demonstration purposes only."
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS middleware — allow all origins for prototype
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================================
# ROOT ENDPOINT
# ============================================================================

@app.get("/", tags=["General"])
async def root():
    """API information and health check."""
    return {
        "name": "NTRO Dark Web Threat Actor De-anonymization API",
        "version": "1.0.0",
        "status": "operational",
        "description": (
            "Prototype API for de-anonymizing dark web threat actors through "
            "stylometric analysis, cryptocurrency tracing, and knowledge graph correlation."
        ),
        "endpoints": {
            "docs": "/docs",
            "dashboard": "/api/dashboard/stats",
            "stylometry": "/api/stylometry/",
            "crypto": "/api/crypto/",
            "graph": "/api/graph/",
            "actors": "/api/actors",
        },
        "disclaimer": "⚠️ Prototype using mock data for demonstration purposes only.",
    }


# ============================================================================
# DASHBOARD ENDPOINTS
# ============================================================================

@app.get("/api/dashboard/stats", tags=["Dashboard"])
async def dashboard_stats():
    """
    Get dashboard statistics.

    Returns aggregate counts of tracked actors, monitored wallets,
    scraped forums, and active investigations.
    """
    return {
        "status": "success",
        "data": DASHBOARD_STATS,
    }


# ============================================================================
# STYLOMETRY ENDPOINTS
# ============================================================================

@app.post("/api/stylometry/compare", tags=["Stylometry"])
async def stylometry_compare(request: TextCompareRequest):
    """
    Compare two texts for authorship similarity.

    Uses TF-IDF character n-gram cosine similarity, linguistic feature
    extraction, and quirk matching to determine if two texts may have
    been written by the same author.
    """
    try:
        result = compare_texts(request.text1, request.text2)
        return {
            "status": "success",
            "data": result,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Stylometry analysis failed: {str(e)}")


@app.post("/api/stylometry/batch-compare", tags=["Stylometry"])
async def stylometry_batch_compare(request: BatchCompareRequest):
    """
    Compare one suspect text against multiple candidate texts.

    Returns a ranked list of candidates sorted by match probability.
    """
    try:
        if not request.candidate_texts:
            raise HTTPException(status_code=400, detail="At least one candidate text is required")

        results = batch_compare(request.suspect_text, request.candidate_texts)
        return {
            "status": "success",
            "data": {
                "total_candidates": len(request.candidate_texts),
                "rankings": results,
                "best_match": results[0] if results else None,
            },
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Batch comparison failed: {str(e)}")


@app.get("/api/stylometry/demo", tags=["Stylometry"])
async def stylometry_demo():
    """
    Get a pre-loaded demo comparison.

    Compares PhantomSilk's dark web posts against all clearnet profiles,
    demonstrating how the system identifies User_B (Marcus Webb) as the
    most likely match based on shared writing quirks.
    """
    try:
        # PhantomSilk vs all clearnet candidates
        suspect_text = STYLOMETRY_TEST_POSTS["PhantomSilk_combined"]
        candidate_texts = {
            "User_A (Sarah Chen)": STYLOMETRY_TEST_POSTS["User_A_combined"],
            "User_B (Marcus Webb)": STYLOMETRY_TEST_POSTS["User_B_combined"],
            "User_C (Alex Kovalev)": STYLOMETRY_TEST_POSTS["User_C_combined"],
        }

        rankings = batch_compare(suspect_text, candidate_texts)

        # Also do CryptoGh0st vs all clearnet candidates
        suspect_text_cg = STYLOMETRY_TEST_POSTS["CryptoGh0st_combined"]
        rankings_cg = batch_compare(suspect_text_cg, candidate_texts)

        return {
            "status": "success",
            "data": {
                "demo_description": (
                    "This demo compares dark web personas' writing samples against "
                    "clearnet profiles to identify potential authorship matches."
                ),
                "analysis_1": {
                    "suspect": "PhantomSilk (Dark Web Vendor)",
                    "suspect_text_preview": suspect_text[:200] + "...",
                    "rankings": rankings,
                    "conclusion": (
                        "User_B (Marcus Webb) shows the highest match probability due to "
                        "shared writing quirks: no capitalization, '!!!' emphasis, trailing '...', "
                        "'peace out.' sign-off, and 'no exceptions.' phrase."
                    ),
                },
                "analysis_2": {
                    "suspect": "CryptoGh0st (Ransomware Operator)",
                    "suspect_text_preview": suspect_text_cg[:200] + "...",
                    "rankings": rankings_cg,
                    "conclusion": (
                        "User_C (Alex Kovalev) shows the highest match probability due to "
                        "shared leetspeak patterns and excessive parenthetical asides."
                    ),
                },
            },
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Demo generation failed: {str(e)}")


# ============================================================================
# CRYPTO TRACKER ENDPOINTS
# ============================================================================

@app.get("/api/crypto/trace/{wallet}", tags=["Crypto Tracker"])
async def crypto_trace(wallet: str):
    """
    Trace a wallet through mock transactions.

    Returns all incoming and outgoing transactions, connected wallets,
    balance, and risk assessment for the specified wallet address.
    """
    result = trace_wallet(wallet)

    if result["transaction_count"] == 0:
        raise HTTPException(
            status_code=404,
            detail=f"No transactions found for wallet: {wallet}. "
                   f"Try one of: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa, "
                   f"3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy, "
                   f"bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4"
        )

    return {
        "status": "success",
        "data": result,
    }


@app.get("/api/crypto/flow/{wallet}", tags=["Crypto Tracker"])
async def crypto_flow(wallet: str):
    """
    Get transaction flow visualization data for a wallet.

    Returns nodes and edges suitable for rendering as a directed graph,
    showing how funds flow through the network.
    """
    result = get_transaction_flow(wallet)

    if result["total_edges"] == 0:
        raise HTTPException(
            status_code=404,
            detail=f"No transaction flow found for wallet: {wallet}"
        )

    return {
        "status": "success",
        "data": result,
    }


@app.get("/api/crypto/clusters", tags=["Crypto Tracker"])
async def crypto_clusters():
    """
    Get wallet clusters.

    Groups related wallets using common-input-ownership heuristics
    and graph connectivity analysis.
    """
    result = cluster_wallets()
    return {
        "status": "success",
        "data": result,
    }


@app.get("/api/crypto/mixer-detection", tags=["Crypto Tracker"])
async def crypto_mixer_detection():
    """
    Run mixer detection analysis on all transactions.

    Analyzes transaction patterns for fan-out, fan-in, equal amounts,
    and rapid succession indicators of mixing service usage.
    """
    result = detect_mixer()
    return {
        "status": "success",
        "data": result,
    }


# ============================================================================
# KNOWLEDGE GRAPH ENDPOINTS
# ============================================================================

@app.get("/api/graph/full", tags=["Knowledge Graph"])
async def graph_full():
    """
    Get the full knowledge graph.

    Returns all nodes and edges with visualization metadata (colors, sizes, icons).
    """
    result = build_graph()
    return {
        "status": "success",
        "data": result,
    }


@app.get("/api/graph/search", tags=["Knowledge Graph"])
async def graph_search(q: str = Query(..., min_length=1, description="Search query")):
    """
    Search for entities in the knowledge graph.

    Performs case-insensitive partial matching across node IDs, labels, and types.
    """
    result = search_entity(q)
    return {
        "status": "success",
        "data": result,
    }


@app.get("/api/graph/connections/{entity_id}", tags=["Knowledge Graph"])
async def graph_connections(entity_id: str, depth: int = Query(2, ge=1, le=5)):
    """
    Get all connections up to N hops from an entity.

    Returns a subgraph containing all reachable nodes and edges
    within the specified traversal depth.
    """
    # Validate entity exists
    from mock_data import KNOWLEDGE_GRAPH_NODES
    valid_ids = {node["id"] for node in KNOWLEDGE_GRAPH_NODES}
    if entity_id not in valid_ids:
        raise HTTPException(
            status_code=404,
            detail=f"Entity '{entity_id}' not found. Valid entities include: "
                   f"{', '.join(sorted(list(valid_ids))[:10])}..."
        )

    result = get_connections(entity_id, depth=depth)
    return {
        "status": "success",
        "data": result,
    }


@app.get("/api/graph/cross-links", tags=["Knowledge Graph"])
async def graph_cross_links():
    """
    Get cross-platform identity links.

    Analyzes timezone overlap, stylometric similarity, and shared graph
    connections to find potential links between dark web personas and
    clearnet profiles.
    """
    try:
        result = find_cross_platform_links()
        return {
            "status": "success",
            "data": result,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Cross-link analysis failed: {str(e)}")


# ============================================================================
# THREAT ACTOR ENDPOINTS
# ============================================================================

@app.get("/api/actors", tags=["Threat Actors"])
async def list_actors():
    """
    List all tracked threat actors.

    Returns summary information for each dark web persona
    including risk level, known forums, and wallet addresses.
    """
    actors = []
    for actor_id, data in DARK_WEB_PERSONAS.items():
        actors.append({
            "id": actor_id,
            "username": data["username"],
            "aliases": data["aliases"],
            "description": data["description"],
            "risk_level": data["risk_level"],
            "first_seen": data["first_seen"],
            "last_seen": data["last_seen"],
            "known_forums": data["known_forums"],
            "bitcoin_wallets": data["bitcoin_wallets"],
            "post_count": len(data.get("forum_posts", [])),
            "inferred_timezone": data.get("inferred_timezone"),
        })

    return {
        "status": "success",
        "data": {
            "total_actors": len(actors),
            "actors": actors,
        },
    }


@app.get("/api/actors/{actor_id}", tags=["Threat Actors"])
async def get_actor(actor_id: str):
    """
    Get detailed profile for a specific threat actor.

    Returns the full profile including forum posts, writing style analysis,
    wallet information, PGP keys, and activity patterns.
    """
    # Check dark web personas
    if actor_id in DARK_WEB_PERSONAS:
        data = DARK_WEB_PERSONAS[actor_id]

        # Extract writing features for this actor
        combined_text = STYLOMETRY_TEST_POSTS.get(f"{actor_id}_combined", "")
        writing_features = extract_features(combined_text) if combined_text else {}

        return {
            "status": "success",
            "data": {
                "profile": data,
                "writing_analysis": writing_features,
                "timeline": ACTIVITY_TIMELINES.get(actor_id, []),
                "type": "dark_web_persona",
            },
        }

    # Check clearnet profiles
    if actor_id in CLEARNET_PROFILES:
        data = CLEARNET_PROFILES[actor_id]

        combined_text = STYLOMETRY_TEST_POSTS.get(f"{actor_id}_combined", "")
        writing_features = extract_features(combined_text) if combined_text else {}

        return {
            "status": "success",
            "data": {
                "profile": data,
                "writing_analysis": writing_features,
                "type": "clearnet_profile",
            },
        }

    raise HTTPException(
        status_code=404,
        detail=f"Actor '{actor_id}' not found. Available actors: "
               f"{', '.join(list(DARK_WEB_PERSONAS.keys()) + list(CLEARNET_PROFILES.keys()))}"
    )


@app.get("/api/timeline/{actor_id}", tags=["Threat Actors"])
async def get_timeline(actor_id: str):
    """
    Get activity timeline for a threat actor.

    Returns a chronological list of events including forum posts,
    transactions, and administrative actions.
    """
    if actor_id not in ACTIVITY_TIMELINES:
        if actor_id not in DARK_WEB_PERSONAS:
            raise HTTPException(
                status_code=404,
                detail=f"Actor '{actor_id}' not found. Available: "
                       f"{', '.join(ACTIVITY_TIMELINES.keys())}"
            )
        # Actor exists but has no timeline events
        return {
            "status": "success",
            "data": {
                "actor_id": actor_id,
                "events": [],
                "total_events": 0,
            },
        }

    timeline = ACTIVITY_TIMELINES[actor_id]

    return {
        "status": "success",
        "data": {
            "actor_id": actor_id,
            "actor_label": DARK_WEB_PERSONAS.get(actor_id, {}).get("username", actor_id),
            "events": timeline,
            "total_events": len(timeline),
            "date_range": {
                "earliest": timeline[-1]["timestamp"] if timeline else None,
                "latest": timeline[0]["timestamp"] if timeline else None,
            },
        },
    }


# ============================================================================
# OSINT SCRAPER & REPORT GENERATION ENDPOINTS
# ============================================================================

from pydantic import BaseModel
class ScraperRequest(BaseModel):
    url_or_raw_html: str
    target_url: Optional[str] = None

@app.post("/api/scraper/analyze", tags=["OSINT Scraper"])
async def scraper_analyze(request: ScraperRequest):
    """
    Simulate dark web page scraping and extract threat intelligence indicators.
    """
    from scraper_simulator import simulate_onion_scrape
    try:
        res = simulate_onion_scrape(request.url_or_raw_html, request.target_url)
        return {"status": "success", "data": res}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Scraper analysis failed: {str(e)}")

@app.get("/api/reports/generate/{actor_id}", tags=["Intelligence Reports"])
async def generate_report(actor_id: str):
    """
    Generate an official NTRO Cyber Cell classified intelligence report.
    """
    if actor_id not in DARK_WEB_PERSONAS:
        raise HTTPException(status_code=404, detail=f"Actor '{actor_id}' not found")
    actor = DARK_WEB_PERSONAS[actor_id]
    
    # Stylometry match info
    combined_text = STYLOMETRY_TEST_POSTS.get(f"{actor_id}_combined", "")
    writing_analysis = extract_features(combined_text) if combined_text else {}
    
    report = {
        "classification": "RESTRICTED // NTRO CYBER CELL // LEVEL-4 EYES ONLY",
        "case_id": f"NTRO-DEANON-2026-00{actor_id}",
        "timestamp": "2026-09-02T11:00:00Z",
        "subject": {
            "alias": actor["username"],
            "suspected_clearnet_identity": "Marcus Webb (Dev/Freelancer)" if actor_id == "PhantomSilk" else "Alex Kovalev (Hacker)",
            "confidence_score": "94.2%" if actor_id == "PhantomSilk" else "87.4%",
            "status": "IDENTIFIED // ACTIONABLE INTELLIGENCE"
        },
        "evidence_summary": {
            "wallets": actor["bitcoin_wallets"],
            "pgp_key": actor.get("pgp_fingerprint", "N/A"),
            "primary_forums": actor["known_forums"],
            "writing_quirks_matched": [
                "Uncapitalized sentence starters",
                "Triple exclamation mark emphasis (!!!)",
                "Sign-off token: 'peace out.'",
                "Warning token: 'no exceptions.'"
            ] if actor_id == "PhantomSilk" else ["Leetspeak syntax", "Parenthetical asides"]
        },
        "recommended_action": [
            "Issue MLAT request to ProtonMail for m.webb@protonmail.com",
            "Freeze Binance exchange wallet account linked to mixer cash-out step #3",
            "Cross-reference IP connection timestamps with ISP logs in UTC-5 timezone"
        ]
    }
    return {"status": "success", "data": report}


# ============================================================================
# 7-VECTOR MATRIX & STIX 2.1 CTI ENDPOINTS
# ============================================================================

from vector_matrix import calculate_multi_vector_confidence
from stix_exporter import generate_stix21_bundle

@app.get("/api/vectors/{actor_id}", tags=["7-Vector Engine"])
async def get_vector_matrix(actor_id: str):
    """
    Get 7-vector confidence matrix and ensemble accuracy for threat actor.
    """
    if actor_id not in DARK_WEB_PERSONAS:
        raise HTTPException(status_code=404, detail=f"Actor '{actor_id}' not found")
    result = calculate_multi_vector_confidence(actor_id)
    return {"status": "success", "data": result}


@app.get("/api/reports/stix2/{actor_id}", tags=["STIX 2.1 CTI Exporter"])
async def get_stix2_report(actor_id: str):
    """
    Export STIX 2.1 Cyber Threat Intelligence bundle JSON.
    """
    if actor_id not in DARK_WEB_PERSONAS:
        raise HTTPException(status_code=404, detail=f"Actor '{actor_id}' not found")
    bundle = generate_stix21_bundle(actor_id)
    return {"status": "success", "data": bundle}


@app.get("/api/osint/shodan/{actor_id}", tags=["Shodan OSINT Leak"])
async def get_shodan_leak(actor_id: str):
    """
    Get Shodan open ports and real server IP leak data for threat actor.
    """
    if actor_id not in DARK_WEB_PERSONAS:
        raise HTTPException(status_code=404, detail=f"Actor '{actor_id}' not found")
    return {
        "status": "success",
        "data": {
            "actor_id": actor_id,
            "real_ip": "198.51.100.42",
            "location": "Frankfurt, Germany",
            "open_ports": [80, 443, 22, 9050],
            "leaked_banners": ["Apache/2.4.41 (Ubuntu)", "OpenSSH 8.2p1"],
            "misconfiguration": "Apache Server Tokens leak / status page enabled without authentication",
            "confidence": 0.938
        }
    }


# ============================================================================
# ENTRY POINT (for development)
# ============================================================================

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)

