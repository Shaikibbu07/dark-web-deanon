"""
stylometry.py - Stylometric analysis engine for writeprint-based author attribution.

Uses TF-IDF character n-gram vectorization, linguistic feature extraction,
and multi-method comparison to identify potential authorship matches between
dark web personas and clearnet profiles.
"""

import re
import string
import math
from collections import Counter
from typing import Dict, List, Any, Optional

import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity as sklearn_cosine_similarity


# ============================================================================
# FEATURE EXTRACTION
# ============================================================================

def extract_features(text: str) -> Dict[str, Any]:
    """
    Extract writeprint features from a block of text.

    Analyzes linguistic patterns including sentence structure, vocabulary usage,
    punctuation habits, capitalization, and idiosyncratic writing quirks that
    can serve as a stylistic fingerprint.

    Args:
        text: The raw text to analyze.

    Returns:
        Dictionary containing extracted features:
        - avg_sentence_length: Average number of words per sentence
        - avg_word_length: Average character length of words
        - vocabulary_richness: Ratio of unique words to total words (type-token ratio)
        - punctuation_frequency: Dict of each punctuation mark's relative frequency
        - capitalization_ratio: Ratio of uppercase characters to total alphabetic characters
        - emoji_usage: List of emojis found in the text
        - ellipsis_count: Number of ellipsis patterns ('...' or '…')
        - exclamation_patterns: Count of '!!!', '!!', and '!' patterns
        - line_break_frequency: Ratio of line breaks to total characters
        - common_phrases: List of frequently occurring 2-3 word phrases
        - function_word_distribution: Distribution of common function words
        - leetspeak_ratio: Ratio of leetspeak substitutions detected
        - sign_off_patterns: Identified closing phrases
    """
    if not text or not text.strip():
        return _empty_features()

    # --- Sentence analysis ---
    # Split on sentence-ending punctuation, filtering empty results
    sentences = [s.strip() for s in re.split(r'[.!?]+', text) if s.strip()]
    words = re.findall(r'\b\w+\b', text.lower())
    total_chars = len(text)
    alpha_chars = sum(1 for c in text if c.isalpha())

    avg_sentence_length = (
        sum(len(re.findall(r'\b\w+\b', s)) for s in sentences) / len(sentences)
        if sentences else 0
    )

    avg_word_length = (
        sum(len(w) for w in words) / len(words)
        if words else 0
    )

    # --- Vocabulary richness (type-token ratio) ---
    unique_words = set(words)
    vocabulary_richness = len(unique_words) / len(words) if words else 0

    # --- Punctuation frequency ---
    punctuation_counts = Counter(c for c in text if c in string.punctuation)
    total_punctuation = sum(punctuation_counts.values())
    punctuation_frequency = {
        char: count / total_punctuation
        for char, count in punctuation_counts.most_common()
    } if total_punctuation > 0 else {}

    # --- Capitalization ratio ---
    upper_chars = sum(1 for c in text if c.isupper())
    capitalization_ratio = upper_chars / alpha_chars if alpha_chars > 0 else 0

    # --- Emoji detection ---
    emoji_pattern = re.compile(
        "["
        "\U0001F600-\U0001F64F"  # emoticons
        "\U0001F300-\U0001F5FF"  # symbols & pictographs
        "\U0001F680-\U0001F6FF"  # transport & map
        "\U0001F1E0-\U0001F1FF"  # flags
        "\U00002702-\U000027B0"
        "\U000024C2-\U0001F251"
        "]+",
        flags=re.UNICODE,
    )
    emoji_usage = emoji_pattern.findall(text)

    # --- Ellipsis count ---
    ellipsis_count = text.count('...') + text.count('…')

    # --- Exclamation patterns ---
    triple_excl = len(re.findall(r'!!!', text))
    double_excl = len(re.findall(r'(?<!\!)!!(?!\!)', text))
    single_excl = len(re.findall(r'(?<!\!)!(?!\!)', text))
    exclamation_patterns = {
        "!!!": triple_excl,
        "!!": double_excl,
        "!": single_excl,
    }

    # --- Line break frequency ---
    line_breaks = text.count('\n')
    line_break_frequency = line_breaks / total_chars if total_chars > 0 else 0

    # --- Common phrases (2-3 word n-grams) ---
    common_phrases = _extract_common_phrases(words)

    # --- Function word distribution ---
    function_words = [
        'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
        'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
        'should', 'may', 'might', 'must', 'shall', 'can', 'need', 'dare',
        'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by', 'from', 'as',
        'into', 'through', 'during', 'before', 'after', 'above', 'below',
        'and', 'but', 'or', 'nor', 'not', 'so', 'yet', 'both', 'either',
        'neither', 'each', 'every', 'all', 'any', 'few', 'more', 'most',
        'other', 'some', 'such', 'no', 'only', 'own', 'same', 'than',
        'too', 'very', 'just', 'because', 'if', 'when', 'where', 'how',
        'what', 'which', 'who', 'whom', 'this', 'that', 'these', 'those',
        'i', 'me', 'my', 'myself', 'we', 'our', 'ours', 'ourselves',
        'you', 'your', 'yours', 'yourself', 'he', 'him', 'his', 'himself',
        'she', 'her', 'hers', 'herself', 'it', 'its', 'itself',
        'they', 'them', 'their', 'theirs', 'themselves',
    ]
    fw_counts = Counter(w for w in words if w in function_words)
    total_fw = sum(fw_counts.values())
    function_word_distribution = {
        w: c / total_fw for w, c in fw_counts.most_common(20)
    } if total_fw > 0 else {}

    # --- Leetspeak ratio ---
    leet_substitutions = re.findall(r'[0-9]', text)
    alpha_and_digit = sum(1 for c in text if c.isalnum())
    leetspeak_ratio = len(leet_substitutions) / alpha_and_digit if alpha_and_digit > 0 else 0

    # --- Sign-off patterns ---
    sign_off_patterns = _detect_sign_offs(text)

    return {
        "avg_sentence_length": round(avg_sentence_length, 2),
        "avg_word_length": round(avg_word_length, 2),
        "vocabulary_richness": round(vocabulary_richness, 4),
        "punctuation_frequency": punctuation_frequency,
        "capitalization_ratio": round(capitalization_ratio, 4),
        "emoji_usage": emoji_usage,
        "ellipsis_count": ellipsis_count,
        "exclamation_patterns": exclamation_patterns,
        "line_break_frequency": round(line_break_frequency, 4),
        "common_phrases": common_phrases,
        "function_word_distribution": function_word_distribution,
        "leetspeak_ratio": round(leetspeak_ratio, 4),
        "sign_off_patterns": sign_off_patterns,
    }


def _empty_features() -> Dict[str, Any]:
    """Return an empty feature set for edge cases."""
    return {
        "avg_sentence_length": 0,
        "avg_word_length": 0,
        "vocabulary_richness": 0,
        "punctuation_frequency": {},
        "capitalization_ratio": 0,
        "emoji_usage": [],
        "ellipsis_count": 0,
        "exclamation_patterns": {"!!!": 0, "!!": 0, "!": 0},
        "line_break_frequency": 0,
        "common_phrases": [],
        "function_word_distribution": {},
        "leetspeak_ratio": 0,
        "sign_off_patterns": [],
    }


def _extract_common_phrases(words: List[str], min_count: int = 2) -> List[str]:
    """
    Extract frequently occurring 2-3 word phrases.

    Args:
        words: List of lowercase words from the text.
        min_count: Minimum occurrences to be considered 'common'.

    Returns:
        List of commonly occurring phrases.
    """
    phrases = []

    # Bigrams
    bigrams = [f"{words[i]} {words[i+1]}" for i in range(len(words) - 1)]
    bigram_counts = Counter(bigrams)
    phrases.extend([phrase for phrase, count in bigram_counts.most_common(10) if count >= min_count])

    # Trigrams
    trigrams = [f"{words[i]} {words[i+1]} {words[i+2]}" for i in range(len(words) - 2)]
    trigram_counts = Counter(trigrams)
    phrases.extend([phrase for phrase, count in trigram_counts.most_common(5) if count >= min_count])

    return phrases


def _detect_sign_offs(text: str) -> List[str]:
    """
    Detect common sign-off patterns at the end of messages.

    Args:
        text: Raw text to analyze.

    Returns:
        List of detected sign-off patterns.
    """
    sign_offs = []
    lower_text = text.lower()

    patterns = [
        "peace out.", "peace out",
        "best regards", "respectfully",
        "cheers", "thanks", "thx",
        "stay safe", "be safe",
        "later", "l8r",
        "sincerely", "yours truly",
    ]

    for pattern in patterns:
        if pattern in lower_text:
            sign_offs.append(pattern)

    return sign_offs


# ============================================================================
# TEXT VECTORIZATION
# ============================================================================

def vectorize_text(text: str, reference_texts: Optional[List[str]] = None) -> np.ndarray:
    """
    Convert text to TF-IDF character n-gram vector.

    Uses character-level n-grams (2-5 chars) which capture sub-word patterns
    like spelling habits, morphological preferences, and character sequences
    that are highly author-specific.

    Args:
        text: The text to vectorize.
        reference_texts: Optional corpus of reference texts to fit the vectorizer.
                        If None, only the input text is used.

    Returns:
        TF-IDF vector as a numpy array.
    """
    vectorizer = TfidfVectorizer(
        analyzer='char',
        ngram_range=(2, 5),
        max_features=5000,
        sublinear_tf=True,  # Apply sublinear tf scaling (1 + log(tf))
    )

    if reference_texts:
        corpus = reference_texts + [text]
    else:
        corpus = [text]

    tfidf_matrix = vectorizer.fit_transform(corpus)

    # Return the vector for the target text (last in corpus)
    return tfidf_matrix[-1].toarray().flatten()


# ============================================================================
# TEXT COMPARISON
# ============================================================================

def compare_texts(text1: str, text2: str) -> Dict[str, Any]:
    """
    Compare two texts using multiple stylometric methods.

    Combines TF-IDF cosine similarity with feature-level comparison to produce
    a comprehensive authorship analysis. The overall match probability is a
    weighted combination of all signals.

    Args:
        text1: First text (e.g., dark web post).
        text2: Second text (e.g., clearnet writing sample).

    Returns:
        Dictionary containing:
        - cosine_similarity: TF-IDF character n-gram cosine similarity (0-1)
        - feature_similarity: Feature-based similarity score (0-1)
        - overall_match_probability: Weighted combination of all methods (0-1)
        - matching_quirks: List of specific matching patterns found in both texts
        - feature_comparison: Side-by-side comparison of extracted features
        - confidence_level: Qualitative confidence assessment
    """
    # --- TF-IDF Cosine Similarity ---
    vectorizer = TfidfVectorizer(
        analyzer='char',
        ngram_range=(2, 5),
        max_features=5000,
        sublinear_tf=True,
    )
    tfidf_matrix = vectorizer.fit_transform([text1, text2])
    cos_sim = float(sklearn_cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0])

    # --- Feature Extraction & Comparison ---
    features1 = extract_features(text1)
    features2 = extract_features(text2)
    feature_sim, feature_details = _compare_features(features1, features2)

    # --- Matching Quirks Detection ---
    matching_quirks = _find_matching_quirks(text1, text2, features1, features2)

    # --- Quirk Bonus: boost score if distinctive quirks match ---
    quirk_bonus = min(len(matching_quirks) * 0.03, 0.15)

    # --- Overall Match Probability (weighted combination) ---
    # Weights: cosine_similarity (40%), feature_similarity (35%), quirk_bonus (25%)
    overall_match = (
        cos_sim * 0.40 +
        feature_sim * 0.35 +
        quirk_bonus * 0.25 +
        # Bonus for matching sign-offs (very distinctive)
        (0.05 if set(features1.get("sign_off_patterns", [])) & set(features2.get("sign_off_patterns", [])) else 0)
    )
    overall_match = min(overall_match, 1.0)  # Cap at 1.0

    # --- Confidence Level ---
    if overall_match >= 0.75:
        confidence_level = "HIGH"
    elif overall_match >= 0.50:
        confidence_level = "MODERATE"
    elif overall_match >= 0.30:
        confidence_level = "LOW"
    else:
        confidence_level = "NEGLIGIBLE"

    return {
        "cosine_similarity": round(cos_sim, 4),
        "feature_similarity": round(feature_sim, 4),
        "overall_match_probability": round(overall_match, 4),
        "matching_quirks": matching_quirks,
        "feature_comparison": {
            "text1_features": features1,
            "text2_features": features2,
            "feature_deltas": feature_details,
        },
        "confidence_level": confidence_level,
    }


def _compare_features(features1: Dict, features2: Dict) -> tuple:
    """
    Compute a similarity score between two feature dictionaries.

    Compares numerical features using normalized distance and categorical
    features using overlap metrics.

    Returns:
        Tuple of (similarity_score, feature_details_dict)
    """
    scores = {}
    details = {}

    # --- Numeric feature comparisons (lower difference = higher similarity) ---
    numeric_features = [
        ("avg_sentence_length", 20),   # max expected range
        ("avg_word_length", 5),
        ("vocabulary_richness", 1),
        ("capitalization_ratio", 1),
        ("line_break_frequency", 0.1),
        ("leetspeak_ratio", 0.5),
    ]

    for feature_name, max_range in numeric_features:
        v1 = features1.get(feature_name, 0)
        v2 = features2.get(feature_name, 0)
        diff = abs(v1 - v2)
        sim = max(0, 1 - (diff / max_range))
        scores[feature_name] = sim
        details[feature_name] = {
            "text1": v1,
            "text2": v2,
            "difference": round(diff, 4),
            "similarity": round(sim, 4),
        }

    # --- Exclamation pattern similarity ---
    exc1 = features1.get("exclamation_patterns", {})
    exc2 = features2.get("exclamation_patterns", {})
    exc_sim = _dict_cosine_similarity(exc1, exc2)
    scores["exclamation_patterns"] = exc_sim
    details["exclamation_patterns"] = {
        "text1": exc1,
        "text2": exc2,
        "similarity": round(exc_sim, 4),
    }

    # --- Ellipsis count similarity ---
    e1 = features1.get("ellipsis_count", 0)
    e2 = features2.get("ellipsis_count", 0)
    max_e = max(e1, e2, 1)
    ellipsis_sim = 1 - abs(e1 - e2) / max_e
    scores["ellipsis_count"] = ellipsis_sim
    details["ellipsis_count"] = {
        "text1": e1,
        "text2": e2,
        "similarity": round(ellipsis_sim, 4),
    }

    # --- Punctuation frequency distribution similarity ---
    pf1 = features1.get("punctuation_frequency", {})
    pf2 = features2.get("punctuation_frequency", {})
    pf_sim = _dict_cosine_similarity(pf1, pf2)
    scores["punctuation_frequency"] = pf_sim
    details["punctuation_frequency"] = {"similarity": round(pf_sim, 4)}

    # --- Function word distribution similarity ---
    fw1 = features1.get("function_word_distribution", {})
    fw2 = features2.get("function_word_distribution", {})
    fw_sim = _dict_cosine_similarity(fw1, fw2)
    scores["function_word_distribution"] = fw_sim
    details["function_word_distribution"] = {"similarity": round(fw_sim, 4)}

    # --- Sign-off pattern overlap ---
    so1 = set(features1.get("sign_off_patterns", []))
    so2 = set(features2.get("sign_off_patterns", []))
    if so1 or so2:
        so_sim = len(so1 & so2) / len(so1 | so2)
    else:
        so_sim = 0.5  # Neutral if neither has sign-offs
    scores["sign_off_patterns"] = so_sim
    details["sign_off_patterns"] = {
        "text1": list(so1),
        "text2": list(so2),
        "overlap": list(so1 & so2),
        "similarity": round(so_sim, 4),
    }

    # Weighted average of all feature similarities
    weights = {
        "avg_sentence_length": 1.0,
        "avg_word_length": 1.0,
        "vocabulary_richness": 1.5,
        "capitalization_ratio": 2.0,  # Very distinctive
        "line_break_frequency": 0.5,
        "leetspeak_ratio": 2.0,       # Very distinctive
        "exclamation_patterns": 1.5,
        "ellipsis_count": 1.0,
        "punctuation_frequency": 1.5,
        "function_word_distribution": 1.5,
        "sign_off_patterns": 2.0,     # Very distinctive
    }

    total_weight = sum(weights.values())
    weighted_sim = sum(scores[k] * weights[k] for k in scores) / total_weight

    return weighted_sim, details


def _dict_cosine_similarity(d1: Dict, d2: Dict) -> float:
    """
    Compute cosine similarity between two dictionaries treated as sparse vectors.

    Args:
        d1: First dictionary (keys are dimensions, values are magnitudes).
        d2: Second dictionary.

    Returns:
        Cosine similarity (0-1).
    """
    all_keys = set(d1.keys()) | set(d2.keys())
    if not all_keys:
        return 0.0

    vec1 = np.array([d1.get(k, 0) for k in all_keys])
    vec2 = np.array([d2.get(k, 0) for k in all_keys])

    dot_product = np.dot(vec1, vec2)
    norm1 = np.linalg.norm(vec1)
    norm2 = np.linalg.norm(vec2)

    if norm1 == 0 or norm2 == 0:
        return 0.0

    return float(dot_product / (norm1 * norm2))


def _find_matching_quirks(text1: str, text2: str, features1: Dict, features2: Dict) -> List[Dict[str, Any]]:
    """
    Identify specific matching writing quirks between two texts.

    Looks for distinctive, idiosyncratic patterns that appear in both texts,
    which are stronger attribution signals than generic features.

    Args:
        text1: First text.
        text2: Second text.
        features1: Extracted features for text1.
        features2: Extracted features for text2.

    Returns:
        List of matching quirk dictionaries with description and significance.
    """
    quirks = []
    lower1 = text1.lower()
    lower2 = text2.lower()

    # --- Check for triple exclamation usage ---
    if features1["exclamation_patterns"]["!!!"] > 0 and features2["exclamation_patterns"]["!!!"] > 0:
        quirks.append({
            "quirk": "Triple exclamation marks (!!!)",
            "description": "Both texts use '!!!' for emphasis — an uncommon pattern",
            "significance": "HIGH",
            "text1_count": features1["exclamation_patterns"]["!!!"],
            "text2_count": features2["exclamation_patterns"]["!!!"],
        })

    # --- Check for ellipsis usage ---
    if features1["ellipsis_count"] >= 3 and features2["ellipsis_count"] >= 3:
        quirks.append({
            "quirk": "Heavy ellipsis usage (...)",
            "description": "Both texts use trailing ellipses frequently as a stylistic habit",
            "significance": "MODERATE",
            "text1_count": features1["ellipsis_count"],
            "text2_count": features2["ellipsis_count"],
        })

    # --- Check for low capitalization ---
    if features1["capitalization_ratio"] < 0.05 and features2["capitalization_ratio"] < 0.05:
        quirks.append({
            "quirk": "Minimal capitalization",
            "description": "Both texts rarely capitalize sentences — a distinctive writing habit",
            "significance": "HIGH",
            "text1_ratio": features1["capitalization_ratio"],
            "text2_ratio": features2["capitalization_ratio"],
        })

    # --- Check for shared sign-offs ---
    shared_signoffs = set(features1.get("sign_off_patterns", [])) & set(features2.get("sign_off_patterns", []))
    for signoff in shared_signoffs:
        quirks.append({
            "quirk": f"Shared sign-off: '{signoff}'",
            "description": f"Both texts end messages with '{signoff}' — a strong authorship indicator",
            "significance": "HIGH",
        })

    # --- Check for "no exceptions." phrase ---
    if "no exceptions." in lower1 and "no exceptions." in lower2:
        quirks.append({
            "quirk": "Phrase: 'no exceptions.'",
            "description": "Both texts use the emphatic phrase 'no exceptions.' — highly distinctive",
            "significance": "HIGH",
            "text1_count": lower1.count("no exceptions."),
            "text2_count": lower2.count("no exceptions."),
        })

    # --- Check for leetspeak patterns ---
    if features1["leetspeak_ratio"] > 0.05 and features2["leetspeak_ratio"] > 0.05:
        quirks.append({
            "quirk": "Leetspeak substitutions",
            "description": "Both texts use number-for-letter substitutions (l33tspeak)",
            "significance": "HIGH",
            "text1_ratio": features1["leetspeak_ratio"],
            "text2_ratio": features2["leetspeak_ratio"],
        })

    # --- Check for parenthetical asides ---
    parens1 = text1.count('(')
    parens2 = text2.count('(')
    if parens1 >= 3 and parens2 >= 3:
        quirks.append({
            "quirk": "Excessive parenthetical asides",
            "description": "Both texts use frequent parenthetical comments — distinctive discourse pattern",
            "significance": "MODERATE",
            "text1_count": parens1,
            "text2_count": parens2,
        })

    # --- Check for list/bullet point formatting ---
    bullets1 = text1.count('\n-') + text1.count('\n•') + text1.count('\n  •')
    bullets2 = text2.count('\n-') + text2.count('\n•') + text2.count('\n  •')
    if bullets1 >= 3 and bullets2 >= 3:
        quirks.append({
            "quirk": "Bullet point / list formatting",
            "description": "Both texts structure content using bullet points or dashes",
            "significance": "LOW",
            "text1_count": bullets1,
            "text2_count": bullets2,
        })

    # --- Check for "stay safe" ---
    if "stay safe" in lower1 and "stay safe" in lower2:
        quirks.append({
            "quirk": "Phrase: 'stay safe'",
            "description": "Both texts use the closing phrase 'stay safe'",
            "significance": "MODERATE",
        })

    return quirks


# ============================================================================
# BATCH COMPARISON
# ============================================================================

def batch_compare(suspect_text: str, candidate_texts: Dict[str, str]) -> List[Dict[str, Any]]:
    """
    Compare a suspect text against multiple candidate texts and rank matches.

    Runs full comparison against each candidate and returns results sorted
    by overall match probability (highest first).

    Args:
        suspect_text: The text to attribute (e.g., dark web post).
        candidate_texts: Dictionary mapping candidate IDs to their text samples.

    Returns:
        Ranked list of comparison results, each including:
        - candidate_id: Identifier of the candidate
        - comparison: Full comparison result from compare_texts()
        - rank: Position in ranking (1 = best match)
    """
    results = []

    for candidate_id, candidate_text in candidate_texts.items():
        comparison = compare_texts(suspect_text, candidate_text)
        results.append({
            "candidate_id": candidate_id,
            "comparison": comparison,
        })

    # Sort by overall match probability (descending)
    results.sort(key=lambda x: x["comparison"]["overall_match_probability"], reverse=True)

    # Add rank
    for i, result in enumerate(results):
        result["rank"] = i + 1

    return results
