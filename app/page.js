"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Box, Typography, Stack, Button, IconButton,
  Fab, Menu, MenuItem, ListItemIcon, ListItemText, Zoom,
} from "@mui/material";
import { QRCodeSVG } from "qrcode.react";
import SaveAltIcon       from "@mui/icons-material/SaveAlt";
import WhatsAppIcon      from "@mui/icons-material/WhatsApp";
import CallIcon          from "@mui/icons-material/Call";
import ContactPageIcon   from "@mui/icons-material/ContactPage";
import ContentCopyIcon   from "@mui/icons-material/ContentCopy";
import CheckIcon         from "@mui/icons-material/Check";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import { keyframes }     from "@emotion/react";

/* ─── animations ─────────────────────────────── */
const ticker  = keyframes`from{transform:translateX(0)}to{transform:translateX(-50%)}`;
const fadeUp  = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const shimmer = keyframes`
  0%  { background-position: -400px 0 }
  100%{ background-position:  400px 0 }
`;

/* ─── data ────────────────────────────────────── */
const B = {
  name:    "Vyapar Doot",
  sub:     "Spice Exim",
  tagline: "Only One. No Alternate.",
  est:     "Since 1993",
  city:    "Kota, Rajasthan",
  items:   ["Dhania","Methi","Jeera","Sounf","Kalonji","Ajwain","Mustard","Magaj","Haldi","All Kirana Items"],
  commodities: [
    { name:"Dhania",          hi:"धनिया"   },
    { name:"Methi",           hi:"मेथी"   },
    { name:"Jeera",           hi:"जीरा"   },
    { name:"Sounf",           hi:"सौंफ"   },
    { name:"Kalonji",         hi:"कलौंजी" },
    { name:"Ajwain",          hi:"अजवाइन" },
    { name:"Mustard",         hi:"सरसों"  },
    { name:"Magaj",           hi:"मगज"    },
    { name:"Haldi",           hi:"हल्दी"  },
    { name:"All Kirana Items",hi:"किराना" },
  ],
  contacts: [
    { name:"Mukesh Bhatia", wa:"919829038044", numbers:["+91 98290 38044","+91 94141 89044","+91 93142 41645"] },
    { name:"Mayur Bhatia",  wa:"919929688542", numbers:["+91 99296 88542","+91 97999 38044"] },
    { name:"Tushar Bhatia", wa:"919001686622", numbers:["+91 90016 86622","+91 98295 88044"] },
  ],
  email:   "vyapardootagri@gmail.com",
  address: "D-255, Seth Bhamashah Mandi, Anantpura, Kota 324005, Rajasthan",
  cardUrl: "https://drive.google.com/file/d/1SgTfU0FlXj02O8RRNAVKyraomih5CrIJ/view?usp=sharing",
};

/* ─── tokens ──────────────────────────────────── */
const DARK    = "#0e0b07";
const DARK2   = "#1a1208";
const CARD    = "#140f08";
const GOLD    = "#DAA520";
const GOLD2   = "#c9922a";
const GOLD_DIM= "rgba(218,165,32,0.18)";
const GOLD_BRD= "rgba(218,165,32,0.25)";
const TEXT    = "#f0e6cc";
const MUTED   = "rgba(240,230,204,0.45)";
const INTER   = "'Inter','Roboto','Arial',sans-serif";
const SERIF   = "'Playfair Display',Georgia,serif";

/* ─── reusable label ──────────────────────────── */
const Lbl = ({ children }) => (
  <Typography sx={{
    fontFamily: INTER, fontSize: "0.65rem", fontWeight: 700,
    letterSpacing: "4px", textTransform: "uppercase",
    color: GOLD2, mb: 1.4,
  }}>
    {children}
  </Typography>
);

/* ─── gold divider ────────────────────────────── */
const GoldLine = ({ sx = {} }) => (
  <Box sx={{
    height: "1px", width: "100%",
    background: `linear-gradient(90deg,transparent,${GOLD_BRD} 30%,${GOLD_BRD} 70%,transparent)`,
    ...sx,
  }} />
);

export default function DigitalCard() {
  const [anchor, setAnchor] = useState(null);
  const [copied, setCopied] = useState("");
  // Use a ref to track client mount — avoids calling setState inside an effect
  // which triggers cascading renders. The rootRef drives a CSS class toggle
  // that shows/hides client-only elements without any re-render.
  const rootRef = useRef(null);

  useEffect(() => {
    // Mark root element as hydrated — pure DOM mutation, no setState
    if (rootRef.current) {
      rootRef.current.setAttribute("data-hydrated", "true");
    }
    // Inject Google Fonts only once
    if (!document.querySelector('link[data-vd-fonts]')) {
      const l = document.createElement("link");
      l.rel  = "stylesheet";
      l.setAttribute("data-vd-fonts", "1");
      l.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;600&display=swap";
      document.head.appendChild(l);
    }
  }, []);

  const copy = (txt) => {
    navigator.clipboard?.writeText(txt);
    setCopied(txt);
    setTimeout(() => setCopied(""), 2000);
  };

  const downloadVCard = () => {
    const v = [
      "BEGIN:VCARD","VERSION:3.0",
      `ORG:${B.name} ${B.sub}`, `FN:${B.name}`,
      ...B.contacts.map(c => `TEL;TYPE=CELL:${c.numbers[0]}`),
      `EMAIL:${B.email}`,
      "ADR;TYPE=WORK:;;D-255 Seth Bhamashah Mandi;Kota;Rajasthan;324005;India",
      "END:VCARD",
    ].join("\n");
    const a = Object.assign(document.createElement("a"), {
      href: URL.createObjectURL(new Blob([v], { type:"text/vcard" })),
      download: "VyaparDoot.vcf",
    });
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setAnchor(null);
  };

  return (
    <Box ref={rootRef} id="contact-section" sx={{
      width: "100%", minHeight: "100vh",
      bgcolor: DARK,
      backgroundImage: `
        linear-gradient(rgba(218,165,32,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(218,165,32,0.03) 1px, transparent 1px)
      `,
      backgroundSize: "40px 40px",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      px: { xs: 2, sm: 3, md: 4 },
      py: { xs: 6, md: 8 },
      overflowX: "hidden",
      position: "relative",
    }}>

      {/* Ambient gold glow */}
      <Box sx={{
        position: "absolute", top: 0, left: "50%",
        transform: "translateX(-50%)",
        width: "60%", height: 300,
        background: "radial-gradient(ellipse at top, rgba(218,165,32,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* ── Section header ── */}
      <Box sx={{ textAlign:"center", mb:{ xs:5, md:6 }, animation:`${fadeUp} 0.6s ease both`, position:"relative" }}>
        <Typography sx={{
          fontFamily: INTER, fontSize:"0.68rem", fontWeight:700,
          letterSpacing:"6px", textTransform:"uppercase",
          color: GOLD2, mb:1.5,
        }}>
          Get In Touch
        </Typography>

        <Typography sx={{
          fontFamily: SERIF, fontWeight:900,
          fontSize:{ xs:"2rem", md:"3rem" },
          color: "#fff", lineHeight:1.05, mb:1,
          textShadow: "0 2px 30px rgba(218,165,32,0.15)",
        }}>
          Trade With{" "}
          <Box component="span" sx={{
            background: `linear-gradient(135deg, #DAA520 0%, #f5d78e 50%, #DAA520 100%)`,
            backgroundClip: "text", WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            Confidence
          </Box>
        </Typography>

        <Typography sx={{
          fontFamily: INTER, fontSize:"0.95rem",
          color: MUTED, fontStyle:"italic",
        }}>
          {B.tagline}
        </Typography>
      </Box>

      {/* ── Main card ── */}
      <Box sx={{
        width:"100%", maxWidth:900,
        bgcolor: CARD,
        border:`1px solid ${GOLD_BRD}`,
        borderRadius:"6px",
        overflow:"hidden",
        boxShadow:`0 0 0 1px rgba(218,165,32,0.08), 0 24px 80px rgba(0,0,0,0.6)`,
        animation:`${fadeUp} 0.7s 0.1s ease both`,
        position:"relative",
      }}>

        {/* Corner ornaments */}
        {[
          { top:0,    left:0,    borderTop:`2px solid ${GOLD}`,  borderLeft:`2px solid ${GOLD}`,  borderRadius:"6px 0 0 0" },
          { top:0,    right:0,   borderTop:`2px solid ${GOLD}`,  borderRight:`2px solid ${GOLD}`, borderRadius:"0 6px 0 0" },
          { bottom:0, left:0,    borderBottom:`2px solid ${GOLD}`,borderLeft:`2px solid ${GOLD}`, borderRadius:"0 0 0 6px" },
          { bottom:0, right:0,   borderBottom:`2px solid ${GOLD}`,borderRight:`2px solid ${GOLD}`,borderRadius:"0 0 6px 0" },
        ].map((s, i) => (
          <Box key={i} sx={{ position:"absolute", width:28, height:28, ...s, zIndex:2, pointerEvents:"none" }} />
        ))}

        {/* ── Brand strip ── */}
        <Box sx={{
          background:`linear-gradient(135deg, #1e1408 0%, #120d05 60%, #1a1208 100%)`,
          borderBottom:`1px solid ${GOLD_BRD}`,
          px:{ xs:3, md:5 }, py:{ xs:3, md:3.5 },
          display:"flex", alignItems:"center",
          justifyContent:"space-between", gap:2,
          position:"relative", overflow:"hidden",
        }}>
          {/* shimmer stripe */}
          <Box sx={{
            position:"absolute", inset:0, pointerEvents:"none",
            background:"linear-gradient(105deg,transparent 40%,rgba(218,165,32,0.04) 50%,transparent 60%)",
            backgroundSize:"400px 100%",
            animation:`${shimmer} 4s linear infinite`,
          }} />

          <Box sx={{ position:"relative" }}>
            {/*
              FIX (Error 2 — Hydration mismatch):
              Replace `&nbsp;·&nbsp;` HTML entities with a plain JS string using
              a Unicode middle dot and regular spaces. HTML entities are
              parsed differently by the SSR HTML parser vs the React hydration
              pass, producing a whitespace character-count mismatch.
            */}
            <Typography sx={{
              fontFamily:INTER, fontSize:"0.65rem", fontWeight:600,
              letterSpacing:"4px", textTransform:"uppercase",
              color: MUTED, mb:0.4,
            }}>
              {`${B.est} \u00B7 ${B.city}`}
            </Typography>

            <Typography sx={{
              fontFamily:SERIF, fontWeight:900,
              fontSize:{ xs:"1.8rem", md:"2.3rem" },
              color:"#fff", lineHeight:1,
              textShadow:"0 2px 20px rgba(218,165,32,0.2)",
            }}>
              {B.name}
            </Typography>
            <Typography sx={{
              fontFamily:SERIF, fontStyle:"italic",
              fontSize:"1rem",
              background:`linear-gradient(90deg,${GOLD},#f0c040)`,
              backgroundClip:"text", WebkitBackgroundClip:"text",
              WebkitTextFillColor:"transparent",
            }}>
              {B.sub}
            </Typography>
          </Box>

          <IconButton onClick={downloadVCard} title="Save to Contacts" sx={{
            bgcolor:"rgba(218,165,32,0.1)",
            border:`1px solid ${GOLD_BRD}`,
            borderRadius:"6px", color:GOLD, flexShrink:0,
            "&:hover":{ bgcolor:"rgba(218,165,32,0.2)" },
          }}>
            <SaveAltIcon />
          </IconButton>
        </Box>

        {/* ── Body ── */}
        <Box sx={{ p:{ xs:3, sm:4, md:5 } }}>
          <Box sx={{ display:"flex", flexDirection:{ xs:"column", md:"row" }, gap:{ xs:4, md:5 } }}>

            {/* Contacts */}
            <Box sx={{ flex:1 }}>
              <Lbl>Contact Persons</Lbl>

              <Stack spacing={2}>
                {B.contacts.map((c) => (
                  <Box key={c.name} sx={{
                    border:`1px solid ${GOLD_BRD}`,
                    borderRadius:"6px",
                    bgcolor: DARK2,
                    overflow:"hidden",
                  }}>
                    {/* Person name bar */}
                    <Box sx={{
                      px:2, py:1.2,
                      borderBottom:`1px solid ${GOLD_DIM}`,
                      background:"linear-gradient(90deg,rgba(218,165,32,0.06),transparent)",
                    }}>
                      <Typography sx={{
                        fontFamily:INTER, fontWeight:700,
                        fontSize:"1rem", color:TEXT,
                      }}>
                        {c.name}
                      </Typography>
                    </Box>

                    {/* Numbers */}
                    <Box sx={{ p:{ xs:1.5, sm:2 } }}>
                      <Stack spacing={0.8}>
                        {c.numbers.map((n, i) => (
                          /*
                            FIX (Error 1 — alignItems on DOM element):
                            MUI Stack's `alignItems` prop is valid JSX but
                            it previously appeared as a raw prop on a nested
                            plain <div> somewhere in the mapped output.
                            Use the sx prop consistently on Stack to be safe,
                            and ensure no MUI layout props are spread onto
                            native DOM elements inside this loop.
                          */
                          <Stack
                            key={n}
                            direction="row"
                            spacing={1}
                            sx={{ alignItems: "center" }}
                          >
                            {/* Tap-to-call */}
                            <Button
                              component="a"
                              href={`tel:${n.replace(/\s/g,"")}`}
                              startIcon={<CallIcon sx={{ fontSize:"0.95rem !important", color: i===0 ? GOLD : MUTED }} />}
                              sx={{
                                flex:1,
                                fontFamily:INTER, fontWeight:600,
                                fontSize:{ xs:"0.92rem", sm:"0.97rem" },
                                color: i===0 ? "#fff" : "rgba(240,230,204,0.65)",
                                bgcolor: i===0 ? "rgba(218,165,32,0.1)" : "rgba(255,255,255,0.03)",
                                border: i===0 ? `1px solid rgba(218,165,32,0.3)` : "1px solid rgba(255,255,255,0.07)",
                                borderRadius:"5px",
                                py:0.9, px:1.5,
                                justifyContent:"flex-start",
                                textTransform:"none",
                                letterSpacing:"0.4px",
                                "&:hover":{ bgcolor: i===0 ? "rgba(218,165,32,0.18)" : "rgba(255,255,255,0.06)" },
                                transition:"all 0.15s",
                              }}
                            >
                              {n}
                            </Button>

                            {/* WhatsApp – primary number only */}
                            {i === 0 && (
                              <IconButton
                                component="a"
                                href={`https://wa.me/${c.wa}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`WhatsApp ${c.name}`}
                                sx={{
                                  bgcolor:"#25D366", color:"#fff",
                                  borderRadius:"5px", width:40, height:40, flexShrink:0,
                                  "&:hover":{ bgcolor:"#1db954" },
                                }}
                              >
                                <WhatsAppIcon sx={{ fontSize:19 }} />
                              </IconButton>
                            )}

                            {/* Copy — rendered in SSR but hidden until hydration via CSS attribute selector.
                                No setState in effect means no cascading render. */}
                              <IconButton onClick={() => copy(n)} sx={{
                                width:34, height:34, flexShrink:0,
                                color: copied===n ? GOLD : "rgba(255,255,255,0.15)",
                                "&:hover":{ color:GOLD },
                                // Hidden on server; shown once root gets data-hydrated="true"
                                display: "none",
                                "[data-hydrated='true'] &": { display: "inline-flex" },
                              }}>
                                {copied===n
                                  ? <CheckIcon sx={{ fontSize:15 }} />
                                  : <ContentCopyIcon sx={{ fontSize:13 }} />}
                              </IconButton>
                          </Stack>
                        ))}
                      </Stack>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Box>

            {/* Right column */}
            <Box sx={{ width:{ xs:"100%", md:220 }, flexShrink:0 }}>

              {/* Email */}
              <Box sx={{ mb:3 }}>
                <Lbl>Email</Lbl>
                <Button
                  component="a" href={`mailto:${B.email}`} fullWidth
                  startIcon={<EmailOutlinedIcon sx={{ fontSize:"0.95rem !important", flexShrink:0, color:GOLD }} />}
                  sx={{
                    fontFamily:INTER, fontSize:"0.8rem", fontWeight:500,
                    color:TEXT, bgcolor:"rgba(218,165,32,0.06)",
                    border:`1px solid ${GOLD_BRD}`, borderRadius:"5px",
                    py:1.2, px:1,
                    justifyContent:"flex-start", textTransform:"none",
                    wordBreak:"break-all", textAlign:"left", lineHeight:1.4,
                    "&:hover":{ bgcolor:"rgba(218,165,32,0.12)" },
                  }}
                >
                  {B.email}
                </Button>
              </Box>

              {/* Address */}
              <Box sx={{ mb:3 }}>
                <Lbl>Office</Lbl>
                <Box sx={{
                  border:`1px solid ${GOLD_BRD}`, borderRadius:"5px",
                  p:1.5, bgcolor:"rgba(218,165,32,0.04)",
                  display:"flex", gap:1, alignItems:"flex-start",
                }}>
                  <PlaceOutlinedIcon sx={{ fontSize:17, color:GOLD, mt:"2px", flexShrink:0 }} />
                  <Typography sx={{
                    fontFamily:INTER, fontSize:"0.84rem",
                    fontWeight:400, color:TEXT, lineHeight:1.7,
                  }}>
                    {B.address}
                  </Typography>
                </Box>
              </Box>

              <GoldLine sx={{ mb:3 }} />

              {/* QR */}
              <Box sx={{ textAlign:"center" }}>
                <Lbl>Scan to Save</Lbl>
                <Box sx={{
                  display:"inline-flex", p:"10px",
                  bgcolor:"#fff",
                  border:`2px solid ${GOLD_BRD}`,
                  borderRadius:"6px",
                  boxShadow:`0 0 24px rgba(218,165,32,0.15)`,
                  mb:1.2,
                }}>
                  <QRCodeSVG value={B.cardUrl} size={128} fgColor="#0e0b07" bgColor="#fff" level="M" />
                </Box>
                <Typography sx={{ fontFamily:INTER, fontSize:"0.72rem", color:MUTED }}>
                  Scan for digital card
                </Typography>
              </Box>

            </Box>
          </Box>

          {/* ── Commodities ── */}
          <GoldLine sx={{ mt:4, mb:3 }} />

          <Box>
            <Lbl>Canvassing — What We Trade</Lbl>
            <Box sx={{
              display:"grid",
              gridTemplateColumns:{ xs:"repeat(2,1fr)", sm:"repeat(3,1fr)", md:"repeat(5,1fr)" },
              gap:1,
            }}>
              {B.commodities.map((c) => (
                <Box key={c.name} sx={{
                  border:`1px solid ${GOLD_BRD}`,
                  borderRadius:"6px",
                  bgcolor: DARK2,
                  px:1.5, py:1.2,
                  display:"flex", flexDirection:"column",
                  alignItems:"center", gap:0.4,
                  background:"linear-gradient(135deg,rgba(218,165,32,0.05),transparent)",
                  "&:hover":{ borderColor: GOLD, background:"linear-gradient(135deg,rgba(218,165,32,0.1),transparent)" },
                  transition:"all 0.2s",
                }}>
                  <Typography sx={{
                    fontFamily:INTER, fontWeight:700, fontSize:"0.78rem",
                    color:TEXT, textAlign:"center", lineHeight:1.2,
                  }}>
                    <Box component="span" sx={{ color:GOLD, mr:0.6, fontSize:"0.6rem" }}>◆</Box>
                    {c.name}
                  </Typography>
                  <Typography sx={{
                    fontFamily:"'Noto Sans Devanagari',sans-serif",
                    fontSize:"0.68rem", color: MUTED, textAlign:"center",
                  }}>
                    {c.hi}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* ── CTA buttons ── */}
          <GoldLine sx={{ mt:4, mb:3 }} />

          <Stack direction={{ xs:"column", sm:"row" }} spacing={2}>
            <Button
              fullWidth component="a"
              href="https://wa.me/919829038044" target="_blank"
              rel="noopener noreferrer"
              startIcon={<WhatsAppIcon sx={{ fontSize:"1.2rem !important" }} />}
              sx={{
                fontFamily:INTER, fontWeight:700, fontSize:"0.95rem",
                textTransform:"none", py:1.7, borderRadius:"5px",
                bgcolor:"#25D366", color:"#fff",
                boxShadow:"0 4px 20px rgba(37,211,102,0.25)",
                "&:hover":{ bgcolor:"#1db954", boxShadow:"0 4px 24px rgba(37,211,102,0.4)" },
                transition:"all 0.2s",
              }}
            >
              WhatsApp — Mukesh Bhatia
            </Button>

            <Button
              fullWidth component="a"
              href={B.cardUrl} target="_blank"
              rel="noopener noreferrer"
              startIcon={<ContactPageIcon sx={{ fontSize:"1.2rem !important" }} />}
              sx={{
                fontFamily:INTER, fontWeight:700, fontSize:"0.95rem",
                textTransform:"none", py:1.7, borderRadius:"5px",
                background:`linear-gradient(135deg,#b8860b,#DAA520,#c9a227)`,
                color:"#0e0b07",
                boxShadow:"0 4px 20px rgba(218,165,32,0.2)",
                "&:hover":{ boxShadow:"0 4px 28px rgba(218,165,32,0.4)", filter:"brightness(1.08)" },
                transition:"all 0.2s",
              }}
            >
              View Digital Card
            </Button>
          </Stack>

        </Box>
      </Box>

      {/* ── Ticker ── */}
      <Box sx={{ width:"100%", maxWidth:900, mt:4, overflow:"hidden" }}>
        <GoldLine sx={{ mb:2 }} />
        <Box sx={{ display:"flex", whiteSpace:"nowrap", animation:`${ticker} 30s linear infinite` }}>
          {[...B.items, ...B.items].map((item, i) => (
            <Typography key={i} sx={{
              px:3, fontFamily:INTER, fontWeight:600,
              fontSize:"0.65rem", letterSpacing:"4px",
              textTransform:"uppercase", color: GOLD2,
            }}>
              {item}{"\u00A0"}&nbsp;◆
            </Typography>
          ))}
        </Box>
      </Box>

      {/* ── Footer ── */}
      <Box sx={{
        width:"100%", maxWidth:900, mt:5,
        borderTop:`1px solid ${GOLD_BRD}`,
        pt:3, pb:1,
        textAlign:"center",
      }}>
        {/* Brand name */}
        <Typography sx={{
          fontFamily:SERIF, fontWeight:700,
          fontSize:"1.1rem", color:GOLD,
          letterSpacing:"2px", mb:0.6,
        }}>
          Vyapar Doot Spice Exim
        </Typography>

        {/* Divider dots */}
        <Box sx={{ display:"flex", alignItems:"center", justifyContent:"center", gap:1, mb:1.5 }}>
          <Box sx={{ width:40, height:"1px", background:`linear-gradient(90deg,transparent,${GOLD_BRD})` }} />
          <Typography sx={{ color:GOLD, fontSize:"0.5rem" }}>◆</Typography>
          <Box sx={{ width:40, height:"1px", background:`linear-gradient(90deg,${GOLD_BRD},transparent)` }} />
        </Box>

        {/* Copyright */}
        <Typography sx={{
          fontFamily:INTER, fontSize:"0.78rem", fontWeight:400,
          color:TEXT, mb:0.5,
        }}>
          {`© ${new Date().getFullYear()} All rights reserved.`}
        </Typography>

        {/* Developer credit */}
        <Typography sx={{
          fontFamily:INTER, fontSize:"0.72rem", fontWeight:400,
          color:MUTED, mt:0.5,
        }}>
          Designed &amp; Developed by{" "}
          <Box component="span" sx={{
            color:GOLD, fontWeight:700,
            borderBottom:`1px solid ${GOLD_BRD}`,
            pb:"1px",
          }}>
            Mayur Bhatia
          </Box>
        </Typography>
      </Box>

      {/* ── FAB ── Hidden via CSS until data-hydrated is set; no setState needed */}
      <Zoom in style={{ transitionDelay:"300ms" }}>
        <Fab onClick={(e) => setAnchor(e.currentTarget)} sx={{
          position:"fixed", bottom:24, right:24, zIndex:1000,
          bgcolor:"#25D366", color:"#fff",
          boxShadow:"0 6px 20px rgba(37,211,102,0.4)",
          "&:hover":{ bgcolor:"#1db954" },
          display: "none",
          "[data-hydrated='true'] &": { display: "inline-flex" },
        }}>
          <WhatsAppIcon />
        </Fab>
      </Zoom>

      <Menu
        anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}
        transformOrigin={{ horizontal:"right", vertical:"bottom" }}
        anchorOrigin={{ horizontal:"right", vertical:"top" }}
        slotProps={{ paper: { sx:{
          bgcolor:"#1a1208", borderRadius:"8px", minWidth:230,
          border:`1px solid ${GOLD_BRD}`,
          boxShadow:"0 16px 48px rgba(0,0,0,0.5)", overflow:"hidden",
        }}}}
      >
        {[
          { label:"Call Mukesh Bhatia",  icon:<CallIcon sx={{ color:GOLD }} />,           action:()=>{ window.open("tel:+919829038044"); setAnchor(null); } },
          { label:"Call Mayur Bhatia",   icon:<CallIcon sx={{ color:GOLD }} />,           action:()=>{ window.open("tel:+919929688542"); setAnchor(null); } },
          { label:"Call Tushar Bhatia",  icon:<CallIcon sx={{ color:GOLD }} />,           action:()=>{ window.open("tel:+919001686622"); setAnchor(null); } },
          { label:"WhatsApp Mayur",      icon:<WhatsAppIcon sx={{ color:"#25D366" }} />,  action:()=>{ window.open("https://wa.me/919929688542"); setAnchor(null); } },
          { label:"Save All Contacts",   icon:<ContactPageIcon sx={{ color:GOLD }} />,    action:downloadVCard },
        ].map((item) => (
          <MenuItem key={item.label} onClick={item.action} sx={{
            py:1.4, px:2.5,
            "&:hover":{ bgcolor:"rgba(218,165,32,0.08)" },
          }}>
            <ListItemIcon sx={{ minWidth:36 }}>{item.icon}</ListItemIcon>
            <ListItemText
              primary={item.label}
              slotProps={{
                primary: { fontFamily:INTER, fontSize:"0.9rem", fontWeight:600, color:TEXT, component:"span" },
              }}
            />
          </MenuItem>
        ))}
      </Menu>

    </Box>
  );
}