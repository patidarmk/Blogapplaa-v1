"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import Breadcrumbs from "@/components/Breadcrumbs";

const teamMembers = [
  {
    name: "Alex Rivera",
    role: "Founder & CEO",
    avatar: "https://picsum.photos/64/64?random=1",
    bio: "Visionary leader with 15+ years in tech, passionate about innovative web solutions.",
  },
  {
    name: "Jordan Lee",
    role: "CTO",
    avatar: "https://picsum.photos/64/64?random=2",
    bio: "Expert in scalable architectures and modern JavaScript frameworks.",
  },
  {
    name: "Taylor Kim",
    role: "Lead Designer",
    avatar: "https://picsum.photos/64/64?random=3",
    bio: "Creative UI/UX specialist focused on user-centered design principles.",
  },
];

const About = () => {
  return (
    <>
      <Breadcrumbs />
      <div className="space-y-12">
        <section className="text-center py-20 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg">
          <h1 className="text-5xl font-bold mb-4">About BlogHub</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            We're a community-driven platform dedicated to sharing knowledge on technology, development, and design. Our mission is to empower creators and learners worldwide.
          </p>
          <Link to="/posts">
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
              Explore Our Content
            </Button>
          </Link>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-8 text-center">Our Mission</h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto text-center mb-12">
            At BlogHub, we believe in the power of shared knowledge. We provide a space for experts to share their insights and for curious minds to learn and grow. Our platform is built on principles of accessibility, quality, and community.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-8 text-center">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <Avatar className="mx-auto h-20 w-20">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>{member.name[0]}</AvatarFallback>
                  </Avatar>
                  <CardTitle>{member.name}</CardTitle>
                  <CardDescription>{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default About;