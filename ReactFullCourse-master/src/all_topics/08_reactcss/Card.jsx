import React from 'react'
import style from "./card.module.css"
import Example from './Example'

const Card = () => {
  return (
    <div id={style.cardwrapper}>
      <section id={style.cardContainer}>
        <h1 className={style.heading}>john doe</h1>
      </section>

      <footer>i am footer</footer>
      <Example/>
    </div>
  )
}

export default Card;
