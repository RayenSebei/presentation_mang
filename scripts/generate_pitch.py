"""Generate the French Parad’Ice rehearsal script as a print-ready PDF."""

from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate, Frame, KeepTogether, PageBreak, PageTemplate,
    Paragraph, Spacer, Table, TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "ParadIce_Pitch_Oral_ESSAI.pdf"
FONT_DIR = Path(r"C:\Windows\Fonts")
pdfmetrics.registerFont(TTFont("Segoe", str(FONT_DIR / "segoeui.ttf")))
pdfmetrics.registerFont(TTFont("SegoeBold", str(FONT_DIR / "segoeuib.ttf")))
pdfmetrics.registerFont(TTFont("Georgia", str(FONT_DIR / "georgia.ttf")))
pdfmetrics.registerFont(TTFont("GeorgiaBold", str(FONT_DIR / "georgiab.ttf")))

CHOCOLATE = colors.HexColor("#2B211D")
RASPBERRY = colors.HexColor("#A34F54")
PISTACHIO = colors.HexColor("#718367")
VANILLA = colors.HexColor("#F7F2E8")
INK = colors.HexColor("#302722")
MUTED = colors.HexColor("#6A5C52")

# The spoken text follows the on-screen order and is deliberately distinct from
# the short labels on the slides. Transition lines are meant to be spoken.
SLIDES = [
    {
        "title": "PARAD’ICE", "time": "0 min 25 s",
        "speech": "Bonjour. Nous allons étudier Parad’Ice, une enseigne tunisienne de glace artisanale, à travers une question de management : comment faire grandir une expérience de qualité sans perdre ce qui la rend particulière ? Notre analyse relie le produit, le service en boutique et l’organisation qui les soutient. Les informations publiques éclairent le positionnement ; nos propositions de gestion seront clairement distinguées des faits observés.",
        "transition": "Commençons par la question qui guide toute la présentation.",
    },
    {
        "title": "Au-delà d’une simple glace.", "time": "0 min 30 s",
        "speech": "Une bonne glace ne suffit pas à elle seule. Le client juge aussi l’accueil, l’attente et la régularité du service. En parallèle, Parad’Ice doit se distinguer dans un marché concurrentiel et coordonner ses équipes à mesure que son réseau se développe. Notre problématique rassemble donc trois objectifs : améliorer la satisfaction, renforcer la position concurrentielle et rendre l’organisation plus efficace pour soutenir une croissance durable.",
        "transition": "Pour comprendre ces enjeux, situons d’abord l’entreprise.",
    },
    {
        "title": "Une gelateria tunisienne.", "time": "0 min 30 s",
        "speech": "Parad’Ice démarre à Ennasr en 2006, avec une identité artisanale d’inspiration italienne. Son développement passe ensuite par plusieurs points de vente, notamment à La Marsa, El Menzah, au Lac, à Plaza et à Azur City. Un agrégateur en recense onze en 2026 ; ce nombre est une photographie secondaire et peut évoluer. Cette expansion rend la marque plus visible, mais elle oblige aussi à reproduire la même promesse dans des lieux différents.",
        "transition": "Voyons maintenant ce qui doit fonctionner entre la fabrication et le client.",
    },
    {
        "title": "De la matière première à l’expérience client.", "time": "0 min 30 s",
        "speech": "La valeur commence avec les achats et la réception des ingrédients. Elle se poursuit par le laboratoire de fabrication, puis par le stockage et le transport sous froid. En boutique, la disponibilité des parfums et la qualité du service donnent enfin forme à l’expérience du client. Si un maillon se dérègle, le produit seul ne peut pas compenser. Le rapport documente le laboratoire et les métiers logistiques, mais ne publie ni fournisseurs ni volumes.",
        "transition": "Cette chaîne de valeur prend place dans un marché où les concurrents n’ont pas tous le même modèle.",
    },
    {
        "title": "Un marché attractif. Une concurrence intense.", "time": "0 min 35 s",
        "speech": "Euromonitor projette pour GIPA 78 % du marché tunisien total des glaces en valeur en 2026. Ce chiffre ne décrit pas le seul segment artisanal. Parad’Ice affronte ainsi des acteurs industriels capables de distribuer largement, mais aussi des glaciers artisanaux qui rivalisent sur la proximité et l’expérience. Les pâtisseries et boissons peuvent remplacer une sortie glace. Nous en déduisons qu’une bataille générale sur les prix serait peu adaptée à son positionnement premium.",
        "transition": "Au-delà des concurrents, plusieurs forces du contexte influencent les décisions quotidiennes.",
    },
    {
        "title": "Les forces qui façonnent le marché.", "time": "0 min 30 s",
        "speech": "L’analyse PESTEL relie six dimensions. Les règles sanitaires imposent propreté et traçabilité ; l’économie pèse sur les coûts et le pouvoir d’achat. En octobre 2026, l’INS annonce 5,6 % d’inflation générale et 8,5 % pour l’alimentation et les boissons. Les clients recherchent qualité et nouveauté, tandis que le numérique facilite la fidélisation. Enfin, énergie, météo, emballages et chaîne du froid influencent les stocks. Ces facteurs doivent guider les choix, pas rester une simple liste.",
        "transition": "Porter nous aide à préciser la pression concurrentielle qui en résulte.",
    },
    {
        "title": "Cinq forces. Une rivalité forte.", "time": "0 min 35 s",
        "speech": "Au centre, la rivalité est forte : glaciers, pâtisseries et marques industrielles disputent les mêmes occasions de consommation. La menace de nouveaux entrants est moyenne, car l’ouverture est possible mais exige équipement, savoir-faire et notoriété. Le pouvoir des fournisseurs est moyen ; celui des clients est moyen à fort, puisqu’ils comparent et changent facilement d’enseigne. Les produits de substitution exercent une pression forte. La réponse cohérente est donc de rendre l’expérience premium réellement supérieure.",
        "transition": "Après les pressions externes, distinguons les ressources et les fragilités internes.",
    },
    {
        "title": "Quatre lectures. Une décision.", "time": "0 min 35 s",
        "speech": "Le SWOT montre d’abord des forces : ancienneté de la marque, laboratoire, réseau de boutiques, variété de l’offre et fidélité numérique déjà présente. Les faiblesses sont surtout des points à vérifier : accueil potentiellement variable, attente aux pics, coordination complexe et dépendance opérationnelle au froid. Les opportunités viennent de l’intérêt pour l’artisanat, des usages numériques et des offres d’hiver. Les menaces sont la concurrence, l’inflation, les substituts et les pressions sanitaires ou énergétiques. Notre conclusion : consolider le service et protéger la marge en mesurant avant d’investir davantage.",
        "transition": "Ces priorités dépendent directement de la manière d’organiser le travail.",
    },
    {
        "title": "Comment organiser l’excellence ?", "time": "0 min 35 s",
        "speech": "Nous utilisons un modèle hiérarchico-fonctionnel pour analyser Parad’Ice ; ce n’est pas son organigramme officiel. La direction fixe la stratégie, les fonctions spécialisées soutiennent production, achats, marketing, finance et qualité, puis les responsables de boutique encadrent les équipes. Fayol éclaire l’unité de commandement : chaque employé reçoit ses consignes opérationnelles d’un responsable direct. Taylor éclaire la spécialisation des métiers. L’autorité line décide ; le staff conseille. La marque et les investissements restent centralisés, tandis que le service courant se règle localement dans un cadre commun.",
        "transition": "Voyons ce que ce partage des responsabilités signifie pendant une journée réelle de service.",
    },
    {
        "title": "Une journée dans une boutique.", "time": "0 min 35 s",
        "speech": "De l’ouverture à la fermeture, la boutique combine accueil, commande, service, caisse, fidélité et suivi des stocks. Prenons trois scénarios d’analyse, sans prétendre qu’ils ont été observés. Lors d’un pic, l’équipe réorganise le flux et le manager répartit les postes. Si un parfum manque, l’employé propose une alternative et le manager déclenche le réassort. Face à une réclamation, l’écoute immédiate s’accompagne d’une décision claire et d’une remontée de la cause.",
        "transition": "Ces décisions de terrain façonnent la satisfaction bien au-delà du goût.",
    },
    {
        "title": "Le client ne retient pas seulement le goût.", "time": "0 min 35 s",
        "speech": "La qualité perçue réunit le produit, l’accueil, le temps d’attente, la propreté et le choix disponible. Parad’Ice dispose déjà de l’application de fidélité ParadICE : notre recommandation est de mieux la proposer en caisse et d’en suivre l’usage, pas de prétendre créer un programme inexistant. De la découverte à la récompense puis au retour, chaque contact peut renforcer la relation. Pour savoir si cela fonctionne, il faut mesurer satisfaction et réachat par boutique.",
        "transition": "Cette expérience doit aussi rester pertinente selon la saison.",
    },
    {
        "title": "Anticiper l’été. Valoriser l’hiver.", "time": "0 min 30 s",
        "speech": "En été, l’enjeu est de prévoir les pics : horaires, renforts, parfums disponibles et respect du froid. Une rupture ou une longue file dégrade vite la promesse de service. En hiver, l’objectif change : élargir les occasions de visite avec desserts, boissons et collections festives comme les bûches glacées. Nous restons ici sur une lecture qualitative ; le rapport ne donne pas de ventes mensuelles permettant de quantifier la saisonnalité.",
        "transition": "Ces deux saisons conduisent à trois priorités stratégiques simples.",
    },
    {
        "title": "Trois priorités. Une croissance durable.", "time": "0 min 40 s",
        "speech": "Première priorité : fidéliser, en rendant l’accueil régulier et en utilisant mieux le programme existant ; nous suivrions satisfaction et membres actifs. Deuxième priorité : se différencier par des recettes ciblées et des tests prudents, avec les ventes pilotes et le réachat comme indicateurs. Troisième priorité : mieux organiser les stocks, les équipes et les procédures, en surveillant attente, ruptures et pertes. Ce sont des effets attendus et des indicateurs proposés, jamais des performances déjà obtenues.",
        "transition": "Pour passer de ces priorités à l’exécution, il faut un calendrier.",
    },
    {
        "title": "De l’analyse à l’action.", "time": "0 min 40 s",
        "speech": "Nous proposons un cycle de douze mois, de décembre 2026 à novembre 2027. D’abord, mesurer une base commune et formaliser quelques procédures. Ensuite, préparer l’été : prévoir les stocks et tester des recettes. Pendant le pic estival, suivre chaque semaine les files, la disponibilité et la satisfaction, puis ajuster rapidement. Enfin, faire le bilan, travailler les offres d’hiver et améliorer la fidélité. Les responsables et indicateurs affichés sont des propositions de pilotage ; il faut établir l’état initial avant de fixer des cibles crédibles.",
        "transition": "Terminons par la réponse à notre question de départ.",
    },
    {
        "title": "Le véritable avantage de Parad’Ice dépasse la glace.", "time": "0 min 30 s",
        "speech": "Notre diagnostic conduit à une idée simple. La qualité du produit attire ; la qualité du service donne envie de revenir ; la qualité du management permet de répéter cette expérience lorsque l’entreprise grandit. Pour Parad’Ice, cela signifie différencier l’offre sans négliger les stocks, clarifier les responsabilités et décider à partir de quelques mesures fiables. C’est ainsi que satisfaction, position concurrentielle et organisation peuvent progresser ensemble. Merci pour votre attention.",
        "transition": "Nous sommes prêts à répondre à vos questions.",
    },
]

assert len(SLIDES) == 15


def style(name, font, size, leading, color=INK, **kwargs):
    return ParagraphStyle(
        name, fontName=font, fontSize=size, leading=leading,
        textColor=color, alignment=TA_LEFT, spaceAfter=0, **kwargs,
    )


body_style = style("Body", "Segoe", 11.8, 18.2)
transition_style = style("Transition", "Segoe", 10.7, 16, RASPBERRY)
title_style = style("SlideTitle", "GeorgiaBold", 15.7, 19.5, CHOCOLATE)
label_style = style("Label", "SegoeBold", 7.8, 10, PISTACHIO)
duration_style = style("Duration", "SegoeBold", 8.9, 11, MUTED)


def plain(text):
    return escape(text)


def page_decoration(canvas, doc):
    canvas.saveState()
    w, h = A4
    if doc.page == 1:
        canvas.setFillColor(CHOCOLATE)
        canvas.rect(0, 0, w, h, fill=1, stroke=0)
        canvas.setFillColor(RASPBERRY)
        canvas.rect(0, h - 8 * mm, w, 8 * mm, fill=1, stroke=0)
    else:
        canvas.setFillColor(VANILLA)
        canvas.rect(0, 0, w, h, fill=1, stroke=0)
        canvas.setStrokeColor(colors.HexColor("#D5C7B8"))
        canvas.setLineWidth(.5)
        canvas.line(19 * mm, h - 18 * mm, w - 19 * mm, h - 18 * mm)
        canvas.setFont("SegoeBold", 7.8)
        canvas.setFillColor(MUTED)
        canvas.drawString(19 * mm, h - 14.8 * mm, "PARAD’ICE  /  PITCH ORAL")
        canvas.drawRightString(w - 19 * mm, h - 14.8 * mm, "ESSAI · 2026-2027")
        canvas.line(19 * mm, 16.5 * mm, w - 19 * mm, 16.5 * mm)
        canvas.drawString(19 * mm, 12.5 * mm, "SCRIPT DE PRÉSENTATION · 15 DIAPOSITIVES")
        canvas.drawRightString(w - 19 * mm, 12.5 * mm, f"{doc.page:02d}")
    canvas.restoreState()


doc = BaseDocTemplate(
    str(OUTPUT), pagesize=A4, leftMargin=19 * mm, rightMargin=19 * mm,
    topMargin=24 * mm, bottomMargin=22 * mm,
    title="Parad’Ice - Pitch oral ESSAI", author="Groupe ESSAI",
    subject="Script oral de la présentation de management des organisations",
)
frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
doc.addPageTemplates(PageTemplate(id="all", frames=[frame], onPage=page_decoration))

cover_eyebrow = style("CoverEyebrow", "SegoeBold", 10, 14, colors.HexColor("#E7B8AA"))
cover_title = style("CoverTitle", "GeorgiaBold", 42, 48, colors.HexColor("#FFF8EC"))
cover_sub = style("CoverSub", "Georgia", 20, 28, colors.HexColor("#EBDAC9"))
cover_info = style("CoverInfo", "Segoe", 11.5, 18, colors.HexColor("#DBCBC0"))

story = [
    Spacer(1, 55 * mm),
    Paragraph("ESSAI · UNIVERSITÉ DE CARTHAGE · 2026-2027", cover_eyebrow),
    Spacer(1, 13 * mm),
    Paragraph("PARAD’ICE", cover_title),
    Spacer(1, 4 * mm),
    Paragraph("L’art de la glace,<br/>les défis du management.", cover_sub),
    Spacer(1, 13 * mm),
    Paragraph("PITCH ORAL · 15 DIAPOSITIVES", cover_eyebrow),
    Spacer(1, 5 * mm),
    Paragraph("Un texte à dire, dans l’ordre des révélations de la présentation.<br/>Durée visée : environ 8 à 9 minutes.", cover_info),
    Spacer(1, 27 * mm),
    Paragraph("Management des organisations<br/>Diagnostic stratégique et organisationnel", cover_info),
    PageBreak(),
]

for index, slide in enumerate(SLIDES, 1):
    heading = Table(
        [[Paragraph(f"{index:02d}", label_style), Paragraph(plain(slide["title"]), title_style), Paragraph(slide["time"], duration_style)]],
        colWidths=[13 * mm, 135 * mm, 23 * mm],
        hAlign="LEFT",
    )
    heading.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 2),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    section = [
        heading,
        Paragraph("À DIRE", label_style),
        Spacer(1, 1.4 * mm),
        Paragraph(plain(slide["speech"]), body_style),
        Spacer(1, 2.7 * mm),
        Paragraph("<font name='SegoeBold'>TRANSITION</font>  " + plain(slide["transition"]), transition_style),
        Spacer(1, 8.5 * mm),
    ]
    story.append(KeepTogether(section))
    if index % 3 == 0 and index < len(SLIDES):
        story.append(PageBreak())

doc.build(story)
print(OUTPUT)
