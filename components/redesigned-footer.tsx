"use client"

import type React from "react"
import type { ComponentProps, ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "lucide-react"
import Image from "next/image"

interface FooterLink {
  title: string
  href: string
  icon?: React.ComponentType<{ className?: string }>
}

const footerLinks: FooterLink[] = [
  { title: "Features", href: "/features" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
  { title: "Careers", href: "/careers" },
]

export function RedesignedFooter() {
  return (
    <footer className="relative w-full bg-[#f1f1f1] border-t border-[#E5E7EB] px-4 sm:px-6 py-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Left Column - Logo, Tagline, Contact */}
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <Image 
                src="/images/skill-matrix-logo.png" 
                alt="Skill Matrix Logo" 
                width={48} 
                height={48} 
                className="size-12"
              />
              <div>
                <h3 className="text-xl font-bold text-[#111827]">Skill Matrix</h3>
                <p className="text-sm text-[#111827]/70">AI-powered hiring & skill evaluation</p>
              </div>
            </div>
            
            <div className="pt-2">
              <p className="text-[#111827] font-medium">Need help? Reach us at hello@skillmatrix.ai</p>
            </div>
          </div>
          
          {/* Right Column - Quick Links */}
          <div className="md:text-right">
            <h4 className="text-sm font-semibold text-[#111827] mb-4">Quick Links</h4>
            <ul className="space-y-1">
              {footerLinks.map((link) => (
                <li key={link.title}>
                  <a
                    href={link.href}
                    className="text-[#111827]/70 hover:text-[#2563EB] text-base transition-colors duration-300"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
            
            {/* Social Links */}
            <div className="flex gap-4 mt-6 md:justify-end">
              <a href="#" className="text-[#111827]/50 hover:text-[#2563EB] transition-colors duration-300">
                <FacebookIcon className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="text-[#111827]/50 hover:text-[#2563EB] transition-colors duration-300">
                <InstagramIcon className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="text-[#111827]/50 hover:text-[#2563EB] transition-colors duration-300">
                <YoutubeIcon className="w-5 h-5" />
                <span className="sr-only">YouTube</span>
              </a>
              <a href="#" className="text-[#111827]/50 hover:text-[#2563EB] transition-colors duration-300">
                <LinkedinIcon className="w-5 h-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-4 pt-3 border-t border-[#E5E7EB]">
          <p className="text-center text-xs text-[#111827]/50">
            © {new Date().getFullYear()} Skill Matrix. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}