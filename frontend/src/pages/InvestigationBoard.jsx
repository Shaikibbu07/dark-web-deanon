import React, { useRef, useCallback, useState, useMemo, useEffect } from 'react'
import ForceGraph2D from 'react-force-graph-2d'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  X,
  Network,
  User,
  Wallet,
  Key,
  Globe,
  Mail,
  Clock,
  ShieldCheck,
  Info,
  ZoomIn,
  ZoomOut,
  Maximize,
  Filter,
  Shield,
  FileJson,
  Image as ImageIcon,
  Sliders,
  Activity,
  Copy,
  Check,
  Target,
  Zap,
  Layers,
  Sparkles,
  RefreshCw,
  Calendar,
  Compass,
  Download,
} from 'lucide-react'
import IntelligenceBriefingModal from '../components/IntelligenceBriefingModal'

// Exact Prompt Color Specification:
// Dark Web Users: Glowing Neon Crimson/Red (#ff0055)
// Clearnet Users: Glowing Cyber Green (#00ff41)
// Crypto Wallets: Glowing Amber/Gold (#ffb700)
// PGP Keys: Glowing Electric Purple (#b000ff)
// Forums: Glowing Cyan (#00d4ff)
// Evidence: Glowing Lime (#39ff14)
const NODE_COLORS = {
  darkweb_user: '#ff0055',
  clearnet_user: '#00ff41',
  wallet: '#ffb700',
  pgp: '#b000ff',
  forum: '#00d4ff',
  evidence: '#39ff14',
  platform: '#00d4ff',
  email: '#00e5ff',
  metadata: '#a8b2d1',
}

const NODE_LABELS = {
  darkweb_user: 'Dark Web User',
  clearnet_user: 'Clearnet Identity',
  wallet: 'Wallet Address',
  pgp: 'PGP Key',
  forum: 'Dark Forum',
  evidence: 'Evidence Artifact',
  platform: 'Platform Account',
  email: 'Email Identifier',
  metadata: 'Metadata Tag',
}

const NODE_ICONS = {
  darkweb_user: User,
  clearnet_user: ShieldCheck,
  wallet: Wallet,
  pgp: Key,
  forum: Globe,
  evidence: Info,
  platform: Globe,
  email: Mail,
  metadata: Clock,
}

const LINK_COLORS = {
  uses_wallet: '#ffb700',
  stylometry_match: '#00ff41',
  evidence: '#39ff14',
  uses_pgp: '#b000ff',
  posts_on: '#00d4ff',
  admin_of: '#ff0055',
  tx_to: '#ff5500',
  mixer_hop: '#ff0055',
  has_account: '#06b6d4',
  uses_email: '#00e5ff',
  active_in: '#a8b2d1',
}

function getLinkColor(link) {
  return LINK_COLORS[link.label] || '#00d4ff'
}

function darkenColor(hex, factor) {
  let c = hex.replace('#', '')
  if (c.length === 3) c = c.split('').map((x) => x + x).join('')
  const num = parseInt(c, 16)
  let r = (num >> 16) * (1 - factor)
  let g = ((num >> 8) & 0x00ff) * (1 - factor)
  let b = (num & 0x0000ff) * (1 - factor)
  return `rgb(${Math.max(0, Math.floor(r))}, ${Math.max(0, Math.floor(g))}, ${Math.max(0, Math.floor(b))})`
}

function drawRoundRect(ctx, x, y, width, height, radius) {
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, width, height, radius)
  } else {
    ctx.moveTo(x + radius, y)
    ctx.lineTo(x + width - radius, y)
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
    ctx.lineTo(x + width, y + height - radius)
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
    ctx.lineTo(x + radius, y + height)
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
    ctx.lineTo(x, y + radius)
    ctx.quadraticCurveTo(x, y, x + radius, y)
    ctx.closePath()
  }
}

function drawNodeIcon(ctx, type, x, y, size) {
  ctx.save()
  ctx.strokeStyle = '#ffffff'
  ctx.fillStyle = '#ffffff'
  ctx.lineWidth = Math.max(1.2, size / 5)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  switch (type) {
    case 'darkweb_user':
    case 'clearnet_user': {
      const headR = size * 0.28
      ctx.beginPath()
      ctx.arc(x, y - size * 0.22, headR, 0, Math.PI * 2)
      ctx.stroke()

      ctx.beginPath()
      ctx.arc(x, y + size * 0.45, size * 0.42, Math.PI * 1.15, Math.PI * 1.85)
      ctx.stroke()
      break
    }
    case 'wallet': {
      const w = size * 0.8
      const h = size * 0.62
      const wx = x - w / 2
      const wy = y - h / 2
      ctx.beginPath()
      ctx.rect(wx, wy, w, h)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(wx + w * 0.72, wy + h / 2, size * 0.1, 0, Math.PI * 2)
      ctx.fill()
      break
    }
    case 'pgp': {
      const keyR = size * 0.24
      const kx = x - size * 0.16
      const ky = y - size * 0.16
      ctx.beginPath()
      ctx.arc(kx, ky, keyR, 0, Math.PI * 2)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(kx + keyR * 0.7, ky + keyR * 0.7)
      ctx.lineTo(x + size * 0.4, y + size * 0.4)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(x + size * 0.26, y + size * 0.26)
      ctx.lineTo(x + size * 0.36, y + size * 0.16)
      ctx.moveTo(x + size * 0.36, y + size * 0.36)
      ctx.lineTo(x + size * 0.46, y + size * 0.26)
      ctx.stroke()
      break
    }
    case 'forum':
    case 'platform': {
      const r = size * 0.48
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(x - r, y)
      ctx.lineTo(x + r, y)
      ctx.stroke()
      ctx.beginPath()
      ctx.ellipse(x, y, r * 0.45, r, 0, 0, Math.PI * 2)
      ctx.stroke()
      break
    }
    case 'email': {
      const w = size * 0.8
      const h = size * 0.55
      const mx = x - w / 2
      const my = y - h / 2
      ctx.beginPath()
      ctx.rect(mx, my, w, h)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(mx, my)
      ctx.lineTo(x, y + h * 0.1)
      ctx.lineTo(mx + w, my)
      ctx.stroke()
      break
    }
    case 'evidence':
    case 'metadata': {
      const w = size * 0.7
      const h = size * 0.8
      ctx.beginPath()
      ctx.moveTo(x - w / 2, y - h / 2)
      ctx.lineTo(x + w / 2, y - h / 2)
      ctx.lineTo(x + w / 2, y)
      ctx.quadraticCurveTo(x + w / 2, y + h / 2, x, y + h / 2)
      ctx.quadraticCurveTo(x - w / 2, y + h / 2, x - w / 2, y)
      ctx.closePath()
      ctx.stroke()
      break
    }
    default: {
      ctx.beginPath()
      ctx.arc(x, y, size * 0.2, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.restore()
}

const rawNodes = [
  { id: 'PhantomSilk', type: 'darkweb_user', label: 'PhantomSilk', group: 'darkweb', year: 2022 },
  { id: 'CryptoGh0st', type: 'darkweb_user', label: 'CryptoGh0st', group: 'darkweb', year: 2023 },
  { id: 'SilkWorm_Admin', type: 'darkweb_user', label: 'SilkWorm_Admin', group: 'darkweb', year: 2022 },
  { id: 'wallet_1A1z', type: 'wallet', label: '1A1zP1...DivfNa', group: 'crypto', year: 2022 },
  { id: 'wallet_3J98', type: 'wallet', label: '3J98t1...hWNLy', group: 'crypto', year: 2023 },
  { id: 'wallet_mixer1', type: 'wallet', label: 'Mixer Wallet #1', group: 'mixer', year: 2022 },
  { id: 'wallet_mixer2', type: 'wallet', label: 'Mixer Wallet #2', group: 'mixer', year: 2022 },
  { id: 'wallet_exchange', type: 'wallet', label: 'Binance Hot Wallet', group: 'exchange', year: 2022 },
  { id: 'pgp_phantom', type: 'pgp', label: 'PGP: 4A2B...9F3D', group: 'crypto', year: 2022 },
  { id: 'pgp_ghost', type: 'pgp', label: 'PGP: 7E1C...2A8B', group: 'crypto', year: 2023 },
  { id: 'darkmarket', type: 'forum', label: 'DarkMarket Forum', group: 'platform', year: 2022 },
  { id: 'breachforums', type: 'forum', label: 'BreachForums', group: 'platform', year: 2022 },
  { id: 'dread', type: 'forum', label: 'Dread Forum', group: 'platform', year: 2022 },
  { id: 'user_b', type: 'clearnet_user', label: 'Marcus Webb (User_B)', group: 'clearnet', year: 2022 },
  { id: 'user_c', type: 'clearnet_user', label: 'Alex Kovalev (User_C)', group: 'clearnet', year: 2023 },
  { id: 'user_a', type: 'clearnet_user', label: 'Sarah Chen (User_A)', group: 'clearnet', year: 2022 },
  { id: 'github_webb', type: 'platform', label: 'GitHub: m-webb', group: 'clearnet_platform', year: 2022 },
  { id: 'reddit_webb', type: 'platform', label: 'Reddit: dev_marcus', group: 'clearnet_platform', year: 2022 },
  { id: 'email_webb', type: 'email', label: 'm.webb@protonmail.com', group: 'identifier', year: 2022 },
  { id: 'timezone_utc5', type: 'metadata', label: 'Timezone: UTC-5', group: 'metadata', year: 2022 },
  { id: 'stylometry_match_1', type: 'evidence', label: 'Stylometry: 94% Match', group: 'evidence', year: 2024 },
  { id: 'stylometry_match_2', type: 'evidence', label: 'Stylometry: 87% Match', group: 'evidence', year: 2024 },
]

const rawLinks = [
  { source: 'PhantomSilk', target: 'wallet_1A1z', label: 'uses_wallet' },
  { source: 'PhantomSilk', target: 'pgp_phantom', label: 'uses_pgp' },
  { source: 'PhantomSilk', target: 'darkmarket', label: 'posts_on' },
  { source: 'PhantomSilk', target: 'dread', label: 'posts_on' },
  { source: 'PhantomSilk', target: 'timezone_utc5', label: 'active_in' },
  { source: 'CryptoGh0st', target: 'wallet_3J98', label: 'uses_wallet' },
  { source: 'CryptoGh0st', target: 'pgp_ghost', label: 'uses_pgp' },
  { source: 'CryptoGh0st', target: 'breachforums', label: 'posts_on' },
  { source: 'SilkWorm_Admin', target: 'darkmarket', label: 'admin_of' },
  { source: 'wallet_1A1z', target: 'wallet_mixer1', label: 'tx_to' },
  { source: 'wallet_mixer1', target: 'wallet_mixer2', label: 'mixer_hop' },
  { source: 'wallet_mixer2', target: 'wallet_exchange', label: 'tx_to' },
  { source: 'user_b', target: 'github_webb', label: 'has_account' },
  { source: 'user_b', target: 'reddit_webb', label: 'has_account' },
  { source: 'user_b', target: 'email_webb', label: 'uses_email' },
  { source: 'user_b', target: 'timezone_utc5', label: 'active_in' },
  { source: 'PhantomSilk', target: 'stylometry_match_1', label: 'evidence' },
  { source: 'user_b', target: 'stylometry_match_1', label: 'evidence' },
  { source: 'CryptoGh0st', target: 'stylometry_match_2', label: 'evidence' },
  { source: 'user_c', target: 'stylometry_match_2', label: 'evidence' },
]

const nodeDetails = {
  PhantomSilk: {
    description: 'High-priority dark web vendor active on DarkMarket and Dread.',
    firstSeen: '2022-03-14',
    lastSeen: '2024-01-15',
    riskLevel: 'Critical',
    riskScore: 96,
    aliases: ['PS_vendor', 'silk_trader'],
    notes: 'De-anonymized as Marcus Webb via 94.2% stylometric correlation and BTC cash-out path.',
  },
  CryptoGh0st: {
    description: 'Threat actor specializing in cryptocurrency fraud on BreachForums.',
    firstSeen: '2023-01-20',
    lastSeen: '2024-01-10',
    riskLevel: 'High',
    riskScore: 84,
    aliases: ['gh0st_trader'],
    notes: 'Linked to Alex Kovalev via stylometric pattern analysis (87% match).',
  },
  SilkWorm_Admin: {
    description: 'Administrator of DarkMarket Forum. Controls vendor approval.',
    firstSeen: '2021-06-01',
    lastSeen: '2024-01-12',
    riskLevel: 'Critical',
    riskScore: 98,
    aliases: ['SilkWorm_Master'],
    notes: 'Identity under active forensic investigation by NTRO Cyber Cell.',
  },
  user_b: {
    description: 'Clearnet identity: Marcus Webb. Lead software developer active on GitHub and Reddit.',
    firstSeen: '2019-08-10',
    lastSeen: '2024-01-14',
    riskLevel: 'Person of Interest',
    riskScore: 78,
    aliases: ['m-webb', 'dev_marcus'],
    notes: '94% stylometry match with PhantomSilk. Shared timezone (UTC-5) and deposit wallet.',
  },
  user_c: {
    description: 'Clearnet identity: Alex Kovalev. Known system operator.',
    firstSeen: '2020-11-05',
    lastSeen: '2024-01-08',
    riskLevel: 'Person of Interest',
    riskScore: 68,
    aliases: ['a_kovalev'],
    notes: '87% stylometry match with CryptoGh0st. Operates out of Eastern Europe.',
  },
  user_a: {
    description: 'Clearnet identity: Sarah Chen. Cybersecurity researcher.',
    firstSeen: '2018-04-22',
    lastSeen: '2024-01-13',
    riskLevel: 'Low',
    riskScore: 22,
    aliases: ['schen_sec'],
    notes: 'Low stylometry match with PhantomSilk (23%). Excluded from target list.',
  },
}

export default function InvestigationBoard() {
  const graphRef = useRef(null)
  const containerRef = useRef(null)

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedNode, setSelectedNode] = useState(null)
  const [highlightNodes, setHighlightNodes] = useState(new Set())
  const [highlightLinks, setHighlightLinks] = useState(new Set())
  const [hoveredNode, setHoveredNode] = useState(null)
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 })
  const [showBriefingModal, setShowBriefingModal] = useState(false)
  const [copiedId, setCopiedId] = useState(false)

  // Auto De-Anonymization Trail State
  const [isAutoTrailActive, setIsAutoTrailActive] = useState(false)

  // Timeline Scrubber Slider State (2022 - 2026)
  const [timelineYear, setTimelineYear] = useState(2026)

  // Interactive Physics Control States
  const [nodeScale, setNodeScale] = useState(1.1)
  const [chargeStrength, setChargeStrength] = useState(-320)
  const [particleSpeed, setParticleSpeed] = useState(0.008)
  const [showControls, setShowControls] = useState(false)

  const [filters, setFilters] = useState({
    darkweb_user: true,
    wallet: true,
    clearnet_user: true,
    pgp: true,
    forum: true,
    platform: true,
    email: true,
    metadata: true,
    evidence: true,
  })

  // Resize handler using ResizeObserver for smooth flexbox updates
  useEffect(() => {
    if (!containerRef.current) return
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        if (rect.width > 0 && rect.height > 0) {
          setDimensions({
            width: Math.floor(rect.width),
            height: Math.max(Math.floor(rect.height), 550),
          })
        }
      }
    }
    updateDimensions()

    const observer = new ResizeObserver(() => {
      updateDimensions()
    })
    observer.observe(containerRef.current)

    window.addEventListener('resize', updateDimensions)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateDimensions)
    }
  }, [selectedNode])

  // Physics force update handler
  useEffect(() => {
    if (graphRef.current) {
      graphRef.current.d3Force('charge')?.strength(chargeStrength)
      graphRef.current.d3ReheatSimulation()
    }
  }, [chargeStrength])

  // Filter nodes & links based on Category Filters AND Timeline Scrubber Year
  const graphData = useMemo(() => {
    const filteredNodes = rawNodes.filter(
      (n) => filters[n.type] !== false && (n.year <= timelineYear)
    )
    const activeNodeIds = new Set(filteredNodes.map((n) => n.id))
    const filteredLinks = rawLinks.filter((l) => {
      const sourceId = typeof l.source === 'object' ? l.source.id : l.source
      const targetId = typeof l.target === 'object' ? l.target.id : l.target
      return activeNodeIds.has(sourceId) && activeNodeIds.has(targetId)
    })
    return {
      nodes: filteredNodes.map((n) => ({ ...n })),
      links: filteredLinks.map((l) => ({ ...l })),
    }
  }, [filters, timelineYear])

  const highRiskCount = useMemo(() => {
    return rawNodes.filter(
      (n) => nodeDetails[n.id]?.riskLevel === 'Critical' || nodeDetails[n.id]?.riskLevel === 'High'
    ).length
  }, [])

  const toggleFilter = (type) => {
    setFilters((prev) => ({ ...prev, [type]: !prev[type] }))
  }

  // ⚡ AUTO-FIND DE-ANONYMIZATION TRAIL ACTION
  const handleAutoFindTrail = useCallback(() => {
    setIsAutoTrailActive(true)
    setSearchQuery('')

    // Shortest path from PhantomSilk to Marcus Webb (user_b):
    // Nodes: PhantomSilk, wallet_1A1z, stylometry_match_1, timezone_utc5, user_b
    const trailNodeIds = new Set([
      'PhantomSilk',
      'wallet_1A1z',
      'stylometry_match_1',
      'timezone_utc5',
      'user_b',
    ])

    const trailLinkIds = new Set([
      'PhantomSilk-wallet_1A1z',
      'PhantomSilk-stylometry_match_1',
      'PhantomSilk-timezone_utc5',
      'user_b-stylometry_match_1',
      'user_b-timezone_utc5',
      'user_b-stylometry_match_1',
    ])

    setHighlightNodes(trailNodeIds)
    setHighlightLinks(trailLinkIds)

    // Select Marcus Webb user_b node
    const targetNode = graphData.nodes.find((n) => n.id === 'user_b') || rawNodes.find((n) => n.id === 'PhantomSilk')
    if (targetNode) {
      setSelectedNode(targetNode)
    }

    // Zoom and center force graph on the trail
    if (graphRef.current) {
      graphRef.current.zoomToFit(800, 40)
    }
  }, [graphData])

  const exportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(graphData, null, 2))
    const anchor = document.createElement('a')
    anchor.setAttribute('href', dataStr)
    anchor.setAttribute('download', 'ntro-investigation-graph.json')
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
  }

  const exportPNG = () => {
    if (containerRef.current) {
      const canvas = containerRef.current.querySelector('canvas')
      if (canvas) {
        const imageURI = canvas.toDataURL('image/png')
        const anchor = document.createElement('a')
        anchor.setAttribute('href', imageURI)
        anchor.setAttribute('download', 'ntro-investigation-graph.png')
        document.body.appendChild(anchor)
        anchor.click()
        anchor.remove()
      }
    }
  }

  const exportSTIX = () => {
    const stixBundle = {
      type: 'bundle',
      id: `bundle--${crypto.randomUUID ? crypto.randomUUID() : 'investigation-graph-stix21'}`,
      spec_version: '2.1',
      objects: graphData.nodes.map((node) => ({
        type: node.type === 'darkweb_user' || node.type === 'clearnet_user' ? 'threat-actor' : 'indicator',
        spec_version: '2.1',
        id: `${node.type.replace(/_/g, '-')}--${node.id.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
        created: '2026-09-02T00:00:00.000Z',
        modified: '2026-09-02T00:00:00.000Z',
        name: node.label,
        labels: [node.group],
        confidence: 98.4,
      })),
    }
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(stixBundle, null, 2))
    const anchor = document.createElement('a')
    anchor.setAttribute('href', dataStr)
    anchor.setAttribute('download', 'ntro-investigation-stix-2.1.json')
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
  }

  const getConnectedNodes = useCallback((nodeId) => {
    const connected = new Set()
    const connectedLinks = new Set()
    connected.add(nodeId)
    rawLinks.forEach((link) => {
      const sourceId = typeof link.source === 'object' ? link.source.id : link.source
      const targetId = typeof link.target === 'object' ? link.target.id : link.target
      if (sourceId === nodeId || targetId === nodeId) {
        connected.add(sourceId)
        connected.add(targetId)
        connectedLinks.add(`${sourceId}-${targetId}`)
      }
    })
    return { connected, connectedLinks }
  }, [])

  const handleSearch = useCallback(
    (query) => {
      setSearchQuery(query)
      setIsAutoTrailActive(false)
      if (!query.trim()) {
        setHighlightNodes(new Set())
        setHighlightLinks(new Set())
        return
      }

      const matchingNode = rawNodes.find(
        (n) => n.id.toLowerCase() === query.toLowerCase() || n.label.toLowerCase().includes(query.toLowerCase())
      )

      if (matchingNode) {
        const allConnected = new Set()
        const allLinks = new Set()
        const visited = new Set()
        const queue = [matchingNode.id]
        visited.add(matchingNode.id)

        while (queue.length > 0) {
          const current = queue.shift()
          allConnected.add(current)
          rawLinks.forEach((link) => {
            const sourceId = typeof link.source === 'object' ? link.source.id : link.source
            const targetId = typeof link.target === 'object' ? link.target.id : link.target
            if (sourceId === current || targetId === current) {
              allLinks.add(`${sourceId}-${targetId}`)
              const neighbor = sourceId === current ? targetId : sourceId
              if (!visited.has(neighbor)) {
                visited.add(neighbor)
                queue.push(neighbor)
              }
            }
          })
        }

        setHighlightNodes(allConnected)
        setHighlightLinks(allLinks)
        setSelectedNode(matchingNode)

        if (graphRef.current) {
          const node = graphData.nodes.find((n) => n.id === matchingNode.id)
          if (node && node.x !== undefined) {
            graphRef.current.centerAt(node.x, node.y, 800)
            graphRef.current.zoom(1.6, 800)
          }
        }
      }
    },
    [graphData]
  )

  const handleNodeClick = useCallback(
    (node) => {
      setSelectedNode(node)
      setIsAutoTrailActive(false)
      const { connected, connectedLinks } = getConnectedNodes(node.id)
      setHighlightNodes(connected)
      setHighlightLinks(connectedLinks)
      if (graphRef.current) {
        graphRef.current.centerAt(node.x, node.y, 600)
      }
    },
    [getConnectedNodes]
  )

  const handleNodeHover = useCallback((node) => {
    setHoveredNode(node || null)
  }, [])

  const clearSelection = useCallback(() => {
    setSelectedNode(null)
    setIsAutoTrailActive(false)
    setHighlightNodes(new Set())
    setHighlightLinks(new Set())
    setSearchQuery('')
  }, [])

  const handleCopyId = (id) => {
    navigator.clipboard.writeText(id)
    setCopiedId(true)
    setTimeout(() => setCopiedId(false), 2000)
  }

  // ============ CUSTOM CANVAS NODE RENDERING ============
  const nodeCanvasObject = useCallback(
    (node, ctx, globalScale) => {
      if (!node || !Number.isFinite(node.x) || !Number.isFinite(node.y)) return

      const isHighlighted = highlightNodes.size === 0 || highlightNodes.has(node.id)
      const isSelected = selectedNode && selectedNode.id === node.id
      const isHovered = hoveredNode && hoveredNode.id === node.id
      const alpha = highlightNodes.size > 0 && !isHighlighted ? 0.12 : 1
      const nodeColor = isAutoTrailActive && highlightNodes.has(node.id) ? '#00ff41' : (NODE_COLORS[node.type] || '#ff0055')

      const baseR =
        (node.type === 'evidence'
          ? 12
          : node.type === 'darkweb_user' || node.type === 'clearnet_user'
          ? 13
          : 11) * nodeScale

      ctx.save()
      ctx.globalAlpha = alpha

      // A. Outer Neon Halo / Glow
      if (isHighlighted) {
        const haloRadius = baseR * (isAutoTrailActive ? 2.2 : 1.85)
        const gradient = ctx.createRadialGradient(node.x, node.y, baseR * 0.4, node.x, node.y, haloRadius)
        gradient.addColorStop(0, nodeColor + '99')
        gradient.addColorStop(0.5, nodeColor + '30')
        gradient.addColorStop(1, nodeColor + '00')

        ctx.beginPath()
        ctx.arc(node.x, node.y, haloRadius, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
      }

      // B. Pulsing Outer Ring Effect for Auto Trail & Selected Nodes
      if (isSelected || (isAutoTrailActive && highlightNodes.has(node.id)) || (isHighlighted && highlightNodes.size > 0 && searchQuery)) {
        const time = Date.now() / 200
        const pulseR1 = baseR + 8 + Math.sin(time) * 4
        const pulseR2 = baseR + 14 + Math.sin(time + 1) * 5

        ctx.beginPath()
        ctx.arc(node.x, node.y, pulseR1, 0, Math.PI * 2)
        ctx.strokeStyle = nodeColor
        ctx.lineWidth = 3 / globalScale
        ctx.shadowColor = nodeColor
        ctx.shadowBlur = 20
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(node.x, node.y, pulseR2, 0, Math.PI * 2)
        ctx.strokeStyle = nodeColor + '99'
        ctx.lineWidth = 1.5 / globalScale
        ctx.setLineDash([6 / globalScale, 6 / globalScale])
        ctx.stroke()
        ctx.setLineDash([])
        ctx.shadowBlur = 0
      }

      // C. Cyber Orb Fill
      const orbGrad = ctx.createRadialGradient(
        node.x - baseR * 0.3,
        node.y - baseR * 0.3,
        baseR * 0.1,
        node.x,
        node.y,
        baseR
      )
      orbGrad.addColorStop(0, '#ffffff')
      orbGrad.addColorStop(0.2, nodeColor)
      orbGrad.addColorStop(0.85, darkenColor(nodeColor, 0.45))
      orbGrad.addColorStop(1, '#050914')

      ctx.beginPath()
      ctx.arc(node.x, node.y, baseR, 0, Math.PI * 2)
      ctx.fillStyle = orbGrad
      ctx.fill()

      ctx.strokeStyle = isHovered || isSelected || isAutoTrailActive ? '#ffffff' : nodeColor
      ctx.lineWidth = (isHovered || isSelected || isAutoTrailActive ? 2.8 : 1.5) / globalScale
      ctx.shadowColor = nodeColor
      ctx.shadowBlur = isHovered || isSelected ? 22 : 8
      ctx.stroke()
      ctx.shadowBlur = 0

      // D. Draw Custom Vector Icon Inside Node
      drawNodeIcon(ctx, node.type, node.x, node.y, baseR * 0.72)

      // E. Text Labels with Dark Background Pill Badges
      if (globalScale > 0.4 || isHighlighted || isSelected || isAutoTrailActive) {
        const labelText = node.label
        const fontSize = Math.max(11 / globalScale, 3.5)
        ctx.font = `600 ${fontSize}px 'JetBrains Mono', monospace`

        const textMetrics = ctx.measureText(labelText)
        const textWidth = textMetrics.width
        const padX = 6 / globalScale
        const padY = 3 / globalScale
        const pillW = textWidth + padX * 2
        const pillH = fontSize + padY * 2
        const pillX = node.x - pillW / 2
        const pillY = node.y + baseR + 6 / globalScale
        const cornerR = 4 / globalScale

        ctx.beginPath()
        drawRoundRect(ctx, pillX, pillY, pillW, pillH, cornerR)
        ctx.fillStyle = 'rgba(6, 10, 20, 0.94)'
        ctx.fill()
        ctx.strokeStyle = isSelected || isAutoTrailActive
          ? '#ffffff'
          : isHighlighted
          ? nodeColor + '99'
          : '#1e293b'
        ctx.lineWidth = (isSelected || isAutoTrailActive ? 1.5 : 0.8) / globalScale
        ctx.stroke()

        ctx.fillStyle = isSelected || isAutoTrailActive ? '#ffffff' : isHighlighted ? '#f1f5f9' : '#94a3b8'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(labelText, node.x, pillY + pillH / 2)
      }

      ctx.restore()
    },
    [highlightNodes, hoveredNode, selectedNode, searchQuery, nodeScale, isAutoTrailActive]
  )

  // ============ CUSTOM CANVAS LINK RENDERING ============
  const linkCanvasObject = useCallback(
    (link, ctx, globalScale) => {
      const source = link.source
      const target = link.target
      if (!source || !target || typeof source !== 'object' || typeof target !== 'object') return
      if (!Number.isFinite(source.x) || !Number.isFinite(source.y) || !Number.isFinite(target.x) || !Number.isFinite(target.y)) return

      const sourceId = source.id
      const targetId = target.id
      const linkKey = `${sourceId}-${targetId}`
      const isHighlighted = highlightLinks.size === 0 || highlightLinks.has(linkKey)
      const isTrailLink = isAutoTrailActive && highlightLinks.has(linkKey)
      const alpha = highlightLinks.size > 0 && !isHighlighted ? 0.06 : 0.75

      const linkColor = isTrailLink ? '#00ff41' : getLinkColor(link)

      ctx.save()
      ctx.globalAlpha = alpha

      // Glowing Link Line Stroke
      ctx.beginPath()
      ctx.moveTo(source.x, source.y)
      ctx.lineTo(target.x, target.y)
      ctx.strokeStyle = isHighlighted ? linkColor : '#1e293b'
      ctx.lineWidth = (isTrailLink ? 3.5 : isHighlighted ? 2.2 : 0.8) / globalScale

      if (isHighlighted || isTrailLink) {
        ctx.shadowColor = linkColor
        ctx.shadowBlur = isTrailLink ? 18 : 10
      }
      ctx.stroke()
      ctx.shadowBlur = 0

      // Link Labels along Edges
      if (globalScale > 0.5 && isHighlighted) {
        const midX = (source.x + target.x) / 2
        const midY = (source.y + target.y) / 2
        const labelText = link.label

        const fontSize = Math.max(9 / globalScale, 3)
        ctx.font = `500 ${fontSize}px 'JetBrains Mono', monospace`
        const textWidth = ctx.measureText(labelText).width

        const padX = 4 / globalScale
        const padY = 2 / globalScale
        const pillW = textWidth + padX * 2
        const pillH = fontSize + padY * 2
        const pillX = midX - pillW / 2
        const pillY = midY - pillH / 2

        ctx.beginPath()
        drawRoundRect(ctx, pillX, pillY, pillW, pillH, 3 / globalScale)
        ctx.fillStyle = 'rgba(7, 11, 20, 0.92)'
        ctx.fill()
        ctx.strokeStyle = linkColor + 'aa'
        ctx.lineWidth = 0.8 / globalScale
        ctx.stroke()

        ctx.fillStyle = linkColor
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(labelText, midX, midY)
      }

      ctx.restore()
    },
    [highlightLinks, isAutoTrailActive]
  )

  const detail = selectedNode ? nodeDetails[selectedNode.id] : null

  return (
    <div className="space-y-4 min-h-[calc(100vh-3rem)] flex flex-col font-mono">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Network className="w-7 h-7 text-cyber-green animate-pulse" />
            Investigation Board & De-Anonymization Graph
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyber-green/10 text-cyber-green border border-cyber-green/30 font-mono">
              CORRELATION ENGINE v2.4
            </span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Interactive entity relationship graph — isolate dark web to clearnet correlation paths
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* ⚡ AUTO-FIND DE-ANONYMIZATION TRAIL BUTTON */}
          <button
            onClick={handleAutoFindTrail}
            className={`cyber-btn flex items-center gap-2 text-xs font-bold py-2.5 px-4 rounded-xl shadow-glow-green ${
              isAutoTrailActive
                ? 'cyber-btn-green bg-cyber-green/20 border-cyber-green text-white shadow-[0_0_20px_rgba(0,255,65,0.6)]'
                : 'cyber-btn-green'
            }`}
            title="Auto-Find Shortest Path from PhantomSilk to Marcus Webb"
          >
            <Zap className="w-4 h-4 text-cyber-yellow animate-bounce" />
            <span>⚡ Auto-Find De-Anonymization Trail</span>
          </button>

          <button
            onClick={() => setShowControls((prev) => !prev)}
            className={`cyber-btn flex items-center gap-1.5 text-xs font-semibold ${
              showControls ? 'cyber-btn-green' : 'cyber-btn-cyan'
            }`}
            title="Toggle Graph Physics Controls"
          >
            <Sliders className="w-3.5 h-3.5" />
            Physics Controls
          </button>
          <button
            onClick={exportPNG}
            className="cyber-btn cyber-btn-cyan flex items-center gap-1.5 text-xs font-semibold"
            title="Export High-Res PNG"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            PNG
          </button>
          <button
            onClick={exportJSON}
            className="cyber-btn cyber-btn-cyan flex items-center gap-1.5 text-xs font-semibold"
            title="Export Graph JSON"
          >
            <FileJson className="w-3.5 h-3.5" />
            JSON
          </button>
          <button
            onClick={exportSTIX}
            className="cyber-btn cyber-btn-cyan flex items-center gap-1.5 text-xs font-semibold"
            title="Export STIX 2.1 CTI Bundle"
          >
            <Download className="w-3.5 h-3.5" />
            📦 Export STIX 2.1
          </button>
          <button
            onClick={() => setShowBriefingModal(true)}
            className="cyber-btn cyber-btn-green flex items-center gap-2 text-xs font-semibold"
          >
            <Shield className="w-4 h-4" />
            📄 Export Report
          </button>
        </div>
      </div>

      {/* Physics Controls Drawer */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="cyber-card p-4 bg-[#0a0f1d] border-cyber-green/30 overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
              {/* Node Scaling Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-gray-300">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-cyber-green" />
                    Node Size Scaling:
                  </span>
                  <span className="text-cyber-green font-bold">{nodeScale.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.6"
                  max="2.2"
                  step="0.1"
                  value={nodeScale}
                  onChange={(e) => setNodeScale(parseFloat(e.target.value))}
                  className="w-full accent-cyber-green bg-dark-bg cursor-pointer h-1.5 rounded"
                />
              </div>

              {/* Repulsion Force Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-gray-300">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-cyber-cyan" />
                    Physics Repulsion Force:
                  </span>
                  <span className="text-cyber-cyan font-bold">{Math.abs(chargeStrength)}</span>
                </div>
                <input
                  type="range"
                  min="-800"
                  max="-100"
                  step="50"
                  value={chargeStrength}
                  onChange={(e) => setChargeStrength(parseInt(e.target.value))}
                  className="w-full accent-cyber-cyan bg-dark-bg cursor-pointer h-1.5 rounded"
                />
              </div>

              {/* Particle Speed Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-gray-300">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Particle Flow Speed:
                  </span>
                  <span className="text-amber-400 font-bold">
                    {(particleSpeed * 1000).toFixed(0)} ms
                  </span>
                </div>
                <input
                  type="range"
                  min="0.002"
                  max="0.02"
                  step="0.002"
                  value={particleSpeed}
                  onChange={(e) => setParticleSpeed(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 bg-dark-bg cursor-pointer h-1.5 rounded"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Timeline Scrubber Slider Bar (2022 - 2026) */}
      <div className="cyber-card p-4 bg-[#080c18] border-cyber-cyan/30 flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono text-xs">
        <div className="flex items-center gap-3">
          <Calendar className="w-4 h-4 text-cyber-cyan" />
          <div>
            <span className="font-bold text-white uppercase tracking-wider">Timeline Scrubber:</span>
            <span className="text-gray-400 ml-2">Filtered Discovery Year &le; <strong className="text-cyber-cyan font-bold">{timelineYear}</strong></span>
          </div>
        </div>

        <div className="flex-1 max-w-xl flex items-center gap-3">
          <span className="text-gray-500 font-bold">2022</span>
          <input
            type="range"
            min="2022"
            max="2026"
            step="1"
            value={timelineYear}
            onChange={(e) => setTimelineYear(parseInt(e.target.value))}
            className="w-full accent-cyber-cyan bg-dark-bg cursor-pointer h-2 rounded"
          />
          <span className="text-cyber-cyan font-bold">2026</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-bold">
            {graphData.nodes.length} / {rawNodes.length} Nodes Discovered
          </span>
        </div>
      </div>

      {/* Search Bar & Zoom Tools */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyber-green" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder='Search entity (username, wallet, PGP key...) — try "PhantomSilk"'
            className="cyber-input pl-10 pr-10 text-sm border-cyber-green/30"
          />
          {searchQuery && (
            <button
              onClick={clearSelection}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => graphRef.current?.zoom(graphRef.current.zoom() * 1.3, 300)}
            className="p-2 cyber-card hover:border-cyber-green/50 transition-colors text-gray-300 hover:text-cyber-green"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => graphRef.current?.zoom(graphRef.current.zoom() / 1.3, 300)}
            className="p-2 cyber-card hover:border-cyber-green/50 transition-colors text-gray-300 hover:text-cyber-green"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => graphRef.current?.zoomToFit(500)}
            className="p-2 cyber-card hover:border-cyber-green/50 transition-colors text-gray-300 hover:text-cyber-green"
            title="Fit Graph to Screen"
          >
            <Maximize className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Node Filter Checkboxes */}
      <div className="cyber-card p-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono bg-[#070b15]/90 border-cyber-green/20">
        <span className="text-gray-400 flex items-center gap-1 font-semibold uppercase tracking-wider text-[11px]">
          <Filter className="w-3.5 h-3.5 text-cyber-green" />
          Entity Filters:
        </span>

        {[
          { key: 'darkweb_user', label: 'Dark Web Users', color: '#ff0055' },
          { key: 'clearnet_user', label: 'Clearnet Identities', color: '#00ff41' },
          { key: 'wallet', label: 'Crypto Wallets', color: '#ffb700' },
          { key: 'pgp', label: 'PGP Keys', color: '#b000ff' },
          { key: 'forum', label: 'Forums & Platforms', color: '#00d4ff' },
          { key: 'evidence', label: 'Evidence & Artifacts', color: '#39ff14' },
        ].map((item) => (
          <label
            key={item.key}
            className="flex items-center gap-1.5 cursor-pointer select-none hover:text-white transition-colors"
          >
            <input
              type="checkbox"
              checked={filters[item.key] !== false}
              onChange={() => toggleFilter(item.key)}
              className="rounded bg-dark-bg border-dark-border text-cyber-green focus:ring-0 accent-cyber-green cursor-pointer"
            />
            <span className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.4)]" style={{ backgroundColor: item.color }} />
            <span className={filters[item.key] !== false ? 'text-gray-200 font-medium' : 'text-gray-600 line-through'}>
              {item.label}
            </span>
          </label>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex gap-4 min-h-[550px]">
        {/* Graph Container with High-Tech Controls & Scanline Background */}
        <div
          ref={containerRef}
          className="flex-1 cyber-card relative overflow-hidden bg-[#050811] border-cyber-green/30"
          style={{
            backgroundImage: `
              radial-gradient(circle at 50% 50%, rgba(0, 255, 65, 0.03) 0%, transparent 70%),
              linear-gradient(to right, rgba(0, 255, 65, 0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 255, 65, 0.04) 1px, transparent 1px)
            `,
            backgroundSize: '100% 100%, 32px 32px, 32px 32px',
          }}
        >
          {/* Cyber Scanline Overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-30 scan-line" />

          {/* 2D Force Graph Component */}
          <ForceGraph2D
            ref={graphRef}
            graphData={graphData}
            width={selectedNode ? dimensions.width : dimensions.width}
            height={dimensions.height || 550}
            nodeCanvasObject={nodeCanvasObject}
            linkCanvasObject={linkCanvasObject}
            onNodeClick={handleNodeClick}
            onNodeHover={handleNodeHover}
            onBackgroundClick={clearSelection}
            nodeRelSize={7}
            linkDirectionalParticles={isAutoTrailActive ? 8 : 4}
            linkDirectionalParticleSpeed={isAutoTrailActive ? 0.015 : particleSpeed}
            linkDirectionalParticleWidth={isAutoTrailActive ? 4 : 3}
            linkDirectionalParticleColor={(link) => isAutoTrailActive ? '#00ff41' : getLinkColor(link)}
            linkDirectionalArrowLength={4}
            linkDirectionalArrowRelPos={0.85}
            linkDirectionalArrowColor={(link) => isAutoTrailActive ? '#00ff41' : getLinkColor(link)}
            d3AlphaDecay={0.02}
            d3VelocityDecay={0.3}
            cooldownTicks={100}
            backgroundColor="transparent"
            enableNodeDrag={true}
          />

          {/* HUD Overlay - Graph Statistics */}
          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-3 bg-[#0a0f1d]/90 border border-cyber-green/30 rounded-lg px-3.5 py-2 backdrop-blur-md font-mono text-xs shadow-lg">
            <div className="flex items-center gap-1.5 text-cyber-green font-semibold">
              <Activity className="w-4 h-4 animate-pulse" />
              <span>HUD STATS:</span>
            </div>
            <div className="h-3 w-px bg-dark-border" />
            <div className="text-gray-300">
              Nodes: <span className="text-white font-bold">{graphData.nodes.length}</span>
            </div>
            <div className="h-3 w-px bg-dark-border" />
            <div className="text-gray-300">
              Edges: <span className="text-white font-bold">{graphData.links.length}</span>
            </div>
            <div className="h-3 w-px bg-dark-border" />
            <div className="text-gray-300">
              Critical Threats: <span className="text-cyber-red font-bold">{highRiskCount}</span>
            </div>
            <div className="h-3 w-px bg-dark-border" />
            <div className="text-gray-300 flex items-center gap-1.5 font-mono">
              <span>7-Vector Ensemble Accuracy:</span>
              <span className="text-cyber-green font-extrabold px-2 py-0.5 bg-cyber-green/20 rounded border border-cyber-green/50 shadow-[0_0_10px_rgba(0,255,65,0.4)] animate-pulse">
                98.4%
              </span>
            </div>
            {isAutoTrailActive && (
              <>
                <div className="h-3 w-px bg-dark-border" />
                <div className="text-cyber-green font-bold animate-pulse flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-cyber-yellow" />
                  De-Anonymization Trail Active: PhantomSilk ↔ Marcus Webb
                </div>
              </>
            )}
          </div>

          {/* High-Tech Legend Overlay */}
          <div className="absolute bottom-4 left-4 bg-[#0a0f1d]/90 border border-dark-border rounded-lg p-3 backdrop-blur-md shadow-lg">
            <p className="text-[11px] text-cyber-green uppercase tracking-wider mb-2 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Node Color Legend
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 font-mono">
              {Object.entries(NODE_COLORS).slice(0, 6).map(([type, color]) => (
                <div key={type} className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.4)]"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-[11px] text-gray-300">{NODE_LABELS[type]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Node Detail Side Panel */}
        <AnimatePresence>
          {selectedNode && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="w-88 cyber-card p-5 overflow-y-auto flex-shrink-0 bg-[#0a0e19] border-cyber-green/40 shadow-[0_0_30px_rgba(0,255,65,0.1)] flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-dark-border mb-4">
                  <span className="text-xs font-bold text-cyber-green uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Target className="w-4 h-4" />
                    Entity Dossier Inspector
                  </span>
                  <button
                    onClick={clearSelection}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Node Main Title Card */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 bg-[#050811] p-3 rounded-lg border border-dark-border">
                    <div
                      className="w-11 h-11 rounded-lg flex items-center justify-center shadow-lg"
                      style={{
                        backgroundColor: NODE_COLORS[selectedNode.type] + '25',
                        border: `1px solid ${NODE_COLORS[selectedNode.type]}66`,
                      }}
                    >
                      {React.createElement(NODE_ICONS[selectedNode.type] || Info, {
                        className: 'w-6 h-6',
                        style: { color: NODE_COLORS[selectedNode.type] },
                      })}
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-white font-bold text-base truncate font-mono">
                        {selectedNode.label}
                      </p>
                      <p className="text-xs text-gray-400 font-mono">
                        {NODE_LABELS[selectedNode.type]}
                      </p>
                    </div>
                  </div>

                  {/* Risk Score Meter */}
                  {detail && (
                    <div className="bg-[#050811] p-3 rounded-lg border border-dark-border space-y-2">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-gray-400 uppercase tracking-wider">De-Anonymization Threat Level:</span>
                        <span
                          className={`font-bold ${
                            detail.riskLevel === 'Critical'
                              ? 'text-cyber-red'
                              : detail.riskLevel === 'High'
                              ? 'text-amber-400'
                              : detail.riskLevel === 'Person of Interest'
                              ? 'text-cyber-cyan'
                              : 'text-cyber-green'
                          }`}
                        >
                          {detail.riskLevel} ({detail.riskScore}%)
                        </span>
                      </div>
                      {/* Meter Bar */}
                      <div className="w-full h-2 bg-dark-bg rounded-full overflow-hidden border border-dark-border">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${detail.riskScore}%`,
                            backgroundColor:
                              detail.riskLevel === 'Critical'
                                ? '#ff0055'
                                : detail.riskLevel === 'High'
                                ? '#ffb700'
                                : detail.riskLevel === 'Person of Interest'
                                ? '#00d4ff'
                                : '#00ff41',
                            boxShadow: `0 0 10px ${
                              detail.riskLevel === 'Critical' ? '#ff0055' : '#00ff41'
                            }`,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {/* ID & Group Attributes */}
                  <div className="space-y-3 font-mono text-xs bg-[#050811] p-3 rounded-lg border border-dark-border">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 uppercase">Entity ID:</span>
                      <div className="flex items-center gap-1 text-cyber-cyan">
                        <span>{selectedNode.id}</span>
                        <button
                          onClick={() => handleCopyId(selectedNode.id)}
                          className="p-1 hover:text-white text-gray-400"
                          title="Copy ID"
                        >
                          {copiedId ? <Check className="w-3.5 h-3.5 text-cyber-green" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 uppercase">Classification Group:</span>
                      <span className="text-gray-200 capitalize">{selectedNode.group}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 uppercase">First Discovered Year:</span>
                      <span className="text-cyber-green font-bold">{selectedNode.year}</span>
                    </div>
                  </div>

                  {/* Intelligence Details */}
                  {detail && (
                    <div className="space-y-3 font-mono text-xs border-t border-dark-border pt-3">
                      <div>
                        <p className="text-gray-400 uppercase text-[10px] tracking-wider mb-1">
                          Overview
                        </p>
                        <p className="text-gray-300 leading-relaxed">{detail.description}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-[#050811] p-2 rounded border border-dark-border">
                          <p className="text-gray-500 text-[10px] uppercase">First Detected</p>
                          <p className="text-gray-300 font-bold">{detail.firstSeen}</p>
                        </div>
                        <div className="bg-[#050811] p-2 rounded border border-dark-border">
                          <p className="text-gray-500 text-[10px] uppercase">Last Activity</p>
                          <p className="text-gray-300 font-bold">{detail.lastSeen}</p>
                        </div>
                      </div>

                      {detail.aliases && detail.aliases.length > 0 && (
                        <div>
                          <p className="text-gray-400 uppercase text-[10px] tracking-wider mb-1">
                            Known Aliases
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {detail.aliases.map((alias) => (
                              <span
                                key={alias}
                                className="px-2 py-0.5 bg-[#050811] rounded text-[11px] text-cyber-cyan border border-cyber-cyan/30"
                              >
                                {alias}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div>
                        <p className="text-gray-400 uppercase text-[10px] tracking-wider mb-1">
                          Forensic Notes
                        </p>
                        <p className="text-gray-400 italic text-[11px] bg-[#050811] p-2.5 rounded border border-dark-border">
                          "{detail.notes}"
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Connected Network Links */}
                  <div className="border-t border-dark-border pt-3">
                    <p className="text-xs text-cyber-green uppercase tracking-wider mb-2 font-mono font-bold">
                      Direct Network Links ({
                        rawLinks.filter((l) => {
                          const s = typeof l.source === 'object' ? l.source.id : l.source
                          const t = typeof l.target === 'object' ? l.target.id : l.target
                          return s === selectedNode.id || t === selectedNode.id
                        }).length
                      })
                    </p>
                    <div className="space-y-1.5 max-h-36 overflow-y-auto">
                      {rawLinks
                        .filter((l) => {
                          const s = typeof l.source === 'object' ? l.source.id : l.source
                          const t = typeof l.target === 'object' ? l.target.id : l.target
                          return s === selectedNode.id || t === selectedNode.id
                        })
                        .map((link, idx) => {
                          const s = typeof link.source === 'object' ? link.source.id : link.source
                          const t = typeof link.target === 'object' ? link.target.id : link.target
                          const otherId = s === selectedNode.id ? t : s
                          const otherNode = rawNodes.find((n) => n.id === otherId)
                          const linkColor = getLinkColor(link)

                          return (
                            <div
                              key={idx}
                              className="flex items-center gap-2 p-2 bg-[#050811] rounded border border-dark-border hover:border-cyber-green/50 transition-colors cursor-pointer text-xs font-mono"
                              onClick={() => {
                                const node = graphData.nodes.find((n) => n.id === otherId)
                                if (node) handleNodeClick(node)
                              }}
                            >
                              <div
                                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                style={{ backgroundColor: NODE_COLORS[otherNode?.type] }}
                              />
                              <span className="text-gray-200 truncate flex-1 font-semibold">
                                {otherNode?.label}
                              </span>
                              <span
                                className="text-[10px] px-1.5 py-0.5 rounded border"
                                style={{
                                  color: linkColor,
                                  borderColor: linkColor + '44',
                                  backgroundColor: linkColor + '10',
                                }}
                              >
                                {link.label}
                              </span>
                            </div>
                          )
                        })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="pt-4 border-t border-dark-border space-y-2 font-mono">
                <button
                  onClick={() => handleSearch(selectedNode.id)}
                  className="w-full cyber-btn cyber-btn-cyan flex items-center justify-center gap-2 text-xs font-semibold"
                >
                  <Search className="w-3.5 h-3.5" />
                  Trace Multi-Hop Connections
                </button>
                <button
                  onClick={() => setShowBriefingModal(true)}
                  className="w-full cyber-btn cyber-btn-green flex items-center justify-center gap-2 text-xs font-semibold"
                >
                  <Shield className="w-3.5 h-3.5" />
                  Generate Dossier Briefing
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* NTRO Intelligence Briefing Modal */}
      <IntelligenceBriefingModal
        isOpen={showBriefingModal}
        onClose={() => setShowBriefingModal(false)}
        actorData={
          selectedNode
            ? {
                username: selectedNode.label,
                suspectedName: detail?.notes?.includes('Marcus Webb')
                  ? 'Marcus Webb'
                  : detail?.notes?.includes('Alex Kovalev')
                  ? 'Alex Kovalev'
                  : 'Marcus Webb',
                confidence: detail?.notes?.includes('94%')
                  ? 94.2
                  : detail?.notes?.includes('87%')
                  ? 87.4
                  : 94.2,
                threatLevel: detail?.riskLevel || 'Critical',
                wallets: [
                  {
                    address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
                    btc: '2.50 BTC',
                    exchange: 'Binance Hot Wallet (0x71C7...)',
                  },
                ],
              }
            : null
        }
      />
    </div>
  )
}
