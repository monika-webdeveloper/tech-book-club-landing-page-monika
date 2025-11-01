import styled from "styled-components";

const Wrapper = styled.section`
  /* READING JOURNEY */

  padding: var(--spacing-64) var(--spacing-16);
  display: flex;
  flex-direction: column;
  margin-left: 1.6rem;
  margin-right: 1.6rem;
  align-self: center;
  row-gap: var(--spacing-32);
  border-radius: var(--spacing-12);
  background-color: var(--neutral-100);
  position: relative;
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    background-image: url("/src/assets/images/pattern-light-bg.svg");
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    right: 0;
  }
  &::before {
    content: "";
    position: absolute;
    background: url("/src/assets/images/pattern-glow.svg");
    right: -22rem;
    bottom: -10rem;
    width: 68.4rem;
    height: 68.4rem;
  }

  /* STEP CONTAINER */

  ul.step-container {
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-32);
    position: relative;
  }

  /* ARROW CONTAINER */
  div.arrow-container {
    display: flex;
    column-gap: 55rem;
    overflow: hidden;
    position: absolute;
    left: 17rem;
  }

  /* STEP */
  li.step {
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-20);
    font-size: var(--font-16);
    color: var(--neutral-900);
    font-weight: 600;
    line-height: 130%;

    span.step-number {
      box-shadow: inset 0 0 0 2px var(--neutral-900);
      border-radius: 0.4rem;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 3.2rem;
      height: 3.2rem;
    }
  }
  /* ======================================== */
  /* ============= MEDIA QUERY TABLET =============== */
  /* ======================================== */

  @media (min-width: 768px) {
    /* READING JOURNEY */
    max-width: 70.4rem;
    width: 100%;
    /* align-self: center; */
    padding: var(--spacing-80) var(--spacing-32);
    row-gap: var(--spacing-48);

    &::before {
      content: "";
      position: absolute;
      background: url("/src/assets/images/pattern-glow.svg");
      right: 0;
      bottom: 0;
      width: 68.4rem;
      height: 68.4rem;
    }

    /* STEP CONTAINER */
    ul.step-container {
      row-gap: var(--spacing-40);
    }

    /* ARROW CONTAINER */
    div.arrow-container {
      display: none;
    }

    /* STEP */
    li.step {
      row-gap: var(--spacing-24);
      font-size: var(--font-18);
      span.step-number {
        width: 4rem;
        height: 4rem;
      }
    }
  }

  /* ======================================== */
  /* ============= MEDIA QUERY DESKTOP =============== */
  /* ======================================== */

  @media (min-width: 1200px) {
    /* READING JOURNEY */
    max-width: 117rem;
    width: 100%;
    align-items: center;
    padding: var(--spacing-80) var(--spacing-32);
    row-gap: var(--spacing-48);

    /* TITLE */
    div.title {
      max-width: 50rem;
    }

    /* STEP CONTAINER */
    ul.step-container {
      display: flex;
      flex-direction: row;
      gap: var(--spacing-48);
      position: relative;
    }

    /* ARROW CONTAINER */
    div.arrow-container {
      display: flex;
      column-gap: 22rem;
    }
  }
`;

export default Wrapper;
