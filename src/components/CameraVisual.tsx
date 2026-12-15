import { useState } from 'react';
import type { Brand, CameraModel, SvgVariantId } from '../data/cameras';

function BespokeCameraIllustration({
  variant,
  brand,
  lensLabel,
  bodyColor,
}: {
  variant: SvgVariantId;
  brand: Brand;
  lensLabel: string;
  bodyColor: string;
}) {
  const shortLens = lensLabel.length > 19 ? `${lensLabel.slice(0, 18)}…` : lensLabel;
  const brandUpper = brand.toUpperCase();

  switch (variant) {
    case 'slim-metal':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="208" rx="110" ry="11" fill="#245BA8" opacity="0.11" />
          <rect x="68" y="84" width="224" height="114" rx="7" fill={bodyColor} stroke="#0F2D5C" strokeWidth="1.5" />
          <rect x="72" y="88" width="216" height="106" rx="5" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.65" />
          <line x1="68" y1="103" x2="292" y2="103" stroke="#64748B" strokeWidth="0.9" opacity="0.5" />
          <rect x="96" y="77" width="28" height="7" rx="1.5" fill="#E2E8F0" stroke="#0F2D5C" strokeWidth="1.2" />
          <rect x="86" y="90" width="32" height="10" rx="1.5" fill="#FFFFFF" stroke="#4A6B8A" strokeWidth="1" />
          <rect x="128" y="90" width="14" height="10" rx="1" fill="#1E293B" />
          <circle cx="212" cy="144" r="39" fill="#F8FAFC" stroke="#0F2D5C" strokeWidth="1.5" />
          <circle cx="212" cy="144" r="30" fill="#1E293B" stroke="#7F9DB9" strokeWidth="1.2" />
          <circle cx="212" cy="144" r="19" fill="#0F172A" stroke="#5A9AE6" strokeWidth="1.2" />
          <circle cx="212" cy="144" r="10" fill="#245BA8" />
          <circle cx="208" cy="140" r="3.5" fill="#CFE8FF" opacity="0.8" />
          <text x="86" y="162" fontSize="9" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C" letterSpacing="1.2">
            {brandUpper}
          </text>
          <text x="86" y="176" fontSize="7.5" fontFamily="monospace" fill="#475569">
            {shortLens}
          </text>
        </svg>
      );

    case 'slider-cover':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="212" rx="108" ry="11" fill="#245BA8" opacity="0.12" />
          <rect x="74" y="78" width="212" height="122" rx="8" fill={bodyColor} stroke="#0F2D5C" strokeWidth="1.5" />
          <rect x="74" y="96" width="212" height="104" rx="6" fill="#FFFFFF" opacity="0.22" stroke="#4A6B8A" strokeWidth="1.2" />
          <line x1="74" y1="96" x2="286" y2="96" stroke="#0F2D5C" strokeWidth="1.2" />
          <rect x="92" y="106" width="44" height="44" rx="6" fill="#F8FAFC" stroke="#0F2D5C" strokeWidth="1.4" />
          <circle cx="114" cy="128" r="16" fill="#1E293B" stroke="#7F9DB9" strokeWidth="1.2" />
          <circle cx="114" cy="128" r="9" fill="#245BA8" />
          <circle cx="111" cy="125" r="3" fill="#CFE8FF" opacity="0.85" />
          <rect x="150" y="108" width="38" height="13" rx="2" fill="#FFFFFF" stroke="#4A6B8A" strokeWidth="1.1" />
          <rect x="200" y="109" width="12" height="11" rx="2" fill="#1E293B" />
          <rect x="242" y="72" width="24" height="6" rx="1.5" fill="#CBD5E1" stroke="#0F2D5C" strokeWidth="1.1" />
          <text x="150" y="168" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C" letterSpacing="1.2">
            {brandUpper}
          </text>
          <text x="150" y="181" fontSize="7.5" fontFamily="monospace" fill="#334155">
            {shortLens}
          </text>
        </svg>
      );

    case 'prosumer-grip':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="214" rx="116" ry="12" fill="#245BA8" opacity="0.14" />
          <rect x="100" y="64" width="28" height="9" rx="1" fill="#475569" stroke="#0F172A" strokeWidth="1.2" />
          <rect x="164" y="62" width="36" height="11" rx="1.5" fill="#64748B" stroke="#0F172A" strokeWidth="1.2" />
          <rect x="228" y="65" width="26" height="8" rx="1.5" fill="#334155" stroke="#0F172A" strokeWidth="1.2" />
          <rect x="64" y="73" width="232" height="132" rx="9" fill={bodyColor} stroke="#0F172A" strokeWidth="1.6" />
          <rect x="70" y="82" width="42" height="114" rx="6" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <rect x="122" y="84" width="34" height="15" rx="2" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1" />
          <circle cx="204" cy="142" r="52" fill="#475569" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="204" cy="142" r="43" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="204" cy="142" r="30" fill="#0F172A" stroke="#64748B" strokeWidth="1" />
          <circle cx="204" cy="142" r="18" fill="#245BA8" />
          <circle cx="197" cy="135" r="5.5" fill="#CFE8FF" opacity="0.72" />
          <text x="120" y="182" fontSize="8.5" fontFamily="monospace" fontWeight="bold" fill="#E2E8F0" letterSpacing="1">
            {brandUpper}
          </text>
          <text x="120" y="194" fontSize="7" fontFamily="monospace" fill="#CBD5E1">
            {shortLens}
          </text>
        </svg>
      );

    case 'aa-entry':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="213" rx="112" ry="12" fill="#245BA8" opacity="0.12" />
          <rect x="68" y="75" width="224" height="128" rx="18" fill={bodyColor} stroke="#0F2D5C" strokeWidth="1.5" />
          <rect x="74" y="88" width="32" height="102" rx="10" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.2" />
          <rect x="114" y="67" width="28" height="8" rx="2" fill="#CBD5E1" stroke="#0F2D5C" strokeWidth="1.2" />
          <rect x="162" y="87" width="38" height="16" rx="2" fill="#FFFFFF" stroke="#4A6B8A" strokeWidth="1.2" />
          <rect x="242" y="87" width="24" height="18" rx="2" fill="#1E293B" stroke="#0F2D5C" strokeWidth="1.2" />
          <rect x="248" y="91" width="12" height="10" rx="1" fill="#5A9AE6" />
          <circle cx="204" cy="145" r="45" fill="#F2F7FC" stroke="#0F2D5C" strokeWidth="1.5" />
          <circle cx="204" cy="145" r="35" fill="#1E293B" stroke="#4A6B8A" strokeWidth="1.5" />
          <circle cx="204" cy="145" r="22" fill="#0F172A" />
          <circle cx="204" cy="145" r="12" fill="#245BA8" />
          <circle cx="199" cy="140" r="4" fill="#CFE8FF" opacity="0.75" />
          <text x="114" y="138" fontSize="9" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C">
            {brandUpper}
          </text>
          <text x="114" y="151" fontSize="7" fontFamily="monospace" fill="#475569">
            {shortLens}
          </text>
        </svg>
      );

    case 'swivel-body':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="212" rx="112" ry="12" fill="#245BA8" opacity="0.12" />
          <rect x="74" y="78" width="96" height="122" rx="10" fill="#CBD5E1" stroke="#0F2D5C" strokeWidth="1.5" />
          <circle cx="122" cy="142" r="36" fill="#F8FAFC" stroke="#0F2D5C" strokeWidth="1.5" />
          <circle cx="122" cy="142" r="25" fill="#1E293B" stroke="#64748B" strokeWidth="1.2" />
          <circle cx="122" cy="142" r="12" fill="#245BA8" />
          <circle cx="118" cy="138" r="3.5" fill="#CFE8FF" opacity="0.8" />
          <rect x="98" y="88" width="46" height="12" rx="2" fill="#FFFFFF" stroke="#4A6B8A" strokeWidth="1" />
          <rect x="168" y="82" width="8" height="114" fill="#64748B" stroke="#0F2D5C" strokeWidth="1" />
          <rect x="176" y="78" width="110" height="122" rx="10" fill={bodyColor} stroke="#0F2D5C" strokeWidth="1.5" />
          <rect x="232" y="70" width="24" height="8" rx="2" fill="#E2E8F0" stroke="#0F2D5C" strokeWidth="1.2" />
          <text x="190" y="132" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C">
            {brandUpper}
          </text>
          <text x="190" y="146" fontSize="7.5" fontFamily="monospace" fill="#475569">
            SWIVEL LENS
          </text>
          <text x="190" y="160" fontSize="7" fontFamily="monospace" fill="#475569">
            {shortLens}
          </text>
        </svg>
      );

    case 'dual-lens':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="210" rx="112" ry="12" fill="#245BA8" opacity="0.12" />
          <rect x="70" y="80" width="220" height="120" rx="8" fill={bodyColor} stroke="#0F2D5C" strokeWidth="1.5" />
          <rect x="236" y="72" width="26" height="8" rx="1.5" fill="#E2E8F0" stroke="#0F2D5C" strokeWidth="1.2" />
          <rect x="184" y="94" width="44" height="14" rx="2" fill="#FFFFFF" stroke="#4A6B8A" strokeWidth="1.2" />
          <circle cx="122" cy="116" r="24" fill="#F8FAFC" stroke="#0F2D5C" strokeWidth="1.5" />
          <circle cx="122" cy="116" r="16" fill="#1E293B" />
          <circle cx="122" cy="116" r="8" fill="#245BA8" />
          <circle cx="119" cy="113" r="2.8" fill="#CFE8FF" opacity="0.8" />
          <circle cx="122" cy="166" r="24" fill="#F8FAFC" stroke="#0F2D5C" strokeWidth="1.5" />
          <circle cx="122" cy="166" r="16" fill="#1E293B" />
          <circle cx="122" cy="166" r="8" fill="#2D68A8" />
          <circle cx="119" cy="163" r="2.8" fill="#CFE8FF" opacity="0.8" />
          <text x="172" y="148" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#93C5FD">
            {brandUpper} DUAL
          </text>
          <text x="172" y="162" fontSize="7.5" fontFamily="monospace" fill="#E2E8F0">
            {shortLens}
          </text>
        </svg>
      );

    case 'wedge-mju':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="208" rx="108" ry="11" fill="#245BA8" opacity="0.12" />
          <path
            d="M84 86 L266 78 C278 78 288 88 288 100 L288 178 C288 190 278 198 266 198 L84 192 C74 192 68 184 68 174 L68 102 C68 92 74 86 84 86 Z"
            fill={bodyColor}
            stroke="#0F2D5C"
            strokeWidth="1.5"
          />
          <rect x="226" y="94" width="38" height="14" rx="2" fill="#FFFFFF" stroke="#0F2D5C" strokeWidth="1" />
          <circle cx="186" cy="142" r="42" fill="#F8FAFC" stroke="#0F2D5C" strokeWidth="1.5" />
          <circle cx="186" cy="142" r="31" fill="#1E293B" stroke="#7F9DB9" strokeWidth="1.2" />
          <circle cx="186" cy="142" r="18" fill="#0F172A" />
          <circle cx="186" cy="142" r="10" fill="#245BA8" />
          <circle cx="182" cy="138" r="3.5" fill="#CFE8FF" opacity="0.8" />
          <text x="84" y="116" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C">
            {brandUpper}
          </text>
          <text x="84" y="176" fontSize="7.5" fontFamily="monospace" fill="#1E293B">
            {shortLens}
          </text>
        </svg>
      );

    case 'rugged-tough':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="210" rx="112" ry="12" fill="#245BA8" opacity="0.13" />
          <rect x="68" y="80" width="224" height="120" rx="10" fill={bodyColor} stroke="#0F2D5C" strokeWidth="1.8" />
          <rect x="74" y="86" width="212" height="108" rx="6" fill="none" stroke="#334155" strokeWidth="1.4" strokeDasharray="6 3" />
          <circle cx="80" cy="92" r="3" fill="#475569" />
          <circle cx="280" cy="92" r="3" fill="#475569" />
          <circle cx="80" cy="188" r="3" fill="#475569" />
          <circle cx="280" cy="188" r="3" fill="#475569" />
          <rect x="218" y="96" width="52" height="52" rx="8" fill="#1E293B" stroke="#0F2D5C" strokeWidth="1.4" />
          <circle cx="244" cy="122" r="18" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="244" cy="122" r="10" fill="#245BA8" />
          <circle cx="241" cy="119" r="3" fill="#CFE8FF" opacity="0.8" />
          <rect x="164" y="102" width="42" height="14" rx="2" fill="#FFFFFF" stroke="#0F2D5C" strokeWidth="1.1" />
          <text x="92" y="128" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C">
            {brandUpper} TOUGH
          </text>
          <text x="92" y="172" fontSize="7.5" fontFamily="monospace" fill="#1E293B">
            {shortLens}
          </text>
        </svg>
      );

    case 'travel-zoom':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="212" rx="116" ry="12" fill="#245BA8" opacity="0.13" />
          <rect x="66" y="76" width="228" height="128" rx="10" fill={bodyColor} stroke="#0F2D5C" strokeWidth="1.6" />
          <rect x="72" y="84" width="38" height="112" rx="7" fill="#334155" stroke="#0F172A" strokeWidth="1.1" />
          <rect x="114" y="68" width="32" height="8" rx="1.5" fill="#94A3B8" stroke="#0F2D5C" strokeWidth="1.2" />
          <rect x="236" y="90" width="38" height="15" rx="2" fill="#FFFFFF" stroke="#4A6B8A" strokeWidth="1.2" />
          <circle cx="200" cy="144" r="49" fill="#E2E8F0" stroke="#0F2D5C" strokeWidth="1.6" />
          <circle cx="200" cy="144" r="39" fill="#1E293B" stroke="#7F9DB9" strokeWidth="1.5" />
          <circle cx="200" cy="144" r="25" fill="#0F172A" />
          <circle cx="200" cy="144" r="14" fill="#245BA8" />
          <circle cx="195" cy="139" r="4.5" fill="#CFE8FF" opacity="0.75" />
          <text x="118" y="188" fontSize="8" fontFamily="monospace" fontWeight="bold" fill="#475569">
            {brandUpper} · {shortLens}
          </text>
        </svg>
      );

    case 'pistol-xacti':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="222" rx="85" ry="10" fill="#245BA8" opacity="0.13" />
          {/* Vertical pistol grip body */}
          <path
            d="M150 62 L236 62 C246 62 252 70 252 80 L252 128 C252 138 242 146 232 148 L218 210 C216 218 208 222 198 222 L170 222 C160 222 154 214 156 204 L166 144 L144 136 C136 132 132 122 132 112 L132 80 C132 70 140 62 150 62 Z"
            fill={bodyColor}
            stroke="#0F2D5C"
            strokeWidth="1.6"
          />
          {/* Flip-out swivel LCD arm on left */}
          <rect x="86" y="72" width="44" height="68" rx="4" fill="#1E293B" stroke="#0F2D5C" strokeWidth="1.4" />
          <rect x="91" y="78" width="34" height="54" rx="2" fill="#93C5FD" opacity="0.45" />
          <line x1="130" y1="98" x2="140" y2="98" stroke="#475569" strokeWidth="4" />
          {/* Front lens barrel */}
          <circle cx="206" cy="100" r="31" fill="#F8FAFC" stroke="#0F2D5C" strokeWidth="1.5" />
          <circle cx="206" cy="100" r="22" fill="#1E293B" stroke="#64748B" strokeWidth="1.2" />
          <circle cx="206" cy="100" r="11" fill="#245BA8" />
          <circle cx="202" cy="96" r="3.5" fill="#CFE8FF" opacity="0.85" />
          <rect x="148" y="72" width="22" height="10" rx="2" fill="#FFFFFF" stroke="#4A6B8A" strokeWidth="1" />
          <text x="166" y="182" fontSize="8.5" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C">
            {brandUpper}
          </text>
          <text x="162" y="196" fontSize="6.5" fontFamily="monospace" fill="#334155">
            {shortLens}
          </text>
        </svg>
      );

    case 'dual-lcd':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="210" rx="112" ry="12" fill="#245BA8" opacity="0.12" />
          <rect x="68" y="80" width="224" height="120" rx="9" fill={bodyColor} stroke="#0F2D5C" strokeWidth="1.6" />
          <rect x="102" y="72" width="28" height="8" rx="1.5" fill="#E2E8F0" stroke="#0F2D5C" strokeWidth="1.2" />
          {/* Front Selfie LCD Screen */}
          <rect x="86" y="112" width="66" height="50" rx="4" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          <rect x="92" y="118" width="54" height="38" rx="2" fill="#CFE8FF" opacity="0.72" />
          <circle cx="119" cy="134" r="7" fill="#64748B" opacity="0.6" />
          <path d="M107 151 C111 143 127 143 131 151" fill="#64748B" opacity="0.6" />
          {/* Flash */}
          <rect x="92" y="92" width="36" height="11" rx="2" fill="#FFFFFF" stroke="#4A6B8A" strokeWidth="1" />
          {/* Main Lens */}
          <circle cx="216" cy="144" r="42" fill="#F8FAFC" stroke="#0F2D5C" strokeWidth="1.5" />
          <circle cx="216" cy="144" r="32" fill="#1E293B" stroke="#7F9DB9" strokeWidth="1.4" />
          <circle cx="216" cy="144" r="18" fill="#0F172A" />
          <circle cx="216" cy="144" r="10" fill="#245BA8" />
          <circle cx="212" cy="140" r="3.5" fill="#CFE8FF" opacity="0.8" />
          <text x="86" y="184" fontSize="8.5" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C">
            {brandUpper} · {shortLens}
          </text>
        </svg>
      );

    case 'retro-prime':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="214" rx="116" ry="12" fill="#245BA8" opacity="0.14" />
          {/* Top retro dials & viewfinder hump */}
          <rect x="90" y="64" width="32" height="10" rx="1.5" fill="#94A3B8" stroke="#0F172A" strokeWidth="1.2" />
          <rect x="148" y="60" width="64" height="14" rx="2" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.3" />
          <rect x="236" y="64" width="26" height="10" rx="1.5" fill="#475569" stroke="#0F172A" strokeWidth="1.2" />
          {/* Main rangefinder/SLR homage body */}
          <rect x="66" y="74" width="228" height="130" rx="8" fill={bodyColor} stroke="#0F172A" strokeWidth="1.6" />
          {/* Top silver/metallic deck */}
          <rect x="66" y="74" width="228" height="28" rx="6" fill="#E2E8F0" opacity="0.72" stroke="#0F172A" strokeWidth="1.1" />
          {/* Leatherette grip wrap */}
          <rect x="70" y="106" width="52" height="92" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          {/* Optical viewfinder window */}
          <rect x="90" y="80" width="26" height="15" rx="2" fill="#1E293B" stroke="#0F172A" strokeWidth="1.1" />
          <rect x="95" y="84" width="16" height="7" fill="#5A9AE6" opacity="0.75" />
          {/* Prime / classic lens barrel */}
          <circle cx="196" cy="144" r="49" fill="#94A3B8" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="196" cy="144" r="39" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.4" />
          <circle cx="196" cy="144" r="24" fill="#0F172A" />
          <circle cx="196" cy="144" r="14" fill="#245BA8" />
          <circle cx="191" cy="139" r="4.5" fill="#CFE8FF" opacity="0.8" />
          <text x="128" y="92" fontSize="8.5" fontFamily="monospace" fontWeight="bold" fill="#0F172A">
            {brandUpper}
          </text>
          <text x="236" y="192" fontSize="7" fontFamily="monospace" fontWeight="bold" fill="#64748B">
            {shortLens}
          </text>
        </svg>
      );

    case 'mini-mint':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="204" rx="92" ry="10" fill="#245BA8" opacity="0.11" />
          {/* Tiny Altoids-sized metal shell */}
          <rect x="86" y="88" width="188" height="106" rx="12" fill={bodyColor} stroke="#0F2D5C" strokeWidth="1.5" />
          <rect x="92" y="94" width="176" height="94" rx="9" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.7" />
          <rect x="114" y="81" width="24" height="7" rx="1.5" fill="#E2E8F0" stroke="#0F2D5C" strokeWidth="1.1" />
          <rect x="102" y="102" width="32" height="12" rx="2" fill="#FFFFFF" stroke="#4A6B8A" strokeWidth="1" />
          <rect x="142" y="102" width="16" height="12" rx="2" fill="#1E293B" />
          <circle cx="206" cy="142" r="35" fill="#F8FAFC" stroke="#0F2D5C" strokeWidth="1.4" />
          <circle cx="206" cy="142" r="25" fill="#1E293B" stroke="#7F9DB9" strokeWidth="1.2" />
          <circle cx="206" cy="142" r="14" fill="#0F172A" />
          <circle cx="206" cy="142" r="8" fill="#245BA8" />
          <circle cx="203" cy="139" r="3" fill="#CFE8FF" opacity="0.85" />
          <text x="100" y="160" fontSize="8.5" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C">
            {brandUpper}
          </text>
          <text x="100" y="173" fontSize="7" fontFamily="monospace" fill="#475569">
            {shortLens}
          </text>
        </svg>
      );

    case 'square-swivel':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="218" rx="98" ry="10" fill="#245BA8" opacity="0.12" />
          {/* Outer rotating kickstand frame (TRYX style) */}
          <rect
            x="92"
            y="66"
            width="176"
            height="142"
            rx="16"
            fill="none"
            stroke="#64748B"
            strokeWidth="10"
          />
          <rect
            x="92"
            y="66"
            width="176"
            height="142"
            rx="16"
            fill="none"
            stroke="#0F2D5C"
            strokeWidth="1.5"
          />
          {/* Inner camera core */}
          <rect x="114" y="84" width="132" height="106" rx="10" fill={bodyColor} stroke="#0F2D5C" strokeWidth="1.5" />
          <circle cx="180" cy="126" r="27" fill="#1E293B" stroke="#0F2D5C" strokeWidth="1.4" />
          <circle cx="180" cy="126" r="16" fill="#0F172A" stroke="#5A9AE6" strokeWidth="1.2" />
          <circle cx="180" cy="126" r="8" fill="#245BA8" />
          <circle cx="177" cy="123" r="3" fill="#CFE8FF" opacity="0.8" />
          <rect x="214" y="96" width="16" height="10" rx="2" fill="#FFFFFF" stroke="#4A6B8A" strokeWidth="1" />
          <text x="180" y="170" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C">
            {brandUpper}
          </text>
          <text x="180" y="182" textAnchor="middle" fontSize="6.8" fontFamily="monospace" fill="#475569">
            {shortLens}
          </text>
        </svg>
      );

    case 'compact-classic':
    default:
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F6F8FB" />
          <ellipse cx="180" cy="210" rx="110" ry="12" fill="#245BA8" opacity="0.12" />
          <rect x="70" y="78" width="220" height="124" rx="12" fill={bodyColor} stroke="#0F2D5C" strokeWidth="1.5" />
          <rect x="70" y="78" width="220" height="16" rx="6" fill="#FFFFFF" opacity="0.4" />
          <rect x="108" y="70" width="28" height="8" rx="2" fill="#CBD5E1" stroke="#0F2D5C" strokeWidth="1.2" />
          <rect x="92" y="94" width="36" height="14" rx="2" fill="#FFFFFF" stroke="#4A6B8A" strokeWidth="1.2" />
          <rect x="138" y="94" width="18" height="14" rx="2" fill="#1E293B" stroke="#0F2D5C" strokeWidth="1" />
          <circle cx="208" cy="144" r="45" fill="#F8FAFC" stroke="#0F2D5C" strokeWidth="1.5" />
          <circle cx="208" cy="144" r="35" fill="#1E293B" stroke="#7F9DB9" strokeWidth="1.4" />
          <circle cx="208" cy="144" r="22" fill="#0F172A" />
          <circle cx="208" cy="144" r="12" fill="#245BA8" />
          <circle cx="203" cy="139" r="4" fill="#CFE8FF" opacity="0.75" />
          <text x="90" y="168" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C" letterSpacing="1">
            {brandUpper}
          </text>
          <text x="90" y="181" fontSize="7.5" fontFamily="monospace" fill="#475569">
            {shortLens}
          </text>
        </svg>
      );
  }
}

interface CameraVisualProps {
  camera: CameraModel;
  className?: string;
  wrapperClassName?: string;
  showDateStamp?: boolean;
  showSourceLabel?: boolean;
}

export function CameraVisual({
  camera,
  className = '',
  wrapperClassName = '',
  showDateStamp = true,
  showSourceLabel = true,
}: CameraVisualProps) {
  const [imgError, setImgError] = useState(false);
  const isAiGenerated = Boolean(camera.photoSrc && !imgError);

  return (
    <div className={wrapperClassName}>
      <div
        className={`relative overflow-hidden bg-white border border-win-border p-1 select-none ${className}`}
      >
        <div className="relative w-full h-full overflow-hidden bg-sky-light border border-sky-mid/60">
          {isAiGenerated ? (
            <img
              src={camera.photoSrc}
              alt={`${camera.name} AI 생성 제품 이미지`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full">
              <BespokeCameraIllustration
                variant={camera.svgVariant}
                brand={camera.brand}
                lensLabel={camera.lensLabel}
                bodyColor={camera.bodyColorHex}
              />
            </div>
          )}

          {showDateStamp && (
            <span
              className="date-stamp pointer-events-none absolute bottom-1.5 right-2 text-sm leading-none bg-black/75 px-1.5 py-0.5"
              aria-label={`촬영 날짜 스탬프 예시 ${camera.dateStamp}`}
            >
              {camera.dateStamp}
            </span>
          )}
        </div>
      </div>

      {showSourceLabel && (
        <p className="mt-1 text-[10px] leading-tight text-muted text-right">
          {isAiGenerated ? 'AI 생성 이미지' : '자체 제작 SVG 도판'}
        </p>
      )}
    </div>
  );
}
