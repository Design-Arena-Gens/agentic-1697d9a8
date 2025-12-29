'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const scenes = [
  {
    id: 1,
    duration: 12000,
    narration: "In a world where ideas flow freely, Maya the Coder builds bridges of connection.",
    component: Scene1
  },
  {
    id: 2,
    duration: 14000,
    narration: "But Alex the Regulator sees dangers everywhere, building walls to 'protect' the people.",
    component: Scene2
  },
  {
    id: 3,
    duration: 14000,
    narration: "Maya's innovation slows. Her code is blocked. Her apps are banned.",
    component: Scene3
  },
  {
    id: 4,
    duration: 12000,
    narration: "The walls grow higher. Connection becomes control. Freedom becomes filtered.",
    component: Scene4
  },
  {
    id: 5,
    duration: 8000,
    narration: "",
    component: Scene5
  }
];

export default function Home() {
  const [currentScene, setCurrentScene] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;

    if (currentScene < scenes.length) {
      const timer = setTimeout(() => {
        setCurrentScene(currentScene + 1);
      }, scenes[currentScene].duration);

      return () => clearTimeout(timer);
    }
  }, [currentScene, started]);

  const CurrentSceneComponent = started && currentScene < scenes.length
    ? scenes[currentScene].component
    : null;

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {!started ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            color: 'white'
          }}
        >
          <motion.h1
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}
          >
            The Digital Wall
          </motion.h1>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setStarted(true)}
            style={{
              padding: '1rem 2rem',
              fontSize: '1.5rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '50px',
              color: 'white',
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
            }}
          >
            Begin Story
          </motion.button>
        </motion.div>
      ) : (
        <>
          <AnimatePresence mode="wait">
            {CurrentSceneComponent && (
              <CurrentSceneComponent key={currentScene} />
            )}
          </AnimatePresence>

          {currentScene < scenes.length && scenes[currentScene].narration && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              style={{
                position: 'absolute',
                bottom: '10%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '80%',
                textAlign: 'center',
                color: 'white',
                fontSize: '1.5rem',
                padding: '1.5rem',
                background: 'rgba(0, 0, 0, 0.7)',
                borderRadius: '20px',
                backdropFilter: 'blur(10px)',
                zIndex: 100
              }}
            >
              {scenes[currentScene].narration}
            </motion.div>
          )}
        </>
      )}
    </div>
  );
}

function Scene1() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }}
    >
      {/* Maya character */}
      <motion.div
        initial={{ x: -200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{
          position: 'absolute',
          left: '20%',
          top: '40%'
        }}
      >
        <svg width="120" height="200" viewBox="0 0 120 200">
          {/* Head */}
          <circle cx="60" cy="40" r="30" fill="#FFD7BA" />
          {/* Hair */}
          <path d="M 30 40 Q 30 10 60 10 Q 90 10 90 40" fill="#4A2C2A" />
          {/* Body */}
          <rect x="40" y="70" width="40" height="60" rx="10" fill="#667eea" />
          {/* Arms */}
          <rect x="20" y="80" width="15" height="50" rx="7" fill="#667eea" />
          <rect x="85" y="80" width="15" height="50" rx="7" fill="#667eea" />
          {/* Legs */}
          <rect x="45" y="130" width="12" height="60" rx="6" fill="#4A4A4A" />
          <rect x="63" y="130" width="12" height="60" rx="6" fill="#4A4A4A" />
          {/* Eyes */}
          <circle cx="50" cy="40" r="3" fill="#000" />
          <circle cx="70" cy="40" r="3" fill="#000" />
          {/* Smile */}
          <path d="M 50 50 Q 60 55 70 50" stroke="#000" strokeWidth="2" fill="none" />
        </svg>
      </motion.div>

      {/* Code nodes flowing */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: -100, y: 100 + i * 40, opacity: 0 }}
          animate={{
            x: [0, 300, 600],
            y: [100 + i * 40, 150 + i * 30, 200 + i * 20],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 3,
            delay: 1 + i * 0.3,
            repeat: Infinity,
            repeatDelay: 1
          }}
          style={{
            position: 'absolute',
            width: '60px',
            height: '60px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            boxShadow: '0 5px 15px rgba(102, 126, 234, 0.5)'
          }}
        >
          {'</>'}
        </motion.div>
      ))}

      {/* Connection lines */}
      <svg style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
        {[...Array(8)].map((_, i) => (
          <motion.line
            key={i}
            x1="0"
            y1={100 + i * 50}
            x2="100%"
            y2={100 + i * 50}
            stroke="rgba(102, 126, 234, 0.3)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

function Scene2() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }}
    >
      {/* Alex character */}
      <motion.div
        initial={{ x: 200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{
          position: 'absolute',
          right: '20%',
          top: '40%'
        }}
      >
        <svg width="120" height="200" viewBox="0 0 120 200">
          {/* Head */}
          <circle cx="60" cy="40" r="30" fill="#FFD7BA" />
          {/* Hair */}
          <rect x="30" y="10" width="60" height="35" fill="#2C2C2C" />
          {/* Body - suit */}
          <rect x="40" y="70" width="40" height="60" rx="5" fill="#2C3E50" />
          {/* Arms */}
          <rect x="20" y="80" width="15" height="50" rx="7" fill="#2C3E50" />
          <rect x="85" y="80" width="15" height="50" rx="7" fill="#2C3E50" />
          {/* Tie */}
          <path d="M 60 70 L 55 100 L 60 130 L 65 100 Z" fill="#C0392B" />
          {/* Legs */}
          <rect x="45" y="130" width="12" height="60" rx="6" fill="#34495E" />
          <rect x="63" y="130" width="12" height="60" rx="6" fill="#34495E" />
          {/* Eyes - stern */}
          <circle cx="50" cy="40" r="3" fill="#000" />
          <circle cx="70" cy="40" r="3" fill="#000" />
          {/* Frown */}
          <path d="M 50 55 Q 60 50 70 55" stroke="#000" strokeWidth="2" fill="none" />
        </svg>
      </motion.div>

      {/* Wall sections building up */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 + i * 0.3 }}
          style={{
            position: 'absolute',
            left: `${30 + i * 15}%`,
            bottom: 0,
            width: '80px',
            height: '200px',
            background: 'linear-gradient(180deg, #95a5a6 0%, #7f8c8d 100%)',
            borderRadius: '10px 10px 0 0',
            boxShadow: '0 -5px 15px rgba(0, 0, 0, 0.5)',
            border: '3px solid #5d6d7e'
          }}
        >
          {/* Brick pattern */}
          {[...Array(8)].map((_, j) => (
            <div
              key={j}
              style={{
                height: '20px',
                borderBottom: '2px solid #5d6d7e',
                marginTop: j === 0 ? '20px' : '0'
              }}
            />
          ))}
        </motion.div>
      ))}

      {/* Caution tape */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 3 }}
        style={{
          position: 'absolute',
          bottom: '30%',
          width: '80%',
          height: '40px',
          background: 'repeating-linear-gradient(45deg, #f39c12, #f39c12 20px, #2C3E50 20px, #2C3E50 40px)',
          transformOrigin: 'left'
        }}
      />
    </motion.div>
  );
}

function Scene3() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }}
    >
      {/* Maya - sad */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute',
          left: '25%',
          top: '40%'
        }}
      >
        <svg width="120" height="200" viewBox="0 0 120 200">
          <circle cx="60" cy="40" r="30" fill="#FFD7BA" />
          <path d="M 30 40 Q 30 10 60 10 Q 90 10 90 40" fill="#4A2C2A" />
          <rect x="40" y="70" width="40" height="60" rx="10" fill="#667eea" opacity="0.6" />
          <rect x="20" y="80" width="15" height="50" rx="7" fill="#667eea" opacity="0.6" />
          <rect x="85" y="80" width="15" height="50" rx="7" fill="#667eea" opacity="0.6" />
          <rect x="45" y="130" width="12" height="60" rx="6" fill="#4A4A4A" opacity="0.6" />
          <rect x="63" y="130" width="12" height="60" rx="6" fill="#4A4A4A" opacity="0.6" />
          <circle cx="50" cy="40" r="3" fill="#000" />
          <circle cx="70" cy="40" r="3" fill="#000" />
          {/* Sad mouth */}
          <path d="M 50 55 Q 60 50 70 55" stroke="#000" strokeWidth="2" fill="none" />
        </svg>
      </motion.div>

      {/* Code blocks being blocked */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: 200, opacity: 1 }}
          animate={{ x: 500, opacity: 0 }}
          transition={{ duration: 1, delay: 1 + i * 0.2 }}
          style={{
            position: 'absolute',
            left: '30%',
            top: `${30 + i * 10}%`,
            width: '60px',
            height: '60px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '0.8rem'
          }}
        >
          {'</>'}
        </motion.div>
      ))}

      {/* X marks */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, rotate: 0 }}
          animate={{ scale: 1, rotate: 90 }}
          transition={{ duration: 0.5, delay: 2 + i * 0.2 }}
          style={{
            position: 'absolute',
            left: '50%',
            top: `${30 + i * 10}%`,
            fontSize: '4rem',
            color: '#E74C3C',
            fontWeight: 'bold'
          }}
        >
          ✕
        </motion.div>
      ))}

      {/* Wall on right side */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          position: 'absolute',
          right: 0,
          width: '30%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent 0%, #7f8c8d 50%)',
          borderLeft: '5px solid #5d6d7e'
        }}
      />
    </motion.div>
  );
}

function Scene4() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #0f0f1e 100%)'
      }}
    >
      {/* Giant wall pieces */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 + i * 0.15 }}
          style={{
            position: 'absolute',
            left: `${i * 12.5}%`,
            width: '12.5%',
            height: '100%',
            background: 'linear-gradient(180deg, #5d6d7e 0%, #34495e 100%)',
            borderRight: '3px solid #2C3E50'
          }}
        >
          {/* Chain links */}
          {[...Array(5)].map((_, j) => (
            <motion.div
              key={j}
              animate={{ rotate: [0, 5, 0, -5, 0] }}
              transition={{ duration: 2, delay: j * 0.2, repeat: Infinity }}
              style={{
                position: 'absolute',
                top: `${20 + j * 15}%`,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '30px',
                height: '30px',
                border: '4px solid #2C3E50',
                borderRadius: '50%'
              }}
            />
          ))}
        </motion.div>
      ))}

      {/* Surveillance eyes */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 2 + i * 0.1 }}
          style={{
            position: 'absolute',
            left: `${10 + (i % 4) * 25}%`,
            top: `${20 + Math.floor(i / 4) * 25}%`
          }}
        >
          <svg width="50" height="30" viewBox="0 0 50 30">
            <ellipse cx="25" cy="15" rx="20" ry="12" fill="#E74C3C" />
            <motion.circle
              cx="25"
              cy="15"
              r="6"
              fill="#000"
              animate={{ cx: [20, 30, 20] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </svg>
        </motion.div>
      ))}

      {/* Data streams being filtered */}
      <svg style={{ position: 'absolute', width: '100%', height: '100%', opacity: 0.3 }}>
        {[...Array(20)].map((_, i) => (
          <motion.rect
            key={i}
            x={`${i * 5}%`}
            y="0"
            width="2"
            height="100%"
            fill="#667eea"
            initial={{ opacity: 0.8 }}
            animate={{ opacity: [0.8, 0.2, 0.8] }}
            transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

function Scene5() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        background: '#000'
      }}
    >
      {/* Split screen effect */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 1.5 }}
        style={{
          position: 'absolute',
          left: 0,
          width: '50%',
          height: '100%',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column'
        }}
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ fontSize: '4rem' }}
        >
          🌐
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{
            fontSize: '2rem',
            color: 'white',
            fontWeight: 'bold',
            textAlign: 'center',
            marginTop: '1rem'
          }}
        >
          OPEN
          <div style={{ fontSize: '1rem', marginTop: '0.5rem', opacity: 0.8 }}>
            Innovation
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 1.5 }}
        style={{
          position: 'absolute',
          right: 0,
          width: '50%',
          height: '100%',
          background: 'linear-gradient(135deg, #34495e 0%, #2C3E50 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column'
        }}
      >
        <motion.div
          animate={{ rotate: [0, 10, 0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ fontSize: '4rem' }}
        >
          🔒
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{
            fontSize: '2rem',
            color: 'white',
            fontWeight: 'bold',
            textAlign: 'center',
            marginTop: '1rem'
          }}
        >
          CLOSED
          <div style={{ fontSize: '1rem', marginTop: '0.5rem', opacity: 0.8 }}>
            Control
          </div>
        </motion.div>
      </motion.div>

      {/* VS in middle */}
      <motion.div
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1, rotate: 360 }}
        transition={{ duration: 1.5, delay: 1 }}
        style={{
          position: 'absolute',
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '3rem',
          fontWeight: 'bold',
          boxShadow: '0 0 50px rgba(255, 255, 255, 0.5)',
          zIndex: 10
        }}
      >
        ?
      </motion.div>

      {/* Final message */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 3, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '15%',
          width: '90%',
          textAlign: 'center',
          fontSize: '2.5rem',
          color: 'white',
          fontWeight: 'bold',
          textShadow: '0 0 20px rgba(0, 0, 0, 0.8)',
          zIndex: 20
        }}
      >
        <motion.div
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Choose Wisely
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
