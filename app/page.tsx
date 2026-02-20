'use client'

import CourseSection from "./components/CourseSection"
import Header from "./components/Header"
import Hero from "./components/Hero"
import ServicesSection from "./components/ServiceSection"

export default function Home(){
 return(
  <>
  <Header/>
  <Hero/>
  <CourseSection/>
  <ServicesSection/>
  </>
 )
}