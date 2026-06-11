import React from 'react'

import { snsLink } from '../../data/header'

const Sns = () => {
    return (
        <div className='header__sns'>
            <ul>
                {snsLink.map((sns, key) => (
                    <li key={key}>
                        <a 
                            href={sns.url} 
                            target='_black' 
                            rel='noopener noreferrer' 
                            aria-label={sns.title}
                        >
                            <span>{sns.icon}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Sns

// Question: Can we use <Link> instead of <a> tag for SNS links?
// Example:
//  <div className='header__sns'>
//                 <ul>
//                         {snsLink.map((sns, key)=>(
//                             <li key={key}>
//                                 <Link to={sns.url} aria-label={sns.title}>
//                                     {sns.icon}
//                                 </Link>
//                             </li>
//                         ))}
//                 </ul>
//             </div>
// Is this also acceptable?
// -------------
// Answer: For external page navigation, use the <a> tag. For internal application navigation, use <Link>.
// About the aria-label attribute:
// The aria-label attribute is used to improve web accessibility (ARIA). It provides additional descriptions when visible text is missing or insufficient, helping visually impaired users or screen reader users to understand the content.
// Why is aria-label needed?
// Visually Impaired Users: Screen readers convert visible text to speech. When there are only icons or images, screen readers might just say "image," making it hard to understand. Using aria-label allows the screen reader to give a precise description of the icon or image.
// Search Engines: Search engines use the aria-label attribute to better understand and index page content, which helps with Search Engine Optimization (SEO).