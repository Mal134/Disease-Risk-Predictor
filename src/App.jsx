import React from 'react'
import { motion } from 'framer-motion'

const App = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.7, ease: 'easeOut' }
    })
  }

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i = 0) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' }
    })
  }

  const slideFromLeft = {
    hidden: { opacity: 0, x: -120 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: 'easeOut', delay: 0.5 }
    }
  }

  const slideFromRight = {
    hidden: { opacity: 0, x: 120 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: 'easeOut', delay: 0.5 }
    }
  }

  const floatAnimation = {
    y: [0, -10, 0],
    transition: { repeat: Infinity, duration: 3, ease: 'easeInOut' }
  }

  const floatAnimationSlow = {
    y: [0, -8, 0],
    transition: { repeat: Infinity, duration: 4, ease: 'easeInOut' }
  }

  return (
    <div>
      {/* Navbar*/}
      <motion.nav 
        className="navbar"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="nav-logos">
          <img src="/sphurti-circle-logo.png" alt="Sphurti" className="nav-logo-sphurti" />
          <img src="/dit-logo.png" alt="DIT University" className="nav-logo-dit" />
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="hero">

        {/* Circle arcs  */}
        <motion.div
          className="circle-arcs-top"
          initial={{ opacity: 0, y: 0, x:65 }}
          animate={{ opacity: 1, y: -180 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img src="/circle-arcs.png" alt="" className="circle-arcs-img" />
        </motion.div>

        {/* Pink triangles */}
        {[
          { top: '12%', left: '8%', rotate: -15, scale: 0.7 },
          { top: '38%', left: '4%', rotate: 25, scale: 0.55 },
          { top: '55%', right: '8%', rotate: -20, scale: 0.5 },
          { top: '72%', right: '12%', rotate: 10, scale: 0.65 },
          { top: '25%', right: '16%', rotate: -30, scale: 0.4 },
          { top: '68%', left: '12%', rotate: 20, scale: 0.35 },
          { top: '82%', left: '22%', rotate: -5, scale: 0.5 },
          { top: '15%', right: '28%', rotate: 15, scale: 0.38 },
        ].map((tri, i) => (
          <motion.img
            key={i}
            src="/triangle-pink.png"
            alt=""
            className="deco-triangle"
            style={{
              position: 'absolute',
              top: tri.top,
              left: tri.left,
              right: tri.right,
              zIndex: 1,
            }}
            initial={{ opacity: 0, scale: 0, rotate: 0 }}
            animate={{ 
              opacity: 0.9, 
              scale: tri.scale, 
              rotate: tri.rotate,
            }}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
            whileInView={floatAnimation}
          />
        ))}
        

        {/* Yellow bracket */}
        <motion.div
          className="deco-bracket"
          style={{ top: '13%', right: '2%' }}
          initial={{ opacity: 0, rotate: -30 }}
          animate={{ opacity: 1, rotate: 15 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.img
            src="/yellow-bracket.png"
            alt=""
            className="bracket-img"
            animate={floatAnimationSlow}
          />
        </motion.div>

        <motion.div
          className="deco-bracket"
          style={{ bottom: '25%', right: '4%' }}
          initial={{ opacity: 0, rotate: 30 }}
          animate={{ opacity: 0.7, rotate: -10 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.img
            src="/yellow-bracket.png"
            alt=""
            className="bracket-img bracket-img-sm"
            animate={floatAnimation}
          />
        </motion.div>

        {/* Yellow rectangle */}
        <motion.div
          className="deco-rect"
          style={{ bottom: '15%', left: '3%' }}
          initial={{ opacity: 0, rotate: -20 }}
          animate={{ opacity: 0.8, rotate: 12 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.img
            src="/yellow-rect.png"
            alt=""
            className="rect-img"
            animate={floatAnimationSlow}
          />
        </motion.div>

        <motion.div
          className="deco-rect"
          style={{ top: '20%', left: '2%' }}
          initial={{ opacity: 0, rotate: 15 }}
          animate={{ opacity: 0.7, rotate: -8 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <motion.img
            src="/yellow-rect.png"
            alt=""
            className="rect-img rect-img-sm"
            animate={floatAnimation}
          />
        </motion.div>

        {/* Football player  */}
        <motion.div
          className="player-left"
          variants={slideFromLeft}
          initial="hidden"
          animate="visible"
        >
          <img src="/football-player.png" alt="Football Player" className="player-img" />
        </motion.div>

        {/* Cricket player  */}
          <motion.div
            className="player-right"
            variants={slideFromRight}
            initial="hidden"
            animate="visible"
          >
            <img src="/cricketer.png" alt="Cricket Player" className="player-img" />
          </motion.div>

        {/* Main Content  */}
        <div className="hero-content">
          <motion.div
            className="sphurti-logo-container"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <img 
              src="/sphurti-logo.png" 
              alt="SPHURTI" 
              className="sphurti-logo-img"
            />
          </motion.div>

          <motion.div
            className="annual-sports-fest-container"
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            <img src="/annual-sports-fest.png" alt="Annual Sports Fest" className="annual-sports-fest-img" />
          </motion.div>

          <motion.div
            className="coming-soon-container"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.9,
              type: 'spring',
              stiffness: 100 
            }}
          >
            <img src="/coming-soon.png" alt="Coming Soon" className="coming-soon-img" />
          </motion.div>

          <motion.div
            className="date-container"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={7}
          >
            <img src="/date.png" alt="26 - 28 March 2026" className="date-img" />
          </motion.div>

          <motion.div
            className="tagline-container"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={8}
          >
            <img src="/tagline.png" alt="Dust off your jerseys, something big is dropping soon." className="tagline-img" />
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default App
