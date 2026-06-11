import React from 'react'
import Main from '../components/section/Main'
import Today from '../components/contents/Today'
import Developer from '../components/contents/Developer'
import VideoSlider from '../components/video/VideoSlider'

import { webdText } from '../data/webd'
import { websiteText } from '../data/website'
import { gsapText } from '../data/gsap'
import { portfolioText } from '../data/portfolio'
import { youtubeText } from '../data/youtube'
import { developerText } from '../data/developer'
import { todayText } from '../data/today'

const Home = () => {
    return (
        <Main 
            title="Study4React YouTube" 
            description="Welcome to the Study4React custom video library."
        >
            <Today videos={todayText} id='today' />
            <Developer videos={developerText} title='😪 Recommended Developers' id='developer' />
            <VideoSlider videos={webdText} title='😮 Master Web Design with This Prep Course!' id='web' />
            <VideoSlider videos={websiteText} title='😛 Fundamentals of Web Standard Websites' id='website' />
            <VideoSlider videos={gsapText} title='🤓 Creative GSAP Parallax Scroll Animations' id='gsap' />
            <VideoSlider videos={portfolioText} title='🤗 How to Create Outstanding Portfolios' id='portfolio' />
            <VideoSlider videos={youtubeText} title='😱 Coding Tutorials in Action' id='youtube' />
        </Main>
    )
}

export default Home