import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable

def create_user_guide_pdf():
    pdf_path = "/Users/shaik/.gemini/antigravity/scratch/dark-web-deanon/frontend/public/GMV_DF_User_Guide.pdf"
    os.makedirs(os.path.dirname(pdf_path), exist_ok=True)

    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        rightMargin=40, leftMargin=40,
        topMargin=40, bottomMargin=40
    )

    styles = getSampleStyleSheet()

    # Colors
    NAVY = colors.HexColor("#0F172A")
    BLUE_ACCENT = colors.HexColor("#0284C7")
    GREEN_ACCENT = colors.HexColor("#059669")
    PURPLE_ACCENT = colors.HexColor("#7C3AED")
    TEXT_DARK = colors.HexColor("#1E293B")
    BG_LIGHT = colors.HexColor("#F8FAFC")

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=22,
        leading=26,
        textColor=NAVY,
        alignment=0,
        spaceAfter=4
    )

    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=BLUE_ACCENT,
        spaceAfter=15
    )

    step_heading_style = ParagraphStyle(
        'StepHeading',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=14,
        leading=18,
        textColor=NAVY,
        spaceBefore=10,
        spaceAfter=6
    )

    body_style = ParagraphStyle(
        'BodyTextCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=15,
        textColor=TEXT_DARK,
        spaceAfter=8
    )

    code_style = ParagraphStyle(
        'CodeStyle',
        parent=styles['Normal'],
        fontName='Courier-Bold',
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor("#0F766E"),
        backColor=colors.HexColor("#F0FDFA"),
        borderColor=colors.HexColor("#CCFBF1"),
        borderWidth=1,
        borderPadding=6,
        spaceAfter=8
    )

    story = []

    # Title & Subtitle
    story.append(Paragraph("GMV-DF // Dark Web Intelligence Platform", title_style))
    story.append(Paragraph("Beginner Quick Start & Feature Walkthrough Guide (SIH26151 - NTRO)", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=BLUE_ACCENT, spaceAfter=15))

    # Step 1
    story.append(Paragraph("🚀 Step 1: Open the Application", step_heading_style))
    story.append(Paragraph("Open the live web link on your laptop, tablet, or phone browser:", body_style))
    story.append(Paragraph("Link: https://holder-annotation-dress-secretary.trycloudflare.com", code_style))
    story.append(Spacer(1, 8))

    # Step 2
    story.append(Paragraph("🕵️ Step 2: Try the Dark Web Scraper (In 1 Click!)", step_heading_style))
    story.append(Paragraph("1. Click <b>OSINT Scraper</b> in the left sidebar (or navigate to <b>/scraper</b>).<br/>"
                           "2. Click the preset sample button: <b>'SilkRoad-v3 Vendor Listing'</b>.<br/>"
                           "3. Click the blue <b>'Start Deep Extraction'</b> button.<br/>"
                           "<b>What Happens:</b> Watch the matrix-green Tor terminal log scroll in real-time while extracting Bitcoin wallets, Monero addresses, PGP keys, and Telegram handles!", body_style))
    story.append(Spacer(1, 8))

    # Step 3
    story.append(Paragraph("✍️ Step 3: Catch a Hacker by Their Writing Style", step_heading_style))
    story.append(Paragraph("1. Click <b>Stylometry Engine</b> in the sidebar (or navigate to <b>/stylometry</b>).<br/>"
                           "2. Click the blue <b>'Analyze'</b> button.<br/>"
                           "<b>What to Look For:</b> Displays a <b>94.2% Match Score</b> linking Dark Web vendor <i>PhantomSilk</i> to real developer <i>Marcus Webb</i> with glowing green text highlights!", body_style))
    story.append(Spacer(1, 8))

    # Step 4
    story.append(Paragraph("🕸️ Step 4: Interactive Knowledge Graph", step_heading_style))
    story.append(Paragraph("1. Click <b>Investigation Board</b> in the sidebar (or navigate to <b>/investigation</b>).<br/>"
                           "2. Click the yellow button: <b>'⚡ Auto-Find De-Anonymization Trail'</b>.<br/>"
                           "<b>What to Look For:</b> Glowing neon lines isolate and highlight the path connecting dark web persona <i>PhantomSilk</i> to <i>Marcus Webb</i>! Drag nodes to test 2D physics.", body_style))
    story.append(Spacer(1, 8))

    # Step 5
    story.append(Paragraph("💸 Step 5: Follow the Money Trail", step_heading_style))
    story.append(Paragraph("1. Click <b>Crypto Tracker</b> in the sidebar (or navigate to <b>/crypto</b>).<br/>"
                           "2. Watch animated gold money streams show Bitcoin flowing from vendor wallets through Wasabi mixers directly to a <b>Binance KYC Exchange deposit account</b>!<br/>"
                           "3. Click <b>'📜 Generate Exchange KYC Subpoena Notice'</b> to view an official police legal demand template.", body_style))
    story.append(Spacer(1, 10))

    # Bonus Section
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#CBD5E1"), spaceAfter=10))
    story.append(Paragraph("🔊 Bonus Interactive Demo Features", step_heading_style))
    story.append(Paragraph("• <b>AI Computer Voice</b>: Click <b>'🔊 AI Audio Voiceover Briefing'</b> at the top-right header to hear the computer voice read the tactical report aloud.<br/>"
                           "• <b>Cyber Movie Terminal</b>: Click <b>'💻 Cyber SOC Terminal'</b> at the top-right header to type or click 1-click hacker commands live!", body_style))

    doc.build(story)
    print(f"✅ Generated PDF User Guide at: {pdf_path}")

if __name__ == "__main__":
    create_user_guide_pdf()
