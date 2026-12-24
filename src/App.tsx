import { useEffect, useState } from 'react'
import portrait from '../avinash.jpeg'

const github = 'https://github.com/aviwatgure'
const linkedin = 'https://www.linkedin.com/in/avinashwatgure/'
const email = 'aviwatgurenash1999@gmail.com'

function About() {
  return <>
    <img src={portrait} alt="Avinash Watgure" />
    <h1>Hi, I’m Avinash.</h1>
    <p>I’m a Power BI developer and AI engineer at Valentiz Ventures Services Pvt. Ltd. I build dashboards and automate parts of the work that goes into analyzing data.</p>
    <p>I started out assembling engines at Force Motors. Later, I ran an oxygen generation plant, where I monitored gas purity and handled emergency maintenance.</p>
    <p>My <a href="#journey">path into analytics</a> started when I was a district coordinator. I led a team of 14 and began using data to understand our day-to-day operations.</p>
    <p>One of my <a href="#projects">projects</a> is a Streamlit app that takes a first pass through a dataset and generates charts. I’ve also built a chatbot with LangChain and a Power BI dashboard for exploring loan approvals.</p>
    <p>These days, I’m interested in how generative AI can help people work with data. You can see what I’m building on <a href={github}>GitHub</a> or browse my <a href="#certifications">certifications</a>.</p>
    <p>I also write about AI on my <a href="#blog">blog</a>. For a more personal introduction, here’s <a href="#now">what I’m up to</a>.</p>
  </>
}

function Projects() {
  return <>
    <h1>Projects</h1>
    <p>A few things I’ve built with Python, Power BI and machine learning. You can browse my public work on <a href={github}>GitHub</a>.</p>
    <h2>EDA Automation App</h2>
    <p>A Streamlit app that profiles a dataset and generates visualizations for exploratory data analysis.</p>
    <h2>Parsona AI Chatbot</h2>
    <p>A conversational experiment that uses LangChain and retrieval-augmented generation to explore philosophical questions.</p>
    <h2>Bank Loan Risk Analysis</h2>
    <p>A Power BI dashboard for comparing loan approval patterns and exploring factors associated with credit risk.</p>
    <h2>SpaceX Falcon 9 Prediction</h2>
    <p>A machine learning model that predicts whether a rocket’s first stage will land successfully.</p>
    <h2>Hotel Booking Analysis</h2>
    <p>A Python analysis of how guests book hotel rooms and what their booking patterns mean for revenue.</p>
    <h2>E-commerce Dynamics</h2>
    <p>An analysis of retail sales and customer purchasing trends.</p>
  </>
}

function Experience() {
  return <>
    <h1>Experience</h1>
    <h2>Power BI Developer &amp; AI Engineer</h2>
    <small>Valentiz Ventures Services Pvt. Ltd. · 2025–present</small>
    <p>I build Power BI dashboards and develop AI tools for data analysis.</p>
    <h2>District Coordinator</h2>
    <small>2022–2024</small>
    <p>I led a team of 14 and used data analysis to guide daily operations.</p>
    <h2>PSA Plant Operator</h2>
    <small>Dusters Total Solutions · 2021–2022</small>
    <p>I operated an oxygen generation plant, monitored gas purity and handled emergency maintenance.</p>
    <h2>Assembly Operator</h2>
    <small>Force Motors · 2020–2021</small>
    <p>I assembled engines and performed quality checks on the production line.</p>
    <h2 id="skills">Tools and skills</h2>
    <p>For analytics, I use SQL, Python, Excel, Power BI and Tableau. I work with Google Cloud and ETL pipelines to prepare data for reporting.</p>
    <p>For machine learning and automation, I use scikit-learn, Streamlit, LangChain, Claude, MCP, Power Apps, Power Automate, Power Pages and Copilot Studio.</p>
  </>
}

function Certifications() {
  return <>
    <h1>Certifications</h1>
    <h2>Data science and AI</h2>
    <ul>
      <li>Google Data Analytics Professional</li>
      <li>IBM Data Science Professional</li>
      <li>IBM Introduction to AI</li>
      <li>Google Cloud LLM Certification</li>
    </ul>
    <h2>Practical training</h2>
    <ul><li>Deloitte Job Simulation</li><li>Accenture Internship Certificate</li></ul>
    <p><a href={linkedin + 'details/certifications/'}>View credentials on LinkedIn</a></p>
  </>
}

function Blog() {
  return <>
    <h1>Blog</h1>
    <p><a href="https://www.linkedin.com/feed/update/urn:li:activity:7532073295173537793/">Read my LinkedIn post</a></p>
    <h2>The Impact of AI in Science &amp; Technology</h2>
    <p>What do space exploration, drug discovery and preserving Indian languages have in common? I wrote about how people are using AI in all three fields.</p>
    <p><a href={linkedin + 'recent-activity/articles/'}>Browse my articles on LinkedIn</a></p>
  </>
}

function Now() {
  return <>
    <h1>What I’m up to</h1>
    <p>Here’s a little of what’s on my mind lately. If something here reminds you of a book or a project of your own, I’d love to hear about it.</p>
    <h2>Questions I keep coming back to</h2>
    <p>How can AI help preserve Indian languages? It’s one of the topics I explored in <a href="#blog">my writing</a>. I’d love to hear how well the tools you use work in the language you speak at home.</p>
    <h2>Philosophy and conversation</h2>
    <p>I explored philosophical dialogue in Parsona, a <a href="#projects">chatbot I built</a>. One question that interests me is when a good follow-up question is more useful than an answer.</p>
    <h2>Books</h2>
    <p>Which book have you found yourself recommending to friends lately? <a href={'mailto:' + email + '?subject=Book%20recommendation'}>Tell me the title</a> and what stayed with you.</p>
  </>
}

const pages = [
  { id: 'about', label: 'About', Page: About },
  { id: 'blog', label: 'Blog', Page: Blog },
  { id: 'now', label: 'What I’m Up To', Page: Now },
  { id: 'projects', label: 'Projects', Page: Projects },
  { id: 'journey', label: 'Experience', Page: Experience },
  { id: 'certifications', label: 'Certifications', Page: Certifications },
]

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const id = hash === '#skills' ? 'journey' : hash.slice(1)
  const { Page, label } = pages.find(page => page.id === id) ?? pages[0]

  useEffect(() => {
    const change = () => setHash(location.hash)
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])

  useEffect(() => {
    document.title = label + ' | Avinash Watgure'
    const target = document.getElementById(hash.slice(1)) ?? document.querySelector('main')
    target?.focus({ preventScroll: true })
    if (hash === '#skills' || hash === '#contact') target?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash, label])

  return <>
    <header>
      <a className="name" href="#about">Avinash Watgure</a>
      <nav aria-label="Main">
        {pages.map(page => <a key={page.id} href={'#' + page.id}
          aria-current={page.label === label ? 'page' : undefined}>{page.label}</a>)}
      </nav>
    </header>
    <main tabIndex={-1}><Page /></main>
    <footer id="contact" tabIndex={-1}>
      <a href={'mailto:' + email}>{email}</a>
      <a href={github}>GitHub</a>
      <a href={linkedin}>LinkedIn</a>
    </footer>
  </>
}
