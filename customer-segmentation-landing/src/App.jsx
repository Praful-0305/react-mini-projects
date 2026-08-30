import React from 'react'
import Sec1 from './components/Section1/Sec1'

const users = [
    {
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: 'Hey, I’m Aisha. I’m a Software Developer with 3+ years of experience at TechCorp. I specialize in building modern web applications and scalable solutions.',
      color:'royalblue',
      tag: 'Satisfied'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color:'lightseagreen',
      intro: 'Hey,I’m Priya. I’m a UI/UX Designer with 2+ years of experience at DesignHub. I love creating simple, beautiful, and user-friendly digital experiences.',
      tag: 'Underserved'
    },
    {
      img: 'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=2576&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color:'orange',
      intro: 'Hey, I’m Arjun. I’m a Data Scientist with 4+ years of experience at DataWorks. I work with data, machine learning, and AI to solve real-world problems.',
      tag: 'Underbanked'
    },
    {
      img: 'https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color:'pink',
      intro: 'Hey, I’m Sneha. I’m a Marketing Manager with 5+ years of experience at GrowthLabs. I focus on developing strategies that help brands grow and connect with customers.',
      tag: 'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1748785826435-83c5062a5737?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Hey, I’m Sakshi. I’m a Project Manager with 6+ years of experience at InnovateTech. I lead teams and manage projects from planning to successful delivery.',
      color:'black',
      tag:'Average'
    }
  ]

const App = () => {
  return (
    <div >
      <Sec1 users={users}/>
    </div>
  )
}

export default App
