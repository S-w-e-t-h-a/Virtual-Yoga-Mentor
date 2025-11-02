import React from 'react'

import './Tutorials.css'

import { tutorials, fixCamera } from '../../utils/data'

export default function Tutorials() {
    return (
        <div className="tutorials-container">
            <h1 className="tutorials-heading">TUTORIALS</h1>
            <div className="tutorials-content-container">
                {tutorials.map((tutorial) => (
                    <p className="tutorials-content">{tutorial}</p>
                ))}
            </div>
            <h1 className="tutorials-heading">MEDICAL PRECAUTIONS</h1>
            <div className="tutorials-content-container">
                <div
  style={{
    color: '#f5f5f5',
    fontFamily: 'Poppins, sans-serif',
    paddingLeft: '2.5rem',
    paddingTop: '0.1rem',
    borderRadius: '10px',
    lineHeight: '1.6',
  }}
>
  <h2
    style={{
      fontSize: '2.5rem',
      fontWeight: '800',
      textTransform: 'uppercase',
      marginBottom: '1.5rem',
      color: '#fff',
    }}
  >
  </h2>

  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      marginTop: '0cm',
      borderRadius: '10px',
      maxWidth: '900px',
    }}
  >
    <span style={{ color: '#ffcc00', fontSize: '1.3rem', marginLeft: '2rem' }}>⚠️</span>
    <p style={{ color: '#f0e6f6', margin: 0 , }}>
      <strong>Disclaimer:</strong> The following yoga poses should be practiced mindfully.
      Individuals with medical conditions, recent surgeries, or injuries should consult a
      healthcare professional before attempting them.
    </p>
  </div>

  <p
    style={{
      maxWidth: '900px',
      backgroundColor: 'rgba(0, 0, 0, 0.25)',
      padding: '1rem 1.5rem',
      borderRadius: '10px',
      marginLeft: '2rem',
      fontSize: '1rem',
      color: '#f8f8f8',
    }}
  >
    <strong style={{ color: '#ffd1dc' }}>Tree Pose (Vrikshasana):</strong> Avoid if suffering from vertigo or knee issues.{' '}<br></br>
    <strong style={{ color: '#ffd1dc' }}>Chair Pose (Utkatasana):</strong> Not advised for people with knee, hip, or lower back pain.{' '}<br></br>
    <strong style={{ color: '#ffd1dc' }}>Cobra Pose (Bhujangasana):</strong> Avoid during pregnancy or if you have severe back injuries.{' '}<br></br>
    <strong style={{ color: '#ffd1dc' }}>Warrior Pose (Virabhadrasana):</strong> Refrain if experiencing hip, knee, or shoulder pain.{' '}<br></br>
    <strong style={{ color: '#ffd1dc' }}>Downward Dog (Adho Mukha Svanasana):</strong> Avoid if you have high blood pressure, wrist, or shoulder injuries.{' '}<br></br>
    <strong style={{ color: '#ffd1dc' }}>Shoulder Stand (Sarvangasana):</strong> Not suitable for neck problems, heart conditions, or during menstruation.{' '}<br></br>
    <strong style={{ color: '#ffd1dc' }}>Triangle Pose (Trikonasana):</strong> Avoid with low blood pressure, migraines, or neck pain.
  </p>
</div>

            </div>
        </div>

    )
}
