import styled from "styled-components";

const Wrapper = styled.section`
  padding: 0 var(--spacing-16);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);

  div.options-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-24);
  }

  article.option-card {
    padding: var(--spacing-24);
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-32);
    min-width: 34rem;
    box-shadow: inset 0 0 0 1px var(--neutral-200);
    border-radius: 0.8rem;
  }

  article.new-background {
    position: relative;
    background-color: var(--neutral-100);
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
      bottom: -30rem;
      right: -20rem;
      display: block;
      width: 68.4rem;
      height: 68.4rem;
    }
  }

  div.option-details {
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-24);
  }

  h4.option-name {
    font-size: var(--font-24);
    font-weight: 600;
    line-height: 110%;
    letter-spacing: -1px;
    color: var(--neutral-900);
  }

  div.price-container {
    display: flex;
    gap: 0.8rem;
    h3 {
      font-size: var(--font-34);
      line-height: 130%;
      letter-spacing: -1px;
      font-weight: 600;
      span {
        font-size: var(--font-20);
        font-weight: 400;
        line-height: 140%;
        letter-spacing: -0.5px;
        color: var(--neutral-700);
      }
    }
  }

  div.divider {
    border: 1px solid var(--neutral-200);
    width: 29.2rem;
  }

  div.features-container {
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-16);
  }

  div.feature-item {
    display: flex;
    align-items: center;
    column-gap: var(--spacing-12);
    img {
      width: var(--spacing-24);
      height: var(--spacing-24);
    }
    p {
      font-family: "Inter", sans-serif;
      font-size: var(--font-20);
      line-height: 140%;
      letter-spacing: -0.5px;
      font-weight: 400;
      color: var(--neutral-700);
      z-index: 2;
    }
  }

  /* ======================================== */
  /* ============= MEDIA QUERY TABLET =============== */
  /* ======================================== */

  @media (min-width: 768px) {
    padding: 0 var(--spacing-32);
    gap: var(--spacing-40);

    align-items: center;

    div.options-container {
      display: flex;
      flex-direction: row;
      gap: var(--spacing-24);
      flex-wrap: wrap;
      max-width: 70.4rem;
    }

    article.card-start {
      align-self: flex-start;
      margin-right: auto;
    }

    article.option-card {
      width: 34rem;
    }
  }

  /* ======================================== */
  /* ============= MEDIA QUERY DESKTOP =============== */
  /* ======================================== */

  @media (min-width: 1440px) {
    align-self: center;
    padding: var(--spacing-80) var(--spacing-32);

    div.options-container {
      display: flex;
      flex-direction: row;
      gap: var(--spacing-24);
      flex-wrap: wrap;
      min-width: 108rem;
    }

    article.bigger-card {
      width: 35rem;
      height: 39rem;
    }
  }
`;

export default Wrapper;
