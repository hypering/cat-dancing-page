import { useState } from 'react'
import catSvg from '../assets/images/cat.svg'
import './DancingCat.css'

export default function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(true)

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  return (
    <div className="dancing-cat-container">
      <div className={`dancing-cat ${isAnimating ? 'dancing' : ''}`}>
        <img src={catSvg} alt="Dancing Cat" className="cat-image" />
      </div>
      <button className="toggle-button" onClick={toggleAnimation}>
        {isAnimating ? '⏸ 멈춤' : '▶ 시작'}
      </button>
    </div>
  )
}
