import React from 'react'
import Card from "@/components/Home/Card/Card";
import Welcome_Header from "@/components/Home/Welcome Header/Welcome_Header";
import TripleESection from './TripleESection/TripleESection';
import DownloadCV from './NavigationBar/DownloadCV';

const home = () => {
  return (
    <>
    <DownloadCV />
    <Card />
    <TripleESection />
    </>
  )
}

export default home;