"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Autoplay from "embla-carousel-autoplay"

const testimonials = [
  {
    id: 1,
    name: "HR Manager",
    role: "Acme",
    content: "We cut screening time from days to minutes. Skill Matrix makes hiring easy.",
    avatar: "/avatars/sarah.jpg",
  },
  {
    id: 2,
    name: "Talent Lead",
    role: "BetaCorp",
    content: "Fast tests, clear scores, and auto-scheduling saved our recruiters hours.",
    avatar: "/avatars/michael.jpg",
  },
  {
    id: 3,
    name: "People Ops",
    role: "GammaCo",
    content: "Templates and verification keep onboarding smooth and fast.",
    avatar: "/avatars/priya.jpg",
  },
  {
    id: 4,
    name: "Recruitment Head",
    role: "Delta Inc",
    content: "AI-powered candidate matching improved our quality hires by 60%.",
    avatar: "/avatars/david.jpg",
  },
  {
    id: 5,
    name: "Team Lead",
    role: "Epsilon Ltd",
    content: "Automated skill assessments reduced our interview cycle by half.",
    avatar: "/avatars/emma.jpg",
  },
  {
    id: 6,
    name: "HR Director",
    role: "Zeta Corp",
    content: "Data-driven insights helped us make better hiring decisions consistently.",
    avatar: "/avatars/james.jpg",
  },
]

export function ShadcnTestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-black/70 text-sm font-medium tracking-wider uppercase mb-4">
            <div className="w-8 h-px bg-black/30"></div>
            Success Stories
            <div className="w-8 h-px bg-black/30"></div>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-4">
            What HR teams say about Skill Matrix
          </h2>
          <p className="text-base md:text-lg text-black/70 max-w-2xl mx-auto">
            Discover how leading organizations are transforming their recruitment with AI-powered hiring tools
          </p>
        </div>

        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
              dragFree: true,
              skipSnaps: false,
              duration: 50,
            }}
            plugins={[
              Autoplay({
                delay: 2500,
                stopOnInteraction: false,
                stopOnMouseEnter: true,
                playOnInit: true,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-full bg-white border border-gray-200 rounded-none">
                      <CardHeader>
                        <div className="flex items-center space-x-4">
                          <Avatar>
                            <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                            <AvatarFallback className="bg-gray-100 text-black">{testimonial.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-lg text-black">{testimonial.name}</CardTitle>
                            <p className="text-sm text-black/60">{testimonial.role}</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-black/80">"{testimonial.content}"</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  )
}