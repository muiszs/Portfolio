import React from 'react'
import Card from "@/components/Home/Card/Card";
import Welcome_Header from "@/components/Home/Welcome Header/Welcome_Header";
import TripleESection from './TripleESection/TripleESection';
import DownloadCV from './NavigationBar/DownloadCV';
import Certifications from './Certifications/Certifications';
import Projects from './Projects/Projects';
import Extracurricular from './Extracurricular/Extracurricular';
import NavigationBar from './NavigationBar/NavigationBar';

const home = () => {
  return (
    <>
    <NavigationBar/>
    <Card/>
    <TripleESection />
    <Certifications/>
    <Projects/>
    <Extracurricular/>
    </>
  )
}

export default home;